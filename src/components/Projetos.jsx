import { useReveal } from '../hooks/useReveal';
import { projects } from '../data/content';

function ProjectCard({ project }) {
  const reveal = useReveal(0.15);
  return (
    <article ref={reveal.ref} className={`project-card ${reveal.className}`}>
      <div className="project-thumb">{project.thumb}</div>
      <h3>{project.title}</h3>
      <p>{project.desc}</p>
      <div className="tags">
        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
    </article>
  );
}

export default function Projetos() {
  return (
    <section className="section" id="projetos">
      <div className="container">
        <h2 className="section-title">Projetos em destaque</h2>
        <p className="section-subtitle">Alguns trabalhos que representam meu jeito de construir</p>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
