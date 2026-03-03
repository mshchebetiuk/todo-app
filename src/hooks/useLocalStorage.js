import { useState } from 'react';

export function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        return initialValue;
    });

    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : initialValue;
}