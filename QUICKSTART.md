# 🚀 Quick Start Guide

Get your Todo App up and running in 3 easy steps!

## Prerequisites

- Python 3.8+ installed
- Modern web browser

## Step 1: Start the Backend Server

### Windows:
```bash
# Double-click start-backend.bat
# OR run in terminal:
start-backend.bat
```

### macOS/Linux:
```bash
chmod +x start-backend.sh
./start-backend.sh
```

The backend will be available at: **http://localhost:5000**

## Step 2: Start the Frontend Server

**Open a NEW terminal window** (keep the backend running), then:

### Windows:
```bash
# Double-click start-frontend.bat
# OR run in terminal:
start-frontend.bat
```

### macOS/Linux:
```bash
chmod +x start-frontend.sh
./start-frontend.sh
```

The frontend will be available at: **http://localhost:8000**

## Step 3: Open in Browser

Open your browser and go to: **http://localhost:8000**

That's it! Start adding todos! 🎉

---

## Manual Setup (Alternative)

If the scripts don't work, follow these manual steps:

### Backend:
```bash
cd todo-app/backend
python -m venv venv

# Windows:
venv\Scripts\activate

# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
python app.py
```

### Frontend (in a new terminal):
```bash
cd todo-app/frontend
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

---

## Troubleshooting

**Backend won't start?**
- Make sure Python is installed: `python --version`
- Check if port 5000 is available

**Frontend shows "Failed to load todos"?**
- Make sure the backend is running first
- Check that backend is at http://localhost:5000

**Still having issues?**
- See the full README.md for detailed troubleshooting