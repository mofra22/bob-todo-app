# 🗄️ SQLite Database Management Guide

This guide explains how to connect to and manage the SQLite database used by the Todo application.

## 📍 Database Location

The SQLite database file is located at:
```
C:\Users\MortenFrandsen-Cogni\Desktop\todo-app\backend\todos.db
```

**Important**: The database file is automatically created when you first start the Flask backend server.

---

## 🔧 Management Tools

### Option 1: DB Browser for SQLite (Recommended for Beginners)

**Best free GUI tool for SQLite databases**

#### Installation:
1. Download from: https://sqlitebrowser.org/
2. Install the application
3. Launch DB Browser for SQLite

#### Connecting to the Database:
1. Click **"Open Database"** button
2. Navigate to: `C:\Users\MortenFrandsen-Cogni\Desktop\todo-app\backend\`
3. Select `todos.db`
4. Click **"Open"**

#### Features:
- ✅ Browse data in tables
- ✅ Execute SQL queries
- ✅ Edit data directly
- ✅ Export/Import data
- ✅ View database structure
- ✅ Create/modify tables

---

### Option 2: SQLite Extension for VS Code

**Perfect if you're already using VS Code**

#### Installation:
1. Open VS Code
2. Press `Ctrl+Shift+X` (Extensions)
3. Search for **"SQLite"** by alexcvzz
4. Click **"Install"**

#### Using the Extension:
1. Press `Ctrl+Shift+P` (Command Palette)
2. Type: **"SQLite: Open Database"**
3. Select `todo-app/backend/todos.db`
4. The database appears in **SQLite Explorer** sidebar
5. Right-click on tables to:
   - Show Table
   - Run Query
   - Export to CSV/JSON

#### Quick Actions:
- **View data**: Right-click table → "Show Table"
- **Run query**: Right-click database → "New Query"
- **Export**: Right-click table → "Export"

---

### Option 3: DBeaver (Professional Tool)

**Universal database tool supporting multiple database types**

#### Installation:
1. Download from: https://dbeaver.io/download/
2. Install DBeaver Community Edition
3. Launch the application

#### Connecting:
1. Click **"New Database Connection"**
2. Select **"SQLite"**
3. Click **"Next"**
4. Browse to: `C:\Users\MortenFrandsen-Cogni\Desktop\todo-app\backend\todos.db`
5. Click **"Test Connection"**
6. Click **"Finish"**

---

### Option 4: Command Line (Built-in)

**For advanced users who prefer terminal**

#### Using SQLite CLI:

**Windows:**
```bash
cd C:\Users\MortenFrandsen-Cogni\Desktop\todo-app\backend
sqlite3 todos.db
```

**If SQLite is not installed:**
1. Download from: https://www.sqlite.org/download.html
2. Extract `sqlite3.exe` to a folder in your PATH
3. Or run from the extracted folder

#### Basic Commands:
```sql
-- List all tables
.tables

-- View table structure
.schema todos

-- View all data
SELECT * FROM todos;

-- Exit SQLite
.quit
```

---

## 📊 Database Schema

### Table: `todos`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| **id** | INTEGER | PRIMARY KEY, AUTOINCREMENT | Unique identifier |
| **title** | VARCHAR(200) | NOT NULL | Todo title |
| **description** | TEXT | NULLABLE | Optional description |
| **completed** | BOOLEAN | DEFAULT FALSE | Completion status (0=false, 1=true) |
| **created_at** | DATETIME | DEFAULT CURRENT_TIMESTAMP | Creation timestamp |

---

## 🔍 Useful SQL Queries

### View All Todos
```sql
SELECT * FROM todos;
```

### View Only Active Todos
```sql
SELECT * FROM todos WHERE completed = 0;
```

### View Only Completed Todos
```sql
SELECT * FROM todos WHERE completed = 1;
```

### Count Total Todos
```sql
SELECT COUNT(*) as total_todos FROM todos;
```

### Count by Status
```sql
SELECT 
    COUNT(*) as total,
    SUM(CASE WHEN completed = 0 THEN 1 ELSE 0 END) as active,
    SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END) as completed
FROM todos;
```

### View Recent Todos (Last 10)
```sql
SELECT * FROM todos 
ORDER BY created_at DESC 
LIMIT 10;
```

### Search Todos by Title
```sql
SELECT * FROM todos 
WHERE title LIKE '%groceries%';
```

### View Todos Created Today
```sql
SELECT * FROM todos 
WHERE DATE(created_at) = DATE('now');
```

### View Todos with Descriptions
```sql
SELECT * FROM todos 
WHERE description IS NOT NULL AND description != '';
```

---

## ✏️ Data Manipulation Queries

### Insert a New Todo
```sql
INSERT INTO todos (title, description, completed) 
VALUES ('Buy groceries', 'Milk, eggs, bread', 0);
```

### Update a Todo
```sql
UPDATE todos 
SET completed = 1 
WHERE id = 1;
```

### Update Title and Description
```sql
UPDATE todos 
SET title = 'Updated title', 
    description = 'Updated description' 
