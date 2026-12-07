import { useCallback, useEffect, useState } from 'react';

/**
 * Autoavanço de abas. Avança a cada `intervalMs` enquanto `paused` for falso.
 * Uma seleção manual interrompe o autoavanço de forma definitiva.
 */
export function useStepper(
    count: number,
    intervalMs: number | ((index: number) => number),
    paused: boolean
) {
    const [active, setActive] = useState(0);
    const [manual, setManual] = useState(false);

    useEffect(() => {
        if (paused || manual) return;
        const ms = typeof intervalMs === 'function' ? intervalMs(active) : intervalMs;
        const id = window.setTimeout(() => setActive((i) => (i + 1) % count), ms);
        return () => window.clearTimeout(id);
    }, [active, paused, manual, count, intervalMs]);

    const select = useCallback((i: number) => {
        setManual(true);
        setActive(i);
    }, []);

    return { active, select, manual };
}

