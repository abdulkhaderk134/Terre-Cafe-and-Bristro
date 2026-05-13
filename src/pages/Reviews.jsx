import './Reviews.css'

const reviews = [
  { name: 'Aditi R.', rating: 5, platform: 'Google', text: 'Lovely ambience, great music, tasty food and friendly service. One of my favourite spots in Jubilee Hills!', date: 'April 2025' },
  { name: 'Karthik M.', rating: 5, platform: 'Zomato', text: 'We ordered Korean chicken bao, garlic bread, hot chocolate and a brownie shake. Everything was absolutely delicious. Will definitely come back.', date: 'March 2025' },
  { name: 'Priya S.', rating: 4, platform: 'Google', text: 'Chicken quesadilla was served with fresh guacamole, sour cream and salad. Loved the freshness of every ingredient.', date: 'February 2025' },
  { name: 'Rohit N.', rating: 5, platform: 'Swiggy', text: 'Amazing healthy food options. The wellness bowl is a must-try. The ambience is so calming — spent nearly 3 hours here without realising.', date: 'January 2025' },
  { name: 'Sneha K.', rating: 4, platform: 'EazyDiner', text: 'Nice spot for a quiet lunch. The pesto pasta was really good. Service was warm and attentive. Slightly on the pricier side but worth it.', date: 'December 2024' },
  { name: 'Vivek P.', rating: 5, platform: 'Google', text: 'Terra Cafe is my go-to for healthy food in Hyderabad. Love the green interiors and the music. Highly recommend the cold brew and avocado toast combo.', date: 'November 2024' },
]

const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n)

export default function Reviews() {
  return (
    <div className="reviews-page">
      <div className="reviews-header">
        <p className="page-eyebrow">What People Say</p>
        <h1>Reviews</h1>
        <div className="reviews-summary">
          <div className="summary-pill"><span>4.3★ Swiggy</span></div>
          <div className="summary-pill"><span>4.1★ Zomato</span></div>
          <div className="summary-pill"><span>3.3★ EazyDiner</span></div>
          <div className="summary-pill accent"><span>650+ Reviews</span></div>
        </div>
      </div>

      <div className="reviews-grid">
        {reviews.map((r, i) => (
          <div className="review-card" key={i}>
            <div className="review-top">
              <div className="reviewer-avatar">{r.name.charAt(0)}</div>
              <div>
                <p className="reviewer-name">{r.name}</p>
                <p className="review-meta">{r.platform} · {r.date}</p>
              </div>
            </div>
            <div className="review-stars">{stars(r.rating)}</div>
            <p className="review-text">"{r.text}"</p>
          </div>
        ))}
      </div>

      <div className="reviews-cta">
        <p>Enjoyed your visit? Leave us a review on</p>
        <div className="review-links">
          <a href="https://www.zomato.com/hyderabad/terra-cafe-bistro-jubilee-hills" target="_blank" rel="noreferrer">Zomato</a>
          <a href="https://www.swiggy.com/city/hyderabad/terra-cafe-and-bistro-tanishq-line-madhapur-rest738180" target="_blank" rel="noreferrer">Swiggy</a>
          <a href="https://www.eazydiner.com/hyderabad/terra-cafe-jubilee-hills-hyderabad-688039" target="_blank" rel="noreferrer">EazyDiner</a>
        </div>
      </div>
    </div>
  )
}