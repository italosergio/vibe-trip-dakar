import { useState } from 'react';
import { vibes, WHATSAPP_URL } from '../data/site.js';

export default function MonteSuaVibe() {
  const [ativa, setAtiva] = useState(vibes[0]);
  return (
    <section className="section vibe">
      <div className="wrap">
        <p className="kicker kicker-dark">Monte sua vibe</p>
        <h2>
          Qual é a sua <em>energia</em> hoje?
        </h2>
        <p className="section-lead">
          Toque no clima que você procura e a gente indica por onde começar.
        </p>
        <div className="vibe-chips" role="tablist" aria-label="Escolha o clima da experiência">
          {vibes.map((vibe) => (
            <button
              key={vibe.id}
              role="tab"
              aria-selected={ativa.id === vibe.id}
              className={ativa.id === vibe.id ? 'chip chip-on' : 'chip'}
              onClick={() => setAtiva(vibe)}
            >
              {vibe.rotulo}
            </button>
          ))}
        </div>
        <div className="vibe-result">
          <h3>{ativa.titulo}</h3>
          <p>{ativa.texto}</p>
          <a className="btn btn-whats btn-big" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            Quero essa vibe
          </a>
        </div>
      </div>
    </section>
  );
}
