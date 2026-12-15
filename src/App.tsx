const navigation = [
  { label: "Home", href: "#home" },
  { label: "Accommodation", href: "#accommodation" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function App() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="SCM Lodges home">
          <span className="brand-mark">S</span>
          <span className="brand-name">SCM <span>Lodges</span></span>
        </a>
        <nav aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.label} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <a className="header-cta" href="#contact">Enquire Now <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" id="home" aria-labelledby="welcome-title">
        <div className="hero-backdrop" aria-hidden="true">
          <div className="sun-glow" />
          <div className="landscape landscape-back" />
          <div className="landscape landscape-front" />
          <div className="lodge-silhouette"><span /><i /><b /></div>
        </div>
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">A place to feel at ease</p>
          <h1 id="welcome-title">Welcome to your<br /><em>place of calm.</em></h1>
          <p className="hero-copy">
            Settle in, slow down and feel at home. Discover a stay shaped around
            comfort, thoughtful hospitality and the moments that matter.
          </p>
          <a className="primary-cta" href="#contact">Plan your stay <span aria-hidden="true">→</span></a>
        </div>
        <div className="hero-note"><span /> A warm welcome, every time</div>
        <a className="scroll-cue" href="#accommodation"><span /> Explore</a>
      </section>

      <section className="intro-section" id="about">
        <div className="section-kicker">THE SCM EXPERIENCE</div>
        <div className="intro-grid">
          <h2>Arrive as you are.<br /><em>Feel right at home.</em></h2>
          <p>
            Whether your visit is for a little time away or a journey with
            somewhere comfortable to land, we want your stay to feel easy from
            the moment you arrive. We look forward to sharing more about SCM
            Lodges with you.
          </p>
        </div>
      </section>

      <section className="stay-section" id="accommodation">
        <div className="section-heading">
          <div>
            <div className="section-kicker">YOUR STAY</div>
            <h2>Room to <em>unwind.</em></h2>
          </div>
          <p>Explore the accommodation options at SCM Lodges. Room details and photography will be added once confirmed.</p>
        </div>
        <div className="stay-placeholder">
          <div className="stay-art"><span className="art-window" /><span className="art-bed" /></div>
          <div className="stay-caption">
            <span>ACCOMMODATION</span>
            <p>Comfort begins with the details.</p>
          </div>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="experience-copy">
          <div className="section-kicker">A THOUGHTFUL STAY</div>
          <h2>Simple moments.<br /><em>Beautifully considered.</em></h2>
          <p>We are preparing the full details of the facilities and services available at SCM Lodges. Get in touch and our team can help with your enquiry.</p>
          <a className="text-link" href="#contact">Speak with us <span aria-hidden="true">↗</span></a>
        </div>
        <div className="experience-art" aria-hidden="true"><div className="arch arch-one" /><div className="arch arch-two" /><div className="plant plant-one" /><div className="plant plant-two" /></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <div className="section-kicker">WE WOULD LOVE TO WELCOME YOU</div>
          <h2>Let's make your<br /><em>next stay special.</em></h2>
          <p>Contact SCM Lodges for enquiries and more information about your stay.</p>
          <a className="primary-cta dark-cta" href="mailto:">Make an enquiry <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#home">SCM <span>Lodges</span></a>
        <span>Thoughtful stays. Warm welcomes.</span>
        <span className="credit">Website by Tambala Technologies</span>
      </footer>
    </main>
  );
}
