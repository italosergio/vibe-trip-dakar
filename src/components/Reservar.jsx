import { passos, WHATSAPP_URL } from '../data/site.js';

export default function Reservar() {
  return (
    <section className="section section-dark" id="reservar">
      <div className="wrap">
        <p className="kicker">Como reservar</p>
        <h2>
          Três passos e <em>você acelera</em>
        </h2>
        <div className="passos">
          {passos.map((passo, i) => (
            <article className="passo" key={passo.titulo}>
              <span className="passo-num">{i + 1}</span>
              <h3>{passo.titulo}</h3>
              <p>{passo.texto}</p>
            </article>
          ))}
        </div>
        <div className="cta-final">
          <h3>Vem viver essa vibe</h3>
          <p>
            As lagoas mudam com a estação e as vagas são combinadas direto com a equipe. Garanta a
            sua data pelo WhatsApp.
          </p>
          <a className="btn btn-whats btn-big" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            Reservar agora →
          </a>
        </div>
      </div>
    </section>
  );
}
