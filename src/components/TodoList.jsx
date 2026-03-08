import TodoItem from './TodoItem';

export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
    if (todos.length === 0) {
        return <p style={{ marginTop: '12px', opacity: 0.7, textAlign: 'center' }}>No tasks yet.</p>
    }

    return (
        <div className='todo-app__list'>
            {todos.map(todo => (
                <TodoItem 
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </div>
    )
}