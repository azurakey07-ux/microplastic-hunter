@echo off
title Microplastic Hunter (MPH-2026-01) - Website Launcher
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve_dist.ps1"
pause
