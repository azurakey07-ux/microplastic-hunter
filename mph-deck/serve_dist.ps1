param(
    [string]$DistPath = (Join-Path $PSScriptRoot "dist"),
    [switch]$NoBrowser
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path $DistPath)) {
    Write-Host "[ERROR] Folder 'dist' tidak ditemukan di: $DistPath" -ForegroundColor Red
    if (-not $NoBrowser) { Read-Host "Tekan Enter untuk keluar" }
    exit 1
}

$distRoot = [System.IO.Path]::GetFullPath($DistPath)
$ports = @(5176, 5177, 5178, 8081, 8091, 8182)
$listener = $null
$activePort = $null

foreach ($p in $ports) {
    $tryListener = New-Object System.Net.HttpListener
    $tryListener.Prefixes.Add("http://127.0.0.1:$p/")
    try {
        $tryListener.Start()
        $listener = $tryListener
        $activePort = $p
        break
    } catch {
        $tryListener.Close()
    }
}

if (-not $listener) {
    Write-Host "[ERROR] Tidak dapat membuka port lokal (5176/5177/5178/8081/8091/8182)." -ForegroundColor Red
    if (-not $NoBrowser) { Read-Host "Tekan Enter untuk keluar" }
    exit 1
}

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".mjs"  = "application/javascript; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".png"  = "image/png"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".pdf"  = "application/pdf"
    ".md"   = "text/markdown; charset=utf-8"
    ".woff" = "font/woff"
    ".woff2"= "font/woff2"
}

$url = "http://127.0.0.1:$activePort/"
Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host "  MICROPLASTIC HUNTER (MPH-2026-01) - SLIDE PRESENTASI SERVER" -ForegroundColor White
Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Slide Deck aktif di : $url" -ForegroundColor Green
Write-Host "  Folder sumber       : $distRoot" -ForegroundColor Gray
Write-Host ""
Write-Host "  [KONTROL] Panah Kiri/Kanan atau Space = Pindah Slide" -ForegroundColor Cyan
Write-Host "            G = Overview Grid | N = Speaker Notes | F = Fullscreen" -ForegroundColor Cyan
Write-Host "  [PENTING] Biarkan jendela ini terbuka selama presentasi (Ctrl+C stop)." -ForegroundColor Yellow
Write-Host "=================================================================" -ForegroundColor Cyan

if (-not $NoBrowser) {
    Start-Process $url
}

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        try {
            $request = $context.Request
            $response = $context.Response
            $response.KeepAlive = $false

            $rawPath = $request.Url.AbsolutePath
            if ($rawPath -eq "/favicon.ico") {
                $response.StatusCode = 204
                $response.Close()
                continue
            }
            if ($rawPath -eq "/") { $rawPath = "/index.html" }
            $relPath = [System.Uri]::UnescapeDataString($rawPath).TrimStart("/") -replace "/", "\"
            $fullPath = [System.IO.Path]::GetFullPath((Join-Path $distRoot $relPath))

            if (-not $fullPath.StartsWith($distRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
                $response.StatusCode = 403
                $response.Close()
                continue
            }

            if ((Test-Path $fullPath) -and -not (Get-Item $fullPath).PSIsContainer) {
                $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
                $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
                $bytes = [System.IO.File]::ReadAllBytes($fullPath)
                $response.ContentType = $contentType
                $response.ContentLength64 = $bytes.Length
                $response.StatusCode = 200
                $response.OutputStream.Write($bytes, 0, $bytes.Length)
            } else {
                $indexPath = Join-Path $distRoot "index.html"
                if ((-not $rawPath.Contains(".")) -and (Test-Path $indexPath)) {
                    $bytes = [System.IO.File]::ReadAllBytes($indexPath)
                    $response.ContentType = "text/html; charset=utf-8"
                    $response.ContentLength64 = $bytes.Length
                    $response.StatusCode = 200
                    $response.OutputStream.Write($bytes, 0, $bytes.Length)
                } else {
                    $response.StatusCode = 404
                }
            }
            $response.Close()
        } catch {
            # Ignore client disconnect / aborted request (HttpListenerException)
            try { $context.Response.Abort() } catch {}
        }
    }
} finally {
    if ($listener) { $listener.Stop(); $listener.Close() }
}
