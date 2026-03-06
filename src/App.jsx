import { useMemo, useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Filters from './components/Filters';

const makeTodo = (title) => {
  return {
    id: crypto.randomUUID(),
    title, 
    completed: false,
    createdAt: Date.now(),
  }
}

export default function App() {
  const [todos, setTodos] = useLocalStorage('todos_v1', []);
  const [filter, setFilter] = useState('all');

  const addTodo = (title) => {
    setTodos(prev => [...prev, makeTodo(title)]);
  }

  const toggleTodo = (id) => {
    setTodos(prev => 
      prev.map(todo => (todo.id === id ? { ...todo, completed: !todo.completed} : todo))
    );
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }

  const editTodo = (id, title) => {
    setTodos(prev => prev.map(todo => (todo.id === id ? { ...todo, title } : todo)));
  }

  const clearCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  }

  const handleFiltered = useMemo(() => {
    if (filter === 'active') return todos.filter(todo => !todo.completed);
    if (filter === 'completed') return todos.filter(todo => todo.completed);
    
    return todos;
  }, [todos, filter]);

  const leftCount = useMemo(
    () => todos.filter(todo => !todo.completed).length,
    [todos],
  )

  return (
    <main className="todo-app">
      <div className="todo-app__card">
        <h1 className="todo-app__title">Todo App</h1>

        <TodoForm onAdd={addTodo} />

        <div className="todo-app__meta">
          <Filters filter={filter} setFilter={setFilter} />

          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span style={{ opacity: 0.8 }}>
              Left: <b>{leftCount}</b>
            </span>

            <button 
              type='button'
              className='todo-app__button--secondary'
              onClick={clearCompleted}
            >
              Clear completed
            </button>
          </div>
        </div>

        <TodoList 
          todos={handleFiltered}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      </div>
    </main>
  )
}
