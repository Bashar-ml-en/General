import { useEffect, useRef, useState } from 'react';
import { gallery } from '../data.js';
import Picture from './Picture.jsx';
import Recognition3D from './Recognition3D.jsx';
import { Close, Chevron } from './Icons.jsx';

export default function Recognition() {
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const item = index === null ? null : gallery[index];

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  const step = (n) => setIndex((i) => (i + n + gallery.length) % gallery.length);
  const onKey = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };
  const onClose = () => {
    setIndex(null);
    opener.current?.focus();
  };

  return (
    <section className="section" id="recognition" aria-labelledby="recognition-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="recognition-title">Recognition</h2>
        </header>
        <Recognition3D
          onOpen={(i) => {
            opener.current = document.querySelectorAll('.gallery-item')[i];
            setIndex(i);
          }}
        />
        <ul className="gallery">
          {gallery.map((g, i) => (
            <li key={g.src}>
              <button
                type="button"
                className="gallery-item"
                onClick={(e) => { opener.current = e.currentTarget; setIndex(i); }}
                aria-label={`Enlarge: ${g.title}`}
              >
                <Picture src={g.src} alt={g.alt} width={g.w} height={g.h} />
                <span className="gallery-title">{g.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog ref={dialog} className="lightbox" aria-label="Image viewer" onClose={onClose} onKeyDown={onKey}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {item && (
          <figure>
            <Picture src={item.src} alt={item.alt} width={item.w} height={item.h} eager />
            <figcaption>
              <span className="mono">{index + 1} / {gallery.length}</span> {item.caption}
            </figcaption>
          </figure>
        )}
        <button type="button" className="lb-btn lb-close" onClick={() => dialog.current.close()} aria-label="Close viewer"><Close /></button>
        <button type="button" className="lb-btn lb-prev" onClick={() => step(-1)} aria-label="Previous image"><Chevron dir="left" /></button>
        <button type="button" className="lb-btn lb-next" onClick={() => step(1)} aria-label="Next image"><Chevron dir="right" /></button>
      </dialog>
    </section>
  );
}
