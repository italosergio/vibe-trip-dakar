import { WHATSAPP_URL, INSTAGRAM_URL, INSTAGRAM_HANDLE } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img className="footer-logo" src="/images/logo-vibetripdakar-wide.webp" alt="Logo Vibe Trip Dakar" />
          <p className="brand-text brand-footer">
            Vibe Trip <strong>Dakar</strong>
            <small>Barreirinhas · MA</small>
          </p>
          <p>
            Aventuras que vão além do caminho. Quadriciclos, trilhas, dunas e expedições nos
            Lençóis Maranhenses.
          </p>
        </div>
        <div>
          <h3>Experiências</h3>
          <a href="#experiencias">Quadriciclos</a>
          <a href="#experiencias">Trilhas</a>
          <a href="#experiencias">Dunas &amp; lagoas</a>
          <a href="#experiencias">Expedições</a>
        </div>
        <div>
          <h3>Contato</h3>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            WhatsApp — reservar
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Instagram {INSTAGRAM_HANDLE}
          </a>
          <a href="#duvidas">Dúvidas frequentes</a>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© Vibe Trip Dakar — Barreirinhas, Maranhão, Brasil</p>
        <p>Adrenalina, liberdade &amp; natureza</p>
      </div>
      <a className="float-whats" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
        Reservar no WhatsApp
      </a>
    </footer>
  );
}
