import React, { useState, useMemo } from 'react';
import './TodoList.css';

const TodoList = () => {
  // State
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed

  // Handler untuk input teks
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  // Handler untuk menambah todo baru
  const addTodo = () => {
    if (inputValue.trim() === '') {
      alert('Todo tidak boleh kosong!');
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false
    };

    setTodos(prevTodos => [...prevTodos, newTodo]);
    setInputValue(''); // Reset input
  };

  // Handler untuk menghapus todo
  const deleteTodo = (id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  // Handler untuk mengubah status 'completed'
  const toggleComplete = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Filtered Todos: Menggunakan useMemo agar perhitungan hanya terjadi saat todos atau filter berubah
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      case 'all':
      default:
        return todos;
    }
  }, [todos, filter]);

  // Statistik
  const totalTodos = todos.length;
  const activeTodos = todos.filter(todo => !todo.completed).length;

  return (
    <div className="todo-container">
      <h2>Todo List App</h2>
      
      {/* Input Form */}
      <div className="todo-input-group">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              addTodo();
            }
          }}
          placeholder="Tambahkan todo baru..."
        />
        <button onClick={addTodo} className="btn-add">Tambah</button>
      </div>

      {/* Filter Buttons */}
      <div className="todo-filter-group">
        <button
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'active' : ''}
        >
          Semua ({totalTodos})
        </button>
        <button
          onClick={() => setFilter('active')}
          className={filter === 'active' ? 'active' : ''}
        >
          Aktif ({activeTodos})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={filter === 'completed' ? 'active' : ''}
        >
          Selesai ({totalTodos - activeTodos})
        </button>
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {filteredTodos.length === 0 && (
          <p className="no-todos">Tidak ada todo untuk tampilan ini.</p>
        )}
        {filteredTodos.map(todo => (
          <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <label className="checkbox-container">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id)}
              />
              <span className="checkmark"></span>
              <span className="todo-text">{todo.text}</span>
            </label>
            <button onClick={() => deleteTodo(todo.id)} className="btn-delete">
              Hapus
            </button>
          </div>
        ))}
      </div>

      {/* Statistics */}
      <div className="todo-stats">
        <p>Total Todo: <strong>{totalTodos}</strong> | Aktif: <strong>{activeTodos}</strong></p>
      </div>
    </div>
  );
};

export default TodoList;