/**
 * Basic form validation and email link generation.
 * Replace with an actual API call (EmailJS, SendGrid, etc.) for production.
 */

export interface ContactFormData {
    name: string
    email: string
    subject: string
    message: string
}

export function validateContactForm(data: ContactFormData): string | null {
    if (!data.name.trim()) return 'Name is required.'
    if (!data.email.trim()) return 'Email is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return 'Invalid email format.'
    if (!data.subject.trim()) return 'Subject is required.'
    if (!data.message.trim()) return 'Message is required.'
    return null
}

export function sendEmail(data: ContactFormData): void {
    const mailtoLink = `mailto:Diegoellissmatela@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(
        `From: ${data.name} (${data.email})\n\n${data.message}`
    )}`
    window.open(mailtoLink)
}
