import './Gallery.css'

const placeholders = [
  { label: 'Avocado Toast', color: '#d4e4ce' },
  { label: 'Cozy Corner', color: '#e8dcc8' },
  { label: 'Brownie Shake', color: '#c9b89a' },
  { label: 'Green Wall', color: '#b5d4a8' },
  { label: 'Chicken Quesadilla', color: '#ddd0b8' },
  { label: 'Bistro Table', color: '#ccd8c0' },
  { label: 'Hot Chocolate', color: '#c4a882' },
  { label: 'Wellness Bowl', color: '#bfd4b0' },
  { label: 'Evening Ambience', color: '#b89a76' },
]

export default function Gallery() {
  return (
    <div className="gallery-page">
      <div className="gallery-header">
        <p className="page-eyebrow">A Peek Inside</p>
        <h1>Gallery</h1>
        <p className="gallery-sub">Moments from Terra — food, spaces, and good vibes</p>
      </div>

      <div className="gallery-grid">
        {placeholders.map((item, i) => (
          <div
            className={`gallery-item ${i === 0 ? 'gallery-featured' : ''}`}
            key={item.label}
            style={{ background: item.color }}
          >
            <div className="gallery-overlay">
              <span className="gallery-label">{item.label}</span>
            </div>
            <div className="gallery-placeholder">
              <span>📷</span>
              <p>Add your photo here</p>
            </div>
          </div>
        ))}
      </div>

      <p className="gallery-note">
        Replace placeholder divs in <code>Gallery.jsx</code> with <code>&lt;img src="..." /&gt;</code> tags to show your real photos.
      </p>
    </div>
  )
}