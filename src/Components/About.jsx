import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import myImage from '../assets/myimage.jpeg'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const containerRef = useRef(null)
  const portraitCardRef = useRef(null)

  // 1. Coordinated ScrollTrigger Entrance Animations
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReducedMotion) return

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 82%',
          end: 'bottom 20%',
          toggleActions: 'play none none none'
        }
      })

      // Section header entrance
      tl.fromTo(
        '.about-header-badge, .about-section-heading',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
      )

      // Portrait card reveal
      tl.fromTo(
        portraitCardRef.current,
        { opacity: 0, scale: 0.94, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'power3.out' },
        '-=0.5'
      )

      // Narrative paragraphs line-by-line reveal
      tl.fromTo(
        '.about-paragraph',
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' },
        '-=0.6'
      )

      // Highlight cards stagger
      tl.fromTo(
        '.about-bento-item',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' },
        '-=0.4'
      )
    },
    { scope: containerRef }
  )

  // 2. High-Performance 3D Card Tilt on Pointer Interaction
  const handleMouseMove = (e) => {
    const card = portraitCardRef.current
    if (!card) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -7
    const rotateY = ((x - centerX) / centerX) * 7

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)
  }

  const handleMouseLeave = () => {
    const card = portraitCardRef.current
    if (!card) return
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  }

  return (
    <section ref={containerRef} className="about-editorial-section">
      {/* Section Header */}
      <div className="about-header-wrap">
        <div className="cinematic-badge cinematic-badge-violet about-header-badge">
          <span>01 // IDENTITY &amp; PHILOSOPHY</span>
        </div>
        <h2 className="about-section-heading">
          Engineering with Purpose, <span className="text-gradient">Precision &amp; Vision</span>
        </h2>
      </div>

      <div className="about-editorial-grid">
        {/* Left: 3D Holographic Portrait Card */}
        <div
          ref={portraitCardRef}
          className="about-portrait-card cinematic-card"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="about-portrait-glow" aria-hidden="true" />
          <div className="about-image-frame">
            <img
              src={myImage}
              alt="Nikhil Tiwari — Software Engineer"
              className="about-image-actual"
              loading="lazy"
            />
            <div className="about-image-scanline" aria-hidden="true" />
          </div>

          <div className="about-portrait-info">
            <h3 className="about-portrait-name">Nikhil Tiwari</h3>
            <div className="about-portrait-role">
              <span className="about-role-dot" aria-hidden="true" />
              <span>Software Engineer</span>
            </div>

            <div className="about-portrait-tags">
              <span className="about-pill-tag">Web Systems</span>
              <span className="about-pill-tag">Software Design</span>
              <span className="about-pill-tag">Problem Solving</span>
            </div>
          </div>
        </div>

        {/* Right: Narrative & Editorial Bento Pillars */}
        <div className="about-narrative-column">
          <div className="about-story-lead">
            <h3 className="about-subheadline">
              Combining architectural rigor with responsive, human-centered software engineering.
            </h3>
          </div>

          <div className="about-paragraphs-wrap">
            <p className="about-paragraph">
              I am a passionate <strong className="text-cyan">Software Engineer</strong> with a strong
              interest in web development, software design, and problem-solving. I thrive on creating
              responsive, user-friendly applications that seamlessly combine robust back-end logic
              with clean, modern interfaces.
            </p>

            <p className="about-paragraph">
              My technical foundation spans <strong className="text-violet">HTML, CSS, JavaScript, React, Java, Python</strong>,
              and comprehensive database management. I continuously explore modern paradigms and frameworks to elevate
              system scalability, performance, and adhere to industry architectural best practices.
            </p>

            <p className="about-paragraph">
              Enthusiastic about collaborative development and solving real-world challenges, my mission is to architect
              efficient, scalable, and impactful software solutions while advancing as a continuous learner in modern engineering.
            </p>
          </div>

          {/* Three Distinctive Highlight Pillars */}
          <div className="about-bento-highlights">
            <div className="about-bento-item">
              <div className="about-bento-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>
              <h4 className="about-bento-title">System Architecture</h4>
              <p className="about-bento-desc">
                Focusing on clean modular structure, reusable design patterns, and maintainable codebases.
              </p>
            </div>

            <div className="about-bento-item">
              <div className="about-bento-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                </svg>
              </div>
              <h4 className="about-bento-title">Algorithmic Mindset</h4>
              <p className="about-bento-desc">
                Rigorous grounding in data structures, algorithmic complexity, OOP, and data consistency.
              </p>
            </div>

            <div className="about-bento-item">
              <div className="about-bento-icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <h4 className="about-bento-title">Modern Delivery</h4>
              <p className="about-bento-desc">
                Dedicated to responsive multi-device fidelity, intuitive user experience, and continuous refinement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
