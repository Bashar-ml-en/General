import { agenda, positionality, education } from '../data.js';

export default function Agenda() {
  return (
    <section className="section" id="agenda" aria-labelledby="agenda-title">
      <div className="wrap">
        <header className="section-head">
          <p className="kicker">Research agenda</p>
          <h2 id="agenda-title">Three questions I keep returning to</h2>
        </header>
        <ol className="agenda">
          {agenda.map((a) => (
            <li key={a.n}>
              <span className="agenda-n" aria-hidden="true">{a.n}</span>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
              <a className="link" href={a.link.href}>{a.link.label}</a>
            </li>
          ))}
        </ol>

        <div className="split">
          <article className="note">
            <h3>Positionality &amp; ethics</h3>
            <p>{positionality}</p>
          </article>
          <article className="note">
            <h3>From organisations to society</h3>
            <p>
              My degree is in business administration (HRM), and it trained me to read institutions through their
              paperwork: rosters, ledgers, eligibility rules. Moving into sociology and anthropology, I turn the same
              attention to the documents that hold communities together when the state cannot. Formal training in the
              philosophy and practice of social science through The Open University supports that shift.
            </p>
            <p className="edu">
              <strong>{education.degree}</strong>
              <br />
              {education.school} · {education.when}
              <br />
              {education.notes[0]}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
