import { useTypedEffect } from '../hooks/useTypedEffect';
import { useCountUp } from '../hooks/useCountUp';
import { typedWords } from '../data/content';

function Stat({ value, label }) {
  const { ref, count } = useCountUp(value);
  return (
    <div className="stat">
      <strong ref={ref}>{count}+</strong>
      <span>{label}</span>
    </div>
  );
}

export default function Hero() {
  const typed = useTypedEffect(typedWords);

  return (
    <section className="hero" id="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="hero-greeting">Olá, eu sou</p>
          <h1 className="hero-name">Lucas Amaral</h1>
          <h2 className="hero-role">
            Desenvolvedor <span className="accent">{typed}</span>
          </h2>
          <p className="hero-desc">
            Construo aplicações web do back-end ao front-end — APIs robustas,
            interfaces fluidas e experiências que as pessoas adoram usar.
          </p>
          <div className="hero-cta">
            <a href="#contato" className="btn btn-primary">Fale comigo</a>
            <a href="#projetos" className="btn btn-ghost">Ver projetos</a>
          </div>
          <div className="hero-stats">
            <Stat value={4} label="Anos de experiência" />
            <Stat value={40} label="Projetos entregues" />
            <Stat value={11} label="Tecnologias" />
          </div>
        </div>
        <div className="hero-avatar">
          <div className="avatar-ring">
            <div className="avatar">
              <img src="/perfil.png" alt="Foto de Amaral" className="avatar-img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
