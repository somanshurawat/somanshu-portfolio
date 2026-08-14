import { useEffect, useState } from 'react'
import './App.css'

const navItems = [
  ['Work', 'work'],
  ['About', 'about'],
  ['Journey', 'journey'],
  ['Skills', 'skills'],
  ['Contact', 'contact'],
]

const skills = [
  'React.js',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'MSSQL',
  'MySQL',
  'MongoDB',
  'JavaScript (ES6+)',
  'Java',
  'Rule Engines',
  'SOP Modules',
  'KPI Scorecards',
  'ETL & Data Pipelines',
  'RESTful APIs',
  'SQLi & Auth Hardening',
  'Firebase',
  'Git & GitHub',
  'Postman',
]

const disciplines = [
  {
    label: 'Full-Stack',
    title: 'Interfaces with robust engines.',
    copy: 'Production React.js and Node.js web applications, dynamic rule engines, and real-time SOP monitoring platforms.',
    image: '/images/frontend_illust.png',
    tone: 'cyan',
    tags: ['React.js', 'Node.js', 'Rule Engines'],
  },
  {
    label: 'Backend & Data',
    title: 'Pipelines that stay resilient.',
    copy: 'High-throughput REST APIs, multi-tenant databases (PostgreSQL/MSSQL/MySQL), ETL sync, and transactional workflows.',
    image: '/images/backend_illust.png',
    tone: 'violet',
    tags: ['Express', 'PostgreSQL', 'ETL Automation'],
  },
  {
    label: 'Reliability & Integrations',
    title: 'Hardened systems & live feeds.',
    copy: 'SQLi & authentication hardening, automated SMTP alert pipelines, Firebase real-time notifications, and bulk data processing.',
    image: '/images/creative_illust.png',
    tone: 'coral',
    tags: ['Security', 'Firebase', 'SMTP Alerts'],
  },
]

