import { useState } from 'react';
import { person, papers } from '../data.js';
import Portrait3D from './Portrait3D.jsx';
import Picture from './Picture.jsx';
import { ArrowRight, Download } from './Icons.jsx';

export default function Hero() {
  const flagship = papers.find((p) => p.featured);
  const [show3d, setShow3d] = useState(false);
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title">
            {person.role.split(' | ').map((part, i) =>
              i === 0 ? (
                <span key={part} className="title-main">{part}</span>
              ) : (
                <em key={part} className="title-sub">
                  <span className="sr-only">, </span>
                  {part}
                </em>
              ),
            )}
          </h1>
          <p className="lede">
            I’m <strong>{person.fullName}</strong>, a researcher studying how women-led NGOs and local civic
            institutions keep everyday life running in wartime Sudan: who gets water, whose records count, and where
            people turn for protection.
          </p>
          <div className="hero-actions">
            <a className="btn btn-ink" href={`#paper-${flagship.slug}`}>
              Read the flagship paper <ArrowRight />
            </a>
            <a className="btn btn-line" href={person.cv} download>
              <Download /> Download CV
            </a>
          </div>
          <p className="availability">
            <span className="dot" aria-hidden="true" /> Open to MA/PhD study and research roles in sociology,
            anthropology and humanitarian policy.
          </p>
        </div>
        <figure className="hero-figure">
          {show3d ? (
            <Portrait3D className="hero-3d" />
          ) : (
            <Picture
              src={person.portrait}
              alt="Portrait of Mahgoub Abdelrahim in a dark suit, standing beside a Sudanese flag banner on the AIU campus"
              width={960}
              height={1280}
              eager
            />
          )}
          <button type="button" className="view-toggle" aria-pressed={show3d} onClick={() => setShow3d((v) => !v)}>
            {show3d ? 'View photo' : 'View in 3D'}
          </button>
          <figcaption>
            {show3d ? 'Stylised 3D model (drag to turn)' : 'Albukhary International University, Malaysia'}
          </figcaption>
        </figure>
      </div>
      <div className="wrap">
        <aside className="cite-slip" aria-label="Flagship paper">
          <p className="cite-meta">
            {flagship.status} · {flagship.venue} · {flagship.year} · {flagship.role}
          </p>
          <p className="cite-title">
            <a href={`#paper-${flagship.slug}`}>{flagship.title}</a>
          </p>
          <p className="cite-doi">
            <a href={`https://doi.org/${flagship.doi}`} rel="noopener">
              doi.org/{flagship.doi}
            </a>
          </p>
        </aside>
      </div>
    </section>
  );
}
