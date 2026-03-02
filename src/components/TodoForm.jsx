import { useState } from 'react';

export default function TodoForm({ onAdd }) {
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const title = text.trim();

        if (!title) return;

        onAdd(title);
        setText('');
    }

    return (
        <form className='todo-app__form' onSubmit={handleSubmit}>
            <input 
                className='todo-app__input'
                type="text" 
                name="todo"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add a task..."
                aria-label='Todo title'
            />

            <button
                type='submit'
                className='todo-app__button'
            >
                Add
            </button>
        </form>
    )
}