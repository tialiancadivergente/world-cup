"use client";

import Script from "next/script";

const premios = [
  {
    posicao: "3o",
    vendas: "7 vendas",
    titulo: "Kit Torcedor",
    descricao: "Album + itens exclusivos Divergente",
    imagem:
      "https://images.unsplash.com/photo-1494172961521-33799ddd43a5?auto=format&fit=crop&w=900&q=80",
    destaque: false,
  },
  {
    posicao: "1o",
    vendas: "13 vendas",
    titulo: "Par de ingressos",
    descricao: "Allianz Parque ou Experiencia de Copa em casa",
    imagem:
      "https://images.unsplash.com/photo-1522778526097-ce0a22ceb253?auto=format&fit=crop&w=900&q=80",
    destaque: true,
  },
  {
    posicao: "2o",
    vendas: "10 vendas",
    titulo: "Camiseta oficial",
    descricao: "da Selecao Brasileira",
    imagem:
      "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?auto=format&fit=crop&w=900&q=80",
    destaque: false,
  },
];

export default function Home() {
  const initBuzzleadWidget = () => {
    const buzzleadWindow = window as Window & {
      __wcBuzzleadInitialized?: boolean;
      inicializeWidget?: () => void;
      setEventsToOpenModal?: () => void;
      loadModalPlugin?: () => void;
    };

    if (buzzleadWindow.__wcBuzzleadInitialized) {
      return;
    }

    if (typeof buzzleadWindow.inicializeWidget === "function") {
      buzzleadWindow.inicializeWidget();
    }
    if (typeof buzzleadWindow.setEventsToOpenModal === "function") {
      buzzleadWindow.setEventsToOpenModal();
    }
    if (typeof buzzleadWindow.loadModalPlugin === "function") {
      buzzleadWindow.loadModalPlugin();
    }

    buzzleadWindow.__wcBuzzleadInitialized = true;
  };

  return (
    <>
      <main className="world-cup-page">
        <section className="wc-hero">
          <span className="wc-hero-badge">Programa de Indicacao 2026</span>
          <span className="wc-hero-ball" aria-hidden>
            🏆
          </span>

          <h1 className="wc-display wc-hero-title">
            Desafio da
            <span>Copa do Mundo</span>
          </h1>

          <p className="wc-hero-sub">
            O Brasil inteiro vai atras do hexa. O Agente Divergente vai atras
            do dele.
          </p>

          <div className="wc-hero-dates">
            <strong>20/04</strong>
            <span className="wc-sep" />
            <span>ate</span>
            <span className="wc-sep" />
            <strong>01/06/2026</strong>
          </div>

          <div id="buzzlead-root" className="wc-buzzlead-root" />
        </section>

        <div className="wc-divider" />

        <section className="wc-section">
          <div className="wc-container">
            <p className="wc-section-label">Como funciona</p>
            <h2 className="wc-display wc-section-title">
              Duas fases.
              <br />
              Um objetivo.
            </h2>

            <div className="wc-fases-grid">
              <article className="wc-fase-card">
                <div className="wc-fase-numero">1</div>
                <p className="wc-fase-tag">Fase 01</p>
                <h3>Classificacao</h3>
                <p className="wc-fase-periodo">20/04 - 20/05</p>

                <div className="wc-fase-regra">
                  Realize no minimo <strong>6 vendas</strong> via indicacao para
                  se classificar a fase final.
                </div>

                <ul className="wc-fase-recompensas">
                  <li>
                    <strong>R$ 600</strong> em bonus
                  </li>
                  <li>Pense Comigo com Jordao (coletivo)</li>
                  <li>Classificacao para a Fase Final</li>
                </ul>
              </article>

              <article className="wc-fase-card">
                <div className="wc-fase-numero">2</div>
                <p className="wc-fase-tag">Fase 02</p>
                <h3>Final</h3>
                <p className="wc-fase-periodo">21/05 - 01/06</p>

                <div className="wc-fase-regra">
                  Ranking por volume de vendas. Quem mais indicar, lidera. Quem
                  lidera, ganha.
                </div>

                <ul className="wc-fase-recompensas">
                  <li>
                    1o lugar:{" "}
                    <strong>R$ 2.500 OU ingresso para o Allianz Parque</strong>
                  </li>
                  <li>
                    2o lugar: <strong>Camiseta oficial da Selecao</strong>
                  </li>
                  <li>
                    3o lugar: <strong>Kit Torcedor Divergente</strong>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <div className="wc-divider" />

        <section className="wc-section wc-premios">
          <div className="wc-container">
            <p className="wc-section-label">Premiacao</p>
            <h2 className="wc-display wc-section-title">
              Os premios
              <br />
              falam por si.
            </h2>

            <div className="wc-premios-grid">
              {premios.map((premio) => (
                <article
                  key={premio.posicao}
                  className={`wc-premio-card ${premio.destaque ? "is-destaque" : ""}`}
                >
                  <div className="wc-premio-pos">{premio.posicao}</div>
                  <p className="wc-premio-meta">{premio.vendas}</p>

                  <div className="wc-premio-img-wrap">
                    <img
                      src={premio.imagem}
                      alt={premio.titulo}
                      className="wc-premio-img"
                    />
                  </div>

                  <p className="wc-premio-desc">
                    {premio.titulo}
                    <br />
                    {premio.descricao}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="wc-divider" />

        <section className="wc-cta">
          <div className="wc-container">
            <h2 className="wc-display wc-cta-title">
              O Brasil quer
              <br />
              <span>o hexa.</span>
              E voce?
            </h2>

            <p>
              A maioria vai assistir da arquibancada. Poucos vao entrar em
              campo. Esse e o seu momento.
            </p>

            <a href="#" className="wc-btn-primary">
              Entrar em campo agora
            </a>
          </div>
        </section>

        <div className="wc-linha-brasil" />

        <footer className="wc-footer">
          <strong>Alianca Divergente</strong> - Programa de Indicacao 2026
          <span>20/04 - 01/06/2026</span>
        </footer>
      </main>

      <Script id="wc-campaign-id" strategy="afterInteractive">
        {`window.campaignId = "VZRX";`}
      </Script>
      <Script
        src="https://static.buzzlead.com.br/widget.js"
        strategy="afterInteractive"
        onLoad={initBuzzleadWidget}
      />
    </>
  );
}