import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

export default function Education() {
  const containerRef = useRef(null)
  const timelineLineRef = useRef(null)

  const educationEntries = [
    {
      id: 'btech',
      degree: 'Bachelor of Technology (B.Tech)',
      institution: 'Shri Ramswaroop Memorial College of Engineering & Management, Lucknow',
      status: 'Currently Pursuing',
      isCurrent: true,
      boardOrType: 'Undergraduate Degree',
      location: 'Lucknow, Uttar Pradesh',
      summary:
        'Currently pursuing my Bachelor of Technology with intensive focus on programming, software engineering paradigms, modern web technologies, data structures, algorithms, and practical application development.',
      competencies: [
        'Data Structures & Algorithms',
        'Object-Oriented Design',
        'Web Architecture',
        'Database Management',
        'Software Engineering'
      ],
      remoteLogo:
        'https://images.openai.com/static-rsc-4/yRyp_xQEqkBfiIJFJQuzFXN12Iv6aU9dhl7jsduwfzy_RpImh0PDPSQm2mY_TSEdbsIoAvfhitnkccqEx25wQQnGCttLv6Q2JY0yxWnnbAgyONEZ4L4Q1nQIqleXSCtI0B9vj5WYQ1V4rK1LjrEIObm6GQgV20UEfE3imdaNUJw?purpose=inline'
    },
    {
      id: 'class-12',
      degree: 'Senior Secondary Education (Class XII)',
      institution: 'Jawahar Navodaya Vidyalaya, Gurugram',
      status: 'Graduated with Distinction',
      isCurrent: false,
      boardOrType: 'CBSE Board',
      score: '90%',
      location: 'Gurugram, Haryana',
      summary:
        'Successfully completed higher secondary education with a 90% academic record, establishing a solid rigorous foundation in advanced Mathematics, Physics, and foundational Computer Science.',
      competencies: [
        'Mathematics & Calculus',
        'Physics',
        'Computer Science Foundations',
        'Analytical Logic'
      ],
      remoteLogo:
        'https://images.openai.com/static-rsc-4/Rf-9ghlq-CV58NXhoUXH-pLucpPHgMmKka4MgB0h_1TOEwTqE2nYrWoq2OVl57xzJuuaM3IsZm4hSD_UpdehF9-Dg9e3vBbkv0rjdXjkOBFzggFkG9gAPSu6t3I9J03BQXC9BJTKN5KBFCBccY-5g1Lb_7eFjzH2wWVrtESMP-U?purpose=inline'
    },
    {
      id: 'class-10',
      degree: 'Secondary Education (Class X)',
      institution: 'Jawahar Navodaya Vidyalaya, Gurugram',
      status: 'Graduated with Honors',
      isCurrent: false,
      boardOrType: 'CBSE Board',
      score: '87%',
      location: 'Gurugram, Haryana',
      summary:
        'Completed secondary education with strong academic performance (87%), developing deep curiosity for technology, logical reasoning, and programmatic problem-solving.',
      competencies: [
        'Logical Problem Solving',
        'Scientific Foundations',
        'Mathematics',
        'Algorithmic Thinking'
      ],
      remoteLogo:
        'https://images.openai.com/static-rsc-4/Rf-9ghlq-CV58NXhoUXH-pLucpPHgMmKka4MgB0h_1TOEwTqE2nYrWoq2OVl57xzJuuaM3IsZm4hSD_UpdehF9-Dg9e3vBbkv0rjdXjkOBFzggFkG9gAPSu6t3I9J03BQXC9BJTKN5KBFCBccY-5g1Lb_7eFjzH2wWVrtESMP-U?purpose=inline'
    }
  ]

  // Coordinated ScrollTrigger timeline entrance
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
        '.edu-header-badge, .edu-main-title, .edu-header-desc',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
      )

      // Timeline connector line progressive downward reveal
      tl.fromTo(
        timelineLineRef.current,
        { scaleY: 0 },
        { scaleY: 1, duration: 1.1, ease: 'power2.inOut', transformOrigin: 'top center' },
        '-=0.4'
      )

      // Milestone cards staggered entrance
      tl.fromTo(
        '.timeline-milestone-item',
        { opacity: 0, y: 40, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, stagger: 0.18, ease: 'power3.out' },
        '-=0.8'
      )
    },
    { scope: containerRef }
  )

  return (
    <div ref={containerRef} className="cinematic-page education-timeline-page">
      <div className="cinematic-container">
        {/* Section Header */}
        <div className="edu-header-wrap">
          <div className="cinematic-badge cinematic-badge-violet edu-header-badge">
            <span>04 // ACADEMIC PEDAGOGY &amp; FOUNDATIONS</span>
          </div>
          <h1 className="edu-main-title">
            Academic Trajectory &amp; <span className="text-gradient">Continuous Learning</span>
          </h1>
          <p className="edu-header-desc">
            A formal chronicle of computational studies, mathematics, and software engineering development.
          </p>
        </div>

        {/* Vertical Cinematic Timeline */}
        <div className="timeline-wrapper">
          {/* Glowing Animated Connector Spine */}
          <div ref={timelineLineRef} className="timeline-connector-spine" aria-hidden="true">
            <div className="timeline-spine-glow" />
          </div>

          <div className="timeline-milestones-list">
            {educationEntries.map((item, index) => (
              <div
                key={item.id}
                className={`timeline-milestone-item ${item.isCurrent ? 'milestone-active' : ''}`}
              >
                {/* Glowing Node Indicator */}
                <div className="milestone-node-anchor">
                  <div className={`milestone-node-dot ${item.isCurrent ? 'dot-pulse' : ''}`}>
                    <span className="node-dot-core" />
                  </div>
                  <span className="milestone-num">0{index + 1}</span>
                </div>

                {/* Milestone Content Card */}
                <article className="milestone-card cinematic-card">
                  <div className="milestone-topbar">
                    <div className="milestone-degree-group">
                      <h2 className="milestone-degree-title">{item.degree}</h2>
                      <h3 className="milestone-institution">{item.institution}</h3>
                    </div>

                    <div className="milestone-badges">
                      {item.isCurrent ? (
                        <span className="badge-current-status">
                          <span className="status-live-dot" />
                          <span>CURRENTLY PURSUING</span>
                        </span>
                      ) : (
                        item.score && (
                          <span className="badge-distinction">
                            <span>CBSE • {item.score}</span>
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  {/* Body Content with Institution Emblem */}
                  <div className="milestone-body">
                    <div className="milestone-emblem-wrap">
                      <img
                        src={item.remoteLogo}
                        alt={`${item.institution} Emblem`}
                        className="milestone-emblem-img"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                          const fallback = e.currentTarget.parentElement.querySelector('.emblem-fallback')
                          if (fallback) fallback.style.display = 'flex'
                        }}
                      />
                      <div className="emblem-fallback" style={{ display: 'none' }} aria-hidden="true">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                          <path d="M6 12v5c3 3 9 3 12 0v-5" />
                        </svg>
                      </div>
                    </div>

                    <div className="milestone-narrative">
                      <div className="milestone-meta-pills">
                        <span className="meta-pill">{item.boardOrType}</span>
                        <span className="meta-pill">{item.location}</span>
                      </div>

                      <p className="milestone-summary">{item.summary}</p>

                      <div className="milestone-competencies-list">
                        <span className="comp-label">Focus Areas:</span>
                        <div className="comp-tags-wrap">
                          {item.competencies.map((comp) => (
                            <span key={comp} className="cinematic-tag">
                              {comp}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
