import { useState } from 'react'
import './Reservations.css'

export default function Reservations() {
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', guests: '2', notes: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.date || !form.time) {
      alert('Please fill in all required fields.')
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="res-page">
        <div className="res-success">
          <span className="success-icon">🌿</span>
          <h2>Thank you, {form.name}!</h2>
          <p>Your reservation request for <strong>{form.guests} guests</strong> on <strong>{form.date}</strong> at <strong>{form.time}</strong> has been noted.</p>
          <p className="success-note">We'll confirm via a call to <strong>{form.phone}</strong>. See you at Terra!</p>
          <button className="btn-primary" onClick={() => setSubmitted(false)}>Make Another Reservation</button>
        </div>
      </div>
    )
  }

  return (
    <div className="res-page">
      <div className="res-header">
        <p className="page-eyebrow">Book Your Table</p>
        <h1>Reservations</h1>
        <p className="res-sub">Call us at <a href="tel:09000095432">090000 95432</a> or fill the form below</p>
      </div>

      <div className="res-body">
        <div className="res-form">
          <div className="form-row">
            <div className="form-group">
              <label>Your Name *</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Full name" />
            </div>
            <div className="form-group">
              <label>Phone Number *</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit mobile" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Date *</label>
              <input type="date" name="date" value={form.date} onChange={handleChange} min={new Date().toISOString().split('T')[0]} />
            </div>
            <div className="form-group">
              <label>Time *</label>
              <input type="time" name="time" value={form.time} onChange={handleChange} min="11:00" max="22:30" />
            </div>
          </div>
          <div className="form-group">
            <label>Number of Guests</label>
            <select name="guests" value={form.guests} onChange={handleChange}>
              {['1','2','3','4','5','6','7','8+'].map(n => <option key={n} value={n}>{n} {n === '1' ? 'Guest' : 'Guests'}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Special Requests</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} placeholder="Dietary needs, occasion, seating preference..." />
          </div>
          <button className="btn-primary res-submit" onClick={handleSubmit}>Request Reservation</button>
        </div>

        <div className="res-info">
          <div className="res-info-block">
            <h3>📍 Find Us</h3>
            <p>Plot No: 479/B, Road No: 21<br />Beside Tanishq Lane<br />Jubilee Hills, Hyderabad 500033</p>
          </div>
          <div className="res-info-block">
            <h3>🕐 Hours</h3>
            <p>Open Daily<br />Until 11:00 PM</p>
          </div>
          <div className="res-info-block">
            <h3>📞 Call Us</h3>
            <p><a href="tel:09000095432">090000 95432</a></p>
          </div>
          <div className="res-info-block">
            <h3>🔗 Also Reserve On</h3>
            <div className="res-links">
              <a href="https://www.zomato.com/hyderabad/terra-cafe-bistro-jubilee-hills/book" target="_blank" rel="noreferrer" className="res-ext-link">Zomato</a>
              <a href="https://www.eazydiner.com/hyderabad/terra-cafe-jubilee-hills-hyderabad-688039" target="_blank" rel="noreferrer" className="res-ext-link">EazyDiner</a>
              <a href="https://www.swiggy.com/restaurants/terra-cafe-and-bistro-jubilee-hills-kothapet-hyderabad-661631/dineout" target="_blank" rel="noreferrer" className="res-ext-link">Swiggy</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}