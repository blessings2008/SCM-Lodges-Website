import { useEffect, useState, type FormEvent } from "react";

// Enquiries open the guest's email app addressed to SCM.
const ENQUIRY_EMAIL = "scmlodges@gmail.com";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Rooms", href: "#rooms" },
  { label: "Enquire", href: "#enquire" },
  { label: "Contact", href: "#contact" },
];

const slides = [
  { image: "images/hero.jpg", alt: "Illustrative garden courtyard at dusk" },
  { image: "images/room-one.jpg", alt: "Illustrative bedroom opening onto a garden" },
  { image: "images/sunset.jpg", alt: "Illustrative sunset over hills" },
  { image: "images/room-two.jpg", alt: "Illustrative bedroom with tall windows" },
];

const phones = [
  { shown: "0888 837 544", tel: "+265888837544" },
  { shown: "0999 837 544", tel: "+265999837544" },
  { shown: "0997 437 343", tel: "+265997437343" },
];

const facts = [
  { title: "Breakfast included", text: "A free English breakfast is served every morning from 7:30 to 10:00." },
  { title: "Free secure parking", text: "Covered, secured parking on site for guests." },
  { title: "Free Wi-Fi", text: "Wi-Fi in the rooms and public areas at no extra charge." },
  { title: "Easy arrival", text: "Check in from 7:00. Check out by 10:00. The front desk is open until 22:00." },
];

const roomPhotos = [
  { image: "images/room-one.jpg", alt: "Illustrative bedroom photo" },
  { image: "images/room-two.jpg", alt: "Illustrative bedroom photo" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [arrive, setArrive] = useState("");
  const [leave, setLeave] = useState("");
  const [guests, setGuests] = useState("2");
  const [notice, setNotice] = useState("");
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const timer = window.setInterval(() => setSlide((n) => (n + 1) % slides.length), 5500);
    return () => window.clearInterval(timer);
  }, [playing, held]);

  const [touchX, setTouchX] = useState<number | null>(null);
  const swipe = (x: number) => {
    if (touchX !== null && Math.abs(x - touchX) > 40) go(slide + (x < touchX ? 1 : -1));
    setTouchX(null);
  };

  const go = (n: number) => setSlide((n + slides.length) % slides.length);

  function enquire(event: FormEvent) {
    event.preventDefault();
    if (!ENQUIRY_EMAIL) {
      setNotice("Please call or email SCM Lodges using the contact details below.");
      return;
    }
    setNotice("Your email app should open with your enquiry ready to send.");
    const body = `Arrive: ${arrive}\nLeave: ${leave}\nGuests: ${guests}`;
    window.location.href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent("Stay enquiry")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home"><img src="images/logo.png" alt="" width="56" height="56" /><span>SCM Lodges <small>&amp; Apartments</small></span></a>
        <button type="button" className="menu-button" aria-expanded={menuOpen} aria-controls="menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
        <nav id="menu" className={menuOpen ? "menu open" : "menu"} aria-label="Main">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero" id="home" aria-roledescription="carousel" aria-label="Photos of SCM Lodges"
          onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}
          onTouchStart={(e) => setTouchX(e.touches[0].clientX)} onTouchEnd={(e) => swipe(e.changedTouches[0].clientX)}>
          <div className="slides" style={{ transform: `translateX(-${slide * 100}%)` }}>
            {slides.map((item, i) => (
              <img key={item.image} src={item.image} alt={item.alt} aria-hidden={i !== slide}
                loading={i === 0 ? "eager" : "lazy"} />
            ))}
          </div>
          <div className="hero-content">
            <h1>Stay where it’s calm</h1>
            <a className="button" href="#enquire">Enquire Now</a>
          </div>
          <button type="button" className="slide-arrow prev" aria-label="Previous photo" onClick={() => go(slide - 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" className="slide-arrow next" aria-label="Next photo" onClick={() => go(slide + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className="slide-controls">
            {slides.map((item, i) => (
              <button key={item.image} type="button" className={i === slide ? "dot active" : "dot"}
                aria-label={`Show photo ${i + 1} of ${slides.length}`} aria-current={i === slide} onClick={() => go(i)} />
            ))}
            <button type="button" className="pause" aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              onClick={() => setPlaying(!playing)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {playing ? <path d="M8 5v14M16 5v14" /> : <path d="M8 5l11 7-11 7z" />}
              </svg>
            </button>
          </div>
        </section>

        <form className="booking-bar" id="enquire" onSubmit={enquire} aria-label="Stay enquiry">
          <label><span>Arrive</span>
            <input type="date" required value={arrive} onChange={(e) => setArrive(e.target.value)} /></label>
          <label><span>Leave</span>
            <input type="date" required min={arrive} value={leave} onChange={(e) => setLeave(e.target.value)} /></label>
          <label><span>Guests</span>
            <select value={guests} onChange={(e) => setGuests(e.target.value)}>
              {["1", "2", "3", "4", "5 or more"].map((n) => <option key={n}>{n}</option>)}
            </select></label>
          <button type="submit" className="button">Send enquiry</button>
          <p className="notice" role="status">{notice}</p>
        </form>

        <section className="rooms" id="rooms" aria-labelledby="rooms-title">
          <div className="room-copy">
            <h2 id="rooms-title">Double Room</h2>
            <p>Nine rooms, each with a double bed for two guests and a private bathroom. Quiet, clean and easy to settle into.</p>
            <p className="address">Area 10, Lilongwe, Malawi</p>
          </div>
          {roomPhotos.map((photo) => (
            <figure key={photo.image}>
              <img src={photo.image} alt={photo.alt} loading="lazy" />
            </figure>
          ))}
        </section>

        <section className="facts" aria-label="Good to know">
          {facts.map((fact) => (
            <div key={fact.title}>
              <h3>{fact.title}</h3>
              <p>{fact.text}</p>
            </div>
          ))}
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Get in touch</h2>
          <p className="address">Plot No. 10/23, Area 10, Lilongwe, Malawi</p>
          <ul>
            {phones.map((phone) => (
              <li key={phone.tel}><a href={`tel:${phone.tel}`}>{phone.shown}</a></li>
            ))}
          </ul>
          <p><a href={`mailto:${ENQUIRY_EMAIL}`}>{ENQUIRY_EMAIL}</a></p>
        </section>

        <section className="closing">
          <p>Slow down and feel at home</p>
        </section>
      </main>

      <footer className="site-footer">
        <span>SCM Lodges &amp; Apartments, Lilongwe</span>
        <span>Images are illustrative, not photos of the property.</span>
        <span>Website by Tambala Technologies</span>
      </footer>
    </>
  );
}
