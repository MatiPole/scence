import "./App.css";
import heroImage from "./assets/img-hero.webp";
import iconWhatsapp from "./assets/icons/whatsapp.png";
import iconInstagram from "./assets/icons/instagram.png";
import iconGoogleMaps from "./assets/icons/googlemaps.png";

function App() {
  // TODO: Reemplazá estos links con los tuyos.
  const WHATSAPP_URL =
    import.meta.env.VITE_WHATSAPP_URL ??
    "https://api.whatsapp.com/send?phone=541130093062&text=Hola%20Scence!!%20Quiero%20hacer%20un%20pedido%2Fconsulta";
  const INSTAGRAM_URL =
    import.meta.env.VITE_INSTAGRAM_URL ??
    "https://www.instagram.com/artdelimpieza_scence";
  const MAPS_URL =
    import.meta.env.VITE_MAPS_URL ??
    "https://maps.app.goo.gl/WFJZGbrYPLg3baPv7";
  const REVIEW_URL =
    import.meta.env.VITE_REVIEW_URL ?? "https://g.page/r/CZTbbmuQSo6NEBM/review";
  const MAPS_EMBED_URL = import.meta.env.VITE_MAPS_EMBED_URL ?? "";
  const whatsappUrl = WHATSAPP_URL;

  return (
    <div className="page">
      <header className="header">
        <div className="container headerInner">
          <a className="brand" href="#inicio" aria-label="Ir al inicio">
            <img className="brandLogo" src="/logoscence.png" alt="Scence" />
          </a>

          <nav className="nav" aria-label="Navegación principal">
            <a href="#productos">Productos</a>
            <a href="#ubicacion">Ubicación</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <div className="headerCta">
            <a
              className="btn btnPrimary"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Pedidos por WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="container heroInner">
            <div className="heroCopy">
              <h1 className="heroTitle">
                Scence: tu tienda de limpieza, con{" "}
                <span>variedad</span> y <span>atención cercana</span>.
              </h1>
              <p className="heroLead">
                Artículos de limpieza para el día a día. Todo lo necesario para
                el cuidado del hogar: detergentes, jabones, lavandina,
                desinfectantes, perfuminas, escobas, mopas, baldes y mucho más.
              </p>

              <div className="heroActions">
                <a
                  className="btn btnPrimary"
                  href={whatsappUrl}
                  target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por WhatsApp
            </a>
                <a className="btn btnGhost" href="#productos">
                  Ver productos
                </a>
              </div>

              <div className="chips" aria-label="Beneficios">
                <span className="chip">Buenos precios</span>
                <span className="chip">Variedad</span>
                <span className="chip">Atención cercana</span>
              </div>
            </div>

            <div className="heroMedia" aria-hidden="true">
              <div className="heroCard">
                <img
                  className="heroImage"
                  src={heroImage}
                  alt="Productos de limpieza Scence: detergentes, lavandina, perfuminas y accesorios"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="productos" className="section">
          <div className="container">
            <div className="sectionHead">
              <h2 className="sectionTitle">Lo que vas a encontrar</h2>
              <p className="sectionLead">
                Elegí, consultá y llevate lo que necesitás sin complicaciones.
              </p>
            </div>

            <div className="grid">
              <article className="card">
                <div className="cardIcon" aria-hidden="true">
                  🧴
                </div>
                <h3 className="cardTitle">Detergentes y jabones</h3>
                <p className="cardText">
                  Para cocina, baño y ropa. Opciones para uso diario y para
                  limpieza profunda.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon" aria-hidden="true">
                  🧼
                </div>
                <h3 className="cardTitle">Lavandina y desinfectantes</h3>
                <p className="cardText">
                  Productos esenciales para mantener la casa limpia y
                  desinfectada.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon" aria-hidden="true">
                  🌿
                </div>
                <h3 className="cardTitle">Perfuminas</h3>
                <p className="cardText">
                  Aromatizantes y perfuminas para dejar ambientes y telas con un
                  buen perfume.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon" aria-hidden="true">
                  🧹
                </div>
                <h3 className="cardTitle">Accesorios</h3>
                <p className="cardText">
                  Escobas, secadores, mopas, baldes y todo lo que suma para
                  limpiar mejor.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="ubicacion" className="section">
          <div className="container">
            <div className="split">
              <div>
                <h2 className="sectionTitle">Ubicación y reseñas</h2>
                <p className="sectionLead">
                  Somos una tienda de productos de limpieza donde encontrarás
                  todo lo necesario para el cuidado del hogar.
                </p>
                <p className="bodyText">
                  Ofrecemos buenos precios, variedad y atención cercana, ideal
                  para abastecerte día a día sin complicaciones. Visitános para
                  conocer nuestra amplia variedad y llevarte los mejores
                  productos de limpieza para tu casa.
                </p>

                <div className="actionsRow">
                  <a
                    className="btn btnPrimary"
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Cómo llegar
                  </a>
                  <a
                    className="btn btnGhost"
                    href={REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Dejar reseña
                  </a>
                </div>
              </div>

              <aside className="mapCard" aria-label="Google Maps">
                <div className="mapPreview" aria-label="Vista previa del mapa">
                  {MAPS_EMBED_URL ? (
                    <iframe
                      className="mapIframe"
                      title="Mapa de Scence"
                      src={MAPS_EMBED_URL}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  ) : (
                    <div
                      className="mapFallback"
                      role="img"
                      aria-label="Mapa (no configurado)"
                    >
                      <div className="mapPin" aria-hidden="true" />
                      <div className="mapHint">
                        <p className="mapTitle">Mapa</p>
                        <p className="mapText">
                          Configurá <code>VITE_MAPS_EMBED_URL</code> para ver el
                          preview acá.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="mapActions">
                  <a
                    className="btn btnSmall"
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver en Maps
                  </a>
                  <a
                    className="btn btnSmall btnPrimary"
                    href={REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Escribir reseña
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="contacto" className="section">
          <div className="container">
            <div className="sectionHead">
              <h2 className="sectionTitle">Contacto</h2>
              <p className="sectionLead">
                ¿Querés armar un pedido o consultar disponibilidad? Escribinos y
                te respondemos.
              </p>
            </div>

            <div className="contactGrid">
              <a
                className="contactCard"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="contactIcon" aria-hidden="true">
                  <img
                    className="contactIconImg contactIconImgWhatsApp"
                    src={iconWhatsapp}
                    alt=""
                  />
                </div>
                <div>
                  <p className="contactTitle">WhatsApp</p>
                  <p className="contactText">Pedidos, consultas y precios</p>
                </div>
                <span className="contactArrow" aria-hidden="true">
                  →
                </span>
              </a>

              <a
                className="contactCard"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="contactIcon" aria-hidden="true">
                  <img className="contactIconImg" src={iconInstagram} alt="" />
                </div>
                <div>
                  <p className="contactTitle">Instagram</p>
                  <p className="contactText">Novedades, tips y productos</p>
                </div>
                <span className="contactArrow" aria-hidden="true">
                  →
                </span>
              </a>

              <a
                className="contactCard"
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="contactIcon" aria-hidden="true">
                  <img className="contactIconImg" src={iconGoogleMaps} alt="" />
                </div>
                <div>
                  <p className="contactTitle">Google Maps</p>
                  <p className="contactText">Ubicación y reseñas</p>
                </div>
                <span className="contactArrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footerInner">
          <div className="footerBrand">
            <img className="footerLogo" src="/logoscence.png" alt="Scence" />
            <p className="footerText">Artículos de limpieza</p>
          </div>
          <p className="footerCopy">
            © {new Date().getFullYear()} Scence. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
