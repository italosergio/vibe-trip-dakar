import { WHATSAPP_URL, INSTAGRAM_URL, INSTAGRAM_HANDLE } from '../data/site.js';

export default function Hero() {
  return (
    <section className="hero" id="topo">
      <img
        className="hero-img"
        src="/images/hero-quadriciclos-dunas.webp"
        alt="Quadriciclos atravessando as dunas dos Lençóis Maranhenses entre lagoas, sob céu azul com nuvens"
      />
      <div className="hero-veil" />
      <div className="hero-content">
        <p className="kicker">Barreirinhas · Lençóis Maranhenses</p>
        <h1>
          Aventuras que vão <em>além do caminho</em>
        </h1>
        <p className="hero-sub">Quadriciclos • Trilhas • Dunas • Expedições</p>
        <p className="hero-text">
          Adrenalina, liberdade &amp; natureza no cenário mais surreal do Brasil. Mais que uma
          viagem, uma vibe!
        </p>
        <div className="hero-ctas">
          <a className="btn btn-whats btn-big" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            Chamar no WhatsApp
          </a>
          <a className="btn btn-ghost btn-big" href="#experiencias">
            Ver experiências
          </a>
        </div>
        <p className="hero-meta">
          Barreirinhas — MA, Brasil · Adrenalina, liberdade &amp; natureza ·{' '}
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            {INSTAGRAM_HANDLE}
          </a>
        </p>
      </div>
    </section>
  );
}
