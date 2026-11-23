import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

function GitHubIcon() {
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
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}

function ExternalArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12l6-6M11 12V6H5" />
    </svg>
  )
}

export default function Projects() {
  const containerRef = useRef(null)
  const projectsListRef = useRef(null)
  const [filter, setFilter] = useState('all')
  const [activeModalProject, setActiveModalProject] = useState(null)

  // Verified Project Data preserving all authentic features, stacks, and links
  const projectsData = [
    {
      id: 'sih-skillsync',
      title: 'Academia–Industry Skill Intelligence Platform',
      category: 'Smart India Hackathon • Enterprise EdTech',
      tags: ['fullstack', 'ai', 'systems'],
      status: 'completed',
      statusLabel: 'Major SIH Project',
      description:
        'An enterprise skill intelligence and opportunity matchmaking platform engineered for Smart India Hackathon to bridge the divide between academic curricula and industrial hiring demands. Unifies students, educational institutions, academicians, and corporate partners with automated skill gap diagnostics.',
      features: [
        'Multi-stakeholder RBAC architecture uniting Students, Institutions, Academicians, and Industry Partners',
        'Weighted Match Engine: 50% Skill Match, 20% Career Alignment, 10% Experience, 10% Assessment, 10% Preference',
        'Enterprise database architecture: MySQL 8.0 with 67 relational tables and 36 Umzug schema migrations applied',
        'Automated skill gap diagnostics paired with personalized AI learning roadmaps via Google Gemini API',
        'Institutional batch management, departmental affiliations, and corporate placement analytics'
      ],
      technologies: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'TanStack Query',
        'Recharts',
        'Node.js',
        'Express.js',
        'MySQL 8',
        'Sequelize',
        'Umzug',
        'Google Gemini AI'
      ],
      metricsLabel: '67 Tables • 36 Migrations',
      visualType: 'network',
      githubUrl: 'https://github.com/tiwarinikhil-tech/SIH2026-SkillSync-Ps44'
    },
    {
      id: 'codejudge',
      title: 'CodeJudge – Online Coding & Assessment Platform',
      category: 'Developer Tools & Algorithmic Evaluation',
      tags: ['fullstack', 'systems'],
      status: 'completed',
      statusLabel: 'Core Architecture Developed',
      description:
        'A scalable LeetCode-style algorithmic problem solving and technical evaluation platform where users explore programming challenges, test cases, and multilingual code templates with protected administrative question management pipelines.',
      features: [
        'Token-authenticated security middleware protecting administrative question CRUD under /questions/admin',
        'Sequelize ORM architecture modeling User, Question, TestCase, and LanguageTemplate entities',
        'Public problem cataloging with slug routing (GET /questions, GET /questions/:slug)',
        'User authentication, developer profile management, and password update pipelines',
        'Question metadata: difficulty points, constraints, examples, and test cases'
      ],
      technologies: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MySQL',
        'Sequelize ORM'
      ],
      metricsLabel: 'Relational Problem Schema',
      visualType: 'codejudge',
      githubUrl: 'https://github.com/tiwarinikhil-tech/codejudge'
    },
    {
      id: 'civic-ai',
      title: 'CivicAI – Legal & Civic AI Assistant',
      category: 'Applied Generative AI & CivicTech',
      tags: ['fullstack', 'ai'],
      status: 'completed',
      statusLabel: 'Deployed & Live',
      description:
        'An AI-powered civic advisory application designed to demystify complex legal and civic problems for everyday citizens. Leverages Google Gemini to analyze legal disputes—such as tenancy and security deposit conflicts—into structured, actionable legal remedies.',
      features: [
        'Google Gemini API integration for natural language legal and civic query decomposition',
        'Decoupled multi-cloud deployment: React frontend on Vercel, Express backend on Render',
        'Resilient CORS and SPA routing configurations with Vite 404 rewrite handling',
        'Real-world contextual advice: tenant-landlord disputes, security deposits, and civic rights',
        'Planned roadmap for voice-driven inputs and multilingual civic translation'
      ],
      technologies: [
        'React',
        'Vite',
        'Node.js',
        'Express.js',
        'Google Gemini API',
        'Vercel',
        'Render',
        'REST APIs'
      ],
      metricsLabel: 'Deployed on Vercel & Render',
      visualType: 'civic',
      githubUrl: 'https://github.com/tiwarinikhil-tech/civic-ai'
    },
    {
      id: 'bitebox',
      title: 'BiteBox – Food Ordering & Delivery Platform',
      category: 'Full-Stack E-Commerce & Logistics',
      tags: ['fullstack'],
      status: 'completed',
      statusLabel: 'Full-Stack System',
      description:
        'A food exploration and delivery platform inspired by Zomato. Engineered with end-to-end customer ordering workflows, catalog exploration, and custom Razorpay payment processing on a dedicated Node/Express backend.',
      features: [
        'Complete food ordering workflow with cart lifecycle and checkout state management',
        'Razorpay payment gateway integration with backend creation endpoint: /api/payment/create-payment',
        'Node.js and Express.js backend API architecture operating on port 8000',
        'Clean architectural decisions avoiding unnecessary middleware bloat',
        'Resilient GitHub recovery and deployment lifecycle'
      ],
      technologies: [
        'Node.js',
        'Express.js',
        'JavaScript',
        'Razorpay Payments API',
        'HTML5',
        'CSS3',
        'REST APIs'
      ],
      metricsLabel: 'Razorpay Payment API',
      visualType: 'bitebox',
      githubUrl: 'https://github.com/tiwarinikhil-tech/zomato-demo-nikhiltiwari'
    },
    {
      id: 'midas-core',
      title: 'Midas Core – Financial Transaction System',
      category: 'Financial Engineering & Event Streaming',
      tags: ['systems'],
      status: 'completed',
      statusLabel: 'Backend-Focused Engine',
      description:
        'A backend-oriented financial transaction and balance management system architected for event-driven financial communication, high-throughput balance auditing, and decoupled message ingestion.',
      features: [
        'Event-driven architecture powered by Apache Kafka topic streaming (trader-updates)',
        'RESTful account balance auditing endpoints (/balance) operating on port 33400',
        'In-memory transactional persistence and state management using H2 Database',
        'Enterprise Java and Spring Boot architecture designed for reliability and strict balance auditing'
      ],
      technologies: [
        'Java',
        'Spring Boot',
        'Apache Kafka',
        'H2 Database',
        'REST APIs',
        'Event-Driven Systems'
      ],
      metricsLabel: 'Kafka Event Streaming',
      visualType: 'midas',
      githubUrl: null
    },
    {
      id: 'portfolio-website',
      title: 'Cinematic Developer Portfolio',
      category: 'Interactive Web Architecture & Motion Systems',
      tags: ['fullstack'],
      status: 'completed',
      statusLabel: 'Live & High-Performance',
      description:
        'A personal developer portfolio showcasing software engineering systems, verified credentials, and interactive architectures. Engineered with dark cinematic tokens, 60 FPS GSAP physics, and accessible modals.',
      features: [
        'Dark cinematic atmosphere with electric violet/cyan design tokens and fluid typography',
        'GSAP ScrollTrigger reveals, interactive 3D card tilt physics, and canvas particle constellation',
        'Accessible WAI-ARIA modals with keyboard navigation, body scroll locking, and click-outside dismissal',
        'Responsive layout tested across 375px mobile handhelds to 4K displays with zero horizontal overflow'
      ],
      technologies: [
        'React 19',
        'Vite 8',
        'GSAP Motion',
        '@gsap/react',
        'React Router 7',
        'CSS Custom Tokens'
      ],
      metricsLabel: 'React 19 • GSAP Motion',
      visualType: 'viewport',
      githubUrl: 'https://github.com/tiwarinikhil-tech/portfolio'
    }
  ]

  const filterTabs = [
    { key: 'all', label: 'All Projects' },
    { key: 'fullstack', label: 'Full Stack & Web' },
    { key: 'ai', label: 'AI & Intelligence' },
    { key: 'systems', label: 'Backend & Distributed' }
  ]

  const filteredProjects = projectsData.filter((p) => {
    if (filter === 'all') return true
    return p.tags && p.tags.includes(filter)
  })

  // 1. GSAP ScrollTrigger Entrance Animation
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

      tl.fromTo(
        '.projects-header-badge, .projects-main-title, .projects-header-desc, .projects-filter-bar',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
      )

      tl.fromTo(
        '.cinematic-project-card',
        { opacity: 0, y: 40, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, stagger: 0.12, ease: 'power3.out' },
        '-=0.4'
      )
    },
    { scope: containerRef, dependencies: [filter] }
  )

  // 2. High-Performance 3D Card Tilt
  const handleCardMouseMove = (e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -5
    const rotateY = ((x - centerX) / centerX) * 5

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
    card.style.setProperty('--proj-mouse-x', `${x}px`)
    card.style.setProperty('--proj-mouse-y', `${y}px`)
  }

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)'
  }

  // 3. Modal Keyboard & Body Scroll Handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && activeModalProject) {
        setActiveModalProject(null)
      }
    }

    if (activeModalProject) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeModalProject])

  // Abstract Visual Renderers per project domain
  const renderVisualPreview = (type) => {
    switch (type) {
      case 'network':
        return (
          <div className="project-abstract-visual visual-network" aria-hidden="true">
            <div className="network-schematic">
              <div className="network-header">
                <span className="network-label">SIH // SKILL_INTELLIGENCE_ENGINE</span>
                <span className="network-chip">67 TABLES</span>
              </div>
              <div className="network-nodes-row">
                <div className="net-node node-student">STUDENTS</div>
                <div className="net-connector" />
                <div className="net-node node-core">50% MATCH</div>
                <div className="net-connector" />
                <div className="net-node node-industry">INDUSTRY</div>
              </div>
              <div className="network-meta-row">
                <span className="net-pill">UMZUG: 36/36</span>
                <span className="net-pill">GEMINI_ROADMAP</span>
              </div>
            </div>
          </div>
        )
      case 'codejudge':
        return (
          <div className="project-abstract-visual visual-codejudge" aria-hidden="true">
            <div className="codejudge-terminal">
              <div className="terminal-header">
                <span className="term-dot" />
                <span className="term-dot" />
                <span className="term-dot" />
                <span className="term-title">CODEJUDGE // SEQUELIZE_ORM</span>
              </div>
              <div className="codejudge-body">
                <div className="judge-status-line">
                  <span className="judge-prompt">GET /questions/:slug</span>
                  <span className="judge-result">200 OK</span>
                </div>
                <div className="testcases-row">
                  <span className="tc-badge passed">TC1: PASS</span>
                  <span className="tc-badge passed">TC2: PASS</span>
                  <span className="tc-badge passed">TC3: PASS</span>
                  <span className="tc-badge auth">ADMIN_AUTH: OK</span>
                </div>
              </div>
            </div>
          </div>
        )
      case 'civic':
        return (
          <div className="project-abstract-visual visual-civic" aria-hidden="true">
            <div className="civic-console">
              <div className="civic-header">
                <span className="civic-badge">GEMINI_API // LEGAL_ADVISORY</span>
                <span className="civic-live">LIVE</span>
              </div>
              <div className="civic-wave-box">
                <svg viewBox="0 0 280 40" className="civic-svg">
                  <path
                    d="M0 20 Q 35 5, 70 20 T 140 20 T 210 10 T 280 20"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M0 20 Q 40 32, 80 20 T 160 20 T 240 28 T 280 20"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="1.5"
                    strokeOpacity="0.7"
                  />
                </svg>
              </div>
              <div className="civic-tags">
                <span className="civic-pill">TENANCY_DISPUTE</span>
                <span className="civic-pill">REMEDY_EXTRACTED</span>
              </div>
            </div>
          </div>
        )
      case 'bitebox':
        return (
          <div className="project-abstract-visual visual-bitebox" aria-hidden="true">
            <div className="bitebox-pipeline">
              <div className="bitebox-header">
                <span className="bitebox-brand">BITEBOX // ORDER_GATEWAY</span>
                <span className="bitebox-port">:8000</span>
              </div>
              <div className="bitebox-flow">
                <span className="flow-step">CART_CHECKOUT</span>
                <span className="flow-arrow">→</span>
                <span className="flow-step active">RAZORPAY_CREATE</span>
                <span className="flow-arrow">→</span>
                <span className="flow-step">DISPATCH</span>
              </div>
              <div className="bitebox-meta">
                <span className="bb-pill">/api/payment/create-payment</span>
                <span className="bb-pill success">VERIFIED</span>
              </div>
            </div>
          </div>
        )
      case 'midas':
        return (
          <div className="project-abstract-visual visual-midas" aria-hidden="true">
            <div className="midas-stream">
              <div className="midas-header">
                <span className="midas-label">KAFKA_STREAM // TRADER-UPDATES</span>
                <span className="midas-badge">:33400</span>
              </div>
              <div className="midas-meter">
                <svg viewBox="0 0 280 50" className="midas-svg">
                  <polyline
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="2"
                    points="5,40 35,32 70,36 105,22 140,26 175,12 210,18 245,6 275,10"
                  />
                  <circle cx="275" cy="10" r="4" fill="#06b6d4" />
                </svg>
              </div>
              <div className="midas-tags">
                <span className="midas-pill">EVENT_DRIVEN</span>
                <span className="midas-pill">H2_TRANSACTIONAL</span>
                <span className="midas-pill">GET /balance</span>
              </div>
            </div>
          </div>
        )
      case 'viewport':
      default:
        return (
          <div className="project-abstract-visual visual-viewport" aria-hidden="true">
            <div className="viewport-mockup">
              <div className="viewport-header">
                <span className="viewport-dot" />
                <span className="viewport-dot" />
                <span className="viewport-dot" />
                <span className="viewport-url">localhost:5173 // portfolio</span>
              </div>
              <div className="viewport-content-schematic">
                <div className="schematic-hero-line" />
                <div className="schematic-cards-row">
                  <div className="schematic-card-block" />
                  <div className="schematic-card-block" />
                </div>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div ref={containerRef} className="cinematic-page projects-showcase-page">
      <div className="cinematic-container">
        {/* Section Header */}
        <div className="projects-header-wrap">
          <div className="cinematic-badge cinematic-badge-violet projects-header-badge">
            <span>03 // SELECTED WORKS &amp; CASE STUDIES</span>
          </div>
          <h1 className="projects-main-title">
            Architectural Systems &amp; <span className="text-gradient">Engineered Solutions</span>
          </h1>
          <p className="projects-header-desc">
            A production catalog of full-stack platforms, event-driven backends, and AI-powered systems
            engineered with modern web architectures.
          </p>

          {/* Interactive Category Filter Bar */}
          <div className="projects-filter-bar" role="tablist" aria-label="Project category filter">
            {filterTabs.map((tab) => {
              const count =
                tab.key === 'all'
                  ? projectsData.length
                  : projectsData.filter((p) => p.tags && p.tags.includes(tab.key)).length
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.key}
                  className={`filter-btn ${filter === tab.key ? 'active' : ''}`}
                  onClick={() => setFilter(tab.key)}
                >
                  {tab.label} ({count})
                </button>
              )
            })}
          </div>
        </div>

        {/* Cinematic Projects Showcase Grid */}
        <div ref={projectsListRef} className="projects-showcase-grid">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="cinematic-project-card cinematic-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className="project-card-ambient-glow" aria-hidden="true" />

              {/* Top Card Metadata */}
              <div className="project-card-topbar">
                <span className="project-category-tag">{project.category}</span>
                <div className="project-status-indicator status-done">
                  <span className="status-dot" aria-hidden="true" />
                  <span>{project.statusLabel}</span>
                </div>
              </div>

              {/* Abstract Interactive Visual Preview Area */}
              <div className="project-preview-container">
                {renderVisualPreview(project.visualType)}
              </div>

              {/* Core Narrative Body */}
              <div className="project-card-body">
                <h2 className="project-card-title">{project.title}</h2>
                <p className="project-card-description">{project.description}</p>

                <div className="project-key-features">
                  <span className="features-headline">Verified Core Features:</span>
                  <ul className="features-checklist">
                    {project.features.map((feature, i) => (
                      <li key={i}>
                        <span className="feature-marker">▹</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Footer Actions & Stack */}
              <div className="project-card-footer">
                <div className="project-tags-wrap">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className="cinematic-tag">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="cinematic-tag tag-more">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                <div className="project-actions-row">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-github-link"
                      aria-label={`View GitHub repository for ${project.title}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <GitHubIcon />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveModalProject(project)}
                    className="project-inspect-btn"
                    aria-haspopup="dialog"
                  >
                    <span>Inspect Architecture</span>
                    <ExternalArrowIcon />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Project Inspection Modal Dialog */}
      {activeModalProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setActiveModalProject(null)}
          role="presentation"
        >
          <div
            className="project-modal-dialog cinematic-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="modal-header">
              <div>
                <span className="modal-category">{activeModalProject.category}</span>
                <h2 id="modal-project-title" className="modal-title">
                  {activeModalProject.title}
                </h2>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActiveModalProject(null)}
                aria-label="Close Project Details Dialog"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="modal-body">
              <div className="modal-status-pill">
                <span className="modal-dot" />
                <span>STATUS: {activeModalProject.statusLabel.toUpperCase()}</span>
              </div>

              <div className="modal-section">
                <h3>System Overview</h3>
                <p className="modal-desc">{activeModalProject.description}</p>
              </div>

              <div className="modal-section">
                <h3>Implemented Architecture &amp; Features</h3>
                <ul className="modal-features-list">
                  {activeModalProject.features.map((feat, idx) => (
                    <li key={idx}>
                      <span className="modal-feat-bullet">▹</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h3>Technology Arsenal</h3>
                <div className="modal-tech-chips">
                  {activeModalProject.technologies.map((t) => (
                    <span key={t} className="cinematic-badge">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="modal-footer">
              {activeModalProject.githubUrl ? (
                <a
                  href={activeModalProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary modal-action-btn"
                >
                  <GitHubIcon />
                  <span>View GitHub Repository</span>
                  <ExternalArrowIcon />
                </a>
              ) : (
                <div className="modal-internal-pill">
                  <span>Backend Core Engine • Internal Architecture</span>
                </div>
              )}

              <button
                type="button"
                className="btn btn-secondary modal-action-btn"
                onClick={() => setActiveModalProject(null)}
              >
                <span>Dismiss Overview</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
