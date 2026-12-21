import { useEffect, useRef, useState } from 'react'
import { CardSwap, Card } from './components/CardSwap'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_041744_63efcd78-bf7d-4039-99e2-2461e8a61903.mp4'

const SENSITIVITY = 0.8

const NAME = 'B. Tharun Bala'
const HANDLE = 'Hackb07'
const ROLE = 'AI & Data Science Engineer'
const TAGLINE =
  'Building local-first agents, edge vision systems, and reliable software.'
const LOCATION = 'Hosur, India'
const EMAIL = 'balat4880@gmail.com'
const GITHUB = 'https://github.com/Hackb07'
const LINKEDIN = 'https://www.linkedin.com/in/tharunbala-b/'
const PYPI = 'https://pypi.org/project/lunofetch/'

const TYPEWRITER_TEXT =
  "I build systems that run close to the metal, close to the data, and close to the user."

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Notes', href: '#notes' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const PROOF = [
  { value: '9.16', label: 'CGPA, B.Tech AI & DS (2023â€“2027)' },
  { value: '4th', label: 'TN-IMPACT 2026 â€” ScanFix' },
  { value: 'Top 10', label: "AI Hack '25 Finalist" },
  { value: 'IGNITE', label: 'Oct 2026 selection â€” PatchProof' },
]

const FEATURED_PROJECTS = [
  {
    slug: 'dynamicllm',
    name: 'DynamicLLM Runtime',
    category: 'AI & Runtimes',
    summary:
      'A Rust multi-LLM runtime for routing, caching, and telemetryâ€”built to make local model orchestration predictable and observable.',
    stack: ['Rust', 'LLM Routing', 'Caching', 'Telemetry'],
    highlights: [
      'Multi-model routing with runtime controls',
      'Cache-aware execution to cut redundant work',
      'Telemetry hooks for inspecting behavior and latency',
    ],
  },
  {
    slug: 'octobot',
    name: 'OctoBot',
    category: 'Agents & Platform',
    summary:
      'A local-first autonomous coding and ops platform that keeps workflows private, inspectable, and under your control.',
    stack: ['Local-first', 'Agents', 'Automation', 'Tooling'],
    highlights: [
      'Autonomous task execution with operator visibility',
      'Local-first design for privacy and reliability',
      'Built for real coding and operations workflows',
    ],
  },
  {
    slug: 'scanfix',
    name: 'ScanFix',
    category: 'Edge & Mobile',
    summary:
      'Offline industrial defect detection on Android using Kotlin and TensorFlow Lite/LiteRT, designed for environments where cloud inference is not an option.',
    stack: ['Kotlin', 'TensorFlow Lite', 'LiteRT', 'Offline ML'],
    highlights: [
      'On-device inference with no cloud dependency',
      'Built for practical industrial inspection constraints',
      'TN-IMPACT 2026 4th Prize',
    ],
  },
  {
    slug: 'capsule-ai',
    name: 'Capsule AI',
    category: 'Vision & Agents',
    summary:
      'A YOLO11n + ONNX Runtime pipeline with multi-agent reporting for visual analysis workflows. Prototype for research and experimentationâ€”no clinical validation.',
    stack: ['YOLO11n', 'ONNX Runtime', 'Multi-agent', 'Python'],
    highlights: [
      'Edge-friendly detection with ONNX Runtime',
      'Multi-agent reporting layer for structured outputs',
      'Explicitly a research prototype, not clinically validated',
    ],
  },
]

const SECONDARY_PROJECTS = [
  {
    name: 'Desk AI Assistant',
    note: 'Raspberry Pi + RFID + OLED personal desk assistant.',
  },
  {
    name: 'Suskbs sus34',
    note: 'Ergogen-designed split keyboard build.',
  },
  {
    name: 'Deluge Editor',
    note: 'Tooling for editing and workflow efficiency.',
  },
  {
    name: 'Lunofetch',
    note: 'Published on PyPI â€” a lightweight system fetch utility.',
    link: PYPI,
  },
]

const CAPABILITIES = [
  {
    title: 'AI & Runtimes',
    items: ['LLM orchestration', 'RAG & agents', 'Model evaluation', 'ONNX / local inference', 'Prompt & tool workflows'],
  },
  {
    title: 'Systems & Backend',
    items: ['Rust', 'Python', 'APIs & services', 'SQLite / data pipelines', 'Telemetry & debugging'],
  },
  {
    title: 'Edge & Mobile',
    items: ['TensorFlow Lite / LiteRT', 'Android (Kotlin)', 'On-device vision', 'Offline-first design', 'Latency-aware UX'],
  },
  {
    title: 'Embedded & Hardware',
    items: ['Raspberry Pi', 'RFID / OLED', 'IoT prototyping', 'Ergogen keyboards', 'Linux workflows'],
  },
]

