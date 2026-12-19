import { useState, type FormEvent } from "react";

// Set once SCM confirms where enquiries should go.
const ENQUIRY_EMAIL = "";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Rooms", href: "#rooms" },
  { label: "Enquire", href: "#enquire" },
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

  function enquire(event: FormEvent) {
    event.preventDefault();
    if (!ENQUIRY_EMAIL) {
      setNotice("Enquiries will open once SCM Lodges confirms its contact details.");
      return;
    }
    const body = `Arrive: ${arrive}\nLeave: ${leave}\nGuests: ${guests}`;
    window.location.href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent("Stay enquiry")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home">SCM Lodges <span>&amp; Apartments</span></a>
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
        <section className="hero" id="home">
          <div className="hero-content">
            <h1>Stay where it’s calm</h1>
            <a className="button" href="#enquire">Enquire Now</a>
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
            <p className="address">Area 10/23B, Lilongwe, Malawi</p>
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
