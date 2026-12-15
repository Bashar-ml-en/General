import { useState } from 'react';
import { papers, topics, apaCitation, bibtex } from '../data.js';
import { ArrowUpRight, FileText, Check } from './Icons.jsx';

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const t = document.createElement('textarea');
    t.value = text;
    t.setAttribute('readonly', '');
    t.style.position = 'absolute';
    t.style.left = '-9999px';
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  }
}

function Authors({ list }) {
  return list.map((a, i) => (
    <span key={a}>
      {a.startsWith('Mahgoub') ? <strong>{a}</strong> : a}
      {i < list.length - 1 ? ', ' : ''}
    </span>
  ));
}

function Paper({ p }) {
  const [copied, setCopied] = useState('');
  const doCopy = async (kind) => {
    const ok = await copy(kind === 'APA' ? apaCitation(p) : bibtex(p));
    setCopied(ok ? kind : '');
    setTimeout(() => setCopied(''), 2200);
  };
  return (
    <article className={`paper${p.featured ? ' paper-featured' : ''}`} id={`paper-${p.slug}`}>
      <div className="paper-head">
      <div className="paper-meta">
        <span className={`badge badge-${p.topic}`}>{p.status}</span>
        <span className="mono">{p.year}</span>
        <span className="mono">{p.role}</span>
      </div>
      <h3>
        <a href={`/papers/${p.slug}/`}>{p.title}</a>
      </h3>
      <p className="paper-authors"><Authors list={p.authors} /></p>
      <p className="paper-venue">{p.venue}</p>
      </div>
      <div className="paper-body">
      <p className="paper-summary">{p.summary}</p>
      <ul className="tags" aria-label="Keywords">
        {p.keywords.map((k) => <li key={k}>{k}</li>)}
      </ul>
      <div className="paper-actions">
        <a className="btn btn-ink btn-sm" href={p.pdf} target="_blank" rel="noopener">
          <FileText /> PDF · {p.pages} pp
        </a>
        <a className="btn btn-line btn-sm mono" href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer">
          doi:{p.doi} <ArrowUpRight />
        </a>
        <button className="btn btn-ghost btn-sm" type="button" onClick={() => doCopy('APA')}>
          {copied === 'APA' ? <><Check /> Copied</> : 'Cite (APA)'}
        </button>
        <button className="btn btn-ghost btn-sm" type="button" onClick={() => doCopy('BibTeX')}>
          {copied === 'BibTeX' ? <><Check /> Copied</> : 'BibTeX'}
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? `${copied} citation copied to clipboard` : ''}
        </span>
      </div>
      </div>
    </article>
  );
}

export default function Publications() {
  const [topic, setTopic] = useState('all');
  const shown = papers.filter((p) => topic === 'all' || p.topic === topic);
  return (
    <section className="section section-alt" id="research" aria-labelledby="research-title">
      <div className="wrap">
        <header className="section-head">
          <p className="kicker">Publications &amp; preprints</p>
          <h2 id="research-title">Research</h2>
          <p className="section-intro">
            Each entry shows its status as published. Working papers, preprints and repository reports are labelled
            as such and listed apart from peer-reviewed work.
          </p>
        </header>
        <div className="filters" role="group" aria-label="Filter papers by theme">
          {topics.map((t) => {
            const n = t.id === 'all' ? papers.length : papers.filter((p) => p.topic === t.id).length;
            return (
              <button
                key={t.id}
                type="button"
                className="chip"
                aria-pressed={topic === t.id}
                onClick={() => setTopic(t.id)}
              >
                {t.label} <span className="mono">{n}</span>
              </button>
            );
          })}
        </div>
        <div className="papers">
          {shown.map((p) => <Paper key={p.slug} p={p} />)}
        </div>
      </div>
    </section>
  );
}
