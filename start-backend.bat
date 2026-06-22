@echo off
cd /d "%~dp0backend"
echo Installing backend packages...
python -m pip install flask flask-cors pillow
echo.
echo Starting NutriScan backend on http://localhost:5000
echo Keep this window open while using the app.
echo.
python app.py
pause
