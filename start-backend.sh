#!/bin/bash

echo "========================================"
echo "Starting Todo App Backend Server"
echo "========================================"
echo ""

cd backend

echo "Checking for virtual environment..."
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
    echo ""
fi

echo "Activating virtual environment..."
source venv/bin/activate

echo "Installing/updating dependencies..."
pip install -r requirements.txt
echo ""

echo "Starting Flask server..."
echo "Backend will be available at http://localhost:5000"
echo "Press Ctrl+C to stop the server"
echo ""
python app.py