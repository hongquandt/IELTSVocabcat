@echo off
setlocal
cd /d "%~dp0" || exit /b 1

set "nodeDir=%~dp0..\.vnlp-local\tools\node-v20.20.2-win-x64"
if not exist "%nodeDir%\npm.cmd" set "nodeDir=D:\AJOB\codeRepo\TASK\.vnlp-local\tools\node-v20.20.2-win-x64"
if exist "%nodeDir%\npm.cmd" set "PATH=%nodeDir%;%PATH%"

where.exe npm.cmd >nul 2>&1
if errorlevel 1 (
    echo Node.js and npm are missing. Install Node.js LTS or open dist\index.html.
    exit /b 1
)

if not exist "node_modules\.bin\vite.cmd" (
    call npm.cmd install --no-audit --no-fund
    if errorlevel 1 exit /b 1
)
call npm.cmd run dev -- %*
