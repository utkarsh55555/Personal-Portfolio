import { useState, useEffect, useRef, type ReactNode } from 'react'
import profileImg from './imports/Profile-img_utkarsh_-_Copy.jpeg'
import obsidianImg from './imports/obsidian-landing.png'

// ─── Types ───────────────────────────────────────────────────────────────────
type Dir = 'up' | 'left' | 'right'

// ─── Scroll reveal ────────────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.unobserve(el) } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function Reveal({ children, className = '', dir = 'up' }: { children: ReactNode; className?: string; dir?: Dir }) {
  const ref = useReveal()
  const cls = dir === 'left' ? 'reveal-left' : dir === 'right' ? 'reveal-right' : 'reveal'
  return <div ref={ref} className={`${cls} ${className}`}>{children}</div>
}

// ─── Section label ────────────────────────────────────────────────────────────
function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-4">
      <div className="h-px w-10 bg-gradient-to-r from-transparent to-sky-500/70" />
      <span className="text-sky-400/80 text-[11px] tracking-[0.2em] uppercase font-medium" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{text}</span>
      <div className="h-px w-10 bg-gradient-to-l from-transparent to-sky-500/70" />
    </div>
  )
}

// ─── Nav ─────────────────────────────────────────────────────────────────────
function Nav({ scrollY }: { scrollY: number }) {
  const [open, setOpen] = useState(false)
  const scrolled = scrollY > 50
  const links = ['About', 'Services', 'Work', 'Workflow', 'Contact']

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${scrolled ? 'py-3 bg-[#030b18]/90 backdrop-blur-xl border-b border-sky-950/60' : 'py-5 bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center shadow-md shadow-sky-900/40">
            <span className="text-white font-bold text-sm" style={{ fontFamily: 'Rajdhani, sans-serif' }}>US</span>
          </div>
          <span className="text-white font-semibold tracking-wide text-[15px]" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Utkarsh Suthar</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link text-slate-400 hover:text-sky-300 text-sm font-medium transition-colors duration-200" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {l}
            </a>
          ))}
          <a href="#contact" className="btn-primary px-5 py-2 rounded-full text-white text-sm font-semibold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Hire Me
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-slate-300 hover:text-white transition-colors" onClick={() => setOpen(o => !o)} aria-label="Toggle menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#030b18]/96 backdrop-blur-xl border-t border-sky-950/50 px-6 py-5 flex flex-col gap-4">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-slate-300 hover:text-sky-300 font-medium transition-colors" onClick={() => setOpen(false)} style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{l}</a>
          ))}
          <a href="#contact" className="btn-primary px-5 py-2.5 rounded-full text-white text-sm font-semibold text-center" onClick={() => setOpen(false)} style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Hire Me</a>
        </div>
      )}
    </nav>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero({ scrollY }: { scrollY: number }) {
  const py = scrollY * 0.18

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden" style={{ background: 'linear-gradient(160deg, #020c1b 0%, #040e20 50%, #030b18 100%)' }}>
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.07]" style={{
        backgroundImage: 'linear-gradient(rgba(56,189,248,1) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,1) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
        transform: `translateY(${py * 0.3}px)`,
      }} />

      {/* Accent blobs — flat, no gloss */}
      <div className="absolute top-0 right-0 w-[520px] h-[520px] rounded-full opacity-[0.07] float-blob" style={{
        background: 'radial-gradient(circle, #0ea5e9 0%, transparent 70%)',
        filter: 'blur(60px)',
      }} />
      <div className="absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full opacity-[0.05]" style={{
        background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)',
        filter: 'blur(60px)',
      }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full py-32">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — text */}
          <div style={{ transform: `translateY(${py * 0.08}px)` }}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-800/50 bg-sky-950/30 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ animation: 'pulse-ring 2.5s ease infinite' }} />
              <span className="text-sky-300/80 text-[11px] tracking-[0.18em] uppercase" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Open to opportunities</span>
            </div>

            <h1
              className="hero-headline gradient-text-hero font-black leading-[1.12] mb-5"
              style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 'clamp(2.2rem, 5.5vw, 4.2rem)', letterSpacing: '-0.01em' }}
            >
              Hi, I'm Utkarsh Suthar
            </h1>
            <h2 className="text-xl md:text-2xl font-semibold text-sky-200/70 mb-5 leading-snug" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Full Stack Developer &amp; Freelance Solution Builder
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-9 max-w-lg" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 300 }}>
              Early in my journey, but shipping real things. I build full-stack web apps, participate in hackathons, and take on freelance projects to grow fast and deliver value.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#contact" className="btn-primary px-7 py-3.5 rounded-full text-white font-semibold text-sm shadow-lg shadow-sky-900/30" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Hire Me →
              </a>
              <a href="#work" className="btn-outline px-7 py-3.5 rounded-full font-semibold text-sm" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                View My Work
              </a>
            </div>

            {/* Quick stats */}
            <div className="flex gap-8 mt-11 pt-8 border-t border-slate-800/60">
              {[['5+', 'Projects Built'], ['2+', 'Hackathons'], ['Learning', 'Every Day']].map(([n, l]) => (
                <div key={l}>
                  <div className="gradient-text text-2xl font-black" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{n}</div>
                  <div className="text-slate-500 text-[11px] tracking-widest uppercase mt-0.5" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — avatar */}
          <Reveal dir="right" className="flex justify-center md:justify-end">
            <div className="relative">
              {/* Outer accent ring */}
              <div className="absolute -inset-4 rounded-full opacity-20 avatar-ring" style={{
                background: 'conic-gradient(from 0deg, #0ea5e9, #6366f1, #22d3ee, #0ea5e9)',
                filter: 'blur(12px)',
              }} />
              {/* Photo frame */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-sky-800/50 shadow-2xl shadow-sky-950/60">
                <img
                  src={profileImg}
                  alt="Utkarsh Suthar — Full Stack Developer"
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(0.88) saturate(0.8)' }}
                />
                {/* Subtle overlay so it blends with dark bg */}
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 55%, rgba(3,11,24,0.55) 100%)' }} />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full border border-sky-800/50 bg-[#040f20]/90 backdrop-blur-sm whitespace-nowrap">
                <span className="text-sky-300 text-xs font-medium" style={{ fontFamily: 'JetBrains Mono, monospace' }}>@utkarsh.dev</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40">
        <div className="w-px h-10 bg-gradient-to-b from-sky-500/60 to-transparent" />
        <span className="text-slate-600 text-[10px] tracking-widest uppercase" style={{ fontFamily: 'JetBrains Mono, monospace' }}>scroll</span>
      </div>
    </section>
  )
}

