import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Menu from './pages/Menu'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Reservations from './pages/Reservations'
import Reviews from './pages/Reviews'

function App() {
  const [activePage, setActivePage] = useState('home')

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <Home setActivePage={setActivePage} />
      case 'menu': return <Menu />
      case 'about': return <About />
      case 'gallery': return <Gallery />
      case 'reservations': return <Reservations />
      case 'reviews': return <Reviews />
      default: return <Home setActivePage={setActivePage} />
    }
  }

  return (
    <div className="app">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer setActivePage={setActivePage} />
    </div>
  )
}

export default App