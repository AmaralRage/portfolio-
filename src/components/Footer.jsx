export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <p>© {year} Lucas Amaral · Desenvolvedor Full Stack. Feito com React.</p>
      </div>
    </footer>
  );
}
