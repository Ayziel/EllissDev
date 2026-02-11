import { useEffect, useRef } from 'react'

/**
 * Custom hook that makes an element follow the cursor using the Web Animations API.
 * Mimics the original main.js blob-follow behavior.
 */
export function useBlobFollow() {
    const blobRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handlePointerMove = (event: PointerEvent) => {
            const blob = blobRef.current
            if (!blob) return

            const { clientX, clientY } = event

            blob.animate(
                {
                    left: `${clientX}px`,
                    top: `${clientY}px`,
                    opacity: '50%',
                    filter: 'blur(50px)',
                },
                { duration: 3000, fill: 'forwards' }
            )
        }

        document.body.addEventListener('pointermove', handlePointerMove)

        return () => {
            document.body.removeEventListener('pointermove', handlePointerMove)
        }
    }, [])

    return blobRef
}
