import { SkipLink } from './components/layout/SkipLink';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { SoftSkills } from './components/sections/SoftSkills';
import { Education } from './components/sections/Education';
import { Languages } from './components/sections/Languages';
import { Contact } from './components/sections/Contact';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';

export function App() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="contenido">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <SoftSkills />
        <Education />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
