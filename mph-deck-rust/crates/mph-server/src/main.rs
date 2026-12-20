use std::collections::HashMap;
use std::env;
use std::fs;
use std::io::{BufRead, BufReader, Write};
use std::net::{TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::Arc;
use std::thread;
use std::time::Duration;

struct CachedFile {
    bytes: Vec<u8>,
    mime: &'static str,
    immutable: bool,
}

fn mime_for(ext: &str) -> (&'static str, bool) {
    match ext {
        "html" => ("text/html; charset=utf-8", false),
        "js" | "mjs" => ("application/javascript; charset=utf-8", false),
        "wasm" => ("application/wasm", false),
        "css" => ("text/css; charset=utf-8", true),
        "webp" => ("image/webp", true),
        "png" => ("image/png", true),
        "jpg" | "jpeg" => ("image/jpeg", true),
        "svg" => ("image/svg+xml", true),
        "woff2" => ("font/woff2", true),
        "woff" => ("font/woff", true),
        "pdf" => ("application/pdf", true),
        "md" => ("text/markdown; charset=utf-8", false),
        "json" => ("application/json; charset=utf-8", false),
        _ => ("application/octet-stream", false),
    }
}

fn preload_dir(root: &Path, dir: &Path, map: &mut HashMap<String, CachedFile>) {
    let entries = match fs::read_dir(dir) {
        Ok(e) => e,
        Err(_) => return,
    };
    for entry in entries.flatten() {
        let path = entry.path();
        if path.is_dir() {
            preload_dir(root, &path, map);
        } else if path.is_file() {
            if let Ok(rel) = path.strip_prefix(root) {
                if let Ok(bytes) = fs::read(&path) {
                    let key = format!(
                        "/{}",
                        rel.to_string_lossy().replace('\\', "/")
                    );
                    let ext = path
                        .extension()
                        .and_then(|s| s.to_str())
                        .unwrap_or("")
                        .to_ascii_lowercase();
                    let (mime, immutable) = mime_for(&ext);
                    map.insert(
                        key,
                        CachedFile {
                            bytes,
                            mime,
                            immutable,
                        },
                    );
                }
            }
        }
    }
}

fn url_decode(s: &str) -> String {
    let bytes = s.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i] == b'%' && i + 2 < bytes.len() {
            if let Ok(hex) = std::str::from_utf8(&bytes[i + 1..i + 3]) {
                if let Ok(val) = u8::from_str_radix(hex, 16) {
                    out.push(val);
                    i += 3;
                    continue;
                }
            }
        }
        out.push(bytes[i]);
        i += 1;
    }
    String::from_utf8_lossy(&out).into_owned()
}

fn handle_client(mut stream: TcpStream, cache: Arc<HashMap<String, CachedFile>>) {
    let _ = stream.set_read_timeout(Some(Duration::from_secs(5)));
    let _ = stream.set_write_timeout(Some(Duration::from_secs(15)));

    let mut reader = BufReader::new(&stream);
    let mut request_line = String::new();
    if reader.read_line(&mut request_line).is_err() || request_line.is_empty() {
        return;
    }

    // Drain remaining headers quickly
    let mut header = String::new();
    loop {
        header.clear();
        match reader.read_line(&mut header) {
            Ok(0) | Err(_) => break,
            Ok(_) if header == "\r\n" || header == "\n" => break,
            Ok(_) => {}
        }
    }

    let mut parts = request_line.split_whitespace();
    let method = parts.next().unwrap_or("GET");
    let raw_target = parts.next().unwrap_or("/");
    let path_only = raw_target.split('?').next().unwrap_or("/");
    let decoded = url_decode(path_only);

    if decoded == "/favicon.ico" {
        let _ = stream.write_all(b"HTTP/1.1 204 No Content\r\nConnection: close\r\n\r\n");
        return;
    }

    let lookup = if decoded == "/" {
        "/index.html".to_string()
    } else {
        decoded
    };

    let file = cache
        .get(&lookup)
        .or_else(|| {
            if !lookup.contains('.') {
                cache.get("/index.html")
            } else {
                None
            }
        });

    match file {
        Some(asset) => {
            let cache_ctrl = if asset.immutable {
                "public, max-age=31536000, immutable"
            } else {
                "no-cache"
            };
            let head = format!(
                "HTTP/1.1 200 OK\r\nContent-Type: {}\r\nContent-Length: {}\r\nCache-Control: {}\r\nX-Powered-By: MPH-Rust-Server\r\nConnection: close\r\n\r\n",
                asset.mime,
                asset.bytes.len(),
                cache_ctrl
            );
            if stream.write_all(head.as_bytes()).is_err() {
                return;
            }
            if method != "HEAD" {
                let _ = stream.write_all(&asset.bytes);
            }
        }
        None => {
            let body = b"404 Not Found";
            let head = format!(
                "HTTP/1.1 404 Not Found\r\nContent-Type: text/plain\r\nContent-Length: {}\r\nConnection: close\r\n\r\n",
                body.len()
            );
            let _ = stream.write_all(head.as_bytes());
            let _ = stream.write_all(body);
        }
    }
    let _ = stream.flush();
}

