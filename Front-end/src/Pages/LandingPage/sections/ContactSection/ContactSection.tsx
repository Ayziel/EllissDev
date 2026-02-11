import { useState } from 'react'
import type { FormEvent } from 'react'
import Button from '@/components/Button/Button'
import { validateContactForm, sendEmail } from '@/logic/contactForm'
import type { ContactFormData } from '@/logic/contactForm'
import './ContactSection.scss'

interface SocialLink {
    href: string
    iconClass: string
}

const socialLinks: SocialLink[] = [
    { href: 'https://codepen.io/Ayziel', iconClass: 'fa-brands fa-codepen' },
    { href: 'https://www.linkedin.com/in/diego-matela-079875261/', iconClass: 'fa-brands fa-linkedin' },
    { href: 'https://www.facebook.com/profile.php?id=100089899753188', iconClass: 'fa-brands fa-facebook' },
    { href: 'https://twitter.com/EllissNitario', iconClass: 'fa-brands fa-twitter' },
]

function ContactSection() {
    const [formData, setFormData] = useState<ContactFormData>({
        name: '',
        email: '',
        subject: '',
        message: '',
    })

    const handleChange = (field: keyof ContactFormData) => (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }))
    }

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        const error = validateContactForm(formData)
        if (error) {
            alert(error)
            return
        }
        sendEmail(formData)
    }

    return (
        <div className="contact" id="contact">
            <div className="contact__content">
                <h6 className="element">&lt;h2&gt;</h6>
                <h2 className="title">
                    Contact me <span className="element">&lt;h2&gt;</span>
                </h2>
                <h6 className="element">&lt;p&gt;</h6>
                <p className="text">
                    I am actively seeking freelance opportunities, particularly ambitious
                    or large projects. I am open to any comments, questions, or other
                    requests. Please feel free to contact me through this form and for
                    faster response time you call or email me information are available
                    below. <span className="element">&lt;p&gt;</span>
                </p>

                <form onSubmit={handleSubmit} className="contact__form">
                    <div className="contact__form-top">
                        <input
                            className="contact__name"
                            type="text"
                            name="Name"
                            placeholder="Name"
                            required
                            value={formData.name}
                            onChange={handleChange('name')}
                        />
                        <input
                            className="contact__email"
                            type="email"
                            name="Email"
                            placeholder="Email"
                            required
                            value={formData.email}
                            onChange={handleChange('email')}
                        />
                    </div>
                    <div className="contact__form-bottom">
                        <input
                            className="contact__subject"
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            required
                            value={formData.subject}
                            onChange={handleChange('subject')}
                        />
                        <textarea
                            className="contact__message"
                            rows={12}
                            cols={50}
                            placeholder="Message"
                            required
                            value={formData.message}
                            onChange={handleChange('message')}
                        />
                    </div>
                    <div className="contact__button">
                        <Button variant="contact" type="submit">
                            SEND
                        </Button>
                    </div>
                </form>
            </div>

            <div className="contact__side">
                <div className="contact__info">
                    <i className="fa-solid fa-location-dot"></i>
                    <p>Tanay, Rizal</p>
                </div>
                <div className="contact__info">
                    <i className="fa-solid fa-phone"></i>
                    <p>09213882056</p>
                </div>
                <div className="contact__info">
                    <i className="fa-solid fa-envelope"></i>
                    <p>Diegoellissmatela@gmail.com</p>
                </div>

                <div className="contact__links">
                    {socialLinks.map((social) => (
                        <a
                            key={social.href}
                            className="contact__link"
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className={social.iconClass}></i>
                        </a>
                    ))}
                </div>
                <p className="contact__text">© ALL OF THE RIGHTS RESERVED</p>
            </div>
        </div>
    )
}

export default ContactSection
