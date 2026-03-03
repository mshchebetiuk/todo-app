import { useState } from 'react';

export function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(initialValue);
    return [value, setValue];
}