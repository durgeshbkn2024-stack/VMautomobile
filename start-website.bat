@echo off
cd /d "%~dp0"
set PATH=C:\Program Files\nodejs;%PATH%
echo Starting VM Automobile website...
start "" http://localhost:5173
npm.cmd run dev -- --port 5173
pause
