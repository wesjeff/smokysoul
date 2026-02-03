import './Hero.css'

export default function Hero() {
  const scrollToMenu = (e) => {
    e.preventDefault()
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">
      {/* decorative peach circle */}
      <div className="hero__circle" aria-hidden="true" />

      <div className="hero__content">
        <h1 className="hero__heading">SMOKY SOUL<br/>PIZZA</h1>
        <p className="hero__tagline">Live-fire pizza with real soul.</p>
        <a href="#menu" className="hero__cta" onClick={scrollToMenu}>
          See Our Menu
        </a>
      </div>
    </section>
  )
}