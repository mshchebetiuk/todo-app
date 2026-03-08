export default function Filters({ filter, setFilter }) {
    const items = [
        { id: 'all', label: 'All' },
        { id: 'active', label: 'Active' },
        { id: 'completed', label: 'Completed' },
    ];

    return (
        <div className="todo-app__filters" role="tablist" aria-label="Filters">
            {items.map(item => (
                <button
                    key={item.id}
                    type="button"
                    className={"todo-app__filter" + (filter === item.id ? "todo-app__filter--active" : '')}
                    role="tab"
                    onClick={() => setFilter(item.id)}
                >
                    {item.label}
                </button>
            ))}
        </div>
    )
}