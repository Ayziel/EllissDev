import './AboutSection.scss'

const PANEL_COUNT = 24

function AboutSection() {
    return (
        <div className="about" id="about">
            <div className="about__content">
                <h6 className="element">&lt;h2&gt;</h6>
                <h2 className="title">
                    Me, Myself, &amp; I <span className="element">&lt;h2&gt;</span>
                </h2>
                <h6 className="element">&lt;p&gt;</h6>
                <p className="text">
                    I am deeply passionate about designing user interfaces and creating
                    engaging games that provide dynamic experiences for users. I am
                    dedicated to constantly improving my skills and knowledge in these
                    areas. Although I am currently uncertain about whether to pursue a
                    career in web or game development, I am confident that I will
                    ultimately choose the field that I am most devoted to and apply for
                    relevant job opportunities. In addition to my interests in technology,
                    I also enjoy traveling, playing video games, watching movies,
                    photography, and collaborating with others on creative projects.{' '}
                    <span className="element">&lt;p&gt;</span>
                </p>
            </div>
            <div className="about__animation">
                <div className="about__scene">
                    <div className="about__banner">
                        {Array.from({ length: PANEL_COUNT }).map((_, i) => (
                            <div key={i} className="about__panel"></div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AboutSection
