import { useState, useEffect } from 'react';

export default function useDarkMode() {
    const [dark, setDark] = useState(() => {
        return localStorage.getItem('devlearn_dark') === 'true';
    });

    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark);
        localStorage.setItem('devlearn_dark', dark);
    }, [dark]);

    return [dark, () => setDark(d => !d)];
}