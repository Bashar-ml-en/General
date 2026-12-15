import { person } from '../data.js';
import { ArrowUpRight, Download } from './Icons.jsx';

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <p className="kicker">Contact</p>
          <h2 id="contact-title">Supervision, fellowships, collaboration</h2>
          <p className="section-intro">
            I welcome conversations about graduate study in sociology and anthropology, research on Sudan and the
            Horn of Africa, and humanitarian or policy research roles.
          </p>
        </div>
        <ul className="contact-list">
          <li>
            <span className="mono">Email</span>
            <a href={`mailto:${person.email}`}>{person.email}</a>
          </li>
          <li>
            <span className="mono">LinkedIn</span>
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
              mahgoub-abdelrahim <ArrowUpRight />
            </a>
          </li>
          <li>
            <span className="mono">Based in</span>
            <span>{person.location}</span>
          </li>
          <li>
            <a className="btn btn-paper" href={person.cv} download><Download /> Download full CV (PDF)</a>
          </li>
        </ul>
      </div>
      <footer className="wrap footer">
        <p>© 2026 {person.fullName}</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}
