@echo off
rem Admindagi ma'lumot va rasmlarni saytga ko'chirib, GitHub'ga yuboradi. Vercel saytni o'zi yangilaydi.
cd /d "%~dp0"
if exist "C:\Server\Portfolio\backend\.venv\Scripts\python.exe" (
  rem Jonli ma'lumot server nusxasida (admin: http://127.0.0.1:8101/admin/)
  cd /d "C:\Server\Portfolio\backend"
  ".venv\Scripts\python.exe" manage.py publish_site --to "%~dp0." --push
) else (
  cd backend
  python manage.py publish_site --push
)
echo.
pause
