import { WHATSAPP_URL, WHATSAPP_NUMERO, INSTAGRAM_URL, INSTAGRAM_HANDLE } from '../data/site.js';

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
            WhatsApp {WHATSAPP_NUMERO}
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
      <a
        className="float-whats"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label={`Reservar no WhatsApp ${WHATSAPP_NUMERO}`}
        title={`WhatsApp ${WHATSAPP_NUMERO}`}
      >
        <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true">
          <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4.6 27l5.6-1.4c1.7 1 3.7 1.5 5.8 1.5 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.9 1 1-3.8-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.8C5.4 9.4 10.2 4.7 16 4.7S26.6 9.4 26.6 15 21.8 24.7 16 24.7zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.2 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/>
        </svg>
      </a>
    </footer>
  );
}
