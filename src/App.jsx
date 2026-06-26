import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sobre from './components/Sobre';
import Skills from './components/Skills';
import Projetos from './components/Projetos';
import Contato from './components/Contato';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <Sobre />
      <Skills />
      <Projetos />
      <Contato />
      <Footer />
      <BackToTop />
    </>
  );
}
