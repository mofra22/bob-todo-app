// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// State
let todos = [];
let currentFilter = 'all';
let editingTodoId = null;

// DOM Elements
const addTodoForm = document.getElementById('add-todo-form');
const todoTitleInput = document.getElementById('todo-title');
const todoDescriptionInput = document.getElementById('todo-description');
const todoList = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const loadingState = document.getElementById('loading-state');
const errorMessage = document.getElementById('error-message');
const filterButtons = document.querySelectorAll('.filter-btn');
const editModal = document.getElementById('edit-modal');
const editTodoForm = document.getElementById('edit-todo-form');
const editTitleInput = document.getElementById('edit-title');
const editDescriptionInput = document.getElementById('edit-description');
const closeModalBtn = document.getElementById('close-modal');
const cancelEditBtn = document.getElementById('cancel-edit');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    addTodoForm.addEventListener('submit', handleAddTodo);
    editTodoForm.addEventListener('submit', handleEditTodo);
    closeModalBtn.addEventListener('click', closeEditModal);
    cancelEditBtn.addEventListener('click', closeEditModal);
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            currentFilter = e.target.dataset.filter;
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderTodos();
        });
    });
    
    // Close modal on outside click
    editModal.addEventListener('click', (e) => {
        if (e.target === editModal) {
            closeEditModal();
        }
    });
}

// API Functions
async function loadTodos() {
    try {
        showLoading(true);
        hideError();
        
        const response = await fetch(`${API_BASE_URL}/todos`);
        if (!response.ok) throw new Error('Failed to load todos');
        
        todos = await response.json();
        renderTodos();
        updateStats();
    } catch (error) {
        showError('Failed to load todos. Make sure the backend server is running.');
        console.error('Error loading todos:', error);
    } finally {
        showLoading(false);
    }
}

async function handleAddTodo(e) {
    e.preventDefault();
    
    const title = todoTitleInput.value.trim();
    const description = todoDescriptionInput.value.trim();
    
    if (!title) return;
    
    try {
        hideError();
        
        const response = await fetch(`${API_BASE_URL}/todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, description }),
        });
        
        if (!response.ok) throw new Error('Failed to create todo');
        
        const newTodo = await response.json();
        todos.unshift(newTodo);
        
        // Clear form
        todoTitleInput.value = '';
        todoDescriptionInput.value = '';
        
        renderTodos();
        updateStats();
    } catch (error) {
        showError('Failed to add todo. Please try again.');
        console.error('Error adding todo:', error);
    }
}

async function toggleTodoComplete(id, completed) {
    try {
        hideError();
        
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ completed: !completed }),
        });
        
        if (!response.ok) throw new Error('Failed to update todo');
        
        const updatedTodo = await response.json();
        const index = todos.findIndex(t => t.id === id);
        if (index !== -1) {
            todos[index] = updatedTodo;
        }
        
        renderTodos();
        updateStats();
    } catch (error) {
        showError('Failed to update todo. Please try again.');
        console.error('Error updating todo:', error);
    }
}

async function deleteTodo(id) {
    if (!confirm('Are you sure you want to delete this todo?')) return;
    
    try {
        hideError();
        
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'DELETE',
        });
        
        if (!response.ok) throw new Error('Failed to delete todo');
        
        todos = todos.filter(t => t.id !== id);
        renderTodos();
        updateStats();
    } catch (error) {
        showError('Failed to delete todo. Please try again.');
        console.error('Error deleting todo:', error);
    }
}

function openEditModal(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    
    editingTodoId = id;
    editTitleInput.value = todo.title;
    editDescriptionInput.value = todo.description || '';
    editModal.style.display = 'flex';
}

function closeEditModal() {
    editingTodoId = null;
    editTitleInput.value = '';
    editDescriptionInput.value = '';
    editModal.style.display = 'none';
}

async function handleEditTodo(e) {
    e.preventDefault();
    
    if (!editingTodoId) return;
    
    const title = editTitleInput.value.trim();
    const description = editDescriptionInput.value.trim();
    
    if (!title) return;
    
    try {
        hideError();
        
        const response = await fetch(`${API_BASE_URL}/todos/${editingTodoId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, description }),
        });
        
        if (!response.ok) throw new Error('Failed to update todo');
        
        const updatedTodo = await response.json();
        const index = todos.findIndex(t => t.id === editingTodoId);
        if (index !== -1) {
            todos[index] = updatedTodo;
        }
        
        closeEditModal();
        renderTodos();
    } catch (error) {
        showError('Failed to update todo. Please try again.');
        console.error('Error updating todo:', error);
    }
}

// Render Functions
function renderTodos() {
    const filteredTodos = getFilteredTodos();
    
    if (filteredTodos.length === 0) {
        todoList.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    
    todoList.innerHTML = filteredTodos.map(todo => `
        <div class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
            <div class="todo-checkbox">
                <input 
                    type="checkbox" 
                    ${todo.completed ? 'checked' : ''} 
                    onchange="toggleTodoComplete(${todo.id}, ${todo.completed})"
                >
            </div>
            <div class="todo-content">
                <h3 class="todo-title">${escapeHtml(todo.title)}</h3>
                ${todo.description ? `<p class="todo-description">${escapeHtml(todo.description)}</p>` : ''}
                <span class="todo-date">${formatDate(todo.created_at)}</span>
            </div>
            <div class="todo-actions">
                <button class="btn-icon btn-edit" onclick="openEditModal(${todo.id})" title="Edit">
                    ✏️
                </button>
                <button class="btn-icon btn-delete" onclick="deleteTodo(${todo.id})" title="Delete">
                    🗑️
                </button>
            </div>
        </div>
    `).join('');
}

function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            return todos.filter(t => !t.completed);
        case 'completed':
            return todos.filter(t => t.completed);
        default:
            return todos;
    }
}

function updateStats() {
    const total = todos.length;
    const active = todos.filter(t => !t.completed).length;
    const completed = todos.filter(t => t.completed).length;
    
    document.getElementById('total-todos').textContent = `${total} ${total === 1 ? 'todo' : 'todos'}`;
    document.getElementById('active-todos').textContent = `${active} active`;
    document.getElementById('completed-todos').textContent = `${completed} completed`;
}

// Utility Functions
function showLoading(show) {
    loadingState.style.display = show ? 'block' : 'none';
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}

function hideError() {
    errorMessage.style.display = 'none';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}