const NOTES = [
  {
    tag: 'Evaluation',
    title: 'Rubric & Verification Notes',
    description:
      'How I structure test cases, catch state bugs, and write audit feedback for agentic workflows.',
    meta: '3â€“6 min read',
  },
  {
    tag: 'Systems',
    title: 'Systems Postmortems',
    description:
      'Memory eviction, quantization trade-offs, and IP-camera streaming bottlenecks from real builds.',
    meta: '3â€“6 min read',
  },
  {
    tag: 'Research & Talks',
    title: 'Research & Talk Notes',
    description:
      'Summaries and takeaways from ICAEM 2026 satellite imagery work, IEEE poster sessions, and workshop handouts.',
    meta: '3â€“6 min read',
  },
]

const EXPERIENCE = [
  {
    period: 'Internships',
    title: 'Industry & Lab Experience',
    org: 'Persevex Â· BluStock Fintech Â· Cognifyz Technologies Â· MAKE Labs',
    points: [
      'Contributed across AI/ML, software engineering, and product-focused problem solving in internship and lab settings.',
      'Worked with real constraintsâ€”shipping usable features, debugging edge cases, and documenting decisions.',
      'Built a habit of pairing implementation with verification and clear handoffs.',
    ],
  },
  {
    period: 'Competitions & Honors',
    title: 'Hackathons & Recognition',
    org: 'TN-IMPACT Â· AI Hack â€™25 Â· IGNITE',
    points: [
      'TN-IMPACT 2026 â€” 4th Prize for ScanFix (offline industrial defect detection).',
      "AI Hack '25 â€” Top 10 Finalist.",
      'IGNITE Oct 2026 â€” PatchProof selected.',
    ],
  },
  {
    period: 'Leadership & Community',
    title: 'Campus & Community',
    org: 'AI Vanguard Club Â· Workshops & Mentoring',
    points: [
      'Campus ambassador roles and community involvement across Hosur and Bengaluru.',
      'Mentoring and workshops including APETRE 3.0, NCRPAIDST 2K26, and AI Vanguard Club activities.',
      'Focus on practical, reproducible learning and peer collaboration.',
    ],
  },
  {
    period: 'Education',
    title: 'B.Tech, AI & Data Science',
    org: 'PMC Tech Â· 2023â€“2027',
    points: [
      'CGPA: 9.16 (2023â€“2027).',
      'Coursework connected with hands-on systems work, AI evaluation/auditing rigor, and applied ML.',
    ],
  },
]

