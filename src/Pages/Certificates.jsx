import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

export default function Certificates() {
  const containerRef = useRef(null)
  const [activeCertificate, setActiveCertificate] = useState(null)

  const certificatesData = [
    {
      id: 'srdt-mern-internship',
      title: 'Full Stack Development - MERN (Summer Internship)',
      issuer: 'Shri Ramswaroop Digital Technologies Pvt. Ltd. (SRDT)',
      category: 'Summer Internship Training',
      date: 'July 2 – 13, 2026',
      credentialId: 'SRDT/FSD/2026/099',
      signatory: 'HR, SRDT Pvt. Ltd. & Prof. (Dr.) Bhavesh Kr. Chauhan (Director, SRMCEM)',
      description:
        'Awarded Certificate of Appreciation for completing the Summer Internship Training Program on Full Stack Development - MERN conducted by Shri Ramswaroop Digital Technologies Pvt. Ltd. (SRDT Training & Development Division) from 2nd July 2026 to 13th July 2026.',
      competencies: [
        'MERN Stack',
        'MongoDB',
        'Express.js',
        'React',
        'Node.js'
      ],
      imageUrl: '/certificates/srdt-mern-summer-internship.webp',
      pdfUrl: '/certificates/srdt-mern-summer-internship.pdf'
    },
    {
      id: 'hp-life-ai',
      title: 'AI for Beginners',
      issuer: 'HP LIFE | HP Foundation',
      category: 'Artificial Intelligence & Ethics',
      date: 'August 14, 2026',
      credentialId: 'b6eca77a-1e23-431f-9830-cd5031fd803c',
      signatory: 'Michele Malejki (Executive Director, HP Foundation)',
      description:
        'Successfully completed the HP LIFE online course gaining core understanding of AI impacts on the technological landscape, key AI applications, data significance in machine learning, enterprise implementations, and critical ethical implications.',
      competencies: [
        'Artificial Intelligence',
        'Machine Learning Concepts',
        'Data Significance',
        'Enterprise AI Applications',
        'AI Ethics & Governance'
      ],
      imageUrl: '/certificates/hp-life-ai-beginners.webp',
      pdfUrl: '/certificates/hp-life-ai-beginners.pdf'
    },
    {
      id: 'be10x-ai-tools',
      title: 'AI Tools & ChatGPT Workshop',
      issuer: 'be10x',
      category: 'Generative AI & Productivity Engineering',
      date: 'April 12, 2026',
      credentialId: 'be10x Verified Credential',
      signatory: 'Aditya Goenka & Aditya Kachave (Co-founders)',
      description:
        'Completed the hands-on AI tools and ChatGPT workshop. Demonstrating validated competencies in rapid generative presentation synthesis, accelerated data analytics, and high-efficiency AI-assisted code debugging workflows.',
      competencies: [
        'ChatGPT & LLMs',
        'Prompt Engineering',
        'Rapid Data Analysis',
        'AI-Assisted Debugging',
        'Workflow Automation'
      ],
      imageUrl: '/certificates/be10x-ai-tools-chatgpt.webp',
      pdfUrl: '/certificates/be10x-ai-tools-chatgpt.pdf'
    },
    {
      id: 'smart-india-hackathon',
      title: 'Smart India Hackathon 2026',
      issuer: 'Ministry of Education & AICTE (SRMCEM)',
      category: 'National Hackathon & System Prototyping',
      date: '2026',
      credentialId: 'ID: IIC26SIH652',
      signatory: 'Er. Akhil Pandey (IIC) & Prof. (Dr.) Bhavesh Kumar Chauhan (Director, SRMCEM)',
      description:
        'Awarded Certificate of Participation in Smart India Hackathon 2026 organized at Shri Ramswaroop Memorial College of Engineering & Management under MoE’s Innovation Cell (Government of India / AICTE). Recognized for innovative thinking, teamwork, and commitment towards solving national real-world challenges.',
      competencies: [
        'Rapid Prototyping',
        'Hackathon Engineering',
        'Collaborative Teamwork',
        'Solution Architecture',
        'Real-World Problem Solving'
      ],
      imageUrl: '/certificates/smart-india-hackathon-2026.webp',
      pdfUrl: '/certificates/smart-india-hackathon-2026.pdf'
    },
    {
      id: 'trusting-brains-fullstack',
      title: 'Certified Full Stack Web Development Program',
      issuer: 'Trusting Brains IT Services Pvt. Ltd. (MSME)',
      category: 'Full Stack Engineering',
      date: 'July 30, 2026',
      credentialId: 'TRB|JULY|26|',
      signatory: 'Trusting Brains IT Services Assessment Board',
      description:
        'Successfully completed the Certified Full Stack Web Development Program and passed the comprehensive final technical assessment conducted by Trusting Brains IT Services Private Limited with satisfactory performance and technical proficiency.',
      competencies: [
        'Full Stack Architecture',
        'Frontend Systems',
        'Backend Services',
        'Database Management',
        'Production Deployment'
      ],
      imageUrl: '/certificates/trusting-brains-full-stack.webp',
      pdfUrl: '/certificates/trusting-brains-full-stack.pdf'
    },
    {
      id: 'eisystems-python-ds',
      title: 'Python & Data Structures Assessment',
      issuer: 'EISystems Technologies & Robokwik',
      category: 'Algorithmic Evaluation & Data Structures',
      date: 'May 9, 2026',
      credentialId: 'DOCID: EIS/AK/T1825',
      signatory: 'Mallika Srivastava & Mayur Dev Sewak',
      description:
        'Participated in the technical assessment conducted by EISystems Technologies evaluating Python & Data Structures proficiency for AKTU Lucknow students. Placed among the top 29 percent of candidates who registered for the test.',
      competencies: [
        'Python Programming',
        'Data Structures & Algorithms',
        'Algorithmic Analysis',
        'Top 29% Merit Standing',
        'Technical Problem Solving'
      ],
      imageUrl: '/certificates/eisystems-python-data-structures.webp',
      pdfUrl: '/certificates/eisystems-python-data-structures.pdf'
    }
  ]

  // Coordinated ScrollTrigger gallery entrance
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
        '.cert-header-badge, .cert-main-title, .cert-header-desc',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
      )

      tl.fromTo(
        '.certificate-gallery-card',
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, stagger: 0.12, ease: 'power3.out' },
        '-=0.4'
      )
    },
    { scope: containerRef }
  )

  // Modal Keyboard and Body Scroll Locking
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && activeCertificate) {
        setActiveCertificate(null)
      }
    }

    if (activeCertificate) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeCertificate])

  const handleCardMouseMove = (e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    card.style.setProperty('--cert-mouse-x', `${x}px`)
    card.style.setProperty('--cert-mouse-y', `${y}px`)
  }

  return (
    <div ref={containerRef} className="cinematic-page certificates-gallery-page">
      <div className="cinematic-container">
        {/* Section Header */}
        <div className="cert-header-wrap">
          <div className="cinematic-badge cinematic-badge-violet cert-header-badge">
            <span>05 // CREDENTIALS &amp; SPECIALIZATIONS</span>
          </div>
          <h1 className="cert-main-title">
            Certified Competencies &amp; <span className="text-gradient">Verified Accreditations</span>
          </h1>
          <p className="cert-header-desc">
            Verified certifications, summer internship training, and participation credentials across MERN Full Stack Development, Artificial Intelligence, Python &amp; Data Structures, and National Engineering Hackathons.
          </p>
        </div>

        {/* Certificate Gallery Grid */}
        <div className="certificates-gallery-grid">
          {certificatesData.map((cert) => (
            <article
              key={cert.id}
              className="certificate-gallery-card cinematic-card"
              onMouseMove={handleCardMouseMove}
              onClick={() => setActiveCertificate(cert)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveCertificate(cert)
                }
              }}
              aria-haspopup="dialog"
              aria-label={`View certificate for ${cert.title}`}
            >
              <div className="certificate-card-glow" aria-hidden="true" />

              {/* Certificate Image Frame */}
              <div className="cert-thumb-frame">
                <img
                  src={cert.imageUrl}
                  alt={`Certificate for ${cert.title}`}
                  className="cert-thumb-img"
                  loading="lazy"
                  onError={(e) => {
                    if (e.currentTarget.src.endsWith('.webp')) {
                      e.currentTarget.src = cert.imageUrl.replace('.webp', '.png')
                    } else {
                      e.currentTarget.style.display = 'none'
                      const fallback = e.currentTarget.parentElement.querySelector('.cert-img-fallback')
                      if (fallback) fallback.style.display = 'flex'
                    }
                  }}
                />
                <div className="cert-img-fallback" style={{ display: 'none' }} aria-hidden="true">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                </div>

                <div className="cert-zoom-overlay">
                  <span className="zoom-icon-badge">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                    <span>Click to inspect</span>
                  </span>
                </div>
              </div>

              {/* Certificate Details */}
              <div className="cert-card-info">
                <div className="cert-meta-header">
                  <span className="cert-category-pill">{cert.category}</span>
                  <span className="cert-date-pill">{cert.date}</span>
                </div>
                <h2 className="cert-title">{cert.title}</h2>
                <span className="cert-issuer-text">{cert.issuer}</span>
                <p className="cert-desc">{cert.description}</p>

                <div className="cert-competencies-wrap">
                  {cert.competencies.map((comp) => (
                    <span key={comp} className="cinematic-tag">
                      {comp}
                    </span>
                  ))}
                </div>

                <div className="cert-card-cta">
                  <span className="cert-cta-text">Inspect Credential</span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12l6-6M11 12V6H5" />
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Certificate Lightbox Modal */}
      {activeCertificate && (
        <div
          className="cert-lightbox-backdrop"
          onClick={() => setActiveCertificate(null)}
          role="presentation"
        >
          <div
            className="cert-lightbox-dialog cinematic-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-lightbox-title"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Header */}
            <div className="lightbox-header">
              <div>
                <div className="lightbox-cat-row">
                  <span className="lightbox-cat-badge">{activeCertificate.category}</span>
                  <span className="lightbox-date-badge">{activeCertificate.date}</span>
                </div>
                <h2 id="cert-lightbox-title" className="lightbox-title">
                  {activeCertificate.title}
                </h2>
                <span className="lightbox-issuer-name">{activeCertificate.issuer}</span>
              </div>
              <button
                type="button"
                className="lightbox-close-btn"
                onClick={() => setActiveCertificate(null)}
                aria-label="Close Certificate Preview"
              >
                ✕
              </button>
            </div>

            {/* Lightbox Preview Frame */}
            <div className="lightbox-preview-wrap">
              <img
                src={activeCertificate.imageUrl}
                alt={`Full Certificate preview: ${activeCertificate.title}`}
                className="lightbox-full-img"
                onError={(e) => {
                  if (e.currentTarget.src.endsWith('.webp')) {
                    e.currentTarget.src = activeCertificate.imageUrl.replace('.webp', '.png')
                  } else {
                    e.currentTarget.style.display = 'none'
                    const fallback = e.currentTarget.parentElement.querySelector('.lightbox-fallback')
                    if (fallback) fallback.style.display = 'flex'
                  }
                }}
              />
              <div className="lightbox-fallback" style={{ display: 'none' }} aria-hidden="true">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                </svg>
                <p>Verified Course Completion Credential</p>
              </div>
            </div>

            {/* Lightbox Metadata & Verification Grid */}
            <div className="lightbox-meta-grid">
              <div className="lightbox-meta-item">
                <span className="lightbox-meta-label">Issuing Authority</span>
                <span className="lightbox-meta-val">{activeCertificate.issuer}</span>
              </div>
              <div className="lightbox-meta-item">
                <span className="lightbox-meta-label">Credential / Verification ID</span>
                <span className="lightbox-meta-val lightbox-mono-val">{activeCertificate.credentialId}</span>
              </div>
              <div className="lightbox-meta-item">
                <span className="lightbox-meta-label">Issue Date</span>
                <span className="lightbox-meta-val">{activeCertificate.date}</span>
              </div>
              {activeCertificate.signatory && (
                <div className="lightbox-meta-item">
                  <span className="lightbox-meta-label">Authorized Signatory</span>
                  <span className="lightbox-meta-val">{activeCertificate.signatory}</span>
                </div>
              )}
            </div>

            {/* Lightbox Curriculum Description */}
            <div className="lightbox-body">
              <p className="lightbox-desc">{activeCertificate.description}</p>

              <div className="lightbox-skills-section">
                <span className="lightbox-skills-label">Validated Competencies:</span>
                <div className="lightbox-chips">
                  {activeCertificate.competencies.map((comp) => (
                    <span key={comp} className="cinematic-badge">
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Lightbox Footer Actions */}
            <div className="lightbox-footer">
              {activeCertificate.pdfUrl && (
                <a
                  href={activeCertificate.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary lightbox-btn"
                >
                  <span>Open Official PDF</span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12l6-6M11 12V6H5" />
                  </svg>
                </a>
              )}
              <button
                type="button"
                className="btn btn-secondary lightbox-btn"
                onClick={() => setActiveCertificate(null)}
              >
                <span>Close Preview</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
