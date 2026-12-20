import { useState } from 'react';
import { WHATSAPP_URL } from '../data/site.js';

const links = [
  ['Sobre', '#sobre'],
  ['Experiências', '#experiencias'],
  ['Galeria', '#galeria'],
  ['Como reservar', '#reservar'],
  ['Dúvidas', '#duvidas'],
];

export default function Header() {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="header">
      <a className="brand" href="#topo" aria-label="Vibe Trip Dakar — início">
        <img className="brand-logo" src="/images/logo-vibetripdakar.webp" alt="Logo Vibe Trip Dakar" />
        <span className="brand-text">
          Vibe Trip <strong>Dakar</strong>
          <small>Barreirinhas · MA</small>
        </span>
      </a>
      <button
        className="menu-btn"
        aria-expanded={aberto}
        aria-label="Abrir menu"
        onClick={() => setAberto((v) => !v)}
      >
        Menu
      </button>
      <nav className={`nav ${aberto ? 'nav-open' : ''}`}>
        {links.map(([rotulo, href]) => (
          <a key={href} href={href} onClick={() => setAberto(false)}>
            {rotulo}
          </a>
        ))}
        <a className="btn btn-whats" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          Reservar no WhatsApp
        </a>
      </nav>
    </header>
  );
}
