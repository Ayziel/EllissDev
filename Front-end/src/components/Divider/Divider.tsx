import './Divider.scss'

function Divider() {
    return (
        <div className="divider">
            <ul className="divider__arrow-container">
                {Array.from({ length: 5 }).map((_, i) => (
                    <i key={i} className="fa-solid fa-caret-down divider__arrow"></i>
                ))}
            </ul>
        </div>
    )
}

export default Divider
