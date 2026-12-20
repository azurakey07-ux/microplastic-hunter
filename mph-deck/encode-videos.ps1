param(
    [switch]$SkipBuild,
    [int]$Height = 720,
    [int]$Fps = 30
)

$ErrorActionPreference = "Stop"
$deckRoot = $PSScriptRoot
$rawDir   = Join-Path $deckRoot "co-creation\raw-videos"
$outDir   = Join-Path $deckRoot "public\videos"
$rustWeb  = Join-Path (Split-Path $deckRoot -Parent) "mph-deck-rust\web"

New-Item -ItemType Directory -Force -Path $rawDir, $outDir | Out-Null

# Locate ffmpeg binary (PATH -> LocalAppData -> node_modules/ffmpeg-static)
function Resolve-Ffmpeg {
    $cmd = Get-Command ffmpeg -ErrorAction SilentlyContinue
    if ($cmd) { return $cmd.Source }
    $candidates = @(
        (Join-Path $env:LOCALAPPDATA "Programs\ffmpeg\bin\ffmpeg.exe"),
        (Join-Path $deckRoot "node_modules\ffmpeg-static\ffmpeg.exe")
    )
    foreach ($c in $candidates) {
        if (Test-Path $c) { return $c }
    }
    return $null
}

$ffmpeg = Resolve-Ffmpeg
if (-not $ffmpeg) {
    Write-Host "[INFO] ffmpeg belum ditemukan. Mengunduh ffmpeg-static via npm..." -ForegroundColor Cyan
    Push-Location $deckRoot
    & npm.cmd install --save-dev ffmpeg-static --no-audit --no-fund
    Pop-Location
    $ffmpeg = Resolve-Ffmpeg
    if (-not $ffmpeg) {
        Write-Host "[ERROR] Gagal menemukan ffmpeg. Pasang ffmpeg ke PATH atau jalankan: npm install -D ffmpeg-static" -ForegroundColor Red
        exit 1
    }
}

Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host "  MPH-2026-01 v5 — CONTRA LABS ALL-KEYFRAME VIDEO ENCODER" -ForegroundColor White
Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host "  FFmpeg : $ffmpeg" -ForegroundColor Gray
Write-Host "  Input  : $rawDir" -ForegroundColor Gray
Write-Host "  Output : $outDir" -ForegroundColor Gray
Write-Host ""

$clips = @(
    @{ name = "00-hero-intro.mp4";      mode = "loop";  crf = 23 },
    @{ name = "01-hero-to-lab.mp4";     mode = "scrub"; crf = 25 },
    @{ name = "02-lab-to-plan.mp4";     mode = "scrub"; crf = 25 },
    @{ name = "03-plan-to-finance.mp4"; mode = "scrub"; crf = 25 },
    @{ name = "04-finance-to-team.mp4"; mode = "scrub"; crf = 25 },
    @{ name = "05-risk-ambient.mp4";    mode = "loop";  crf = 23 },
    @{ name = "06-risk-to-closing.mp4"; mode = "scrub"; crf = 25 }
)

$encodedCount = 0
$totalBytes = 0

foreach ($clip in $clips) {
    $baseName = [System.IO.Path]::GetFileNameWithoutExtension($clip.name)
    $src = $null
    foreach ($ext in @(".mp4", ".mov", ".webm", ".mkv")) {
        $cand = Join-Path $rawDir ($baseName + $ext)
        if (Test-Path $cand) { $src = $cand; break }
    }
    if (-not $src) {
        Write-Host "  [SKIP] $($clip.name) — belum ada di co-creation\raw-videos\" -ForegroundColor DarkGray
        continue
    }

    $dst = Join-Path $outDir $clip.name
    Write-Host "  [ENCODE:$($clip.mode.ToUpper())] $([System.IO.Path]::GetFileName($src)) -> $($clip.name)..." -ForegroundColor Green

    $vf = "scale=-2:${Height}:flags=lanczos,fps=${Fps}"
    if ($clip.mode -eq "scrub") {
        # All-Intra keyframe every frame (-g 1, -bf 0) for instant zero-stall currentTime scrubbing!
        & $ffmpeg -y -i $src `
            -an `
            -vf $vf `
            -c:v libx264 -preset medium -profile:v high -level 4.1 `
            -pix_fmt yuv420p `
            -g 1 -keyint_min 1 -bf 0 `
            -crf $clip.crf `
            -movflags +faststart `
            $dst 2>&1 | Out-Null
    } else {
        # Compact smooth loop for Hero Intro & Risk Ambient
        & $ffmpeg -y -i $src `
            -an `
            -vf $vf `
            -c:v libx264 -preset medium -profile:v high -level 4.1 `
            -pix_fmt yuv420p `
            -g 60 `
            -crf $clip.crf `
            -movflags +faststart `
            $dst 2>&1 | Out-Null
    }

    if ($LASTEXITCODE -ne 0) {
        Write-Host "  [FAIL] Gagal meng-encode $($clip.name)" -ForegroundColor Red
        exit 1
    }

    $size = (Get-Item $dst).Length
    $totalBytes += $size
    $encodedCount++
    Write-Host ("         -> Selesai: {0:N2} MB" -f ($size / 1MB)) -ForegroundColor Cyan
}

Write-Host ""
Write-Host ("Total klip di-encode: {0}/7 ({1:N2} MB)" -f $encodedCount, ($totalBytes / 1MB)) -ForegroundColor Yellow

if (-not $SkipBuild) {
    Write-Host ""
    Write-Host "Membangun ulang mph-deck dan menyinkronkan ke mph-deck-rust\web\..." -ForegroundColor Cyan
    Push-Location $deckRoot
    & npm.cmd run build
    if ($LASTEXITCODE -ne 0) { Pop-Location; exit $LASTEXITCODE }
    Pop-Location

    $distDir = Join-Path $deckRoot "dist"
    if (Test-Path $rustWeb) {
        Remove-Item -Recurse -Force $rustWeb
    }
    New-Item -ItemType Directory -Force -Path $rustWeb | Out-Null
    Copy-Item "$distDir\*" -Destination $rustWeb -Recurse -Force
    Write-Host "SIAP! Shortcut Windows (mph-presentasi.exe) sudah memakai video & build terbaru." -ForegroundColor Green
}
