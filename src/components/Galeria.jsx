import { useEffect, useState } from 'react';
import { galeria, INSTAGRAM_URL, INSTAGRAM_HANDLE } from '../data/site.js';

export default function Galeria() {
  const [indice, setIndice] = useState(null);

  useEffect(() => {
    if (indice === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setIndice(null);
      if (e.key === 'ArrowRight') setIndice((i) => (i + 1) % galeria.length);
      if (e.key === 'ArrowLeft') setIndice((i) => (i - 1 + galeria.length) % galeria.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [indice]);

  return (
    <section className="section" id="galeria">
      <div className="wrap">
        <p className="kicker kicker-dark">Galeria</p>
        <h2>
          O cenário <em>fala por si</em>
        </h2>
        <p className="section-lead">
          Toque numa foto para ampliar. E no Instagram{' '}
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            {INSTAGRAM_HANDLE}
          </a>{' '}
          você acompanha as saídas mais recentes.
        </p>
        <div className="galeria-grid">
          {galeria.map((foto, i) => (
            <button key={foto.src} className="galeria-item" onClick={() => setIndice(i)}>
              <img src={foto.src} alt={foto.alt} loading="lazy" />
              <span>{foto.legenda}</span>
            </button>
          ))}
        </div>
      </div>
      {indice !== null && (
        <div className="lightbox" role="dialog" aria-label="Foto ampliada" onClick={() => setIndice(null)}>
          <button className="lb-close" aria-label="Fechar">×</button>
          <button
            className="lb-nav lb-prev"
            aria-label="Foto anterior"
            onClick={(e) => {
              e.stopPropagation();
              setIndice((indice - 1 + galeria.length) % galeria.length);
            }}
          >
            ‹
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={galeria[indice].src} alt={galeria[indice].alt} />
            <figcaption>
              {galeria[indice].legenda} · {indice + 1}/{galeria.length}
            </figcaption>
          </figure>
          <button
            className="lb-nav lb-next"
            aria-label="Próxima foto"
            onClick={(e) => {
              e.stopPropagation();
              setIndice((indice + 1) % galeria.length);
            }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