fn find_web_root() -> PathBuf {
    let exe_dir = env::current_exe()
        .ok()
        .and_then(|p| p.parent().map(|d| d.to_path_buf()))
        .unwrap_or_else(|| PathBuf::from("."));

    for candidate in [
        exe_dir.join("web"),
        PathBuf::from("web"),
        exe_dir.join("..").join("..").join("web"),
    ] {
        if candidate.join("index.html").is_file() {
            return fs::canonicalize(candidate).unwrap_or(PathBuf::from("web"));
        }
    }
    PathBuf::from("web")
}

fn main() {
    let args: Vec<String> = env::args().collect();
    let no_browser = args.iter().any(|a| a == "--no-browser");
    let mut start_port: u16 = 5176;
    for i in 0..args.len() {
        if args[i] == "--port" {
            if let Some(p) = args.get(i + 1).and_then(|v| v.parse::<u16>().ok()) {
                start_port = p;
            }
        }
    }

    let web_root = find_web_root();
    let mut map = HashMap::new();
    preload_dir(&web_root, &web_root, &mut map);
    let total_kb: usize = map.values().map(|v| v.bytes.len()).sum::<usize>() / 1024;
    let file_count = map.len();
    let cache = Arc::new(map);

    let mut listener_opt = None;
    let mut chosen_port = start_port;
    for port in start_port..=(start_port + 20) {
        if let Ok(l) = TcpListener::bind(("127.0.0.1", port)) {
            listener_opt = Some(l);
            chosen_port = port;
            break;
        }
    }
    let listener = listener_opt.expect("Gagal membuka port TCP lokal");
    let url = format!("http://127.0.0.1:{}/", chosen_port);

    println!("=================================================================");
    println!("  MICROPLASTIC HUNTER (MPH-2026-01) — RUST + WASM EDITION");
    println!("=================================================================");
    println!("  URL Aktif     : {}", url);
    println!("  Folder Web    : {}", web_root.display());
    println!("  In-Memory RAM : {} file ({} KB preloaded, 0 disk I/O)", file_count, total_kb);
    println!("  Kontrol       : Scroll | L = Laser | D = Q&A Notes | Esc = Tutup");
    println!("=================================================================");

    if !no_browser {
        #[cfg(target_os = "windows")]
        {
            let _ = Command::new("cmd").args(["/C", "start", "", &url]).spawn();
        }
        #[cfg(target_os = "macos")]
        {
            let _ = Command::new("open").arg(&url).spawn();
        }
        #[cfg(target_os = "linux")]
        {
            let _ = Command::new("xdg-open").arg(&url).spawn();
        }
    }

    for incoming in listener.incoming() {
        if let Ok(stream) = incoming {
            let cache_ref = Arc::clone(&cache);
            thread::spawn(move || handle_client(stream, cache_ref));
        }
    }
}
