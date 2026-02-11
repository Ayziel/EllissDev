import './Button.scss'

interface ButtonProps {
    children: React.ReactNode
    onClick?: () => void
    variant?: 'default' | 'contact'
    type?: 'button' | 'submit'
}

function Button({ children, onClick, variant = 'default', type = 'button' }: ButtonProps) {
    const className = variant === 'contact' ? 'button button--contact' : 'button'

    return (
        <button className={className} onClick={onClick} type={type}>
            {children}
        </button>
    )
}

export default Button