const CERTIFICATE_GROUPS = [
  {
    category: 'AI & Generative AI',
    items: [
      {
        title: 'Agentic AI: Building the Next Generation of Smart Agents',
        issuer: 'Data Science Academy, School of AI',
        date: '100% Complete',
        skills: ['Agentic AI', 'AI Agents'],
      },
      {
        title: 'Certificate Program in Applied AI (Statistics to NLP)',
        issuer: 'HCL GUVI',
        date: 'June 2026',
        id: 'S36W02HPs247f817h1',
        skills: ['Artificial Intelligence (AI)', 'NLP', 'Statistics'],
      },
      {
        title: 'Prompt Engineering for Generative AI',
        issuer: 'VIT-AP University',
        date: 'July 2026',
        skills: ['Generative AI', 'Prompt Engineering'],
      },
      {
        title: 'Microsoft Applied Skills: Accelerate AI-assisted development by using GitHub Copilot',
        issuer: 'Microsoft',
        date: 'September 2026',
        id: 'A071E41A4D874106',
        skills: ['GitHub Copilot', 'AI-assisted Development'],
      },
      {
        title: 'n8n Masterclass: Build AI Automation Workflow Without Coding',
        issuer: 'Udemy',
        date: 'February 2026',
        id: 'UC-ed7a94e4-655d-4eb8-970d-cbc998a8585e',
        skills: ['n8n', 'AI Automation'],
      },
    ],
  },
  {
    category: 'Data & Analytics',
    items: [
      {
        title: 'Master Statistics for Business & Data Science 2026',
        issuer: 'Woody Lewenstein, Starweaver Academy, Paul Siegel',
        date: '2026 Â· 100% Complete',
        skills: ['Statistics', 'Data Science', 'Business Analytics'],
      },
      {
        title: 'Data Analyst - Big 4 Ready',
        issuer: 'OneRoadmap',
        date: 'April 2026',
        skills: ['Data Analytics'],
      },
      {
        title: 'Deloitte Australia - Data Analytics Job Simulation',
        issuer: 'Forage',
        date: 'February 2026',
        id: 'RNgiNoiLLp5imqnse',
        skills: ['Data Analytics'],
      },
    ],
  },
  {
    category: 'Software & Backend',
    items: [
      {
        title: 'Java Training Crash Course for Java Beginners',
        issuer: 'Crunch Coding Institute',
        date: '100% Complete',
        skills: ['Java'],
      },
      {
        title: 'Master Go (Golang): Build Scalable Web Applications',
        issuer: 'Sheikh Coding Institute',
        date: '100% Complete',
        skills: ['Go (Golang)', 'Web Applications'],
      },
      {
        title: 'GO Programming: The Complete Guide to Golang Development',
        issuer: 'Muhammad Riaz Uddin',
        date: '100% Complete',
        skills: ['Go (Golang)'],
      },
      {
        title: 'PostgreSQL for Developers: Design, Query & Scale Databases',
        issuer: 'Brighter Futures Hub',
        date: '100% Complete',
        skills: ['PostgreSQL', 'Database Design'],
      },
      {
        title: 'Software Development with Rust: Building Real World Projects',
        issuer: 'Christ Raharja',
        date: '100% Complete',
        skills: ['Rust', 'Software Development'],
      },
      {
        title: 'Golang Basic Certificate',
        issuer: 'HackerRank',
        date: 'November 2026',
        id: '6c159c145b36',
        skills: ['Go (Programming Language)'],
      },
      {
        title: 'LFEL1002: Getting Started with Rust',
        issuer: 'The Linux Foundation',
        date: 'June 2026',
        skills: ['Rust'],
      },
      {
        title: 'C++ Programming',
        issuer: 'Udemy',
        date: 'January 2026',
        id: 'UC-6ebcd7d7-64c0-42ab-b6fb-256214e78469',
        skills: ['C++'],
      },
    ],
  },
  {
    category: 'Web & Product',
    items: [
      {
        title: 'Web Design for Web Developers: Build Beautiful Websites!',
        issuer: 'Jonas Schmedtmann',
        date: '100% Complete',
        skills: ['Web Design', 'CSS', 'UI'],
      },
      {
        title: 'Masterclass App Development Bootcamp',
        issuer: 'Udemy',
        date: 'February 2026',
        id: 'UC-594a06e0-1ee5-4619-6713-510405798eaa',
        skills: ['App Development'],
      },
      {
        title: 'Kickstart Your Full Stack Career with the Right Tools and Skills',
        issuer: 'GUVI',
        date: 'November 2025',
        id: '7640p9MX13Z3zDJIr2',
        skills: ['Full Stack'],
      },
    ],
  },
  {
    category: 'Programs & Memberships',
    items: [
      {
        title: "BuildX'26",
        issuer: 'Resourcio Community',
        date: 'July 2026',
        id: 'c0db5146-325b-4647-af26-04b14a484341',
        skills: ['Build Program'],
      },
      {
        title: "Apertre3.0",
        issuer: 'Resourcio Community',
        date: 'January 2026',
        id: '7caf9683-7fa5-4908-8bf8-b59704e854c8',
        skills: ['Open Source Program'],
      },
      {
        title: 'ISC2 Candidate',
        issuer: 'ISC2',
        date: 'Issued Feb 2026 Â· Expires Feb 2036',
        skills: ['Cybersecurity'],
      },
    ],
  },
]

const AMBASSADOR_ROLES = [
  'Microsoft Campus Ambassador',
  'E-Cell IIT Bombay Campus Ambassador',
]

const CONTACT_ROUTES = [
  { label: 'AI/ML & Systems Roles', note: 'Full-time or internship opportunities.' },
  { label: 'Evaluation / QA Contracts', note: 'Agentic workflow testing and audit feedback.' },
  { label: 'Research & Talks', note: 'Papers, workshops, and technical sessions.' },
  { label: 'Hardware / Freelance Builds', note: 'Embedded, IoT, and prototype builds.' },
]

function useTypewriter(text: string, speed = 34, startDelay = 500) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let intervalId: number | undefined
    const timeoutId = window.setTimeout(() => {
      let index = 0
      intervalId = window.setInterval(() => {
        index += 1
        setDisplayed(text.slice(0, index))
        if (index >= text.length) {
          window.clearInterval(intervalId)
          setDone(true)
        }
      }, speed)
    }, startDelay)

    return () => {
      window.clearTimeout(timeoutId)
      if (intervalId) window.clearInterval(intervalId)
    }
  }, [text, speed, startDelay])

  return { displayed, done }
}

