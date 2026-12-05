import React from "react";
import "./styles.css";

const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/GmXGvyU6r1M2qhaRN5e28e?s=cl&p=i&iam=2";
const TELEGRAM_GROUP_URL = "https://t.me/promocoesjpzz";

// Preencha apenas com informações verificadas do grupo.
const PROOF = {
  members: "",
  screenshot: "",
  ownerName: "",
  ownerPhoto: "",
  ownerText: "",
};

// { store, name, image, price, oldPrice, url, checkedAt }
const OFFERS = [];

const STORES = [
  { name: "Mercado Livre", initials: "ML", theme: "mercado-livre" },
  { name: "Shopee", initials: "S", theme: "shopee" },
];

const STEPS = [
  ["Monitoramos as lojas", "Nosso robô acompanha promoções no Mercado Livre e na Shopee."],
  ["Publicamos as ofertas", "As oportunidades selecionadas chegam ao grupo do WhatsApp."],
  ["Você compra na loja", "Abra a oferta que interessar e finalize a compra no site da loja."],
];

const RULES = [
  ["Entrada gratuita", "Abra o convite pelo WhatsApp, sem formulário de cadastro."],
  ["Envios pelos administradores", "A conversa do grupo fica reservada às ofertas."],
  ["Publicações em intervalos", "Acompanhe as promoções uma de cada vez."],
  ["Saída a qualquer momento", "Você decide por quanto tempo quer receber as ofertas."],
];

function track(eventName) {
  try {
    if (window.fbq) {
      window.fbq("trackCustom", eventName);
      window.fbq("track", "Lead");
    }
    if (window.gtag) window.gtag("event", eventName);
    if (window.dataLayer) window.dataLayer.push({ event: eventName });
  } catch {
    // Um erro de rastreamento não impede a abertura do link.
  }
}

function WhatsAppLink({ eventName }) {
  return (
    <a className="whatsapp-link" href={WHATSAPP_GROUP_URL} onClick={() => track(eventName)}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7.1 20.5 3 21.6l1.1-4.1A9.4 9.4 0 1 1 7.1 20.5Z" />
        <path d="M9.2 7.7c-.5-.1-1.1.4-1.2 1.2-.2 2.3 3 5.7 5.4 6.5 1.2.4 2.4-.1 2.5-1.2l-2.5-1.2-.8 1a8.3 8.3 0 0 1-3.1-3.2l.8-.9-1.1-2.2Z" />
      </svg>
      Entrar no grupo do WhatsApp
    </a>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

export default function App() {
  const hasOwner = PROOF.ownerName && PROOF.ownerPhoto;

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">JPZ</span>
            JPZ Ofertas
          </div>
          <nav aria-label="Navegação principal">
            <a href="#como-funciona">Como funciona <span aria-hidden="true">↘</span></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title">Ofertas que valem <span>a pena.</span></h1>
              <p>
                Receba promoções do Mercado Livre e da Shopee direto no WhatsApp.
                Nosso robô monitora as lojas e compartilha as ofertas selecionadas no grupo.
              </p>
              <WhatsAppLink eventName="click_whatsapp" />
              <ul className="hero-details" aria-label="Informações sobre o grupo">
                <li><CheckIcon /> Grupo gratuito</li>
                <li><CheckIcon /> Sem cadastro</li>
              </ul>
            </div>

            {PROOF.screenshot ? (
              <img className="group-screenshot" src={PROOF.screenshot}
                alt="Captura de tela do grupo JPZ Ofertas no WhatsApp" />
            ) : (
              <aside className="stores" aria-labelledby="stores-title">
                <h2 id="stores-title">Lojas monitoradas</h2>
                <ul className="store-list">
                  {STORES.map(({ name, initials, theme }) => (
                    <li key={name} className="store">
                      <span className={`store-mark ${theme}`} aria-hidden="true">{initials}</span>
                      <strong>{name}</strong>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </section>

        <section id="como-funciona" className="section how" aria-labelledby="how-title">
          <div className="wrap">
            <h2 id="how-title">Como funciona</h2>
            <ol className="steps">
              {STEPS.map(([title, description], index) => (
                <li key={title} className="step">
                  <span className="step-number" aria-hidden="true">{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {OFFERS.length > 0 && (
          <section className="section" aria-labelledby="offers-title">
            <div className="wrap">
              <h2 id="offers-title">Exemplos de ofertas</h2>
              <div className="offers">
                {OFFERS.map((offer) => {
                  const Card = offer.url ? "a" : "div";
                  const link = offer.url ? { href: offer.url, target: "_blank", rel: "noreferrer" } : {};
                  return (
                    <Card key={offer.name} className="offer" {...link}>
                      {offer.image && <img src={offer.image} alt="" width="84" height="84" loading="lazy" />}
                      <div>
                        <small>{offer.store}</small>
                        <b>{offer.name}</b>
                        <div className="price">
                          <strong>{offer.price}</strong>
                          {offer.oldPrice && <s>{offer.oldPrice}</s>}
                        </div>
                        {offer.checkedAt && <small>Preço conferido em {offer.checkedAt}</small>}
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        <section className="section group" aria-labelledby="group-title">
          <div className="wrap group-inner">
            <h2 id="group-title">O que esperar do grupo</h2>
            <ul className="rules">
              {RULES.map(([title, description]) => (
                <li key={title}>
                  <span className="rule-icon"><CheckIcon /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ul>

            {(PROOF.members || hasOwner) && (
              <div className="proof">
                {hasOwner && (
                  <div className="owner">
                    <img src={PROOF.ownerPhoto} alt="" width="60" height="60" loading="lazy" />
                    <div>
                      <strong>{PROOF.ownerName}</strong>
                      {PROOF.ownerText && <p>{PROOF.ownerText}</p>}
                    </div>
                  </div>
                )}
                {PROOF.members && <p><strong>{PROOF.members}</strong> já participam do grupo.</p>}
              </div>
            )}
          </div>
        </section>

        <section className="wrap join" aria-labelledby="join-title">
          <div className="join-inner">
            <h2 id="join-title">Acompanhe as próximas ofertas.</h2>
            <div className="join-actions">
              <WhatsAppLink eventName="click_whatsapp_final" />
              <a className="telegram-link" href={TELEGRAM_GROUP_URL} target="_blank" rel="noreferrer"
                onClick={() => track("click_telegram")}>
                Acessar o canal do Telegram <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap site-footer">
        <p>© 2026 JPZ Ofertas</p>
        <p>
          Preços e disponibilidade podem mudar a qualquer momento.
          Mercado Livre e Shopee são marcas de seus respectivos proprietários.
        </p>
      </footer>
    </>
  );
}