const projects = [
  {
    id: '01',
    category: 'enterprise',
    client: 'BNB Cognira',
    type: 'Enterprise Platform · Rule Engine',
    title: 'Command Center Platform',
    short: 'SOP automation & multi-source configurable rule engine.',
    description:
      'Built an enterprise Command Center platform featuring a Standard Operating Procedure (SOP) module and a configurable rule engine for defining complex operational rules across disparate data streams (temperature, HVAC, pipeline metrics, and integration jobs). Owned both frontend and backend logic to enable dynamic rule authoring and live telemetry monitoring.',
    highlights: [
      'Built a configurable rule engine evaluating real-time triggers across temperature, HVAC, pipeline data, and background jobs.',
      'Designed an SOP module establishing automated operational responses and incident procedures.',
      'Owned end-to-end full stack architecture using React.js on the frontend and Node.js on the backend.',
    ],
    stack: ['React.js', 'Node.js', 'Express', 'Rule Engine', 'PostgreSQL', 'IoT Telemetry', 'REST APIs'],
    image: '/images/project-command-center.png',
    stat: 'Real-time multi-source rule engine & SOP monitoring',
  },
  {
    id: '02',
    category: 'enterprise',
    client: 'DLF',
    type: 'Enterprise Backend · Escalations',
    title: 'SHIELD — Preventive Maintenance System',
    short: 'Breakdown workflows, escalation matrices & SMTP alerts.',
    description:
      'Designed the backend relational data model and comprehensive table architecture for escalation and breakdown workflows across complex personnel hierarchies. Implemented secure RESTful Express endpoints along with an automated SMTP notification pipeline with atomic save and rollback on error to ensure transactional integrity.',
    highlights: [
      'Engineered backend relational schemas for multi-tiered escalation hierarchies and role assignments.',
      'Built automated notification pipeline dispatching real-time SMTP email alerts upon breakdown submission.',
      'Implemented atomic database transactions with rollback on failure to safeguard multi-part form submissions.',
    ],
    stack: ['Node.js', 'Express.js', 'PostgreSQL', 'RESTful APIs', 'SMTP Pipeline', 'ACID Transactions'],
    image: '/images/project-dlf-shield.png',
    stat: 'Atomic escalation pipeline & zero-loss multi-part submissions',
  },
  {
    id: '03',
    category: 'enterprise',
    client: 'Adani',
    type: 'Security & KPI Analytics',
    title: 'ISMS KPI Scorecard',
    short: 'Automated KPI computation & live scorecard visualization.',
    description:
      'Developed an enterprise Information Security Management System (ISMS) KPI scorecard and analytics tool powered by a flexible rule engine to automatically compute, aggregate, and track operational and security performance metrics in real time.',
    highlights: [
      'Engineered a rule-engine computation model to automatically calculate and aggregate complex KPI formulas.',
      'Built interactive frontend dashboards and Node.js backend services for real-time scorecard tracking.',
      'Delivered configurable KPI metric management allowing dynamic rule updates without code changes.',
    ],
    stack: ['Node.js', 'Express', 'JavaScript', 'HTML5/CSS3', 'PostgreSQL', 'Rule Engine'],
    image: '/images/project-adani-isms.png',
    stat: 'Automated metric computation & real-time KPI scorecards',
  },
  {
    id: '04',
    category: 'enterprise',
    client: 'Adani Sites',
    type: 'Multi-Tenant Operations · DSR',
    title: 'Daily Situation Report (DSR) & BAC Module',
    short: 'Multi-tenant site isolation & automated DB prefill.',
    description:
      'Developed a Blood Alcohol Content (BAC) Check Report module with specialized backend schemas and endpoints to record shift-wise tests across industrial sites. Implemented multi-tenant site filtering so each site securely accesses only its own data, alongside automated background jobs that prefill DSR sections from existing tables.',
    highlights: [
      'Built automated data-population background jobs and endpoints that prefill DSR sections, reducing manual entry.',
      'Enforced multi-tenant site filtering ensuring strict data isolation per industrial site.',
      'Implemented normalized data mapping to reconcile auto-filled records with strict DSR validation rules.',
    ],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Multi-Tenant Architecture', 'Automated ETL Jobs', 'BAC Module'],
    image: '/images/project-adani-dsr.png',
    stat: 'Multi-tenant site isolation & automated shift data prefill',
  },
  {
    id: '05',
    category: 'enterprise',
    client: 'Zepto',
    type: 'Logistics ETL & High-Throughput APIs',
    title: 'Zepto — Registers DSR Integration',
    short: '5 register modules, bulk CSV/JSON ETL & query optimization.',
    description:
      'Engineered five high-volume register modules (Material Inward/Outward, Diesel, Employee Movement, Bolt Seal) with normalized schemas, CRUD endpoints, and ETL-style synchronization to auto-populate DSR sections. Designed bulk import/export with server-side pagination, search, and database indexing.',
    highlights: [
      'Developed 5 register modules with optimized schemas and high-throughput CRUD APIs for warehouse operations.',
      'Built bulk CSV/JSON import/export endpoints with server-side pagination, filtering, and rapid search.',
      'Applied strategic database indexing and query optimization on heavy-read columns for responsive daily operations.',
    ],
    stack: ['Node.js', 'Express', 'MySQL', 'PostgreSQL', 'Bulk ETL (CSV/JSON)', 'Query Optimization', 'Indexing'],
    image: '/images/project-zepto-dsr.png',
    stat: '5 high-volume register modules & sub-second bulk processing',
  },
  {
    id: '06',
    category: 'enterprise',
    client: 'Internal / Enterprise',
    type: 'Full-Stack · Real-Time HR Flow',
    title: 'Integra — Employee Onboarding Platform',
    short: 'Candidate mail system & Firebase push notifications.',
    description:
      'Delivered an end-to-end employee onboarding web application featuring an integrated mail delivery system for automated candidate communications, paired with Firebase Cloud Messaging push notifications for real-time status updates across candidates and HR personnel.',
    highlights: [
      'Integrated automated email dispatch workflows triggering personalized communications across hiring phases.',
      'Implemented Firebase push notification streams keeping applicants and HR teams updated in real time.',
      'Engineered end-to-end full stack architecture with responsive client views and robust Node.js backend logic.',
    ],
    stack: ['JavaScript', 'Node.js', 'Express', 'Firebase Cloud Messaging', 'HTML5/CSS3', 'SMTP Automation'],
    image: '/images/project-integra-onboard.png',
    stat: 'Real-time push notifications & automated candidate onboarding',
  },
  {
    id: '07',
    category: 'personal',
    client: 'Personal Project',
    type: 'Full-Stack Web App',
    title: 'Airbnb Full-Stack Clone',
    short: 'Users, Rooms & Admin modules with auth & search.',
    description:
      'Developed a full-stack hospitality booking web application organized into three distinct modules — Users, Rooms, and Admin. Implemented secure user authentication, multi-criteria room filtering and search, and full listing lifecycle management.',
    highlights: [
      'Built 3 role-based modules (Users, Rooms, Admin) with secure session handling and authentication.',
      'Engineered dynamic search, filtering by price/amenities, and user profile management.',
      'Designed responsive layout for consistent cross-device experience.',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'JavaScript', 'Bootstrap', 'JWT Auth'],
    image: '/images/project-airbnb-clone.png',
    stat: '3 role-based modules with search, filtering & auth',
  },
  {
    id: '08',
    category: 'personal',
    client: 'Personal Project',
    type: 'Management Application',
    title: 'Hotel Management System',
    short: 'Desktop-ready room bookings & inventory management.',
    description:
      'Built a management application to handle hotel operations, customer reservations, room assignments, and billing records with a responsive frontend and optimized MySQL database backend.',
    highlights: [
      'Developed comprehensive room inventory, booking calendar, and guest check-in/out workflows.',
      'Constructed optimized relational schema for swift room availability checks and reporting.',
    ],
    stack: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    image: '/images/project-hotel-mgmt.png',
    stat: 'End-to-end room inventory & reservation workflows',
  },
]

