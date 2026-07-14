
import { useNavigate } from 'react-router-dom'
import './Aboutus.css' // @ts-ignore

export default function Aboutus() {
  const navigate = useNavigate()




  return (
    <div className="thor-page aboutus">
      <header className="about-header">
      <nav className="thor-nav" aria-label="Principal">
        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/') }} className="thor-brand" aria-label="Thor Solutions inicio" style={{ cursor: 'pointer' }}>
          <span className="thor-brand-mark">TS</span>
          <span>Thor Solutions</span>
        </a>

        <div className="thor-nav-links">
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/#proceso') }} style={{ cursor: 'pointer' }}>Proceso</a>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/#planes') }} style={{ cursor: 'pointer' }}>Planes</a>
        </div>

        <a className="thor-nav-cta" href="https://wa.me/541141439557" target="_blank" rel="noopener">
          Cotizar
        </a>
      </nav>
    </header>

    <main>
      <section className="thor-section about-hero" aria-labelledby="about-title">
        <p className="thor-eyebrow">Qui&eacute;nes somos</p>
        <h1 id="about-title">Creamos presencia digital para negocios que quieren operar mejor.</h1>
        <p>
          Thor Solutions nace para acercar herramientas web claras, administrables y listas para vender
          a peque&ntilde;as y medianas empresas que necesitan una soluci&oacute;n propia, sin comisiones sobre sus ventas.
        </p>
      </section>

      <section className="thor-section founders-section" aria-labelledby="founders-title">
        <div className="thor-section-heading thor-centered">
          <p className="thor-eyebrow">Equipo</p>
          <h2 id="founders-title">Dos perfiles, una misma idea: hacer simple lo digital.</h2>
        </div>

        <div className="founders-grid">
          <article className="founder-card">
            <span className="founder-initials">IG</span>
            <div>
              <h3>Ivan Gamarra</h3>
              <span className="founder-role">Estrategia Comercial y Acompa&ntilde;amiento al Cliente</span>
              <p>
                Coordina la relaci&oacute;n con clientes, la comunicaci&oacute;n comercial y el proceso de acompa&ntilde;amiento
                desde la primera consulta hasta la puesta en marcha. Su experiencia en ventas, docencia y desarrollo
                front-end aporta claridad, criterio pr&aacute;ctico y una comunicaci&oacute;n orientada a que cada cliente entienda
                qu&eacute; se construye, por qu&eacute; se hace y c&oacute;mo puede aprovecharlo.
              </p>
            </div>
          </article>

          <article className="founder-card">
            <span className="founder-initials">JD</span>
            <div>
              <h3>Juan Manuel De la Rosa</h3>
              <span className="founder-role">Direcci&oacute;n T&eacute;cnica, Sistemas y Soporte</span>
              <p>
                Lidera la arquitectura t&eacute;cnica, el desarrollo de sistemas, backend, soporte e implementaciones
                operativas. Cuenta con experiencia desarrollando soluciones para empresas internacionales y se encarga
                de que cada proyecto tenga una base funcional, mantenible y preparada para acompa&ntilde;ar la operaci&oacute;n
                real del negocio.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="thor-section about-statement" aria-labelledby="about-statement-title">
        <div>
          <p className="thor-eyebrow">Nuestra forma de trabajar</p>
          <h2 id="about-statement-title">No vendemos una plantilla: armamos una base digital para operar.</h2>
        </div>
        <p>
          Escuchamos el negocio, ordenamos la informaci&oacute;n y construimos una presencia online que pueda
          publicarse, compartirse y mantenerse en el tiempo. Dominio, hosting, soporte y acompa&ntilde;amiento
          son parte del servicio porque una p&aacute;gina solo sirve si puede seguir funcionando despu&eacute;s del lanzamiento.
        </p>
      </section>
    </main>

    <footer className="thor-site-footer">
      <div className="thor-footer-brand">
        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/') }} className="thor-brand" aria-label="Thor Solutions inicio" style={{ cursor: 'pointer' }}>
          <span className="thor-brand-mark">TS</span>
          <span>Thor Solutions</span>
        </a>
      </div>

      <nav className="thor-footer-links" aria-label="Enlaces secundarios">
        <h2>Contacto</h2>
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=thorsolutions.services@gmail.com&su=Soporte%20ThorSolutions&body=Hola%20ThorSolutions,%20necesito%20soporte%20con%20mi%20sitio." target="_blank" rel="noopener">Soporte</a>
        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/aboutus') }} style={{ cursor: 'pointer' }}>Quiénes somos</a>
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=thorsolutions.services@gmail.com&su=Trabaja%20con%20nosotros&body=Hola%20ThorSolutions,%20me%20interesa%20trabajar%20con%20ustedes." target="_blank" rel="noopener">Trabaja con nosotros</a>
      </nav>
    </footer>
    </div>
  )
}
