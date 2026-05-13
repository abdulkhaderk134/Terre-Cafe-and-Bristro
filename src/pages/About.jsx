import './About.css'

export default function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <p className="page-eyebrow">Our Story</p>
        <h1>About Terra</h1>
      </div>

      <div className="about-body">
        <div className="about-story">
          <div className="about-text">
            <h2>Rooted in real food</h2>
            <p>
              Terra Cafe & Bistro was born from a simple belief — that eating well
              should feel like joy, not a chore. Nestled in the leafy lanes of
              Jubilee Hills, we are a space where every dish is crafted with
              intention, using fresh, wholesome ingredients that nourish both
              body and soul.
            </p>
            <p>
              From our Korean Chicken Bao to our Wellness Bowls, every plate
              on our menu carries a story of care. We believe food is best
              enjoyed slowly — in good company, with great music, in a space
              that makes you feel at ease.
            </p>
            <p>
              Whether you're stopping by for a cold brew and some work, or
              settling in for a long dinner with friends — Terra is your table.
            </p>
          </div>
          <div className="about-values">
            {[
              { icon: '🌱', label: 'Fresh Ingredients', text: 'Sourced locally, used seasonally.' },
              { icon: '❤️', label: 'Made with Care', text: 'Every dish is prepared thoughtfully.' },
              { icon: '🏡', label: 'Home-like Space', text: 'Warm, green, and welcoming.' },
              { icon: '🤝', label: 'Friendly Service', text: 'Our team treats guests like family.' },
            ].map(v => (
              <div className="about-value" key={v.label}>
                <span className="value-icon">{v.icon}</span>
                <div>
                  <strong>{v.label}</strong>
                  <p>{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-stats">
          {[
            { num: '4.3★', label: 'Swiggy Rating' },
            { num: '4.1★', label: 'Zomato Rating' },
            { num: '650+', label: 'Reviews' },
            { num: '11 PM', label: 'Open Daily Till' },
          ].map(s => (
            <div className="about-stat" key={s.label}>
              <span className="stat-num">{s.num}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}