@echo off
echo ========================================
echo Starting Todo App Frontend Server
echo ========================================
echo.

cd frontend

echo Starting Python HTTP server...
echo Frontend will be available at http://localhost:8000
echo.
echo IMPORTANT: Make sure the backend server is running!
echo Open another terminal and run start-backend.bat
echo.
echo Press Ctrl+C to stop the server
echo.

python -m http.server 8000