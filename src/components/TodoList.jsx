import { useState, useEffect } from "react"

function TodoList({ todos, onTodosUpdate }) {
  const [filteredTodos, setFilteredTodos] = useState(todos)
  const [searchTerm, setSearchTerm] = useState('')
  const [newTodo, setNewTodo] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    setFilteredTodos(todos)
  }, [todos])

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredTodos(todos)
    } else {
      const filtered = todos.filter(todo => 
        todo.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredTodos(filtered)
    }
  }, [searchTerm, todos])

  const handleAddTodo = () => {
    setError('')

    if (newTodo.trim() === '') {
      setError('Todo text cannot be empty')
      return
    }

    const newTodoItem = {
      id: Date.now(),
      title: newTodo.trim(),
      completed: false
    }

    onTodosUpdate([...todos, newTodoItem])
    setNewTodo('')
  }

  const handleDeleteTodo = (todoId) => {
    onTodosUpdate(todos.filter(todo => todo.id !== todoId))
  }

  const handleToggleComplete = (todoId) => {
    onTodosUpdate(
      todos.map(todo =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  return (
    <div className="todo-list">
      <h3>TODOs</h3>

      <input 
        type="text"
        placeholder="Search todos..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div>
        <input 
          type="text"
          placeholder="Add new todo (no numbers allowed)"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyPress={(e) => e.kay === 'Enter' && handleAddTodo()}
        />
        <button onClick={handleAddTodo}>Add</button>
      </div>

      {error && <div style={{color: 'red'}}>{error}</div>}

      <div>
        {filteredTodos.map(todo => (
          <div key={todo.id}>
            <input 
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggleComplete(todo.id)}
            />
            <span style={{textDecoration: todo.completed ? 'line-through' : 'none'}}>
              {todo.title}
            </span>
            <button onClick={() => handleDeleteTodo(todo.id)}>Delete</button>
          </div>
        ))}
      </div>

      <small>Showing {filteredTodos.length} of {todos.length} todos</small>
    </div>
  )
}

export default TodoList