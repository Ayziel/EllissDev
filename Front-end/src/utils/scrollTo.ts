/**
 * Smoothly scrolls to a DOM element by its ID.
 */
export function scrollToElement(elementId: string): void {
    const element = document.getElementById(elementId)
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
    }
}

/**
 * Scrolls to the bottom of the page.
 */
export function scrollToBottom(): void {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
}
