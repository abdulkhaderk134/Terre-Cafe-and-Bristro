import './Footer.css'

export default function Footer({ setActivePage }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">🌿 Terra Cafe & Bistro</span>
          <p className="footer-tagline">"A place your healthy food journey begins."</p>
        </div>

        <div className="footer-info">
          <h4>Visit Us</h4>
          <p>Plot No: 479/B, Road No: 21</p>
          <p>Beside Tanishq Lane, Jubilee Hills</p>
          <p>Hyderabad, Telangana 500033</p>
          <p className="footer-phone">📞 090000 95432</p>
        </div>

        <div className="footer-hours">
          <h4>Hours</h4>
          <p>Monday – Sunday</p>
          <p>Open until 11 PM</p>
          <p className="footer-avg">Avg. ₹400 – ₹1,600 per person</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            {['menu','about','gallery','reviews','reservations'].map(p => (
              <li key={p}>
                <button onClick={() => setActivePage(p)} className="footer-link">
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Terra Cafe & Bistro, Jubilee Hills, Hyderabad</p>
      </div>
    </footer>
  )
}