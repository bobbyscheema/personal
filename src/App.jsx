import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowUpRight, BookOpen, Cpu,
  Link, Mail, Menu, Orbit, X, Zap,
} from 'lucide-react'

const experience = [
  {
    period: 'JUN – AUG 2026', role: 'Software Engineering Intern', company: 'NASA Ames Research Center',
    team: 'Multi-Mission Operations Center', place: 'Mountain View, CA', accent: 'ORBITAL INFRA',
    summary: 'Built a Python and Flask monitoring dashboard for mission infrastructure, bringing real-time health and performance data from more than 50 hosts into one place.',
    points: ['Integrated 300+ service health checks through Nagios XI REST APIs', 'Built data aggregation and alert-processing pipelines', 'Unified visibility into system availability and operational status'],
  },
  {
    period: 'FEB – MAY 2026', role: 'Web Developer', company: 'Moffitt Status',
    team: 'ASUC · UC Berkeley', place: 'Berkeley, CA', accent: 'SPATIAL SYSTEMS',
    summary: 'Developed a full-stack site used by more than 1,000 Berkeley students to check library seat availability, including a pipeline that converted 2D floor plans into 3D spaces.',
    points: ['React application with near real-time availability data', 'OpenCV pipelines to convert 2D floor plans into 3D spatial models', '30% faster model generation workflow'],
  },
  {
    period: 'SEP – DEC 2025', role: 'Software Engineering Intern', company: 'Second Foundation AI',
    team: 'Agentic Systems', place: 'San Francisco, CA', accent: 'INTELLIGENCE',
    summary: 'Built an agentic AI dashboard with a Java and Spring Boot backend, orchestrating GPT-4 agents for multi-step reasoning and more than 100 business intelligence insights per session.',
    points: ['Reduced end-to-end query latency by 35% with multi-agent scheduling and prompt pipelines', 'Built PostgreSQL-backed agent evaluations with an 85% task success rate', 'Tracked latency, error rates, and decision consistency across executions'],
  },
]

const projects = [
  {
    number: '01', title: 'Helix', label: 'TRANSFORMER INFERENCE', date: 'NOV 2026', href: 'https://github.com/bobbyscheema/helix',
    description: 'Built a transformer inference engine directly on PyTorch that runs Qwen2.5-0.5B-Instruct on Apple Silicon. It implements its own transformer forward pass, contiguous KV cache, and greedy decoding loop, with a multi-turn chat CLI and inference metrics.',
    impact: 'KV-cached decoding with token throughput and memory metrics', stack: ['Python', 'PyTorch', 'C++', 'Apple Silicon / MPS'],
  },
  {
    number: '02', title: 'Nexus', label: 'KNOWLEDGE GRAPH', date: 'DEC 2025', href: 'https://github.com/andrewyzhou/nexus',
    description: 'Our team cleaned and merged more than 7,800 company records into a PostgreSQL knowledge graph. I worked on the REST API, D3.js interface, and pipelines that filled in missing company relationships.',
    impact: 'Cut manual data entry by 60%', stack: ['Python', 'PostgreSQL', 'D3.js', 'LLMs'],
  },
  {
    number: '03', title: 'Smart Sort', label: 'NEURAL ALGORITHMS', date: 'JUN 2025',
    description: 'Trained a PyTorch model to learn sorting behavior from synthetic arrays. I tested it against traditional sorting algorithms and built a small canvas demo to compare runtime and stability.',
    impact: 'Tested across multiple data distributions', stack: ['PyTorch', 'JavaScript', 'Canvas', 'ML'],
  },
]

const courses = [
  { code: 'MATH 53', title: 'Multivariable Calculus' },
  { code: 'MATH 54', title: 'Linear Algebra & Differential Equations' },
  { code: 'CS 61A', title: 'Structure and Interpretation of Computer Programs' },
  { code: 'CS 61B', title: 'Data Structures & Algorithms' },
  { code: 'CS 61C', title: 'Computer Architecture' },
  { code: 'CS 162', title: 'Operating Systems' },
  { code: 'EE 66', title: 'Applied Linear Algebra' },
]

