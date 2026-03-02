@echo off
echo ========================================
echo Starting Todo App Backend Server
echo ========================================
echo.

cd backend

echo Checking for virtual environment...
if not exist "venv\" (
    echo Creating virtual environment...
    python -m venv venv
    echo.
)

echo Activating virtual environment...
call venv\Scripts\activate

echo Installing/updating dependencies...
pip install -r requirements.txt
echo.

echo Starting Flask server...
echo Backend will be available at http://localhost:5000
echo Press Ctrl+C to stop the server
echo.
python app.py