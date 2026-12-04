@echo off
rem Abre el sitio como lo sirve GitHub Pages, para que los videos de YouTube se reproduzcan.
rem Para cerrarlo, cierra la ventana "World Rivers - servidor".
cd /d "%~dp0"
start "World Rivers - servidor" python -m http.server 8000
timeout /t 2 /nobreak >nul
start "" http://localhost:8000/
