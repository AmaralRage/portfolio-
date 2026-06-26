import { useState } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DESTINO = 'amaralaragai31@gmail.com';

export default function Contato() {
  const [form, setForm] = useState({ nome: '', email: '', mensagem: '' });
  const [feedback, setFeedback] = useState({ text: '', type: '' });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const { nome, email, mensagem } = form;

    if (!nome.trim() || !email.trim() || !mensagem.trim()) {
      setFeedback({ text: 'Por favor, preencha todos os campos.', type: 'error' });
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setFeedback({ text: 'Digite um e-mail válido.', type: 'error' });
      return;
    }

    const assunto = encodeURIComponent(`Contato pelo site — ${nome}`);
    const corpo = encodeURIComponent(
      `Nome: ${nome}\nE-mail para resposta: ${email}\n\nMensagem:\n${mensagem}`
    );
    window.location.href = `mailto:${DESTINO}?subject=${assunto}&body=${corpo}`;

    setFeedback({ text: `Abrindo seu aplicativo de e-mail, ${nome}... 🚀`, type: 'success' });
  }

  return (
    <section className="section section-alt" id="contato">
      <div className="container contact">
        <h2 className="section-title">Vamos conversar?</h2>
        <p className="section-subtitle">Tem um projeto em mente ou só quer trocar uma ideia? Me chama!</p>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <input
              type="text"
              name="nome"
              placeholder="Seu nome"
              value={form.nome}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Seu e-mail"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <textarea
            name="mensagem"
            rows="5"
            placeholder="Sua mensagem..."
            value={form.mensagem}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn btn-primary">Enviar mensagem</button>
          <p className={`form-feedback${feedback.type ? ` ${feedback.type}` : ''}`}>
            {feedback.text}
          </p>
        </form>

        <div className="socials">
          <a href="https://github.com/AmaralRage" target="_blank" rel="noopener noreferrer" aria-label="GitHub">GitHub</a>
          <a href="https://www.linkedin.com/in/lucasamaralcruzaragao/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LinkedIn</a>
          <a href="https://www.instagram.com/amaralrage/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">Instagram</a>
        </div>
      </div>
    </section>
  );
}
