import { useReveal } from '../hooks/useReveal';

export default function Sobre() {
  const textReveal = useReveal();
  const cardReveal = useReveal();

  return (
    <section className="section" id="sobre">
      <div className="container">
        <h2 className="section-title">Sobre mim</h2>
        <div className="about-grid">
          <div ref={textReveal.ref} className={`about-text ${textReveal.className}`}>
            <p>
              Sou um <strong>Desenvolvedor Full Stack</strong> apaixonado por transformar
              ideias em produtos reais. Gosto de entender o problema de ponta a ponta:
              do banco de dados à última animação na tela.
            </p>
            <p>
              Trabalho com foco em código limpo, performance e boas práticas. Estou
              sempre estudando algo novo e curtindo o processo de evoluir como
              profissional e como pessoa.
            </p>
            <ul className="about-list">
              <li>🚀 Foco em entregar valor, não só código</li>
              <li>🧩 Resolução de problemas e arquitetura de software</li>
              <li>🤝 Colaboração e comunicação clara em equipe</li>
              <li>📚 Aprendizado contínuo</li>
            </ul>
          </div>
          <div ref={cardReveal.ref} className={`about-card ${cardReveal.className}`}>
            <h3>Em resumo</h3>
            <ul className="info-list">
              <li><span>Nome</span> Lucas Amaral</li>
              <li><span>Função</span> Full Stack Developer</li>
              <li><span>Foco</span> Web Apps & APIs</li>
              <li><span>Localização</span> Brasil 🇧🇷</li>
              <li><span>Status</span> <em className="badge">Disponível</em></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
