@echo off
echo ==========================================
echo   BioLogix - Starting All Services
echo ==========================================

:: Start Backend in a new window
echo Starting Backend (FastAPI)...
start "BioLogix Backend" cmd /k "call venv\Scripts\activate && uvicorn src.backend.main:app --reload"

:: Start Frontend in a new window
echo Starting Frontend (React)...
start "BioLogix Frontend" cmd /k "cd frontend && npm run dev"

echo ==========================================
echo   All services are launching!
echo   Backend: http://localhost:8000
echo   Frontend: http://localhost:8080 (check terminal)
echo ==========================================
pause
