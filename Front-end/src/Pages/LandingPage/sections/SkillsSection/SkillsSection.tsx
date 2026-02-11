import './SkillsSection.scss'

interface SkillBar {
    label: string
    className: string
}

const skills: SkillBar[] = [
    { label: 'CSS', className: 'skill__css' },
    { label: 'HTML', className: 'skill__html' },
    { label: 'JS', className: 'skill__js' },
    { label: 'SASS', className: 'skill__sass' },
    { label: 'REACT', className: 'skill__react' },
]

function SkillsSection() {
    return (
        <div className="skill" id="skill">
            <div className="skill__container">
                <div className="skill__content">
                    <h2 className="title">Skills &amp; Experience</h2>
                    <p className="text">
                        I began my career as a game developer in February 2019 and expanded
                        into web development in May 2021. I am well-organized, a problem
                        solver, highly independent and self-motivated, with a keen attention
                        to detail. I always conduct thorough research beforehand, and when
                        issues arise, I strive to find the most efficient solution and
                        ensure that I do not repeat the same mistakes.{' '}
                        <span className="element">&lt;p&gt;</span>
                    </p>
                    <div className="skill__resume-container">
                        <a
                            className="skill__resume"
                            href="https://drive.google.com/file/d/1sO5sjdd-iMqdbkJqjWTj-DImXwg1xbdH/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            &lt;Resume&gt;
                        </a>
                    </div>
                </div>
            </div>

            <div className="skill__bar">
                {skills.map((skill) => (
                    <div key={skill.label}>
                        <p className="skill__bar-text">{skill.label}</p>
                        <div className="skill__bar-container">
                            <div className={skill.className}></div>
                        </div>
                    </div>
                ))}

                <div className="skill__aside-container">
                    <div className="skill__aside">
                        <h6 className="skill__aside-title">My other platforms</h6>
                        <p className="skill__aside-text">
                            Bootstrap, github, Photoshop, Figma, Filmora, Rest-API
                        </p>
                    </div>
                    <div className="skill__aside">
                        <h6 className="skill__aside-title">Personal Skills</h6>
                        <p className="skill__aside-text">
                            Patience, Stress management, Interpersonal skills, self-motivation,
                            perseverance, Goal setting, Organization
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SkillsSection
