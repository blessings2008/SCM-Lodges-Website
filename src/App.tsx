import { useState, type FormEvent } from "react";

// Set once SCM confirms where enquiries should go.
const ENQUIRY_EMAIL = "";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Rooms", href: "#rooms" },
  { label: "Enquire", href: "#enquire" },
];

const rooms = [
  { name: "Room One", image: "images/room-one.jpg", alt: "Bedroom opening onto a garden at sunset" },
  { name: "Room Two", image: "images/room-two.jpg", alt: "Canopy bed beside tall garden windows" },
  { name: "Room Three", image: "images/room-three.jpg", alt: "Garden plunge pool under an evening sky" },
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
        <a className="brand" href="#home">SCM Lodges</a>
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

        <section className="rooms" id="rooms" aria-label="Rooms">
          {rooms.map((room) => (
            <figure key={room.name}>
              <img src={room.image} alt={room.alt} loading="lazy" />
              <figcaption>{room.name}</figcaption>
            </figure>
          ))}
        </section>

        <section className="closing">
          <p>Slow down and feel at home</p>
        </section>
      </main>

      <footer className="site-footer">
        <span>SCM Lodges</span>
        <span>Images are illustrative, not of the property.</span>
        <span>Website by Tambala Technologies</span>
      </footer>
    </>
  );
}
