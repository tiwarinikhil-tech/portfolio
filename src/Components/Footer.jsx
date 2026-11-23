import { useState, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

// Sleek Inline SVGs
function MailIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function CopyIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function ArrowUpIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m18 15-6-6-6 6" />
    </svg>
  )
}

function ExternalArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  )
}

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const containerRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const currentYear = new Date().getFullYear()

  // 1. Coordinated ScrollTrigger Entrance
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReducedMotion) return

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      })

      tl.fromTo(
        '.contact-status-pill',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      )
        .fromTo(
          '.contact-editorial-title',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.contact-description',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.contact-cta-bar',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.contact-card',
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.cinematic-site-footer',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.2'
        )
    },
    { scope: containerRef }
  )

  // 2. Navigation Handler
  const navItems = [
    { label: 'About', type: 'anchor', targetId: 'about' },
    { label: 'Skills', type: 'anchor', targetId: 'skills' },
    { label: 'Projects', type: 'route', path: '/projects' },
    { label: 'Education', type: 'route', path: '/education' },
    { label: 'Certificates', type: 'route', path: '/certificates' },
    { label: 'Contact', type: 'anchor', targetId: 'contact' }
  ]

  const handleNavClick = (e, item) => {
    e.preventDefault()
    if (item.type === 'anchor') {
      if (location.pathname === '/') {
        const el = document.getElementById(item.targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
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

  // 3. Return to Top
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // 4. Copy Email Handler with visual toast feedback
  const handleCopyEmail = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const email = 'tiwarinikhil0097@gmail.com'

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email)
        .then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 2500)
        })
        .catch(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 2500)
        })
    } else {
      const textArea = document.createElement('textarea')
      textArea.value = email
      document.body.appendChild(textArea)
      textArea.select()
      try {
        document.execCommand('copy')
      } catch (err) {
        console.error('Fallback copy failed', err)
      }
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  return (
    <div ref={containerRef} className="cinematic-footer-wrapper">
      {/* ------------------------------------------------------------------
          1. CINEMATIC CONTACT SECTION
          ------------------------------------------------------------------ */}
      <section className="cinematic-contact-section" id="contact" aria-label="Contact and Communication">
        <div className="contact-ambient-glow" aria-hidden="true" />

        <div className="cinematic-container">
          <div className="contact-header-wrap">
            {/* Live Availability Badge */}
            <div className="contact-status-pill">
              <span className="contact-status-dot" aria-hidden="true" />
              <span>Available for Software Engineering Roles</span>
            </div>

            {/* Editorial Heading */}
            <h2 className="contact-editorial-title">
              LET&apos;S BUILD SOMETHING <span className="contact-title-accent">EXTRAORDINARY.</span>
            </h2>

            {/* Natural Invitation */}
            <p className="contact-description">
              Whether you are looking to engineer high-performance web systems, collaborate on modern software architectures,
              or explore new engineering opportunities — my inbox is always open.
            </p>

            {/* Primary Email CTA & Interactive Copy Tool */}
            <div className="contact-cta-bar">
              <a
                href="mailto:tiwarinikhil0097@gmail.com"
                className="btn btn-primary contact-primary-btn"
                aria-label="Send direct email to tiwarinikhil0097@gmail.com"
              >
                <MailIcon />
                <span>Initiate Conversation</span>
                <ExternalArrowIcon />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`contact-copy-btn ${copied ? 'copied' : ''}`}
                aria-label="Copy email address to clipboard"
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>{copied ? 'Email Copied to Clipboard!' : 'Copy tiwarinikhil0097@gmail.com'}</span>
              </button>
            </div>
          </div>

          {/* Secondary Contact Grid */}
          <div className="contact-cards-grid">
            {/* Email Card */}
            <a
              href="mailto:tiwarinikhil0097@gmail.com"
              className="contact-card card-glass"
              aria-label="Email tiwarinikhil0097@gmail.com"
            >
              <div className="contact-card-icon-frame">
                <MailIcon />
              </div>
              <div className="contact-card-meta">
                <span className="contact-card-label">Direct Mail</span>
                <span className="contact-card-value">tiwarinikhil0097@gmail.com</span>
              </div>
              <div className="contact-card-action">
                <span>Write message</span>
                <ExternalArrowIcon />
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/nikhil-tiwari-b6963437a/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card card-glass"
              aria-label="Open LinkedIn Profile in new tab"
            >
              <div className="contact-card-icon-frame">
                <LinkedInIcon />
              </div>
              <div className="contact-card-meta">
                <span className="contact-card-label">LinkedIn Network</span>
                <span className="contact-card-value">nikhil-tiwari-b6963437a</span>
              </div>
              <div className="contact-card-action">
                <span>Connect</span>
                <ExternalArrowIcon />
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href="https://github.com/tiwarinikhil-tech"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card card-glass"
              aria-label="Open GitHub Profile in new tab"
            >
              <div className="contact-card-icon-frame">
                <GitHubIcon />
              </div>
              <div className="contact-card-meta">
                <span className="contact-card-label">Source Code</span>
                <span className="contact-card-value">tiwarinikhil-tech</span>
              </div>
              <div className="contact-card-action">
                <span>Explore repos</span>
                <ExternalArrowIcon />
              </div>
            </a>

            {/* Phone Card */}
            <a
              href="tel:+919667229978"
              className="contact-card card-glass"
              aria-label="Call +91 9667229978"
            >
              <div className="contact-card-icon-frame">
                <PhoneIcon />
              </div>
              <div className="contact-card-meta">
                <span className="contact-card-label">Voice Line</span>
                <span className="contact-card-value">+91 9667229978</span>
              </div>
              <div className="contact-card-action">
                <span>Place call</span>
                <ExternalArrowIcon />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          2. REFINED CLOSING FOOTER
          ------------------------------------------------------------------ */}
      <footer className="cinematic-site-footer" role="contentinfo">
        <div className="footer-separator-glow" aria-hidden="true" />

        <div className="cinematic-container footer-container">
          <div className="footer-main-grid">
            {/* Column 1: Brand & Identity */}
            <div className="footer-col footer-brand-col">
              <Link
                to="/"
                className="footer-brand-header"
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault()
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                    window.history.pushState(null, '', '/')
                  }
                }}
                aria-label="Nikhil Tiwari - Portfolio Home"
              >
                <div className="footer-monogram">NT</div>
                <div className="footer-brand-info">
                  <span className="footer-brand-name">Nikhil Tiwari</span>
                  <span className="footer-brand-role">Software Engineer</span>
                </div>
              </Link>
              <p className="footer-brand-bio">
                Building responsive web architectures, reactive client applications, and high-performance cinematic digital platforms.
              </p>
            </div>

            {/* Column 2: Navigation Links */}
            <div className="footer-col footer-nav-col">
              <h3 className="footer-col-title">Navigation</h3>
              <ul className="footer-links-list">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      className="footer-nav-link"
                      onClick={(e) => handleNavClick(e, item)}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Social Links */}
            <div className="footer-col footer-connect-col">
              <h3 className="footer-col-title">Connect</h3>
              <ul className="footer-links-list">
                <li>
                  <a
                    href="https://github.com/tiwarinikhil-tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link-item"
                  >
                    <GitHubIcon />
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/nikhil-tiwari-b6963437a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link-item"
                  >
                    <LinkedInIcon />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:tiwarinikhil0097@gmail.com"
                    className="footer-link-item"
                  >
                    <MailIcon />
                    <span>Email</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919667229978"
                    className="footer-link-item"
                  >
                    <PhoneIcon />
                    <span>Phone</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Elevation / Back to Top */}
            <div className="footer-col footer-action-col">
              <h3 className="footer-col-title">Elevation</h3>
              <button
                type="button"
                onClick={handleBackToTop}
                className="footer-back-to-top-btn"
                aria-label="Scroll back to top of page"
              >
                <span>Return to Top</span>
                <div className="back-to-top-arrow">
                  <ArrowUpIcon />
                </div>
              </button>
              <span className="footer-action-hint">Surface to navigation</span>
            </div>
          </div>

          {/* Bottom Bar: Copyright & Tech */}
          <div className="footer-bottom-bar">
            <div className="footer-copyright">
              © {currentYear} Nikhil Tiwari. Designed &amp; engineered for high-performance cinematic web.
            </div>
            <div className="footer-tech-stack">
              <span>React 19</span>
              <span className="footer-dot-divider" aria-hidden="true">•</span>
              <span>GSAP Motion</span>
              <span className="footer-dot-divider" aria-hidden="true">•</span>
              <span>Vite</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
