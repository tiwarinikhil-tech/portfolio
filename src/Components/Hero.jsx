import { useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef = useRef(null)
  const canvasRef = useRef(null)
  const contentRef = useRef(null)
  const navigate = useNavigate()

  // 1. Coordinated GSAP Entrance & ScrollTrigger Timeline
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (prefersReducedMotion) {
        // Immediate display for users with reduced motion preference
        gsap.set(['.hero-intro-badge', '.hero-name-first', '.hero-name-last', '.hero-role-wrap', '.hero-bio', '.hero-cta-group', '.hero-scroll-indicator'], {
          opacity: 1,
          y: 0,
          yPercent: 0
        })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      // Small introductory label entrance
      tl.fromTo(
        '.hero-intro-badge',
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.15 }
      )

      // Oversized masked typography stagger reveal
      tl.fromTo(
        ['.hero-name-first', '.hero-name-last'],
        { yPercent: 125, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.15, stagger: 0.12 },
        '-=0.45'
      )

      // Role and concise verified bio reveal
      tl.fromTo(
        ['.hero-role-wrap', '.hero-bio'],
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.1 },
        '-=0.65'
      )

      // Call-to-action buttons & scroll prompt entrance
      tl.fromTo(
        ['.hero-cta-group', '.hero-scroll-indicator'],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.12 },
        '-=0.45'
      )

      // Scroll-driven graceful depth fade
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5,
        animation: gsap.to(contentRef.current, {
          y: -70,
          opacity: 0.15,
          scale: 0.97,
          ease: 'none'
        })
      })
    },
    { scope: heroRef }
  )

  // 2. High-Performance Mouse Parallax (gsap.quickTo, zero React re-renders)
  useEffect(() => {
    const heroEl = heroRef.current
    const contentEl = contentRef.current
    if (!heroEl || !contentEl) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const xTo = gsap.quickTo(contentEl, 'x', { duration: 0.9, ease: 'power3.out' })
    const yTo = gsap.quickTo(contentEl, 'y', { duration: 0.9, ease: 'power3.out' })

    const handleMouseMove = (e) => {
      const rect = heroEl.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      xTo(x * 24)
      yTo(y * 16)
    }

    const handleMouseLeave = () => {
      xTo(0)
      yTo(0)
    }

    heroEl.addEventListener('mousemove', handleMouseMove)
    heroEl.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      heroEl.removeEventListener('mousemove', handleMouseMove)
      heroEl.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  // 3. Lightweight Atmospheric Canvas Particle System (Zero External Overhead)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !canvas.parentElement) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let width = (canvas.width = canvas.parentElement.offsetWidth)
    let height = (canvas.height = canvas.parentElement.offsetHeight)

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return
      width = canvas.width = canvas.parentElement.offsetWidth
      height = canvas.height = canvas.parentElement.offsetHeight
    }
    window.addEventListener('resize', handleResize)

    const particleCount = window.innerWidth < 768 ? 22 : 45
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.8 + 0.8,
      color: Math.random() > 0.4 ? 'rgba(139, 92, 246, ' : 'rgba(6, 182, 212, ',
      alpha: Math.random() * 0.5 + 0.2
    }))

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `${p.color}${p.alpha})`
        ctx.shadowBlur = 8
        ctx.shadowColor = p.color.includes('139') ? '#8b5cf6' : '#06b6d4'
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 110) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.14 * (1 - dist / 110)})`
            ctx.lineWidth = 0.6
            ctx.shadowBlur = 0
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  const handleExploreProjects = () => {
    navigate('/projects')
  }

  const handleContactMe = () => {
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleScrollToAbout = () => {
    const aboutEl = document.getElementById('about')
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section ref={heroRef} className="hero-section" id="hero">
      {/* Background Ambience & Canvas Field */}
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
      <div className="hero-ambient-glow-1" aria-hidden="true" />
      <div className="hero-ambient-glow-2" aria-hidden="true" />

      {/* Main Foreground Content */}
      <div ref={contentRef} className="hero-content">
        {/* Top Introductory Label */}
        <div className="hero-intro-badge">
          <span className="hero-badge-dot" />
          <span className="hero-badge-text">CREATIVE ENGINEER &amp; DEVELOPER</span>
        </div>

        {/* Center: Oversized Masked Typography */}
        <div className="hero-title-container">
          <div className="hero-title-line">
            <h1 className="hero-name hero-name-first">NIKHIL</h1>
          </div>
          <div className="hero-title-line">
            <h1 className="hero-name hero-name-last text-gradient">TIWARI</h1>
          </div>
        </div>

        {/* Professional Title & Domain Specialization */}
        <div className="hero-role-wrap">
          <span className="hero-role-title">Software Engineer</span>
          <span className="hero-role-divider" aria-hidden="true" />
          <span className="hero-role-tag">Web &amp; Distributed Systems</span>
        </div>

        {/* Verified Concise Biography */}
        <p className="hero-bio">
          Designing and engineering responsive, user-focused software applications
          that combine modern design architecture with clean, scalable code.
        </p>

        {/* Interactive Action CTAs */}
        <div className="hero-cta-group">
          <button
            type="button"
            onClick={handleExploreProjects}
            className="cinematic-btn-primary hero-btn"
          >
            <span>View Projects</span>
            <svg
              className="hero-btn-arrow"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 8H13M13 8L9 4M13 8L9 12"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleContactMe}
            className="cinematic-btn-secondary hero-btn"
          >
            <span>Contact Me</span>
          </button>
        </div>

        {/* Scroll-Down Visual Indicator */}
        <div
          onClick={handleScrollToAbout}
          className="hero-scroll-indicator"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              handleScrollToAbout()
            }
          }}
          aria-label="Scroll down to About section"
        >
          <span className="hero-scroll-text">EXPLORE NARRATIVE</span>
          <div className="hero-scroll-mouse" aria-hidden="true">
            <div className="hero-scroll-wheel" />
          </div>
        </div>
      </div>
    </section>
  )
}