// ─── About ────────────────────────────────────────────────────────────────────
const skillCategories = [
  { label: 'Frontend',   items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],         icon: '▦' },
  { label: 'Backend',    items: ['Node.js', 'Express', 'FastAPI', 'REST / GraphQL'],         icon: '◈' },
  { label: 'Databases',  items: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma ORM'],            icon: '◉' },
  { label: 'Deployment', items: ['Docker', 'GitHub Actions', 'Vercel', 'AWS / VPS'],         icon: '◎' },
  { label: 'Security',   items: ['OAuth 2.0', 'JWT', 'HTTPS / CORS', 'Rate Limiting'],      icon: '◇' },
]

function About() {
  return (
    <section id="about" className="py-24 relative" style={{ background: 'linear-gradient(180deg, #030b18 0%, #040e22 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px shimmer-line" />

      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center mb-14">
          <SectionLabel text="About Me" />
          <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Engineer who <span className="gradient-text">ships.</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-14 items-start mb-14">
          <Reveal dir="left">
            <div className="space-y-4 text-slate-400 leading-relaxed" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 300 }}>
              <p>
                I'm a <span className="text-sky-300 font-medium">beginner full-stack developer</span> with a genuine passion for building things that work. I learn fast, take feedback seriously, and care deeply about writing clean, readable code.
              </p>
              <p>
                I've competed in hackathons, built small freelance projects, and spent a lot of time studying how real production systems are put together. Every project I take on teaches me something new — and I show up fully committed to it.
              </p>
              <p>
                I'm not the most experienced developer in the room, but I'm <span className="text-sky-300 font-medium">hungry, consistent, and reliable</span> — and I ship what I promise.
              </p>
            </div>
          </Reveal>

          <Reveal dir="right">
            <div className="grid grid-cols-1 gap-3">
              {[
                { icon: '🚀', label: 'Fast Learner', desc: 'New tech → working project in days' },
                { icon: '🏗️', label: 'Project Builder', desc: '5+ personal & freelance projects' },
                { icon: '🤝', label: 'Hackathon Participant', desc: 'Competed in 2+ team hackathons' },
                { icon: '📖', label: 'Always Studying', desc: 'Docs, courses, and building daily' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4 p-4 rounded-xl border border-sky-950/50 bg-sky-950/10 hover:border-sky-800/50 transition-colors duration-250">
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <div className="text-white text-sm font-semibold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{item.label}</div>
                    <div className="text-slate-500 text-xs" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Skills grid */}
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {skillCategories.map(cat => (
              <div
                key={cat.label}
                className="service-card p-5 rounded-xl border border-sky-950/50 bg-[#040d1d]/60 hover:border-sky-700/40 hover:shadow-lg hover:shadow-sky-950/30"
              >
                <div className="text-sky-400 text-lg mb-3">{cat.icon}</div>
                <div className="text-sky-300 text-sm font-semibold mb-3" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{cat.label}</div>
                <ul className="space-y-1">
                  {cat.items.map(item => (
                    <li key={item} className="text-slate-500 text-xs" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Services ─────────────────────────────────────────────────────────────────
const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Frontend',
    color: '#38bdf8',
    desc: 'Pixel-perfect, accessible UIs in React & Next.js. Mobile-first, fast by default.',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
    title: 'Backend',
    color: '#818cf8',
    desc: 'RESTful & GraphQL APIs, auth, WebSockets. Clean architecture, well-documented.',
    tags: ['Node.js', 'Express', 'FastAPI', 'GraphQL'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path strokeLinecap="round" d="M21 12c0 1.66-4.03 3-9 3S3 13.66 3 12" />
        <path strokeLinecap="round" d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    title: 'Database',
    color: '#34d399',
    desc: 'Schema design, query optimisation, migrations. SQL or NoSQL, whichever fits.',
    tags: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    ),
    title: 'Deployment',
    color: '#fb923c',
    desc: 'Docker, CI/CD pipelines, zero-downtime deploys. Your app ships and stays up.',
    tags: ['Docker', 'GitHub Actions', 'AWS', 'Vercel'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: 'Security',
    color: '#f472b6',
    desc: 'OWASP compliance, OAuth 2.0, rate limiting, vulnerability scanning, secure APIs.',
    tags: ['OAuth 2.0', 'JWT', 'CORS', 'Helmet.js'],
  },
]

function Services() {
  return (
    <section id="services" className="py-24 relative" style={{ background: 'linear-gradient(180deg, #040e22 0%, #030c1a 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px shimmer-line" />

      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center mb-14">
          <SectionLabel text="Services" />
          <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Everything you need, <span className="gradient-text">nothing you don't.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {services.map(s => (
            <Reveal key={s.title}>
              <div
                className="service-card group h-full p-6 rounded-2xl border bg-[#040d1d]/70 cursor-default"
                style={{ borderColor: `${s.color}18` }}
                onMouseEnter={e => {
                  const el = e.currentTarget
                  el.style.borderColor = `${s.color}45`
                  el.style.boxShadow = `0 16px 40px ${s.color}10`
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget
                  el.style.borderColor = `${s.color}18`
                  el.style.boxShadow = ''
                }}
              >
                {/* Flat icon, no glow by default; subtle glow on hover */}
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center mb-5 transition-colors duration-300"
                  style={{ background: `${s.color}12`, color: s.color, border: `1px solid ${s.color}22` }}
                >
                  {s.icon}
                </div>

                <h3 className="font-bold text-white mb-2 text-base" style={{ fontFamily: 'Rajdhani, sans-serif', color: s.color }}>{s.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed mb-4" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 300 }}>{s.desc}</p>

                <div className="flex flex-wrap gap-1.5">
                  {s.tags.map(t => (
                    <span key={t} className="px-2 py-0.5 rounded text-[10px] font-medium" style={{ fontFamily: 'JetBrains Mono, monospace', background: `${s.color}10`, color: `${s.color}cc`, border: `1px solid ${s.color}20` }}>{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── My Work ──────────────────────────────────────────────────────────────────
const projects = [
  {
    title: 'Obsidian Project',
    type: 'Full-stack App',
    color: '#818cf8',
    image: obsidianImg,
    desc: 'A knowledge-management and note-linking platform built for teams. Features real-time collaborative editing, graph-based note relationships, and a powerful search engine across structured and unstructured content.',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Socket.io', 'Docker'],
    github: 'https://ai-learning-assistant-7hvhv8hmq-utkarshs-projects-76bcb0ba.vercel.app/',
    demo: 'https://ai-learning-assistant-7hvhv8hmq-utkarshs-projects-76bcb0ba.vercel.app/',
  },
  {
    title: 'Your Next Project',
    type: 'Coming Soon',
    color: '#38bdf8',
    image: '',
    desc: 'A spot reserved for your next shipped product. More projects available on request.',
    tech: [],
    github: '#',
    demo: '#',
    placeholder: true,
  },
]

function Work() {
  return (
    <section id="work" className="py-24 relative" style={{ background: 'linear-gradient(180deg, #030c1a 0%, #030b18 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px shimmer-line" />

      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center mb-14">
          <SectionLabel text="My Work" />
          <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Projects that <span className="gradient-text">shipped.</span>
          </h2>
          <p className="text-slate-500 mt-3 text-sm max-w-md mx-auto" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 300 }}>
            Real code, real users, real impact — every one deployed to production.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {projects.map(p => (
            <Reveal key={p.title}>
              {p.placeholder ? (
                /* Placeholder card */
                <div className="project-card h-full rounded-2xl border-2 border-dashed border-sky-900/40 bg-[#040d1d]/30 flex flex-col items-center justify-center py-16 px-8 text-center" style={{ minHeight: '360px' }}>
                  <div className="w-12 h-12 rounded-full border border-sky-800/40 flex items-center justify-center mb-4">
                    <svg className="w-5 h-5 text-sky-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <div className="text-slate-600 text-sm" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>More projects coming soon</div>
                  <div className="text-slate-700 text-xs mt-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Available on request</div>
                </div>
              ) : (
                /* Real project card */
                <div
                  className="project-card rounded-2xl overflow-hidden border bg-[#040d1d]/80"
                  style={{ borderColor: `${p.color}20` }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${p.color}50`; e.currentTarget.style.boxShadow = `0 20px 50px ${p.color}10` }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = `${p.color}20`; e.currentTarget.style.boxShadow = '' }}
                >
                  {/* Screenshot */}
                  <div className="relative overflow-hidden" style={{ height: '210px' }}>
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                      style={{ filter: 'brightness(0.75) saturate(0.7)' }}
                    />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 35%, rgba(4,13,29,0.92) 100%)' }} />
                    <div className="absolute top-4 left-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold" style={{ fontFamily: 'JetBrains Mono, monospace', background: `${p.color}18`, color: p.color, border: `1px solid ${p.color}35` }}>{p.type}</span>
                    </div>
                    {/* Quick links on image */}
                    <div className="absolute top-4 right-4 flex gap-2">
                      <a href={p.github} aria-label="GitHub" className="w-8 h-8 rounded-full bg-slate-900/80 border border-slate-700/60 flex items-center justify-center hover:border-sky-600 transition-colors">
                        <svg className="w-3.5 h-3.5 text-slate-300" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      </a>
                      <a href={p.demo} aria-label="Live demo" className="w-8 h-8 rounded-full bg-slate-900/80 border border-slate-700/60 flex items-center justify-center hover:border-sky-600 transition-colors">
                        <svg className="w-3.5 h-3.5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </a>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{p.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 300 }}>{p.desc}</p>

                    {p.tech.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {p.tech.map(t => (
                          <span key={t} className="px-2 py-0.5 rounded text-[10px]" style={{ fontFamily: 'JetBrains Mono, monospace', background: 'rgba(14,165,233,0.08)', color: '#7dd3fc', border: '1px solid rgba(14,165,233,0.18)' }}>{t}</span>
                        ))}
                      </div>
                    )}

                    <a href={p.demo} className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200 hover:gap-2.5" style={{ color: p.color, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                      View Project
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </a>
                  </div>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Workflow ─────────────────────────────────────────────────────────────────
const steps = [
  { n: '01', icon: '💡', label: 'Idea',        sub: 'Discovery & scope',       color: '#38bdf8', desc: 'Understand goals, define deliverables, plan the technical approach.' },
  { n: '02', icon: '⚙️', label: 'Development', sub: 'Build & iterate',          color: '#818cf8', desc: 'Full-stack implementation with progress updates and code reviews.' },
  { n: '03', icon: '🚀', label: 'Deployment',  sub: 'CI/CD & shipping',         color: '#34d399', desc: 'Containerised, automated pipelines. Zero-downtime production deploy.' },
  { n: '04', icon: '✅', label: 'Ready',        sub: 'Handoff & support',        color: '#fb923c', desc: 'Docs, monitoring setup, and optional ongoing maintenance.' },
]

function Workflow() {
  return (
    <section id="workflow" className="py-24 relative" style={{ background: 'linear-gradient(180deg, #030b18 0%, #040e22 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px shimmer-line" />

      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center mb-14">
          <SectionLabel text="My Process" />
          <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Idea to <span className="gradient-text">deployed product.</span>
          </h2>
        </Reveal>

        {/* Flat step diagram */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-px" style={{ background: 'linear-gradient(90deg, rgba(56,189,248,0.08), rgba(56,189,248,0.35), rgba(56,189,248,0.08))' }} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <Reveal key={s.label}>
                <div className="flex flex-col items-center text-center relative">
                  {/* Arrow between steps (mobile/tablet) */}
                  {i < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-2">
                      <svg className="w-4 h-4 text-sky-800 rotate-90 sm:rotate-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  )}

                  {/* Step circle */}
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-xl mb-5 relative z-10 transition-transform duration-300 hover:scale-105"
                    style={{ background: `${s.color}12`, border: `1.5px solid ${s.color}35` }}
                  >
                    {s.icon}
                  </div>

                  {/* Arrow (desktop, between circles) */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:flex absolute top-7 left-[calc(100%_-_0px)] w-full items-center justify-center pointer-events-none" style={{ zIndex: 0 }}>
                      <svg className="w-5 h-5 text-sky-800/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  )}

                  <div className="text-[10px] font-medium mb-1" style={{ fontFamily: 'JetBrains Mono, monospace', color: s.color }}>{s.n}</div>
                  <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{s.label}</h3>
                  <div className="text-[10px] text-slate-600 mb-2" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{s.sub}</div>
                  <p className="text-slate-500 text-xs leading-relaxed max-w-[180px]" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 300 }}>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Contact ──────────────────────────────────────────────────────────────────
/** Web3Forms access keys are public client-side keys by design. */
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '17a9c431-1408-4f3c-a1f8-9270220e4d72'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', botcheck: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSent(false)

    const accessKey = WEB3FORMS_ACCESS_KEY
    if (!accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
      setError('Contact form is not configured yet. Please email me directly.')
      return
    }

    setSending(true)
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio message from ${form.name}`,
          from_name: form.name,
          name: form.name,
          email: form.email,
          message: form.message,
          botcheck: form.botcheck,
        }),
      })

      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to send message')
      }

      setSent(true)
      setForm({ name: '', email: '', message: '', botcheck: '' })
      setTimeout(() => setSent(false), 5000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Try again or email me directly.')
    } finally {
      setSending(false)
    }
  }

  const socials = [
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/utkarsh-suthar-a9013137b',
      href: 'https://www.linkedin.com/in/utkarsh-suthar-a9013137b',
      color: '#38bdf8',
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
    },
    {
      label: 'GitHub',
      handle: 'github.com/utkarsh55555',
      href: 'https://github.com/utkarsh55555',
      color: '#c7d2fe',
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>,
    },
    {
      label: 'Email',
      handle: 'utkarshsuthar55@gmail.com',
      href: 'mailto:utkarshsuthar55@gmail.com',
      color: '#34d399',
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    },
    {
      label: 'WhatsApp',
      handle: '+91 96943 46009',
      href: 'https://wa.me/919694346009',
      color: '#25d366',
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.85 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
    },
  ]

  const inputClass = "w-full bg-[#040d1d]/80 border border-sky-950/60 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-700 focus:outline-none focus:border-sky-700/60 focus:ring-1 focus:ring-sky-700/30 transition-all duration-200"

  return (
    <section id="contact" className="py-24 relative" style={{ background: 'linear-gradient(180deg, #030b18 0%, #020817 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px shimmer-line" />

      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center mb-14">
          <SectionLabel text="Contact" />
          <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Let's build something <span className="gradient-text">remarkable.</span>
          </h2>
          <p className="text-slate-500 mt-3 text-sm" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 300 }}>
            Available for freelance. Replies within 24 hours.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-10 items-start max-w-4xl mx-auto">
          {/* Form */}
          <Reveal dir="left">
            <div className="p-7 rounded-2xl border border-sky-950/50 bg-[#040d1d]/60">
              <h3 className="text-lg font-bold text-white mb-6" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Send a message</h3>

              {sent && (
                <div className="mb-4 p-3.5 rounded-xl border border-green-700/40 bg-green-950/30 text-green-400 text-sm" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  ✓ Sent! I'll reply within 24 hours.
                </div>
              )}

              {error && (
                <div className="mb-4 p-3.5 rounded-xl border border-red-700/40 bg-red-950/30 text-red-400 text-sm" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  checked={!!form.botcheck}
                  onChange={e => setForm(f => ({ ...f, botcheck: e.target.checked ? 'true' : '' }))}
                  aria-hidden="true"
                />
                <div>
                  <label className="block text-slate-600 text-[10px] tracking-widest uppercase mb-1.5" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Name</label>
                  <input type="text" placeholder="Alex Johnson" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className={inputClass} style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }} />
                </div>
                <div>
                  <label className="block text-slate-600 text-[10px] tracking-widest uppercase mb-1.5" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Email</label>
                  <input type="email" placeholder="alex@company.com" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className={inputClass} style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }} />
                </div>
                <div>
                  <label className="block text-slate-600 text-[10px] tracking-widest uppercase mb-1.5" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Message</label>
                  <textarea placeholder="Tell me about your project..." rows={5} required value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} className={`${inputClass} resize-none`} style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }} />
                </div>
                <button type="submit" disabled={sending} className="btn-primary w-full py-3.5 rounded-xl text-white font-semibold text-sm tracking-wide disabled:opacity-60 disabled:cursor-not-allowed" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  {sending ? 'Sending…' : 'Send Message →'}
                </button>
              </form>
            </div>
          </Reveal>

          {/* Direct links */}
          <Reveal dir="right">
            <div className="space-y-5">
              <div>
                <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Reach me directly</h3>
                <p className="text-slate-500 text-sm" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 300 }}>Most responsive on email, LinkedIn, and WhatsApp.</p>
              </div>

              <div className="space-y-3">
                {socials.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    {...(s.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                    className="social-icon flex items-center gap-4 p-4 rounded-xl border transition-all duration-250 group"
                    style={{ background: '#040d1d', borderColor: 'rgba(14,165,233,0.1)' }}
                    onMouseEnter={e => {
                      const el = e.currentTarget
                      el.style.borderColor = `${s.color}40`
                      el.style.boxShadow = `0 6px 24px ${s.color}12`
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget
                      el.style.borderColor = 'rgba(14,165,233,0.1)'
                      el.style.boxShadow = ''
                    }}
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-250" style={{ background: `${s.color}10`, color: s.color, border: `1px solid ${s.color}25` }}>
                      {s.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-white text-sm font-medium" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{s.label}</div>
                      <div className="text-slate-600 text-[11px] truncate" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{s.handle}</div>
                    </div>
                    <svg className="w-4 h-4 text-slate-700 ml-auto flex-shrink-0 group-hover:text-sky-600 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                ))}
              </div>

              <div className="p-4 rounded-xl border border-sky-950/40 bg-sky-950/10">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span className="text-green-400 text-[11px] font-medium" style={{ fontFamily: 'JetBrains Mono, monospace' }}>Available for new projects</span>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 300 }}>
                  Open to freelance contracts, consulting, and long-term collaborations. Average response time: <span className="text-sky-400/70">under 8 hours.</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="py-7 border-t border-slate-900/80" style={{ background: '#020817' }}>
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-slate-700 text-[11px]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
          © {new Date().getFullYear()} Utkarsh Suthar — All rights reserved
        </div>
        <div className="text-slate-700 text-[11px]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
          Built with <span className="text-sky-800">React</span> · <span className="text-indigo-800">TypeScript</span> · <span className="text-sky-900">Tailwind</span>
        </div>
      </div>
    </footer>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [scrollY, setScrollY] = useState(0)
  useEffect(() => {
    const handler = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <div style={{ background: '#020817', color: '#f1f5f9', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      <Nav scrollY={scrollY} />
      <Hero scrollY={scrollY} />
      <About />
      <Services />
      <Work />
      <Workflow />
      <Contact />
      <Footer />
    </div>
  )
}
