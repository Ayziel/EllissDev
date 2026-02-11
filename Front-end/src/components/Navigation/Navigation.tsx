import { useState } from 'react'
import logo from '@/assets/images/Logo.png'
import { scrollToElement } from '@/utils/scrollTo'
import './Navigation.scss'

interface NavLink {
    label: string
    to: string
}

const links: NavLink[] = [
    { label: 'Home', to: 'home' },
    { label: 'About', to: 'about' },
    { label: 'Projects', to: 'project' },
    { label: 'Skills', to: 'skill' },
    { label: 'Contact', to: 'contact' },
]

interface SocialIcon {
    className: string
    href: string
}

const socials: SocialIcon[] = [
    { className: 'fa-brands fa-linkedin-in', href: 'https://www.linkedin.com/in/diego-matela-079875261/' },
    { className: 'fa-brands fa-github', href: 'https://github.com/Ayziel' },
    { className: 'fa-brands fa-facebook-f', href: 'https://www.facebook.com/profile.php?id=100089899753188' },
    { className: 'fa-brands fa-instagram', href: 'https://www.instagram.com/elliss_nitario/' },
]

function Navigation() {
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => {
        setIsOpen(!isOpen)
    }

    const handleNavClick = (id: string) => {
        scrollToElement(id)
        setIsOpen(false)
    }

    return (
        <>
            {/* Desktop Navigation */}
            <nav className="navigation">
                <div className="navigation__logo-container">
                    <img src={logo} alt="Logo" className="navigation__logo" />
                    <h1 className="navigation__title">Web Developer</h1>
                </div>

                <div className="navigation__text-list">
                    {links.map((link) => (
                        <div
                            key={link.label}
                            className="navigation__text"
                            onClick={() => handleNavClick(link.to)}
                        >
                            {link.label}
                        </div>
                    ))}
                </div>

                <div className="navigation__icon-list">
                    {socials.map((social) => (
                        <a
                            key={social.className}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className={`navigation__icon ${social.className}`}></i>
                        </a>
                    ))}
                </div>
            </nav>

            {/* Mobile Navigation */}
            <nav className="navigation-sp">
                <div
                    className={`navigation-sp__button ${isOpen ? 'active' : ''}`}
                    onClick={toggleMenu}
                >
                    <div className="navigation-sp__button-line-one"></div>
                    <div className="navigation-sp__button-line-two"></div>
                    <div className="navigation-sp__button-line-three"></div>
                </div>

                <div className={`navigation-sp__text-list ${isOpen ? 'open' : ''}`}>
                    {links.map((link) => (
                        <div
                            key={link.label}
                            className="navigation-sp__text"
                            onClick={() => handleNavClick(link.to)}
                        >
                            {link.label}
                        </div>
                    ))}
                </div>
            </nav>
        </>
    )
}

export default Navigation
