import { useState } from 'react'
import './Menu.css'

const menuData = {
  'Bites & Starters': [
    { name: 'Korean Chicken Bao', price: '₹320', desc: 'Soft steamed bun, spiced Korean chicken, pickled veggies' },
    { name: 'Garlic Bread', price: '₹180', desc: 'Rustic sourdough, herb butter, roasted garlic' },
    { name: 'Chicken Quesadilla', price: '₹380', desc: 'Served with fresh guacamole, sour cream & salad' },
    { name: 'Avocado Toast', price: '₹280', desc: 'Multigrain bread, smashed avocado, microgreens, chilli flakes' },
  ],
  'Mains & Bowls': [
    { name: 'Wellness Bowl', price: '₹420', desc: 'Quinoa, roasted vegetables, tahini dressing, seeds' },
    { name: 'Grilled Chicken Platter', price: '₹520', desc: 'Herb-marinated chicken, grilled corn, coleslaw' },
    { name: 'Mushroom Risotto', price: '₹460', desc: 'Arborio rice, wild mushrooms, truffle oil, parmesan' },
    { name: 'Pesto Pasta', price: '₹380', desc: 'Basil pesto, cherry tomatoes, pine nuts, fresh parmesan' },
  ],
  'Desserts': [
    { name: 'Brownie Shake', price: '₹280', desc: 'Rich chocolate brownie blended into a thick milkshake' },
    { name: 'Classic Tiramisu', price: '₹320', desc: 'Espresso-soaked ladyfingers, mascarpone, cocoa dusting' },
    { name: 'Seasonal Fruit Tart', price: '₹260', desc: 'Buttery pastry shell, pastry cream, fresh seasonal fruits' },
  ],
  'Drinks': [
    { name: 'Hot Chocolate', price: '₹220', desc: 'Belgian dark chocolate, steamed whole milk, whipped cream' },
    { name: 'Cold Brew Coffee', price: '₹200', desc: '12-hour steeped single-origin, served over ice' },
    { name: 'Green Detox Juice', price: '₹180', desc: 'Spinach, cucumber, apple, ginger, lemon' },
    { name: 'Berry Lemonade', price: '₹200', desc: 'Fresh lemon, mixed berries, mint, sparkling water' },
  ],
}

export default function Menu() {
  const categories = Object.keys(menuData)
  const [active, setActive] = useState(categories[0])

  return (
    <div className="menu-page">
      <div className="menu-header">
        <p className="page-eyebrow">Explore Our</p>
        <h1>Menu</h1>
        <p className="menu-sub">Crafted with seasonal ingredients and whole-food goodness</p>
      </div>

      <div className="menu-body">
        <div className="menu-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`menu-tab ${active === cat ? 'menu-tab-active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="menu-items">
          {menuData[active].map(item => (
            <div className="menu-item" key={item.name}>
              <div className="menu-item-info">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
              <span className="menu-item-price">{item.price}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="menu-note">Menu is indicative. Prices may vary. Please call 090000 95432 for current offerings.</p>
    </div>
  )
}