const skillCategories = [
  {
    domain: 'Programming Languages',
    skills: ['JavaScript (ES6+)', 'Java', 'HTML5', 'CSS3', 'SQL'],
  },
  {
    domain: 'Frameworks & Runtimes',
    skills: ['React.js', 'Node.js', 'Express.js', 'Bootstrap'],
  },
  {
    domain: 'Databases & Storage',
    skills: ['PostgreSQL', 'MSSQL', 'MySQL', 'MongoDB', 'Firebase'],
  },
  {
    domain: 'Architecture & Specializations',
    skills: [
      'Rule Engines',
      'SOP Modules',
      'KPI Scorecards',
      'ETL & Data Sync',
      'REST API Design',
      'SQLi & Auth Hardening',
    ],
  },
  {
    domain: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Firebase Cloud Messaging'],
  },
]

const journey = [
  {
    number: '01',
    period: 'June 2024 — Present',
    role: 'Software Developer',
    place: 'BNB Cognira (formerly Sarabhai Information Technology) · New Delhi',
    detail:
      'Engaged in the full software development lifecycle across enterprise client platforms (DLF, Adani, Zepto, BNB Cognira). Designed rule engines, SOP modules, KPI scorecards, and high-throughput automated ETL pipelines with a strong emphasis on backend reliability, security hardening (SQLi/auth), and third-party integrations.',
  },
  {
    number: '02',
    period: '2023 — 2025',
    role: 'Master of Computer Applications (MCA)',
    place: 'IGNOU',
    detail:
      'Advanced coursework in software engineering, database management systems, system design, and modern web application development.',
  },
  {
    number: '03',
    period: '2020 — 2023',
    role: 'Bachelor of Computer Applications (BCA)',
    place: 'GGSIPU (Guru Gobind Singh Indraprastha University)',
    detail:
      'Built core programming and computer science foundations in data structures, algorithms, object-oriented design, and web technologies.',
  },
]

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function App() {
  const [activeDiscipline, setActiveDiscipline] = useState(0)
  const [openProjectId, setOpenProjectId] = useState('01')
  const [activeFilter, setActiveFilter] = useState('all')

  useEffect(() => {
    const revealNodes = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    revealNodes.forEach((node) => observer.observe(node))

    const root = document.documentElement
    const updatePageState = (event) => {
      if (event) {
        root.style.setProperty('--pointer-x', `${event.clientX}px`)
        root.style.setProperty('--pointer-y', `${event.clientY}px`)
      }
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      root.style.setProperty('--scroll-progress', `${scrollable > 0 ? window.scrollY / scrollable : 0}`)
    }

    updatePageState()
    window.addEventListener('mousemove', updatePageState, { passive: true })
    window.addEventListener('scroll', updatePageState, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('mousemove', updatePageState)
      window.removeEventListener('scroll', updatePageState)
    }
  }, [])

  const discipline = disciplines[activeDiscipline]

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  return (
    <div className="site-shell">
      <div className="intro-screen" aria-hidden="true">
        <p>Somanshu Rawat / FULL-STACK DEVELOPER</p>
        <div className="intro-word"><span>LOADING</span><span>BRILLIANCE</span></div>
      </div>
      <div className="cursor-orb" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="scroll-line" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Somanshu Rawat, home">
          S<span>R</span>
        </a>
        <nav aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>
        <a className="nav-cta" href="mailto:somanshurawat@gmail.com">
          Let&apos;s talk <Arrow diagonal />
        </a>
      </header>

      <main>
        <section id="top" className="hero section-pad">
          <div className="hero-copy-block">
            <div className="hero-meta">
              <p><i /> Available for ambitious builds</p>
              <p>New Delhi · India</p>
            </div>
            <div className="hero-identity">
              <span>Hi, I&apos;m</span>
              <p>Somanshu <em>Rawat.</em></p>
            </div>
            <p className="hero-kicker">Software Developer / Full-stack problem solver</p>
            <h1>
              I build digital
              <span className="outline-word">experiences</span>
              <span className="hero-last-line">that <em>hit different.</em></span>
            </h1>
            <div className="hero-bottom">
              <div className="hero-about-stack">
                <p>
                  Full-stack developer with 2+ years of experience building production-grade web applications
                  using React.js, Node.js/Express, and relational databases.
                </p>
                <div className="current-role">
                  <i />
                  <span>Currently working at</span>
                  <strong>BNB Cognira (formerly Sarabhai Info Tech)</strong>
                  <small>Software Developer · June 2024 — Present</small>
                </div>
              </div>
              <div className="hero-actions">
                <a className="pill pill-dark" href="#work">Explore work <Arrow /></a>
                <a className="text-link" href="/SomanshuResume.pdf" target="_blank" rel="noreferrer">
                  View résumé <Arrow diagonal />
                </a>
              </div>
            </div>
          </div>

          <div className={`hero-visual tone-${discipline.tone}`}>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <span className="float-chip chip-js">REACT</span>
            <span className="float-chip chip-api">NODE</span>
            <span className="float-chip chip-node">SQL</span>
            <div className="visual-label">{discipline.label} / 0{activeDiscipline + 1}</div>
            <div className="image-deck">
              <div className="deck-sheet deck-back" />
              <div className="deck-sheet deck-mid" />
              <figure className="deck-front" key={discipline.image}>
                <img src={discipline.image} alt={`${discipline.label} developer workspace illustration`} />
                <figcaption>
                  <strong>{discipline.title}</strong>
                  <span>{discipline.tags.join(' · ')}</span>
                </figcaption>
              </figure>
            </div>
            <div className="hero-role-switcher" aria-label="Choose a discipline">
              {disciplines.map((item, index) => (
                <button
                  key={item.label}
                  className={activeDiscipline === index ? 'active' : ''}
                  type="button"
                  onClick={() => setActiveDiscipline(index)}
                  aria-pressed={activeDiscipline === index}
                >
                  <span>0{index + 1}</span>{item.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="marquee" aria-label="Technical skills">
          <div className="marquee-track">
            {[...skills, ...skills].map((skill, index) => (
              <span key={`${skill}-${index}`}>{skill}<b>✦</b></span>
            ))}
          </div>
        </section>

        <section id="about" className="about section-pad" data-reveal>
          <div className="section-tag"><span>01</span> About the build</div>
          <div className="about-grid">
            <h2>
              Code should work hard.
              <br />The experience should feel <em>effortless.</em>
            </h2>
            <div className="about-copy">
              <p>
                I&apos;m a software developer with 2+ years of experience designing rule engines, SOP modules,
                KPI scorecards, and automated ETL pipelines for enterprise clients like DLF, Adani, and Zepto.
              </p>
              <p>
                My focus is where reliable backend architecture meets sharp full-stack execution: SQLi & authentication
                hardening, clean RESTful APIs, multi-tenant databases, and real-time integrations.
              </p>
              <a className="text-link" href="#journey">My journey <Arrow /></a>
            </div>
          </div>

          <div className="discipline-lab">
            <div className={`lab-image tone-${discipline.tone}`}>
              <img key={discipline.image} src={discipline.image} alt="" />
              <div className="scan-line" />
              <p>Inside the build / 0{activeDiscipline + 1}</p>
            </div>
            <div className="lab-panel">
              {disciplines.map((item, index) => (
                <button
                  className={`lab-row ${activeDiscipline === index ? 'active' : ''}`}
                  key={item.label}
                  type="button"
                  onClick={() => setActiveDiscipline(index)}
                  aria-expanded={activeDiscipline === index}
                >
                  <span className="lab-number">0{index + 1}</span>
                  <span className="lab-title">{item.label}</span>
                  <span className="lab-arrow"><Arrow diagonal /></span>
                  <span className="lab-copy">{item.copy}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="work section-pad" data-reveal>
          <div className="work-head">
            <div className="section-tag light"><span>02</span> Selected work</div>
            <h2>Enterprise systems &amp;<br /><em>production builds.</em></h2>
            <p>
              Explore enterprise projects delivered at BNB Cognira for clients like DLF, Adani, and Zepto, alongside personal applications.
            </p>
          </div>

          <div className="project-filter-bar" role="tablist" aria-label="Filter projects">
            <button
              type="button"
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => {
                setActiveFilter('all')
                setOpenProjectId('01')
              }}
            >
              All Projects <span className="badge">{projects.length}</span>
            </button>
            <button
              type="button"
              className={`filter-btn ${activeFilter === 'enterprise' ? 'active' : ''}`}
              onClick={() => {
                setActiveFilter('enterprise')
                setOpenProjectId('01')
              }}
            >
              Enterprise Work <span className="badge">{projects.filter((p) => p.category === 'enterprise').length}</span>
            </button>
            <button
              type="button"
              className={`filter-btn ${activeFilter === 'personal' ? 'active' : ''}`}
              onClick={() => {
                setActiveFilter('personal')
                setOpenProjectId('07')
              }}
            >
              Personal Builds <span className="badge">{projects.filter((p) => p.category === 'personal').length}</span>
            </button>
          </div>

          <div className="project-stack">
            {filteredProjects.map((project) => {
              const isOpen = openProjectId === project.id
              return (
                <article className={`project-file ${isOpen ? 'is-open' : ''}`} key={project.id}>
                  <button
                    className="project-trigger"
                    type="button"
                    onClick={() => setOpenProjectId(isOpen ? null : project.id)}
                    aria-expanded={isOpen}
                  >
                    <span className="project-id">{project.id}</span>
                    <span className="project-title-group">
                      <div className="project-meta-row">
                        <span className={`client-tag ${project.category === 'personal' ? 'personal' : ''}`}>
                          {project.client}
                        </span>
                        <small>{project.type}</small>
                      </div>
                      <strong>{project.title}</strong>
                    </span>
                    <span className="project-short">{project.short}</span>
                    <span className="project-toggle" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        {isOpen ? (
                          <line x1="5" y1="12" x2="19" y2="12" />
                        ) : (
                          <>
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                          </>
                        )}
                      </svg>
                    </span>
                  </button>
                  <div className="project-detail">
                    <div className="project-detail-inner">
                      <div className="project-visual">
                        <img src={project.image} alt={`${project.title} interface preview`} />
                        <span>Case file / {project.id} · {project.client}</span>
                      </div>
                      <div className="project-info">
                        <p>{project.description}</p>
                        {project.highlights && (
                          <ul className="project-highlights">
                            {project.highlights.map((highlight, hIdx) => (
                              <li key={hIdx}>{highlight}</li>
                            ))}
                          </ul>
                        )}
                        <div className="project-stat"><i /> {project.stat}</div>
                        <div className="stack-list">
                          {project.stack.map((item) => <span key={item}>{item}</span>)}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="journey" className="journey section-pad" data-reveal>
          <div className="journey-intro">
            <div className="section-tag"><span>03</span> Journey</div>
            <h2>Learning.<br />Building.<br /><em>Evolving.</em></h2>
            <p>Every chapter added a new layer to how I think, engineer resilient systems, and ship value.</p>
          </div>
          <div className="journey-list">
            {journey.map((item) => (
              <article key={item.number}>
                <span className="journey-number">{item.number}</span>
                <p className="journey-period">{item.period}</p>
                <h3>{item.role}</h3>
                <h4>{item.place}</h4>
                <p className="journey-detail">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="credentials section-pad" data-reveal>
          <div>
            <div className="section-tag light"><span>04</span> Technical Arsenal</div>
            <h2>Skills forged in<br /><em>production.</em></h2>
            <p style={{ marginTop: '24px', opacity: 0.82, lineHeight: '1.6', maxWidth: '34ch' }}>
              From scalable relational schemas and rule engines to full-stack user interfaces and real-time feeds.
            </p>
          </div>
          <div className="skills-matrix">
            {skillCategories.map((cat) => (
              <div className="skills-domain-card" key={cat.domain}>
                <h4>{cat.domain}</h4>
                <div className="skills-tags">
                  {cat.skills.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact section-pad" data-reveal>
          <div className="contact-noise" aria-hidden="true">LET&apos;S BUILD</div>
          <p className="micro-label">Have a product in mind?</p>
          <h2>Let&apos;s make it<br /><em>impossible to ignore.</em></h2>
          <div className="contact-row">
            <a className="contact-email" href="mailto:somanshurawat@gmail.com">
              somanshurawat@gmail.com <Arrow diagonal />
            </a>
            <div className="contact-links">
              <a href="https://github.com/somanshurawat" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
              <a href="https://www.linkedin.com/in/somanshu-rawat-1521a0238" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
              <a href="tel:+918851038623">+91 88510 38623</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Somanshu Rawat</p>
        <p>Software Developer · BNB Cognira · New Delhi</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
