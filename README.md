# 📝 Todo Application

A simple and elegant todo application built with Python Flask backend and Vanilla JavaScript frontend.

## ✨ Features

- ✅ Create, read, update, and delete todos
- 📝 Add optional descriptions to todos
- ✔️ Mark todos as complete/incomplete
- 🔍 Filter todos by status (All, Active, Completed)
- 📊 View statistics (total, active, completed)
- 🎨 Clean and responsive UI
- 💾 SQLite database for data persistence
- 🚀 RESTful API design

## 🛠️ Technology Stack

### Backend
- **Python 3.8+**
- **Flask 3.0** - Web framework
- **Flask-CORS** - Cross-Origin Resource Sharing
- **Flask-SQLAlchemy** - ORM for database operations
- **SQLite** - Database

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with modern features
- **Vanilla JavaScript (ES6+)** - Logic and API communication

## 📁 Project Structure

```
todo-app/
├── backend/
│   ├── app.py              # Main Flask application
│   ├── models.py           # Database models
│   ├── config.py           # Configuration
│   ├── requirements.txt    # Python dependencies
│   └── todos.db           # SQLite database (auto-generated)
├── frontend/
│   ├── index.html         # Main HTML file
│   ├── css/
│   │   └── style.css      # Styling
│   └── js/
│       └── app.js         # JavaScript logic
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd todo-app/backend
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   # Windows
   python -m venv venv
   venv\Scripts\activate

   # macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the Flask server:**
   ```bash
   python app.py
   ```

   The backend server will start at `http://localhost:5000`

   You should see output like:
   ```
   * Running on http://0.0.0.0:5000
   * Debug mode: on
   ```

### Frontend Setup

1. **Open the frontend in a browser:**

   **Option 1: Direct file access**
   - Navigate to `todo-app/frontend/`
   - Double-click `index.html` to open in your default browser

   **Option 2: Using Python's HTTP server (recommended)**
   ```bash
   # Open a new terminal
   cd todo-app/frontend
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser

   **Option 3: Using VS Code Live Server**
   - Install the "Live Server" extension in VS Code
   - Right-click on `index.html` and select "Open with Live Server"

2. **Start using the app!**
   - The frontend will automatically connect to the backend at `http://localhost:5000`

## 📖 Usage Guide

### Adding a Todo
1. Enter a title in the "What needs to be done?" field
2. Optionally add a description
3. Click "Add Todo" or press Enter

### Completing a Todo
- Click the checkbox next to a todo to mark it as complete
- Click again to mark as incomplete

### Editing a Todo
1. Click the edit icon (✏️) on a todo
2. Modify the title or description in the modal
3. Click "Save Changes"

### Deleting a Todo
1. Click the delete icon (🗑️) on a todo
2. Confirm the deletion in the popup

### Filtering Todos
- Click "All" to see all todos
- Click "Active" to see only incomplete todos
- Click "Completed" to see only completed todos

## 🔌 API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/todos` | Get all todos | None |
| GET | `/todos/<id>` | Get single todo | None |
| POST | `/todos` | Create new todo | `{title, description?}` |
| PUT | `/todos/<id>` | Update todo | `{title?, description?, completed?}` |
| DELETE | `/todos/<id>` | Delete todo | None |
| GET | `/health` | Health check | None |

### Example API Requests

**Create a todo:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

**Get all todos:**
```bash
curl http://localhost:5000/api/todos
```

**Update a todo:**
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Delete a todo:**
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

## 🗄️ Database Schema

### Table: `todos`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT | Unique identifier |
| title | VARCHAR(200) | NOT NULL | Todo title |
| description | TEXT | NULLABLE | Optional description |
| completed | BOOLEAN | DEFAULT FALSE | Completion status |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | Creation timestamp |

## 🐛 Troubleshooting

### Backend Issues

**Problem: "Module not found" error**
- Solution: Make sure you've activated the virtual environment and installed dependencies
  ```bash
  pip install -r requirements.txt
  ```

**Problem: Port 5000 already in use**
- Solution: Change the port in `app.py`:
  ```python
  app.run(debug=True, host='0.0.0.0', port=5001)
  ```
  Also update the `API_BASE_URL` in `frontend/js/app.js`

**Problem: Database errors**
- Solution: Delete `todos.db` and restart the server to recreate the database

### Frontend Issues

**Problem: "Failed to load todos" error**
- Solution: Make sure the backend server is running at `http://localhost:5000`
- Check browser console for CORS errors

**Problem: CORS errors**
- Solution: Flask-CORS should handle this, but if issues persist, check that Flask-CORS is installed:
  ```bash
  pip install Flask-CORS
  ```

## 🔒 Security Notes

⚠️ **This is a development application. For production use:**

1. Change the `SECRET_KEY` in `config.py`
2. Set `DEBUG = False` in production
3. Use a production-grade database (PostgreSQL, MySQL)
4. Implement authentication and authorization
5. Add input validation and sanitization
6. Use HTTPS
7. Implement rate limiting
8. Add proper error logging

## 🚀 Future Enhancements

Potential features to add:
- [ ] User authentication and multi-user support
- [ ] Due dates and reminders
- [ ] Categories/tags for todos
- [ ] Priority levels
- [ ] Search functionality
- [ ] Drag-and-drop reordering
- [ ] Dark mode
- [ ] Export/import todos
- [ ] File attachments
- [ ] Recurring todos

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests with improvements!

## 📧 Support

If you encounter any issues or have questions, please check the troubleshooting section above.

---

**Happy Todo-ing! 🎉**