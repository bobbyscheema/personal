import { ArrowUp, ArrowUpRight } from 'lucide-react'

const experience = [
  {
    company: 'NASA Ames Research Center',
    role: 'Software Engineering Intern',
    period: 'Jun – Aug 2026',
    summary: 'Built a dashboard to monitor 300+ service checks across 50+ mission operations hosts.',
  },
  {
    company: 'Moffitt Status',
    role: 'Web Developer',
    period: 'Feb – May 2026',
    summary: 'Turned library floor plans into 3D maps to help 1,000+ Berkeley students find seats.',
  },
  {
    company: 'Second Foundation AI',
    role: 'Software Engineering Intern',
    period: 'Sep – Dec 2025',
    summary: 'Cut query latency by 35% through multi-agent scheduling and prompt pipelines.',
  },
]

const projects = [
  {
    title: 'Helix',
    href: 'https://github.com/bobbyscheema/helix',
    description: 'A transformer inference engine for Apple Silicon with a custom KV cache.',
  },
  {
    title: 'Plany',
    href: 'https://github.com/bobbyscheema/plany',
    description: 'A study planner that turns plain-language notes into tasks and study sessions.',
  },
  {
    title: 'Nexus',
    href: 'https://github.com/andrewyzhou/nexus',
    description: 'An interactive knowledge graph connecting 7,800+ company records.',
  },
  {
    title: 'Smart Sort',
    description: 'A neural network that learns to sort arrays, benchmarked against classic algorithms.',
  },
]

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children} <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  )
}

export default function App() {
  return (
    <>
      <header id="top">
        <a className="brand" href="#top" aria-label="Bobby Cheema home">BC<span>.</span></a>
        <nav aria-label="Main">
          <a href="#experience">Experience</a>
          <a href="#work">Projects</a>
          <a href="#contact">Contact</a>
          <ExternalLink href="/Bobby_Cheema_Resume.pdf">Résumé</ExternalLink>
        </nav>
      </header>

      <main>
        <section id="about">
          <h1>Bobby Cheema<span>.</span></h1>
          <p className="bio">
            I’m an EECS student at UC Berkeley interested in aerospace, AI, and low-level
            systems. At NASA Ames, I worked on monitoring software for mission operations.
            More recently, I built Helix to explore how language models run on Apple Silicon.
          </p>
        </section>

        <section id="experience">
          <h2><span aria-hidden="true">01</span>Experience</h2>
          {experience.map(({ company, role, period, summary }) => (
            <article key={company}>
              <h3>{company}</h3>
              <small>{period}</small>
              <p className="role">{role}</p>
              <p>{summary}</p>
            </article>
          ))}
        </section>

        <section id="work">
          <h2><span aria-hidden="true">02</span>Projects</h2>
          {projects.map(({ title, href, description }) => (
            <article key={title}>
              <h3>{href ? <ExternalLink href={href}>{title}</ExternalLink> : title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </section>
      </main>

      <footer id="contact">
        <h2><span aria-hidden="true">03</span>Contact</h2>
        <div className="links">
          <a href="mailto:bobbycheema@berkeley.edu">bobbycheema@berkeley.edu</a>
          <ExternalLink href="https://www.linkedin.com/in/bobby-cheema">LinkedIn</ExternalLink>
          <a href="#top" aria-label="Back to top"><ArrowUp size={18} /></a>
        </div>
      </footer>
    </>
  )
}