function useCardSwapSize() {
  const [size, setSize] = useState({ width: 520, height: 320 })
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      if (w < 520) setSize({ width: 292, height: 340 })
      else if (w < 700) setSize({ width: 340, height: 330 })
      else if (w < 1100) setSize({ width: 420, height: 320 })
      else setSize({ width: 520, height: 320 })
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return size
}

function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'))
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

export default function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const prevXRef = useRef<number | null>(null)
  const targetTimeRef = useRef(0)
  const isSeekingRef = useRef(false)

  const [menuOpen, setMenuOpen] = useState(false)
  const [pillsVisible, setPillsVisible] = useState(false)
  const [copied, setCopied] = useState(false)
  const [activeFilter, setActiveFilter] = useState<'All' | 'AI' | 'Edge' | 'Systems'>('All')
  const [activeCertGroup, setActiveCertGroup] = useState(0)

  const { displayed, done } = useTypewriter(TYPEWRITER_TEXT, 34, 500)
  useReveal([activeFilter])
  const cardSize = useCardSwapSize()

  // Mouse-scrub video control (kept: 3D model/video theme)
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const video = videoRef.current
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return

      if (prevXRef.current === null) {
        prevXRef.current = e.clientX
        targetTimeRef.current = video.currentTime
        return
      }

      const delta = e.clientX - prevXRef.current
      prevXRef.current = e.clientX

      const timeOffset = (delta / window.innerWidth) * SENSITIVITY * video.duration
      targetTimeRef.current = Math.min(
        video.duration,
        Math.max(0, targetTimeRef.current + timeOffset),
      )

      if (!isSeekingRef.current) {
        isSeekingRef.current = true
        video.currentTime = targetTimeRef.current
      }
    }

    const handleLeave = () => {
      prevXRef.current = null
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseleave', handleLeave)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  const handleSeeked = () => {
    const video = videoRef.current
    if (!video) {
      isSeekingRef.current = false
      return
    }
    if (Math.abs(video.currentTime - targetTimeRef.current) > 0.01) {
      video.currentTime = targetTimeRef.current
    } else {
      isSeekingRef.current = false
    }
  }

  useEffect(() => {
    const t = window.setTimeout(() => setPillsVisible(true), 400)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // fail silently
    }
  }

  const closeMenu = () => setMenuOpen(false)

  const activeGroup = CERTIFICATE_GROUPS[activeCertGroup]

  const selectCertGroup = (index: number) => {
    setActiveCertGroup(index)
  }

  const filteredProjects = FEATURED_PROJECTS.filter((p) => {
    if (activeFilter === 'All') return true
    if (activeFilter === 'AI') return ['AI & Runtimes', 'Agents & Platform', 'Vision & Agents'].includes(p.category)
    if (activeFilter === 'Edge') return p.category === 'Edge & Mobile'
    if (activeFilter === 'Systems') return ['AI & Runtimes', 'Agents & Platform'].includes(p.category)
    return true
  })

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Background video (3D model theme preserved) */}
      <video
        ref={videoRef}
        className="fixed inset-0 z-0 h-full w-full object-cover"
        style={{ objectPosition: '70% center' }}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        onSeeked={handleSeeked}
        aria-hidden="true"
      />

      {/* Dark overlay for legibility */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.50) 30%, rgba(0,0,0,0.72) 100%), linear-gradient(90deg, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.20) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Navbar */}
      <header className="fixed top-0 left-0 z-20 w-full">
        <div className="nav-surface flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
          <a href="#home" className="flex items-center gap-3" aria-label="Go to top">
            <span
              className="text-[20px] tracking-tight text-white sm:text-[24px]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {NAME}
            </span>
            <span className="hidden text-[13px] text-white/55 sm:inline-block" style={{ letterSpacing: '0.08em' }}>
              / {HANDLE}
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-[15px] text-white/85 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="transition-opacity hover:opacity-60">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] text-white/75 transition-opacity hover:opacity-100"
            >
              GitHub
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full px-4 py-[0.45rem] text-[14px] text-white transition-colors duration-200 hover:bg-white hover:text-black"
            >
              Get in touch
            </a>
          </div>

          <button
            type="button"
            className="relative z-20 flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span
              className="h-[2px] w-6 bg-white transition-transform duration-300"
              style={{ transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'translateY(0) rotate(0)' }}
            />
            <span className="h-[2px] w-6 bg-white transition-opacity duration-300" style={{ opacity: menuOpen ? 0 : 1 }} />
            <span
              className="h-[2px] w-6 bg-white transition-transform duration-300"
              style={{ transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'translateY(0) rotate(0)' }}
            />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        id="mobile-menu"
        className="fixed inset-0 z-[15] flex flex-col justify-center bg-black/92 px-8 backdrop-blur-md transition-opacity duration-300 lg:hidden"
        style={{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? 'auto' : 'none' }}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col items-start gap-7" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[32px] font-medium text-white transition-opacity hover:opacity-60"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              {link.label}
            </a>
          ))}
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-[18px] text-white/70 underline underline-offset-4"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            GitHub â†—
          </a>
        </nav>
      </div>
      {/* Hero */}
      <main id="home" className="relative z-[1]">
        <section className="flex min-h-screen flex-col justify-end overflow-hidden px-5 pb-16 pt-28 sm:px-8 md:justify-center md:px-10 md:pb-10 md:pt-24">
          <div className="mx-auto grid w-full max-w-[1280px] gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-5 inline-flex items-center gap-3 text-[13px] tracking-[0.16em] text-white/72 uppercase">
                <span className="inline-block h-[6px] w-[6px] rounded-full bg-[#e86b6b]" aria-hidden="true" />
                {LOCATION} Â· {ROLE}
              </p>

              <h1 className="mb-5">
                <span
                  className="block text-[clamp(40px,7vw,82px)] leading-[0.95] tracking-[-0.03em] text-white"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {NAME}
                </span>
                <span className="mt-3 block text-[clamp(16px,2.2vw,22px)] tracking-[0.01em] text-white/68">
                  also known as <span className="text-white/90">{HANDLE}</span>
                </span>
              </h1>

              <p
                className="mb-6 max-w-[680px] text-white/90"
                style={{ fontSize: 'clamp(20px, 3.2vw,30px)', lineHeight: 1.3, fontWeight: 400 }}
              >
                {TAGLINE}
              </p>

              {/* Typewriter line */}
              <p
                className="mb-7 min-h-[54px] max-w-[640px] text-white/78"
                style={{ fontSize: 'clamp(16px, 2.2vw, 22px)', lineHeight: 1.45, fontWeight: 400 }}
                aria-live="polite"
              >
                {displayed}
                {!done && (
                  <span
                    className="ml-[2px] inline-block h-[1.1em] w-[2px] align-middle bg-white/80"
                    style={{ animation: 'blink 1s step-end infinite' }}
                    aria-hidden="true"
                  />
                )}
              </p>

              {/* CTAs */}
              <div
                className="hero-actions"
                style={{
                  opacity: pillsVisible ? 1 : 0,
                  transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
                  transition: 'opacity 0.4s ease, transform 0.4s ease',
                }}
              >
                <a href="#projects" className="btn-pill btn-pill-primary">
                  <span>View Case Studies</span>
                  <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a href="/resume.pdf" className="btn-pill btn-pill-outline">
                  <span>Resume (PDF)</span>
                </a>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn-pill btn-pill-ghost">
                  <span>GitHub</span>
                  <svg className="btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-pill btn-pill-ghost btn-pill-wide-mobile"
                  aria-label="Copy email address"
                  title={copied ? 'Copied!' : `Copy ${EMAIL}`}
                >
                  <span className="btn-label">{copied ? 'Email copied!' : EMAIL}</span>
                  <svg className="btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="9" y="9" width="11" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M7 15H5.5A1.5 1.5 0 0 1 4 13.5v-8A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5V7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Proof strip / quick stats */}
            <div className="lg:pb-2" data-reveal>
              <div className="glass-panel p-5 sm:p-6">
                <p className="mb-4 text-[12px] tracking-[0.16em] text-white/55 uppercase">Proof at a glance</p>
                <div className="grid grid-cols-2 gap-4 sm:gap-5">
                  {PROOF.map((item) => (
                    <div key={item.label} className="pt-4">
                      <p className="text-[24px] sm:text-[28px] text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                        {item.value}
                      </p>
                      <p className="mt-1 text-[13px] leading-[1.55] text-white/62">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 pt-4 text-[13px] text-white/65">
                  <a href={PYPI} target="_blank" rel="noopener noreferrer" className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-white">
                    PyPI: lunofetch â†—
                  </a>
                  <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-white">
                    GitHub: {HANDLE} â†—
                  </a>
                  <span className="text-white/45">B.Tech AI &amp; DS Â· PMC Tech</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-10 flex w-full max-w-[1280px] items-center justify-between gap-4 pt-5 text-[12px] tracking-[0.08em] text-white/45 uppercase">
            <span>Scroll to explore</span>
            <span className="hidden sm:inline">AI / ML Â· Systems Â· Edge Â· Hardware</span>
          </div>
        </section>
        {/* Featured Projects */}
        <section id="projects" className="section-block px-5 sm:px-8 md:px-10">
          <div className="mx-auto w-full max-w-[1280px]">
            <div className="section-head" data-reveal>
              <div>
                <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Featured projects</p>
                <h2 className="section-title">Proof-first case studies.</h2>
                <p className="section-lead">
                  A selection of systems work across local-first agents, edge vision, and runtime engineering.
                  Each project is built around real constraintsâ€”latency, privacy, offline use, or reliability.
                </p>
              </div>
              <div className="filter-row" aria-label="Project filter">
                {(['All', 'AI', 'Edge', 'Systems'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`filter-pill ${activeFilter === f ? 'is-active' : ''}`}
                    onClick={() => setActiveFilter(f)}
                    aria-pressed={activeFilter === f}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project, i) => (
                <article key={project.slug} className="project-card" data-reveal style={{ ['--delay' as string]: `${i * 0.05}s` }}>
                  <div className="project-card-top">
                    <p className="project-category">{project.category}</p>
                    <span className="project-index" aria-hidden="true">0{i + 1}</span>
                  </div>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <ul className="project-points">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="tag-row">
                    {project.stack.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="secondary-shelf" data-reveal>
              <div className="secondary-shelf-head">
                <p className="secondary-label">More builds &amp; tooling</p>
                <p className="secondary-sub">Hardware, utilities, and experiments</p>
              </div>
              <div className="secondary-grid">
                {SECONDARY_PROJECTS.map((p) => (
                  <div key={p.name} className="secondary-item">
                    <div className="secondary-top">
                      <p className="secondary-name">{p.name}</p>
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noopener noreferrer" className="secondary-link" aria-label={`Open ${p.name}`}>
                          â†—
                        </a>
                      )}
                    </div>
                    <p className="secondary-note">{p.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* About / Capabilities */}
        <section id="about" className="section-block px-5 sm:px-8 md:px-10">
          <div className="mx-auto grid w-full max-w-[1280px] gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <div data-reveal>
              <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />About</p>
              <h2 className="section-title">Engineering with rigor, curiosity, and receipts.</h2>
              <p className="section-lead">
                I&apos;m {NAME}, an AI &amp; Data Science engineer based in {LOCATION}. My coursework at PMC Tech
                connects with hands-on systems work, AI evaluation/auditing rigor, and community building across
                Hosur and Bengaluru.
              </p>
              <p className="section-lead mt-4">
                I like building things that are practical under real constraints: local-first when privacy matters,
                edge-ready when latency matters, and well-documented when teams need to trust the result.
              </p>

              <div className="about-points">
                <div className="about-point">
                  <p className="about-point-title">How I work</p>
                  <p className="about-point-text">Reproducible notes, rubric-driven checks, and documenting failure modesâ€”not just happy paths.</p>
                </div>
                <div className="about-point">
                  <p className="about-point-title">Current focus</p>
                  <p className="about-point-text">DynamicLLM runtime exploration, PatchProof (IGNITE Oct 2026), and building reliable local/edge AI workflows.</p>
                </div>
                <div className="about-point">
                  <p className="about-point-title">Under the hood</p>
                  <p className="about-point-text">Linux-first workflow, terminal-heavy tooling, and a bias for systems you can understand and debug.</p>
                </div>
              </div>
            </div>

            <div data-reveal style={{ ['--delay' as string]: '0.08s' }}>
              <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Capabilities</p>
              <div className="cap-grid">
                {CAPABILITIES.map((group) => (
                  <div key={group.title} className="cap-card">
                    <h3 className="cap-title">{group.title}</h3>
                    <ul className="cap-list">
                      {group.items.map((item) => (
                        <li key={item} className="cap-item">
                          <span className="cap-dot" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Notes / Writing */}
        <section id="notes" className="section-block px-5 sm:px-8 md:px-10">
          <div className="mx-auto w-full max-w-[1280px]">
            <div className="section-head" data-reveal>
              <div>
                <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Notes</p>
                <h2 className="section-title">Short notes, high signal.</h2>
                <p className="section-lead">
                  Debugging logs, evaluation rubrics, and research takeawaysâ€”written to be useful, not performative.
                </p>
              </div>
            </div>

            <div className="notes-grid">
              {NOTES.map((note, i) => (
                <article key={note.title} className="note-card" data-reveal style={{ ['--delay' as string]: `${i * 0.05}s` }}>
                  <div className="note-top">
                    <span className="note-tag">{note.tag}</span>
                    <span className="note-meta">{note.meta}</span>
                  </div>
                  <h3 className="note-title">{note.title}</h3>
                  <p className="note-desc">{note.description}</p>
                  <p className="note-cta">Coming soon <span aria-hidden="true">â†’</span></p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section-block px-5 sm:px-8 md:px-10">
          <div className="mx-auto w-full max-w-[1280px]">
            <div className="section-head" data-reveal>
              <div>
                <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Experience</p>
                <h2 className="section-title">Experience &amp; credentials.</h2>
                <p className="section-lead">
                  Internships, competitions, leadership, and educationâ€”focused on verifiable work and real outcomes.
                </p>
              </div>
            </div>

            <div className="exp-grid">
              {EXPERIENCE.map((item, i) => (
                <article key={item.title} className="exp-card" data-reveal style={{ ['--delay' as string]: `${i * 0.05}s` }}>
                  <p className="exp-period">{item.period}</p>
                  <h3 className="exp-title">{item.title}</h3>
                  <p className="exp-org">{item.org}</p>
                  <ul className="exp-points">
                    {item.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="credentials-block" data-reveal>
              <div className="credentials-head cert-folder-head">
                <div>
                  <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Certificates</p>
                  <h3 className="credentials-title">Certifications &amp; learning.</h3>
                  <p className="section-lead cert-lead">Pick a folder, then browse certificates like a carousel.</p>
                </div>
              </div>

              <div className="cert-folder-layout">
                <div className="cert-folders" aria-label="Certificate categories">
                  {CERTIFICATE_GROUPS.map((group, index) => {
                    const isActive = index === activeCertGroup
                    return (
                      <button
                        key={group.category}
                        type="button"
                        className={`cert-folder ${isActive ? 'is-active' : ''}`}
                        onClick={() => selectCertGroup(index)}
                        aria-pressed={isActive}
                      >
                        <div className="cert-folder-tab" aria-hidden="true">
                          <span className="cert-folder-tab-notch"></span>
                        </div>
                        <div className="cert-folder-body">
                          <div className="cert-folder-top">
                            <span className="cert-folder-icon" aria-hidden="true">
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l1.2 1.5H19.5A1.5 1.5 0 0 1 21 9v7.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5v-9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                              </svg>
                            </span>
                            <span className="cert-folder-count">{group.items.length}</span>
                          </div>
                          <p className="cert-folder-name">{group.category}</p>
                          <p className="cert-folder-meta">{group.items.length} certificate{group.items.length > 1 ? 's' : ''}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="cert-viewer">
                  <div className="cert-viewer-top">
                    <div>
                      <p className="cert-viewer-label">{activeGroup.category}</p>
                      <p className="cert-viewer-sub">{activeGroup.items.length} certificate{activeGroup.items.length > 1 ? 's' : ''} Â· auto-cycling</p>
                    </div>
                    <p className="cert-viewer-hint">Hover to pause</p>
                  </div>

                  <div className="cert-swap-stage">
                    <CardSwap
                      key={activeGroup.category}
                      width={cardSize.width}
                      height={cardSize.height}
                      cardDistance={window.innerWidth < 700 ? 22 : 44}
                      verticalDistance={window.innerWidth < 700 ? 26 : 42}
                      delay={3200}
                      pauseOnHover={true}
                      skewAmount={5}
                      easing="elastic"
                    >
                      {activeGroup.items.map((cert, i) => (
                        <Card key={`${cert.title}-${i}`} customClass="cert-swap-card">
                          <div className="cert-swap-card-inner">
                            <div className="cert-swap-card-top">
                              <div className="cert-swap-badge">
                                <span className="cert-swap-badge-dot" aria-hidden="true"></span>
                                <span>{activeGroup.category}</span>
                              </div>
                              <span className="cert-swap-index">0{i + 1}</span>
                            </div>
                            <div className="cert-swap-body">
                              <p className="cert-issuer">{cert.issuer}</p>
                              <h4 className="cert-slide-title cert-swap-title">{cert.title}</h4>
                              <p className="cert-date cert-swap-date">{cert.date}</p>
                              {cert.skills && cert.skills.length > 0 && (
                                <div className="cert-skills" aria-label="Skills">
                                  {cert.skills.map((skill) => (
                                    <span key={skill} className="cert-skill">{skill}</span>
                                  ))}
                                </div>
                              )}
                            </div>
                            <div className="cert-slide-footer cert-swap-footer">
                              {cert.id ? (
                                <p className="cert-id">Credential ID: <span>{cert.id}</span></p>
                              ) : (
                                <p className="cert-id">Credential: <span>Verified</span></p>
                              )}
                            </div>
                          </div>
                        </Card>
                      ))}
                    </CardSwap>
                  </div>
                  <p className="cert-swap-note">Cards cycle automatically. Hover the stack to pause and read.</p>
                </div>
              </div>
            </div>

            <div className="credentials-block ambassadors-block" data-reveal>
              <div className="credentials-head">
                <div>
                  <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Ambassadors</p>
                  <h3 className="credentials-title">Community roles.</h3>
                </div>
              </div>
              <div className="ambassador-grid">
                {AMBASSADOR_ROLES.map((role) => (
                  <div key={role} className="ambassador-card">
                    <span className="ambassador-dot" aria-hidden="true"></span>
                    <p className="ambassador-name">{role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section-block section-contact px-5 pb-28 sm:px-8 md:px-10 lg:pb-16">
          <div className="mx-auto grid w-full max-w-[1280px] gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <div data-reveal>
              <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />Contact</p>
              <h2 className="section-title">Let&apos;s build something reliable.</h2>
              <p className="section-lead">
                Open to AI/ML &amp; systems engineering roles, evaluation/QA contracts, research talks, and
                hands-on hardware or freelance builds. If the problem is interesting and real, I&apos;m in.
              </p>

              <div className="contact-direct">
                <a className="contact-direct-link" href={`mailto:${EMAIL}`}>
                  <span className="contact-direct-label">Email</span>
                  <span className="contact-direct-value">{EMAIL}</span>
                </a>
                <a className="contact-direct-link" href={GITHUB} target="_blank" rel="noopener noreferrer">
                  <span className="contact-direct-label">GitHub</span>
                  <span className="contact-direct-value">github.com/Hackb07 â†—</span>
                </a>
                <a className="contact-direct-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  <span className="contact-direct-label">LinkedIn</span>
                  <span className="contact-direct-value">linkedin.com/in/tharunbala-b â†—</span>
                </a>
                <a className="contact-direct-link" href={PYPI} target="_blank" rel="noopener noreferrer">
                  <span className="contact-direct-label">PyPI</span>
                  <span className="contact-direct-value">pypi.org/project/lunofetch â†—</span>
                </a>
              </div>

              <p className="contact-note">
                <span className="inline-block h-[6px] w-[6px] rounded-full bg-[#e86b6b] mr-2 align-middle" aria-hidden="true"></span>
                Based in {LOCATION} (IST) Â· Usually responds within a couple of days.
              </p>
            </div>

            <div data-reveal style={{ ['--delay' as string]: '0.08s' }}>
              <div className="glass-panel p-6 sm:p-7">
                <p className="mb-5 text-[12px] tracking-[0.16em] text-white/55 uppercase">What I can help with</p>
                <div className="route-list">
                  {CONTACT_ROUTES.map((r) => (
                    <div key={r.label} className="route-item">
                      <p className="route-label">{r.label}</p>
                      <p className="route-note">{r.note}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3 pt-6">
                  <a href={`mailto:${EMAIL}`} className="btn-pill btn-pill-primary">
                    <span>Email me</span>
                    <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <button type="button" onClick={handleCopyEmail} className="btn-pill btn-pill-outline">
                    <span>{copied ? 'Copied!' : 'Copy email'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-[1] px-5 py-6 sm:px-8 md:px-10">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[15px] text-white/88" style={{ fontFamily: 'var(--font-heading)' }}>
              {NAME} <span className="text-white/40">/</span> <span className="text-white/65" style={{ fontFamily: 'var(--font-body)' }}>{ROLE}</span>
            </p>
            <p className="mt-1 text-[13px] text-white/45">Built with care. Proof over hype.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-white/55">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <a href={PYPI} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">PyPI</a>
            <span className="text-white/30">Â© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>

      {/* Mobile bottom nav (per blueprint: 4 items) */}
      <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
        <a href="#home" className="mobile-nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-4.5h-5V21H5a1 1 0 0 1-1-1v-9.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
          <span>Home</span>
        </a>
        <a href="#projects" className="mobile-nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6.5A1.5 1.5 0 0 1 5.5 5h4A1.5 1.5 0 0 1 11 6.5v4A1.5 1.5 0 0 1 9.5 12h-4A1.5 1.5 0 0 1 4 10.5v-4Zm9 0A1.5 1.5 0 0 1 14.5 5h4A1.5 1.5 0 0 1 20 6.5v4a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5v-4Zm-9 9A1.5 1.5 0 0 1 5.5 14h4a1.5 1.5 0 0 1 1.5 1.5v4A1.5 1.5 0 0 1 9.5 21h-4A1.5 1.5 0 0 1 4 19.5v-4Zm9 0a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5v-4Z" stroke="currentColor" stroke-width="1.5"/></svg>
          <span>Projects</span>
        </a>
        <a href="#notes" className="mobile-nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 4h7l4 4v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M14 4v4h4M8.5 13h7M8.5 16.5h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          <span>Notes</span>
        </a>
        <a href="#contact" className="mobile-nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7l8 6 8-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/></svg>
          <span>Contact</span>
        </a>
      </nav>
    </div>
  )
}

