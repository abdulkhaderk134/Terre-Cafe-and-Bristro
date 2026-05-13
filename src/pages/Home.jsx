import './Home.css'

export default function Home({ setActivePage }) {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">Jubilee Hills, Hyderabad</p>
          <h1 className="hero-title">Where your healthy<br /><em>food journey begins</em></h1>
          <p className="hero-desc">
            Fresh ingredients. Thoughtful flavors. A bistro that feels like home —
            nestled beside Tanishq Lane in the heart of Jubilee Hills.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => setActivePage('reservations')}>
              Reserve a Table
            </button>
            <button className="btn-secondary" onClick={() => setActivePage('menu')}>
              View Menu
            </button>
          </div>
        </div>
        <div className="hero-badge-wrap">
          <div className="hero-badge">
            <span className="badge-num">4.3</span>
            <span className="badge-label">Swiggy Rating</span>
          </div>
          <div className="hero-badge">
            <span className="badge-num">4.1</span>
            <span className="badge-label">Zomato Rating</span>
          </div>
          <div className="hero-badge">
            <span className="badge-num">₹400</span>
            <span className="badge-label">Starting From</span>
          </div>
        </div>
      </section>

      <section className="home-highlights">
        <div className="highlights-inner">
          {[
            { icon: '🥗', title: 'Fresh & Healthy', desc: 'Wholesome bowls, wraps and bistro plates made with seasonal produce.' },
            { icon: '☕', title: 'Great Coffee', desc: 'Hot chocolate, shakes and specialty brews crafted with care.' },
            { icon: '🌿', title: 'Earthy Ambience', desc: 'Relax in a warm, green space that soothes the senses.' },
            { icon: '🎵', title: 'Live Music Vibes', desc: 'Lovely ambience and great music — perfect for long evenings.' },
          ].map(h => (
            <div className="highlight-card" key={h.title}>
              <span className="highlight-icon">{h.icon}</span>
              <h3>{h.title}</h3>
              <p>{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-cta">
        <div className="cta-inner">
          <h2>Open every day until 11 PM</h2>
          <p>People typically spend 1.5 – 4 hours here. Come for coffee, stay for dinner.</p>
          <button className="btn-primary" onClick={() => setActivePage('reservations')}>
            Book Your Spot
          </button>
        </div>
      </section>
    </div>
  )
}