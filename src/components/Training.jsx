import { socialScienceTraining, certificates } from '../data.js';
import { ArrowUpRight } from './Icons.jsx';

export default function Training() {
  return (
    <section className="section section-alt" id="training" aria-labelledby="training-title">
      <div className="wrap">
        <header className="section-head">
          <p className="kicker">Training</p>
          <h2 id="training-title">Social science training</h2>
          <p className="section-intro">Statements of participation from The Open University (OpenLearn, UK).</p>
        </header>
        <div className="training">
          {socialScienceTraining.map((c) => (
            <article key={c.title} className="training-card">
              <p className="mono">{c.code} · {c.date}</p>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <a className="link" href={c.pdf} target="_blank" rel="noopener">View statement (PDF)</a>
            </article>
          ))}
        </div>

        <details className="certs">
          <summary>
            Other certificates <span className="mono">({certificates.length})</span>
            <span className="certs-hint">analytics, HR and project management</span>
          </summary>
          <table>
            <caption className="sr-only">Other certificates with issuer, date and verification links</caption>
            <thead>
              <tr><th scope="col">Certificate</th><th scope="col">Issuer</th><th scope="col">Date</th><th scope="col"><span className="sr-only">Links</span></th></tr>
            </thead>
            <tbody>
              {certificates.map((c) => (
                <tr key={c.title}>
                  <th scope="row">{c.title}</th>
                  <td>{c.issuer}</td>
                  <td className="mono">{c.date}</td>
                  <td className="cert-links">
                    <a href={c.pdf} target="_blank" rel="noopener">PDF</a>
                    {c.verify && (
                      <a href={c.verify} target="_blank" rel="noopener noreferrer">Verify <ArrowUpRight /></a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </div>
    </section>
  );
}
