@echo off
title MICROPLASTIC HUNTER (MPH-2026-01) - Rust + WASM Presentation Server
cd /d "%~dp0"
if exist "mph-presentasi.exe" (
    "mph-presentasi.exe"
) else if exist "target\release\mph-presentasi.exe" (
    "target\release\mph-presentasi.exe"
) else (
    echo File mph-presentasi.exe tidak ditemukan. Jalankan cargo build --release terlebih dahulu.
    pause
)
