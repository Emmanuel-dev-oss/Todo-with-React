import { useState, useEffect } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
      const data = await response.json();
      setTodos(data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
    setLoading(false);
  };

  const addTodo = async () => {
    if (!newTodo.trim()) return;

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: newTodo,
          completed: false,
          userId: 1,
        }),
      });
      const data = await response.json();
      
      setTodos([...todos, { ...data, id: Date.now() }]);
      setNewTodo('');
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = async (id) => {
    try {
      await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        method: 'DELETE',
      });
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const completedCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="App">
      <div className="app-header">
        <h1>Productivity Suite</h1>
        <p>Elegant task management for modern professionals</p>
      </div>
      
      <div className="add-todo-section">
        <div className="add-todo">
          <input
            type="text"
            className="todo-input"
            placeholder="What needs to be accomplished?"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          <button 
            className="add-btn" 
            onClick={addTodo}
            disabled={!newTodo.trim()}
          >
            Add Task
          </button>
        </div>
      </div>

      <div className="controls">
        <button 
          className="refresh-btn" 
          onClick={fetchTodos} 
          disabled={loading}
        >
          {loading && <div className="loading"></div>}
          {loading ? 'Refreshing...' : 'Refresh Tasks'}
        </button>
        <div className="todo-count">
          {completedCount} of {todos.length} completed
        </div>
      </div>

      <div className="todos-list">
        {todos.map(todo => (
          <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <div 
              className={`todo-checkbox ${todo.completed ? 'checked' : ''}`}
              onClick={() => toggleTodo(todo.id)}
            />
            <span className="todo-text">{todo.title}</span>
            <button 
              onClick={() => deleteTodo(todo.id)} 
              className="delete-btn"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {todos.length === 0 && !loading && (
        <div className="empty-state">
          <h3>No tasks yet</h3>
          <p>Add your first task above to get started</p>
        </div>
      )}
    </div>
  );
}

export default App;