import { experiencias, WHATSAPP_URL } from '../data/site.js';

export default function Experiencias() {
  return (
    <section className="section section-dark" id="experiencias">
      <div className="wrap">
        <p className="kicker">Experiências</p>
        <h2>
          Escolha o seu <em>caminho</em>
        </h2>
        <p className="section-lead">
          Quatro jeitos de viver os Lençóis. Os roteiros, datas e valores são combinados direto no
          WhatsApp, de acordo com a época das lagoas e o tamanho do seu grupo.
        </p>
        <div className="cards">
          {experiencias.map((exp) => (
            <article className="card" key={exp.numero}>
              <img src={exp.imagem} alt={exp.alt} loading="lazy" />
              <div className="card-body">
                <span className="card-num">{exp.numero}</span>
                <h3>{exp.titulo}</h3>
                <p>{exp.texto}</p>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  {exp.cta} →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
