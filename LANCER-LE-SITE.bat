@echo off
REM Lance le site en local sur http://localhost:4321 (Node.js requis : https://nodejs.org)
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js non installe. Installez-le depuis https://nodejs.org puis relancez. & pause & exit /b)
if not exist node_modules (echo Premiere utilisation : installation... & call npm install)
start "" http://localhost:4321
call npm run dev
