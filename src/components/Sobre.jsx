const pilares = [
  ['Adrenalina', 'A emoção de pilotar sobre a areia, no seu ritmo.'],
  ['Dunas & lagoas', 'O encontro da areia branca com a água azul-turquesa.'],
  ['Liberdade', 'Expedições para sair do roteiro comum e explorar.'],
  ['Natureza', 'Respeito ao parque e às comunidades do caminho.'],
];

export default function Sobre() {
  return (
    <section className="section" id="sobre">
      <div className="wrap sobre-grid">
        <figure className="sobre-foto">
          <img
            src="/images/dunas-lagoas-aereo.webp"
            alt="Vista aérea das dunas brancas e lagoas coloridas dos Lençóis Maranhenses"
            loading="lazy"
          />
          <figcaption>Mais que uma viagem, uma vibe!</figcaption>
        </figure>
        <div>
          <p className="kicker kicker-dark">A Vibe Trip Dakar</p>
          <h2>
            Nascida nas dunas, <em>feita pra acelerar</em>
          </h2>
          <p>
            De Barreirinhas, porta de entrada dos Lençóis Maranhenses, a Vibe Trip Dakar leva você
            para onde o asfalto termina: trilhas de areia, dunas gigantes e lagoas de água
            cristalina que só existem aqui.
          </p>
          <p>
            O espírito é Dakar — turbante contra o vento, poeira de areia e horizonte sem fim —
            com o cuidado de quem conhece cada curva do caminho.
          </p>
          <div className="pilares">
            {pilares.map(([titulo, texto]) => (
              <div className="pilar" key={titulo}>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
