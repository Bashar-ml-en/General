import { useEffect } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Agenda from './components/Agenda.jsx';
import Publications from './components/Publications.jsx';
import Experience from './components/Experience.jsx';
import Training from './components/Training.jsx';
import Recognition from './components/Recognition.jsx';
import Contact from './components/Contact.jsx';
import OrbitField from './components/OrbitField.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';

export default function App() {
  // Mirror highlight follows the pointer (fine pointers only, never with reduced motion).
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    let raf = 0;
    const move = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        root.style.setProperty('--mx', `${(e.clientX / innerWidth) * 100}%`);
        root.style.setProperty('--my', `${(e.clientY / innerHeight) * 100}%`);
      });
    };
    addEventListener('pointermove', move, { passive: true });
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <OrbitField />
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <Agenda />
        <Publications />
        <Experience />
        <Training />
        <Recognition />
        <Contact />
      </main>
    </>
  );
}
