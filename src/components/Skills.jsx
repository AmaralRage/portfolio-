import { useSkillFill } from '../hooks/useSkillFill';
import { useReveal } from '../hooks/useReveal';
import { skills } from '../data/content';

function SkillCard({ name, icon, level }) {
  const { ref, width } = useSkillFill(level);
  const reveal = useReveal(0.15);

  return (
    <div ref={reveal.ref} className={`skill-card ${reveal.className}`}>
      <div className="skill-head">
        <i className={`skill-icon ${icon}`} aria-hidden="true"></i>
        <span className="skill-name">{name}</span>
      </div>
      <div className="skill-bar">
        <div ref={ref} className="skill-fill" style={{ width: `${width}%` }} />
      </div>
      <span className="skill-level">{level}%</span>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <h2 className="section-title">Linguagens & Tecnologias</h2>
        <p className="section-subtitle">As ferramentas que uso no dia a dia</p>
        <div className="skills-grid" id="skillsGrid">
          {skills.map((skill) => (
            <SkillCard key={skill.name} {...skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
