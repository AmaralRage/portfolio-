# Amaral · Portfólio (versão React)

Conversão do site original (HTML + CSS + JS puro) para **React + Vite**, mantendo
o mesmo visual, layout e comportamento (tema claro/escuro, efeito de digitação,
contadores animados, barras de skill, reveal ao rolar, menu mobile e formulário
de contato via mailto).

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (geralmente `http://localhost:5173`).

## Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
  components/   → cada seção do site (Navbar, Hero, Sobre, Skills, Projetos, Contato, Footer, BackToTop)
  hooks/        → lógica que antes estava no script.js (tema, digitação, contadores, reveal, skill bar)
  data/         → conteúdo (skills, projetos, palavras do efeito de digitação)
  index.css     → o mesmo styles.css original
public/
  perfil.png    → sua foto de perfil
```

## O que mudou em relação ao projeto original

- Cada `IntersectionObserver` do `script.js` virou um hook (`useReveal`, `useCountUp`, `useSkillFill`)
- O tema claro/escuro e o menu mobile agora são estado do React em vez de manipulação direta do DOM
- O array de skills e os cards de projeto agora vêm de `src/data/content.js`, fácil de editar sem tocar em JSX
- O CSS é exatamente o mesmo, só ajustei o caminho da imagem de fundo do avatar para a pasta `public`