const domains = [
  { icon: Cpu, code: '01 / COMPUTE', title: 'Low-level systems', text: 'GPU programming, computer architecture, and performance.' },
  { icon: Orbit, code: '02 / AEROSPACE', title: 'Reliable infrastructure', text: 'Mission software and systems that stay observable and dependable.' },
  { icon: Zap, code: '03 / AI', title: 'Useful intelligence', text: 'Agent workflows, evaluations, and practical model-driven products.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible')
    }), { threshold: 0.12 })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Bobby Cheema home"><span>BC</span><i /></a>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#courses" onClick={closeMenu}>Courses</a>
            <a className="nav-resume" href="/Bobby_Cheema_Resume.pdf" target="_blank" onClick={closeMenu}>Résumé <ArrowUpRight size={14} /></a>
          </div>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="container hero-content">
            <div className="eyebrow">Bobby Cheema <span>·</span> UC Berkeley EECS</div>
            <h1>Software engineer<br />building <em>dependable systems.</em></h1>
            <p className="hero-copy">I’m interested in AI, aerospace, infrastructure, and low-level computing. I like understanding how complex systems work—and making them work better.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowDown size={16} /></a>
              <a className="text-link" href="mailto:bobbycheema@berkeley.edu">bobbycheema@berkeley.edu <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </section>

        <section className="section manifesto" id="about">
          <div className="container">
            <div className="section-kicker" data-reveal><span>01</span> ABOUT</div>
            <div className="manifesto-grid">
              <h2 data-reveal>I like working close<br />to the <em>system.</em></h2>
              <div className="manifesto-copy" data-reveal>
                <p>I’m studying Electrical Engineering and Computer Science at UC Berkeley, graduating in May 2029. I’m interested in software where performance, reliability, and careful engineering matter.</p>
              </div>
            </div>
            <div className="domain-grid">
              {domains.map(({ icon: Icon, code, title, text }) => (
                <article className="domain-card" key={code} data-reveal>
                  <div className="domain-top"><span>{code}</span><Icon size={22} strokeWidth={1.5} /></div>
                  <h3>{title}</h3><p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects" id="work">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div><div className="section-kicker"><span>02</span> SELECTED WORK</div><h2>Projects I’ve <em>built.</em></h2></div>
              <p>Projects exploring model inference, connected data, and learned algorithms.</p>
            </div>
            <div className="project-list">
              {projects.map(({ number, title, label, date, href, description, impact, stack }) => (
                <article className="project-card" key={title} data-reveal>
                  <span className="project-number">{number}</span>
                  <div className="project-info">
                    <div className="project-meta"><span className="project-label">{label}</span>{date && <span>{date}</span>}</div>
                    <h3>{title}</h3><p>{description}</p>
                    <div className="impact"><span>↗</span>{impact}</div>
                    <div className="stack">{stack.map(item => <span key={item}>{item}</span>)}</div>
                    {href && <a className="project-link" href={href} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={15} /></a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div><div className="section-kicker"><span>03</span> EXPERIENCE</div><h2>Built in the <em>real world.</em></h2></div>
              <p>From mission operations to model orchestration and spatial data systems.</p>
            </div>
            <div className="experience-list">
              {experience.map((item) => (
                <article className="experience-item" key={item.company} data-reveal>
                  <div className="experience-date"><span>{item.period}</span><small>{item.place}</small></div>
                  <div className="experience-copy">
                    <span className="experience-accent">{item.accent}</span>
                    <h3>{item.role}</h3>
                    <h4>{item.company} <i>/</i> {item.team}</h4>
                    <p>{item.summary}</p>
                    <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section toolkit">
          <div className="container toolkit-grid">
            <div data-reveal>
              <div className="section-kicker"><span>04</span> TOOLKIT</div>
              <h2>Broad range.<br /><em>Deep curiosity.</em></h2>
            </div>
            <div className="tool-groups" data-reveal>
              <div><span>LANGUAGES</span><p>Python · C / C++ · Java · TypeScript · JavaScript · SQL</p></div>
              <div><span>SYSTEMS + DATA</span><p>Linux · PostgreSQL · MySQL · SQLite · Docker · Git · REST · Nagios XI</p></div>
              <div><span>AI + PRODUCT</span><p>PyTorch · NumPy · Pandas · FastAPI · Flask · Spring Boot · React · D3.js</p></div>
            </div>
          </div>
        </section>

        <section className="section courses" id="courses" aria-labelledby="courses-title">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div><div className="section-kicker"><span>05</span> COURSEWORK</div><h2 id="courses-title">Courses I’ve <em>taken.</em></h2></div>
              <p>Foundations in computer science, systems, and mathematics at UC Berkeley.</p>
            </div>
            <ul className="course-list">
              {courses.map(({ code, title }) => (
                <li className="course-item" key={title} data-reveal>
                  <BookOpen size={20} strokeWidth={1.5} aria-hidden="true" />
                  <div>{code && <span className="course-code">{code}</span>}<h3>{title}</h3></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container contact-content" data-reveal>
            <span className="contact-label">GET IN TOUCH</span>
            <h2>Have something<br /><em>interesting in mind?</em></h2>
            <p>I’m always happy to talk about software, research, projects, or opportunities.</p>
            <a className="button button-light" href="mailto:bobbycheema@berkeley.edu">Start a conversation <Mail size={17} /></a>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-grid">
          <div><a className="brand footer-brand" href="#top"><span>BC</span><i /></a><p>Engineer, builder, student of complex systems.</p></div>
          <div className="footer-links"><a href="mailto:bobbycheema@berkeley.edu"><Mail size={16} /> Email</a><a href="https://www.linkedin.com/in/bobby-cheema" target="_blank" rel="noreferrer"><Link size={16} /> LinkedIn</a><a href="/Bobby_Cheema_Resume.pdf" target="_blank"><BookOpen size={16} /> Résumé</a></div>
          <div className="footer-note"><span>DESIGNED + BUILT WITH INTENTION</span><small>© {new Date().getFullYear()} Bobby Cheema</small></div>
        </div>
      </footer>
    </div>
  )
}

export default App
