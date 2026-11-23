import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
  const containerRef = useRef(null)
  const marqueeRef = useRef(null)
  const bentoGridRef = useRef(null)

  // 1. Coordinated ScrollTrigger Entrance
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReducedMotion) return

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none none'
        }
      })

      // Section header entrance
      tl.fromTo(
        '.skills-header-badge, .skills-main-title, .skills-subtitle',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
      )

      // Marquee entrance
      tl.fromTo(
        marqueeRef.current,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      )

      // Bento cards staggered entrance
      tl.fromTo(
        '.skill-bento-card',
        { opacity: 0, y: 35, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, stagger: 0.1, ease: 'power3.out' },
        '-=0.5'
      )
    },
    { scope: containerRef }
  )

  // 2. Interactive Card Tilt Handler for Bento Cards
  const handleCardMouseMove = (e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -6
    const rotateY = ((x - centerX) / centerX) * 6

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`
    card.style.setProperty('--card-mouse-x', `${x}px`)
    card.style.setProperty('--card-mouse-y', `${y}px`)
  }

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)'
  }

  // Verified Marquee Items (duplicated for seamless 100% infinite CSS loop)
  const marqueeItems = [
    { name: 'React', tag: 'UI Library' },
    { name: 'JavaScript', tag: 'Language' },
    { name: 'Python', tag: 'Backend & Data' },
    { name: 'Java', tag: 'Core & OOP' },
    { name: 'HTML5', tag: 'Semantic Web' },
    { name: 'CSS3', tag: 'Modern Layout' },
    { name: 'Flask', tag: 'Python Framework' },
    { name: 'Node.js', tag: 'Runtime' },
    { name: 'MongoDB', tag: 'NoSQL Database' },
    { name: 'C++', tag: 'Algorithms' },
    { name: 'DSA', tag: 'Problem Solving' },
    { name: 'Yahoo Finance API', tag: 'Data Streaming' }
  ]

  // Category Bento Specifications
  const skillCategories = [
    {
      id: 'frontend',
      title: 'Frontend Engineering',
      tagline: 'Modern, reactive & accessible user interfaces',
      accentColor: 'cyan',
      skills: ['HTML', 'CSS', 'JavaScript', 'React'],
      highlights: ['Responsive Layouts', 'Component Lifecycle', 'State Architecture']
    },
    {
      id: 'backend',
      title: 'Backend Architecture',
      tagline: 'Robust server logic, APIs & computation',
      accentColor: 'violet',
      skills: ['Java', 'Python', 'Flask', 'Node.js'],
      highlights: ['RESTful Routing', 'Request Handling', 'Modular Services']
    },
    {
      id: 'database',
      title: 'Database Systems',
      tagline: 'Persistent stores, schemas & data access',
      accentColor: 'cyan',
      skills: ['MongoDB', 'Database Management'],
      highlights: ['CRUD Operations', 'Schema Design', 'Data Consistency']
    },
    {
      id: 'cs-core',
      title: 'Computer Science Core',
      tagline: 'Algorithmic efficiency & software fundamentals',
      accentColor: 'violet',
      skills: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming (OOP)',
        'Collections Framework',
        'Exception Handling',
        'File Handling',
        'C++'
      ],
      highlights: ['Time & Space Complexity', 'Inheritance & Polymorphism', 'Robust Error Guards']
    },
    {
      id: 'tools-apis',
      title: 'Tools & Integration',
      tagline: 'External streaming, queues & ecosystems',
      accentColor: 'cyan',
      skills: ['Yahoo Finance API'],
      highlights: ['Queue Updates', 'Real-Time Fetching', 'API Integration']
    }
  ]

  return (
    <section ref={containerRef} className="skills-cinematic-section">
      {/* Section Header */}
      <div className="skills-header-wrap">
        <div className="cinematic-badge cinematic-badge-violet skills-header-badge">
          <span>02 // TECHNICAL ARSENAL</span>
        </div>
        <h2 className="skills-main-title">
          Technologies &amp; <span className="text-gradient">Architectural Capabilities</span>
        </h2>
        <p className="skills-subtitle">
          A structured survey of core languages, frameworks, algorithms, and data paradigms applied across my work.
        </p>
      </div>

      {/* Part 1: Seamless Infinite Marquee */}
      <div ref={marqueeRef} className="skills-marquee-container" aria-label="Continuous technology showcase">
        <div className="marquee-fade-left" aria-hidden="true" />
        <div className="marquee-fade-right" aria-hidden="true" />

        <div className="skills-marquee-track">
          {/* Primary loop track */}
          <div className="marquee-group">
            {marqueeItems.map((item, idx) => (
              <div key={`m1-${idx}`} className="marquee-item">
                <span className="marquee-item-dot" />
                <span className="marquee-item-name">{item.name}</span>
                <span className="marquee-item-tag">{item.tag}</span>
              </div>
            ))}
          </div>

          {/* Exact duplicate for seamless continuous 100% loop */}
          <div className="marquee-group" aria-hidden="true">
            {marqueeItems.map((item, idx) => (
              <div key={`m2-${idx}`} className="marquee-item">
                <span className="marquee-item-dot" />
                <span className="marquee-item-name">{item.name}</span>
                <span className="marquee-item-tag">{item.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Part 2: Interactive Bento-Style Skill Cards */}
      <div ref={bentoGridRef} className="skills-bento-grid">
        {skillCategories.map((cat) => (
          <div
            key={cat.id}
            className={`skill-bento-card cinematic-card skill-bento-${cat.id}`}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
          >
            <div className="skill-bento-ambient-glow" aria-hidden="true" />

            <div className="skill-bento-header">
              <div className="skill-bento-badge">
                <span className={`bento-category-dot dot-${cat.accentColor}`} />
                <span className="bento-category-label">{cat.title}</span>
              </div>
              <p className="skill-bento-tagline">{cat.tagline}</p>
            </div>

            <div className="skill-bento-body">
              <div className="skill-chips-list">
                {cat.skills.map((skill) => (
                  <span key={skill} className="skill-chip">
                    <span className="skill-chip-bullet">▹</span>
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-bento-footer">
              <div className="skill-highlights-list">
                {cat.highlights.map((h, i) => (
                  <span key={i} className="skill-highlight-tag">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
