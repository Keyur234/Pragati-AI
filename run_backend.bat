@echo off
color 0A
echo =====================================================================
echo           PRAGATI AI - BACKEND SERVER LAUNCHER
echo   Ministry of Statistics and Programme Implementation (MoSPI)
echo   Mission Karmayogi - SIH26101
echo =====================================================================
echo.

cd /d "d:\SIH26101 Pragati AI\Pragati AI\backend"

echo Checking Python environment:
python --version
echo.

echo Starting Uvicorn server on http://127.0.0.1:8000
echo OpenAPI Docs: http://127.0.0.1:8000/docs
echo ReDoc:        http://127.0.0.1:8000/redoc
echo.

python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload

pause
