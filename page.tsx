
const highlights = [
  {
    eyebrow: "PRAIAS E EXPERIÊNCIAS",
    title: "Encontre seu canto no Guarujá",
    description:
      "Descubra praias incríveis e lugares especiais para sua viagem.",
    image: "/images/guaruja-enseada.jpg",
  },
  {
    eyebrow: "FÉRIAS EM FAMÍLIA",
    title: "Mais espaço para aproveitar",
    description:
      "Casas e apartamentos para reunir quem importa.",
    image: "/images/guaruja-pernambuco.jpg",
  },
  {
    eyebrow: "DIAS DE SOL",
    title: "Seu refúgio perto do mar",
    description:
      "Encontre uma estadia que tenha a sua cara.",
    image: "/images/guaruja-tombo.jpg",
  },
];

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />

        {/* CABEÇALHO */}
        <header className="site-header">
          <a className="brand" href="/">
            <span className="brand-mark">⌁</span>
            temporada<span className="brand-light">litoral</span>
          </a>

          <nav className="desktop-nav">
            <a href="#explorar">Explorar</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#anunciar">Proprietários</a>
          </nav>

          <a className="header-cta" href="#anunciar">
            Anuncie seu imóvel ↗
          </a>
        </header>

        {/* TEXTO PRINCIPAL */}
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow">
            GUARUJÁ · LITORAL DE SÃO PAULO
          </div>

          <h1>
            Seu próximo
            <br />
            <em>capítulo</em> é no mar.
          </h1>

          <p>
            Encontre um lugar especial para viver
            dias inesquecíveis no Guarujá.
          </p>

          <a className="hero-link" href="#explorar">
            Descubra o Guarujá ↓
          </a>
        </div>

        {/* BUSCADOR */}
        <div className="search-panel">
          <div className="search-field">
            <span>⌖</span>
            <div>
              <small>DESTINO</small>
              <strong>Guarujá, SP</strong>
            </div>
          </div>

          <div className="search-field">
            <span>▦</span>
            <div>
              <small>CHECK-IN</small>
              <strong>Adicionar data</strong>
            </div>
          </div>

          <div className="search-field">
            <span>▦</span>
            <div>
              <small>CHECK-OUT</small>
              <strong>Adicionar data</strong>
            </div>
          </div>

          <div className="search-field">
            <span>♙</span>
            <div>
              <small>HÓSPEDES</small>
              <strong>Quantas pessoas?</strong>
            </div>
          </div>

          <a className="search-button" href="#explorar">
            Explorar ↗
          </a>
        </div>

        <div className="hero-bottom-note">
          <span>01 / 03</span>
          <span>MAR, SOL E MOMENTOS QUE FICAM</span>
        </div>
      </section>

      {/* APRESENTAÇÃO */}
      <section className="intro-section" id="explorar">
        <div className="section-kicker">
          O LITORAL DO SEU JEITO ✳
        </div>

        <div className="intro-grid">
          <h2>
            Não é só sobre
            <br />
            onde ficar. É sobre
            <br />
            <em>como viver.</em>
          </h2>

          <div className="intro-copy">
            <p>
              Uma seleção de estadias no Guarujá para
              aproveitar cada momento: um fim de semana
              espontâneo, férias em família ou dias de
              descanso perto do mar.
            </p>

            <a className="text-link" href="#anunciar">
              Conheça a plataforma ↗
            </a>
          </div>
        </div>
      </section>

      {/* DESTAQUES */}
      <section className="discover-section">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              INSPIRAÇÃO PARA SUA VIAGEM
            </div>

            <h2>O Guarujá espera por você.</h2>
          </div>
        </div>

        <div className="feature-grid">
          {highlights.map((item, index) => (
            <article
              className={`feature-card ${
                index === 0 ? "feature-card-large" : ""
              }`}
              key={item.title}
            >
              <div
                className="feature-image"
                style={{
                  backgroundImage: `linear-gradient(180deg, transparent 35%, rgba(4, 35, 40, .72)), url('${item.image}')`,
                }}
              />

              <div className="feature-content">
                <span>{item.eyebrow}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span className="feature-number">
                0{index + 1}
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* ÁREA DOS PROPRIETÁRIOS */}
      <section className="owner-section" id="anunciar">
        <div className="owner-art">
          <div className="owner-art-circle">TL</div>
          <span>ANFITRIÕES DO GUARUJÁ</span>
        </div>

        <div className="owner-copy">
          <div className="section-kicker">
            TEM UM IMÓVEL NO GUARUJÁ?
          </div>

          <h2>
            Seu espaço pode
            <br />
            ser a próxima
            <br />
            <em>viagem de alguém.</em>
          </h2>

          <p>
            Apresente seu imóvel a pessoas que estão
            procurando viver o melhor do litoral.
          </p>

          <a
            className="dark-button"
            href="https://wa.me/?text=Olá!%20Quero%20anunciar%20meu%20imóvel%20no%20Temporada%20Litoral."
            target="_blank"
            rel="noreferrer"
          >
            Quero anunciar meu imóvel ↗
          </a>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="site-footer" id="como-funciona">
        <a className="brand footer-brand" href="/">
          <span className="brand-mark">⌁</span>
          temporada<span className="brand-light">litoral</span>
        </a>

        <p>O seu próximo capítulo começa no Guarujá.</p>

        <span>
          © {new Date().getFullYear()} Temporada Litoral.
        </span>
      </footer>
    </main>
  );
}
