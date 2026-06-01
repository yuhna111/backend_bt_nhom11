@echo off
cd /d %~dp0
npm install
if not exist .env copy .env.example .env
echo Backend env file is ready. Please check MySQL config in .env before running.
npm run dev
pause
