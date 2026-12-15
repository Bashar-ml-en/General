import { experience, skills } from '../data.js';

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <header className="section-head">
          <p className="kicker">Practice</p>
          <h2 id="experience-title">Experience</h2>
        </header>
        <div className="exp-grid">
          {experience.map((g) => (
            <div key={g.group}>
              <h3 className="exp-group">{g.group}</h3>
              <ol className="timeline">
                {g.items.map((it) => (
                  <li key={it.title + it.org}>
                    <p className="mono when">{it.when} · {it.where}</p>
                    <h4>{it.title}</h4>
                    <p className="org">{it.org}</p>
                    <p>{it.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <div className="skills">
          {skills.map((s) => (
            <div key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
