import { useEffect, useState } from 'react';
import { person } from '../data.js';
import { Download } from './Icons.jsx';

const links = [
  ['agenda', 'Agenda'],
  ['research', 'Research'],
  ['experience', 'Experience'],
  ['training', 'Training'],
  ['recognition', 'Recognition'],
  ['contact', 'Contact'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a className="brand" href="#top" aria-label={`${person.shortName}, back to top`}>
          <span className="brand-mark" aria-hidden="true">MA</span>
          <span className="brand-name">{person.shortName}</span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="primary-nav" className={`nav-links${open ? ' is-open' : ''}`} aria-label="Primary">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="btn btn-ink btn-sm" href={person.cv} download>
            <Download /> CV
          </a>
        </nav>
      </div>
    </header>
  );
}
