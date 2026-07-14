import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Landing.css' // @ts-ignore

export default function Landing(): JSX.Element {
  const navigate = useNavigate()
  useEffect(() => {
    const futureLinks = Array.from(document.querySelectorAll('[data-future-link]')) as HTMLElement[]

    const onFutureClick = (event: Event) => {
      event.preventDefault()
      const link = event.currentTarget as HTMLElement
      link.classList.add('thor-is-pending')
      link.textContent = 'Proximamente'

      window.setTimeout(() => {
        link.classList.remove('thor-is-pending')
        link.textContent = 'Ver proyectos'
      }, 1800)
    }

    futureLinks.forEach((l) => l.addEventListener('click', onFutureClick))

    const revealItems = Array.from(document.querySelectorAll('.thor-process-list li, .thor-card')) as HTMLElement[]
    let observer: IntersectionObserver | null = null

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).classList.add('thor-is-visible')
              observer?.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.16 },
      )

      revealItems.forEach((item) => observer?.observe(item))
    } else {
      revealItems.forEach((item) => item.classList.add('thor-is-visible'))
    }

    const plansCarousel = document.querySelector('[data-plans-carousel]') as HTMLElement | null
    const planCards = plansCarousel ? Array.from(plansCarousel.querySelectorAll('.thor-card')) as HTMLElement[] : []
    const planDots = Array.from(document.querySelectorAll('[data-plan-dot]')) as HTMLElement[]
    const planPrevious = document.querySelector('[data-plan-prev]') as HTMLElement | null
    const planNext = document.querySelector('[data-plan-next]') as HTMLElement | null
    let activePlanIndex = 0

    const setActivePlan = (index: number) => {
      if (!planCards.length) return
      activePlanIndex = Math.max(0, Math.min(index, planCards.length - 1))
      planDots.forEach((dot, dotIndex) => dot.classList.toggle('thor-is-active', dotIndex === activePlanIndex))
    }

    const scrollToPlan = (index: number) => {
      if (!plansCarousel || !planCards.length) return
      setActivePlan(index)
      const card = planCards[activePlanIndex]
      const offset = card.offsetLeft - (plansCarousel.clientWidth - card.clientWidth) / 2
      plansCarousel.scrollTo({ left: offset, behavior: 'smooth' })
    }

    const onDotClick = (dot: HTMLElement) => () => {
      const idx = Number(dot.dataset.planDot)
      scrollToPlan(idx)
    }

    planDots.forEach((dot) => dot.addEventListener('click', onDotClick(dot)))
    planPrevious?.addEventListener('click', () => scrollToPlan(activePlanIndex - 1))
    planNext?.addEventListener('click', () => scrollToPlan(activePlanIndex + 1))

    const onCarouselScroll = () => {
      if (!plansCarousel || !planCards.length) return
      const carouselCenter = plansCarousel.scrollLeft + plansCarousel.clientWidth / 2
      const closestIndex = planCards.reduce((closest, card, index) => {
        const cardCenter = card.offsetLeft + card.clientWidth / 2
        const closestCenter = planCards[closest].offsetLeft + planCards[closest].clientWidth / 2
        return Math.abs(cardCenter - carouselCenter) < Math.abs(closestCenter - carouselCenter) ? index : closest
      }, 0)

      setActivePlan(closestIndex)
    }

    plansCarousel?.addEventListener('scroll', onCarouselScroll, { passive: true })

    return () => {
      futureLinks.forEach((l) => l.removeEventListener('click', onFutureClick))
      planDots.forEach((dot) => dot.removeEventListener('click', onDotClick(dot)))
      planPrevious?.removeEventListener('click', () => scrollToPlan(activePlanIndex - 1))
      planNext?.removeEventListener('click', () => scrollToPlan(activePlanIndex + 1))
      plansCarousel?.removeEventListener('scroll', onCarouselScroll)
      observer?.disconnect()
    }
  }, [])

  return (
    <div className="thor-page landing">
      <header className="thor-site-header">
        <nav className="thor-nav" aria-label="Principal">
          <a className="thor-brand" href="#" aria-label="Thor Solutions inicio">
            <span className="thor-brand-mark">TS</span>
            <span>Thor Solutions</span>
          </a>

          <div className="thor-nav-links">
            <a href="#proceso">Proceso</a>
            <a href="#planes">Planes</a>
          </div>

          <a className="thor-nav-cta" href="https://wa.me/541141439557" target="_blank" rel="noopener noreferrer">
            Cotizar
          </a>
        </nav>

        <section className="thor-hero" aria-labelledby="hero-title">
          <div className="thor-hero-copy">
            <p className="thor-eyebrow">Tu vidriera digital, lista para salir a vender</p>
            <h1 id="hero-title">Tu negocio online, claro y listo para recibir clientes.</h1>
            <p className="thor-hero-text">
              Creamos cat&aacute;logos y sitios propios para que muestres productos,
              recibas consultas y vendas sin depender de una plataforma prestada.
            </p>

            <div className="thor-hero-actions" aria-label="Acciones principales">
              <a href="#planes" className="thor-button thor-button-primary">Ver planes</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/commerce') }} className="thor-button thor-button-secondary">Probar Demo</a>
            </div>
          </div>

          <div className="thor-hero-showcase" aria-label="Vista previa de producto">
            <video autoPlay muted loop playsInline className="thor-hero-video" poster="assets/images/favicon.png">
              <source src="assets/media/TS.mp4" type="video/mp4" />
            </video>
          </div>
        </section>
      </header>

      <main>
        <section id="proceso" className="thor-section thor-process-section" aria-labelledby="process-title">
          <div className="thor-section-heading thor-centered">
            <p className="thor-eyebrow">Proceso</p>
            <h2 id="process-title">Lanzar tu cat&aacute;logo no tiene por qu&eacute; ser complicado.</h2>
            <p className="thor-section-lead">
              Te guiamos desde la idea hasta una p&aacute;gina lista para compartir,
              recibir consultas y empezar a vender mejor.
            </p>
          </div>

          <ol className="thor-process-list">
            <li>
              <span className="thor-process-step">01</span>
              <div className="thor-process-content">
                <h3>Entendemos tu negocio</h3>
                <p>Revisamos qu&eacute; vend&eacute;s, c&oacute;mo atend&eacute;s y qu&eacute; necesita ver tu cliente antes de consultar.</p>
              </div>
            </li>
            <li>
              <span className="thor-process-step">02</span>
              <div className="thor-process-content">
                <h3>Armamos tu cat&aacute;logo</h3>
                <p>Ordenamos productos, secciones, WhatsApp, dominio y presentaci&oacute;n visual.</p>
              </div>
            </li>
            <li>
              <span className="thor-process-step">03</span>
              <div className="thor-process-content">
                <h3>Preparamos la publicaci&oacute;n</h3>
                <p>Probamos la p&aacute;gina en celular, ajustamos detalles y conectamos los accesos necesarios.</p>
              </div>
            </li>
            <li>
              <span className="thor-process-step">04</span>
              <div className="thor-process-content">
                <h3>Sal&iacute;s a mostrarlo</h3>
                <p>Publicamos tu cat&aacute;logo y lo dejamos listo para compartir en redes, WhatsApp y campa&ntilde;as.</p>
              </div>
            </li>
          </ol>
        </section>

        <section id="planes" className="thor-section thor-pricing-section" aria-labelledby="plans-title">
          <div className="thor-section-heading thor-centered">
            <p className="thor-eyebrow">Planes estrat&eacute;gicos</p>
            <h2 id="plans-title">Eleg&iacute; el punto de partida para tu pr&oacute;xima versi&oacute;n digital.</h2>
            <p className="thor-plans-lead">
              Tu cat&aacute;logo propio, dominio y soporte incluidos. Sin comisiones sobre tus ventas.
            </p>
          </div>

          <div className="thor-plans-mobile-guide" aria-hidden="false">
            <span>Desliz&aacute; para ver m&aacute;s planes</span>
            <div className="thor-plans-dots" aria-label="Planes disponibles">
              <button type="button" className="thor-is-active" data-plan-dot="0" aria-label="Ver Plan Core"></button>
              <button type="button" data-plan-dot="1" aria-label="Ver Plan Estrat&eacute;gico"></button>
              <button type="button" data-plan-dot="2" aria-label="Ver Plan Enterprise"></button>
            </div>
          </div>

          <div className="thor-plans-grid" data-plans-carousel>
            <article className="thor-card">
              <h3>Plan Core</h3>
              <div className="thor-price">$40.000</div>
              <p className="thor-plan-summary">Para negocios que necesitan una vidriera digital propia, clara y lista para recibir consultas.</p>
              <ul>
                <li>Cat&aacute;logo online responsive</li>
                <li>WhatsApp comercial integrado</li>
                <li>Dominio personalizado incluido</li>
                <li>Hosting y soporte t&eacute;cnico incluidos</li>
                <li>Gesti&oacute;n aut&oacute;noma de productos</li>
                <li>0% comisi&oacute;n sobre ventas</li>
              </ul>
              <a
                href="https://wa.me/541141439557?text=Hola!%20Me%20interesa%20el%20Plan%20Core"
                target="_blank"
                rel="noopener noreferrer"
                className="thor-btn-plan"
              >
                Empezar ahora
              </a>
            </article>

            <article className="thor-card thor-card-featured">
              <span className="thor-badge">Recomendado</span>
              <h3>Estrat&eacute;gico</h3>
              <div className="thor-price">$100.000</div>
              <p className="thor-plan-summary">Para marcas que quieren lanzar con m&aacute;s presencia, mejor presentaci&oacute;n y una primera campa&ntilde;a de visibilidad.</p>
              <ul>
                <li>Cat&aacute;logo online con estructura comercial</li>
                <li>Preparaci&oacute;n visual de productos seleccionados</li>
                <li>Integraci&oacute;n con redes sociales</li>
                <li>M&eacute;tricas iniciales de uso y consultas</li>
                <li>Campa&ntilde;a de lanzamiento incluida</li>
                <li>Acompa&ntilde;amiento est&eacute;tico y comercial</li>
                <li>0% comisi&oacute;n sobre ventas</li>
              </ul>
              <a
                href="https://wa.me/541141439557?text=Hola!%20Quiero%20informaci%C3%B3n%20sobre%20el%20Plan%20Estrat%C3%A9gico"
                target="_blank"
                rel="noopener noreferrer"
                className="thor-btn-plan"
              >
                Contactar
              </a>
            </article>

            <article className="thor-card">
              <h3>Enterprise</h3>
              <div className="thor-price">Consultar</div>
              <p className="thor-plan-summary">Para operaciones que necesitan una soluci&oacute;n completa, integraciones y acompa&ntilde;amiento comercial continuo.</p>
              <ul>
                <li>Desarrollo adaptado a necesidades espec&iacute;ficas</li>
                <li>Integraciones con herramientas de gesti&oacute;n</li>
                <li>Estrategia visual y comercial personalizada</li>
                <li>Campa&ntilde;as y optimizaci&oacute;n continua</li>
                <li>Soporte prioritario</li>
                <li>M&eacute;tricas e informes de rendimiento</li>
                <li>0% comisi&oacute;n sobre ventas</li>
              </ul>
              <a
                href="https://wa.me/541125165819?text=Hola!%20Necesito%20un%20presupuesto%20personalizado"
                target="_blank"
                rel="noopener noreferrer"
                className="thor-btn-plan"
              >
                Hablar con un gu&iacute;a
              </a>
            </article>
          </div>

          <div className="thor-plans-mobile-actions" aria-label="Navegar planes">
            <button type="button" data-plan-prev aria-label="Plan anterior">&lsaquo;</button>
            <button type="button" data-plan-next aria-label="Plan siguiente">&rsaquo;</button>
          </div>
        </section>
      </main>


      <footer className="thor-site-footer">
        <div className="thor-footer-brand">
          <a className="thor-brand" href="#" aria-label="Thor Solutions inicio">
            <span className="thor-brand-mark">TS</span>
            <span>Thor Solutions</span>
          </a>
        </div>

        <nav className="thor-footer-links" aria-label="Enlaces secundarios">
          <h2>Contacto</h2>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=thorsolutions.services@gmail.com&su=Soporte%20ThorSolutions&body=Hola%20ThorSolutions,%20necesito%20soporte%20con%20mi%20sitio." target="_blank" rel="noopener noreferrer">Soporte</a>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/aboutus') }} style={{ cursor: 'pointer' }}>Quiénes somos</a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=thorsolutions.services@gmail.com&su=Trabaja%20con%20nosotros&body=Hola%20ThorSolutions,%20me%20interesa%20trabajar%20con%20ustedes." target="_blank" rel="noopener noreferrer">Trabaja con nosotros</a>
        </nav>
      </footer>
    </div>
  )
}
