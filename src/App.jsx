import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Sobre from './components/Sobre.jsx';
import Experiencias from './components/Experiencias.jsx';
import MonteSuaVibe from './components/MonteSuaVibe.jsx';
import Galeria from './components/Galeria.jsx';
import Reservar from './components/Reservar.jsx';
import Faq from './components/Faq.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Experiencias />
        <MonteSuaVibe />
        <section className="banner">
          <img
            src="/images/por-do-sol-rio.webp"
            alt="Pôr do sol dourado sobre o Rio Preguiças, em Barreirinhas"
            loading="lazy"
          />
          <div className="banner-veil" />
          <div className="wrap banner-content">
            <p className="kicker">Barreirinhas · MA</p>
            <h2>
              Onde o rio encontra <em>o deserto de lagoas</em>
            </h2>
            <p>
              É daqui, às margens do Rio Preguiças, que partem as aventuras rumo aos Lençóis
              Maranhenses. Chegue, respire fundo e acelere.
            </p>
          </div>
        </section>
        <Galeria />
        <Reservar />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
