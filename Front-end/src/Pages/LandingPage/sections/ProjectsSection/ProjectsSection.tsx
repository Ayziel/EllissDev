import type { Project } from '@/configs/projects'
import { projectsAbove, projectMobileSingle, projectsBelow } from '@/configs/projects'
import './ProjectsSection.scss'

function ProjectCard({ project }: { project: Project }) {
    const visibilityClass =
        project.visibility === 'pc' ? ' pc' : project.visibility === 'sp' ? ' sp' : ''

    return (
        <div className={`project__proj${visibilityClass}`}>
            <img src={project.image} className="project__image" alt={project.title} />
            <a
                className="project__backg"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
            >
                <h3 className="project__title">{project.title}</h3>
                <p className="project__text">{project.description}</p>
                <ul className="project__list">
                    {project.tags.map((tag) => (
                        <li key={tag} className="project__item">
                            {tag}
                        </li>
                    ))}
                </ul>
            </a>
        </div>
    )
}

function ProjectsSection() {
    return (
        <div className="project" id="project">
            <h6 className="element">&lt;h2&gt;</h6>
            <h2 className="title">
                Projects <span className="element">&lt;h2&gt;</span>
            </h2>
            <h6 className="element">&lt;p&gt;</h6>
            <p className="text">
                Please take a moment to review my portfolio. here's variety of websites
                and games that I have worked on.
                <span className="element">&lt;p&gt;</span>
            </p>

            {/* Desktop above row */}
            <div className="project__container project__container-above pc">
                {projectsAbove.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                ))}
            </div>

            {/* Mobile single card */}
            <ProjectCard project={projectMobileSingle} />

            {/* Below row */}
            <div className="project__container project__container-below">
                {projectsBelow.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                ))}
            </div>
        </div>
    )
}

export default ProjectsSection
