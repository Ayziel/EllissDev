import { useGlitchHover } from '@/hooks/useGlitchHover'
import Button from '@/components/Button/Button'
import { scrollToBottom } from '@/utils/scrollTo'
import './HeroSection.scss'

function HeroSection() {
    const { onMouseEnter, onMouseLeave } = useGlitchHover()

    return (
        <div className="mv" id="home">
            <div>
                <div className="mv__element-container">
                    <h6 className="element">&lt;html&gt;</h6>
                    <h6 className="element">&emsp;&lt;body&gt;</h6>
                </div>
                <div className="mv__title-container">
                    <h6 className="element">&lt;h1&gt;</h6>
                    <h1
                        className="mv__title"
                        onMouseEnter={onMouseEnter}
                        onMouseLeave={onMouseLeave}
                    >
                        Hi,
                    </h1>
                    <br />
                    <h1
                        className="mv__title"
                        onMouseEnter={onMouseEnter}
                        onMouseLeave={onMouseLeave}
                    >
                        I'm <span className="glitch">Elliss,</span>
                    </h1>
                    <br />
                    <h1
                        className="mv__title"
                        onMouseEnter={onMouseEnter}
                        onMouseLeave={onMouseLeave}
                    >
                        at your service!<span className="element">&lt;h1&gt;</span>
                    </h1>
                </div>
                <div className="mv__text-container">
                    <h6 className="element">&lt;p&gt;</h6>
                    <p className="mv__text">
                        " the best way to predict the web is to built it "{' '}
                        <span className="element">&lt;p&gt;</span>
                    </p>
                </div>
                <Button onClick={scrollToBottom}>CONTACT ME</Button>
            </div>
        </div>
    )
}

export default HeroSection
