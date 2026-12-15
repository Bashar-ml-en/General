import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Agenda from './components/Agenda.jsx';
import Publications from './components/Publications.jsx';
import Experience from './components/Experience.jsx';
import Training from './components/Training.jsx';
import Recognition from './components/Recognition.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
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
