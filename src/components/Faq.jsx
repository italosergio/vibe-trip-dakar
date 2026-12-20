import { perguntas } from '../data/site.js';

export default function Faq() {
  return (
    <section className="section" id="duvidas">
      <div className="wrap">
        <p className="kicker kicker-dark">Dúvidas frequentes</p>
        <h2>
          Antes de <em>acelerar</em>
        </h2>
        <div className="faq">
          {perguntas.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
