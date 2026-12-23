import { useState, useEffect, useRef } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const headerRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()

  // 1. Subtle Header Entrance Animation
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReducedMotion) return

      gsap.fromTo(
        headerRef.current,
        { y: -30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          delay: 0.1,
          clearProps: 'transform'
        }
      )
    },
    { scope: headerRef }
  )

  // 2. Active Section Tracker on Homepage via IntersectionObserver
  useEffect(() => {
    if (location.pathname !== '/') return

    const sections = ['hero', 'about', 'skills', 'contact']
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0
    })

    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [location.pathname])

  // 3. Lock Body Scroll on Mobile Menu Open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  // 4. Handle Escape key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMobileMenuOpen])

  // 5. Cross-route and Anchor Navigation Coordinator
  const handleNavClick = (e, item) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)

    if (item.type === 'anchor') {
      if (location.pathname === '/') {
        const targetEl = document.getElementById(item.targetId)
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' })
          window.history.pushState(null, '', `#${item.targetId}`)
        }
      } else {
        navigate(`/#${item.targetId}`)
      }
    } else if (item.type === 'route') {
      navigate(item.path)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const navItems = [
    { label: 'About', type: 'anchor', targetId: 'about' },
    { label: 'Skills', type: 'anchor', targetId: 'skills' },
    { label: 'Projects', type: 'route', path: '/projects' },
    { label: 'Education', type: 'route', path: '/education' },
    { label: 'Certificates', type: 'route', path: '/certificates' },
    { label: 'Contact', type: 'anchor', targetId: 'contact' }
  ]

  const isItemActive = (item) => {
    if (item.type === 'route') {
      return location.pathname === item.path
    }
    if (item.type === 'anchor') {
      return location.pathname === '/' && activeSection === item.targetId
    }
    return false
  }

  return (
    <>
      <header ref={headerRef} className={`cinematic-header ${isMobileMenuOpen ? 'menu-open' : ''}`}>
        <nav className="cinematic-nav" aria-label="Main Navigation">
        {/* Brand / Monogram */}
        <NavLink
          to="/"
          className="nav-brand"
          onClick={(e) => {
            if (location.pathname === '/') {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
              window.history.pushState(null, '', '/')
            }
          }}
          aria-label="Nikhil Tiwari Portfolio Home"
        >
          <div className="nav-monogram">
            <span>NT</span>
          </div>
          <div className="nav-brand-text">
            <span className="nav-brand-name">Nikhil Tiwari</span>
            <span className="nav-brand-dot" aria-hidden="true" />
          </div>
        </NavLink>

        {/* Desktop Horizontal Navigation */}
        <ul className="nav-links desktop-nav" role="menubar">
          {navItems.map((item) => {
            const active = isItemActive(item)
            return (
              <li key={item.label} role="none">
                <a
                  href={item.type === 'route' ? item.path : `/#${item.targetId}`}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`nav-link ${active ? 'active' : ''}`}
                  role="menuitem"
                  aria-current={active ? 'page' : undefined}
                >
                  <span>{item.label}</span>
                  {active && <span className="nav-link-indicator" aria-hidden="true" />}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Desktop Quick Action */}
        <div className="nav-actions desktop-nav">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, { type: 'anchor', targetId: 'contact' })}
            className="nav-cta-btn"
          >
            <span>Get in Touch</span>
          </a>
        </div>

        {/* Mobile Animated Hamburger Button */}
        <button
          type="button"
          className={`nav-hamburger ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          aria-expanded={isMobileMenuOpen}
        >
          <span className="hamburger-bar bar-1" />
          <span className="hamburger-bar bar-2" />
          <span className="hamburger-bar bar-3" />
        </button>
      </nav>
      </header>

      {/* Mobile Fullscreen Navigation Overlay (sibling to header so transforms never trap position: fixed) */}
      <div
        className={`nav-mobile-overlay ${isMobileMenuOpen ? 'open' : ''}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="nav-mobile-inner">
          <ul className="nav-mobile-links" role="menu">
            {navItems.map((item, index) => {
              const active = isItemActive(item)
              return (
                <li
                  key={item.label}
                  role="none"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <a
                    href={item.type === 'route' ? item.path : `/#${item.targetId}`}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`nav-mobile-link ${active ? 'active' : ''}`}
                    role="menuitem"
                    tabIndex={isMobileMenuOpen ? 0 : -1}
                  >
                    <span className="nav-mobile-num">0{index + 1}.</span>
                    <span className="nav-mobile-text">{item.label}</span>
                    {active && <span className="nav-mobile-active-dot" />}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="nav-mobile-footer">
            <span className="nav-mobile-credit">NIKHIL TIWARI • SOFTWARE ENGINEER</span>
          </div>
        </div>
      </div>
    </>
  )
}