WHERE id = 1;
```

### Delete a Todo
```sql
DELETE FROM todos WHERE id = 1;
```

### Delete All Completed Todos
```sql
DELETE FROM todos WHERE completed = 1;
```

### Mark All as Incomplete
```sql
UPDATE todos SET completed = 0;
```

---

## 🔄 Backup and Restore

### Backup Database (Copy File)
```bash
# Windows
copy "C:\Users\MortenFrandsen-Cogni\Desktop\todo-app\backend\todos.db" "C:\Users\MortenFrandsen-Cogni\Desktop\todos_backup.db"

# Unix/Linux/macOS
cp todo-app/backend/todos.db todo-app/backend/todos_backup.db
```

### Export to SQL
Using SQLite CLI:
```bash
sqlite3 todos.db .dump > todos_backup.sql
```

### Restore from SQL
```bash
sqlite3 todos_new.db < todos_backup.sql
```

### Export to CSV (using DB Browser)
1. Open database in DB Browser
2. Click "File" → "Export" → "Table(s) as CSV file"
3. Select the `todos` table
4. Choose destination and click "Save"

---

## 🛠️ Maintenance Tasks

### Check Database Integrity
```sql
PRAGMA integrity_check;
```

### Optimize Database (Vacuum)
```sql
VACUUM;
```

### View Database Info
```sql
-- Database size
SELECT page_count * page_size as size FROM pragma_page_count(), pragma_page_size();

-- Table info
PRAGMA table_info(todos);
```

### Reset Database (Delete All Data)
```sql
DELETE FROM todos;
-- Reset auto-increment counter
DELETE FROM sqlite_sequence WHERE name='todos';
```

---

## 🚨 Troubleshooting

### Database File Not Found
**Problem**: Can't find `todos.db`

**Solution**: 
1. Make sure you've started the Flask backend at least once
2. Check the correct path: `todo-app/backend/todos.db`
3. The file is created automatically on first run

### Database is Locked
**Problem**: "Database is locked" error

**Solution**:
1. Close all applications accessing the database
2. Stop the Flask backend server
3. Try again

### Permission Denied
**Problem**: Can't open or modify database

**Solution**:
1. Check file permissions
2. Run your tool as administrator (Windows)
3. Ensure the backend server is not running

### Corrupted Database
**Problem**: Database appears corrupted

**Solution**:
1. Stop the Flask backend
2. Rename `todos.db` to `todos_old.db`
3. Restart Flask backend (creates new database)
4. Restore from backup if needed

---

## 📝 Best Practices

1. **Always backup** before making manual changes
2. **Stop the Flask backend** before direct database modifications
3. **Use transactions** for multiple related changes
4. **Test queries** on a copy first
5. **Regular backups** of important data
6. **Use the API** for normal operations (safer than direct DB access)

---

## ⚠️ Important Notes

### SQL Server Management Studio (SSMS)
**SSMS cannot connect to SQLite databases** because:
- SSMS is designed for Microsoft SQL Server only
- SQLite uses a different protocol and file format
- Use the tools listed above instead

### Direct Database Access
While you can modify the database directly, it's recommended to:
- Use the REST API for normal operations
- Only use direct access for:
  - Debugging
  - Data analysis
  - Bulk operations
  - Database maintenance

### Data Types
SQLite has flexible typing:
- `completed` is stored as INTEGER (0 or 1)
- `created_at` is stored as TEXT in ISO format
- The application handles conversions automatically

---

## 🔗 Additional Resources

- **SQLite Official Documentation**: https://www.sqlite.org/docs.html
- **DB Browser Documentation**: https://github.com/sqlitebrowser/sqlitebrowser/wiki
- **SQLite Tutorial**: https://www.sqlitetutorial.net/
- **SQL Cheat Sheet**: https://www.sqltutorial.org/sql-cheat-sheet/

---

## 💡 Quick Reference

| Task | Tool | Method |
|------|------|--------|
| View data visually | DB Browser | Open Database → Browse Data |
| Run SQL queries | VS Code SQLite | Right-click → New Query |
| Export data | DB Browser | File → Export → CSV |
| Backup database | File Explorer | Copy `todos.db` file |
| Quick inspection | Command Line | `sqlite3 todos.db "SELECT * FROM todos;"` |

---

**Need help?** Check the main README.md or open an issue!