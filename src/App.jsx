import { useEffect } from 'react'
import Header from './Components/Header'
import Footer from './Components/Footer'
import { Route, Routes, useLocation } from 'react-router-dom'
import Projects from './Pages/Projects'
import Education from './Pages/Education'
import Certificates from './Pages/Certificates'
import Details from './Pages/Details'

function ScrollToAnchor() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const id = hash.replace('#', '')
        const element = document.getElementById(id)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 80)
      return () => clearTimeout(timer)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <div className="cinematic-app">
      <ScrollToAnchor />
      <Header />
      <main className="cinematic-main">
        <Routes>
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/" element={<Details />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
