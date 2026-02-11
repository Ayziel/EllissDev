import { useCallback } from 'react'

/**
 * Custom hook that provides mouse event handlers for the glitch text effect.
 * Adds/removes the 'glitch' CSS class on hover.
 */
export function useGlitchHover() {
    const onMouseEnter = useCallback((e: React.MouseEvent<HTMLElement>) => {
        e.currentTarget.classList.add('glitch')
    }, [])

    const onMouseLeave = useCallback((e: React.MouseEvent<HTMLElement>) => {
        e.currentTarget.classList.remove('glitch')
    }, [])

    return { onMouseEnter, onMouseLeave }
}
