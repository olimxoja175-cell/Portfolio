@echo off
rem Sayt va admin panelni birga ishga tushiradi.
cd /d "%~dp0"
start "Portfolio admin (8001)" cmd /k "cd backend && python manage.py runserver 127.0.0.1:8001"
start "Portfolio sayt (3001)" cmd /k "npx next dev -p 3001"
