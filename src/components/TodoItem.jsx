import { useState } from 'react';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState(todo.title);

    const save = () => {
        const title = draft.trim();
        if (!title) return;

        onEdit(todo.id, title);
        setIsEditing(false);
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') save();
        if (e.key === 'Escape') {
            setDraft(todo.title);
            setIsEditing(false);
        }
    }

    return (
        <div className={'todo-app__item' + (todo.completed ? ' todo-app__item-completed' : '')}>
            <input 
                type="checkbox" 
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
                aria-label='Toggle'    
            />

            <div className="todo-app__item-title">
                {isEditing ? (
                    <input 
                        type="text"
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={handleKeyDown}
                        autoFocus
                    />
                ) : (
                    todo.title
                )}
            </div>

            <div className="todo-app__item-actions">
                {isEditing ? (
                    <>
                        <button
                            type='button'
                            onClick={save}
                            className='todo-app__button'
                        >
                            Save
                        </button>

                        <button
                            type='button'
                            className='todo-app__button--secondary'
                            onClick={() => {
                                setDraft(todo.title);
                                setIsEditing(false);
                            }}
                        >
                            Cancel
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            type='button'
                            className='todo-app__button--secondary'
                            onClick={() => setIsEditing(true)}
                        >
                            Edit
                        </button>

                        <button
                            type='button'
                            className='todo-app__button--secondary'
                            onClick={() => onDelete(todo.id)}
                        >
                            Delete
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}