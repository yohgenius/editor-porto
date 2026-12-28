import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowUpRight, Play, X, Menu, Clapperboard, Film, AudioLines, WandSparkles, Instagram, Youtube, Mail } from 'lucide-react'
import { projects, categories } from './data/projects'

const email = 'hello@yohgen.com' // Replace with your real contact email.
const socials = {
  instagram: 'https://instagram.com/',
  youtube: 'https://youtube.com/',
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['Work', '#work'], ['About', '#about'], ['Services', '#services'], ['Contact', '#contact']]
  return <header className="header">
    <a className="wordmark" href="#top" aria-label="Yohgen home">yohgen<span>®</span></a>
    <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
    <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      <a className="nav-cta" href={`mailto:${email}`}>Let’s talk <ArrowUpRight size={15} /></a>
    </nav>
  </header>
}

function VideoModal({ project, onClose }) {
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])
  const url = project.videoUrl
  const isDirect = url && /\.(mp4|webm)(\?.*)?$/i.test(url)
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <div className="modal" role="dialog" aria-modal="true" aria-label={project.title}>
      <button className="modal-close" onClick={onClose} aria-label="Close"><X /></button>
      <div className="modal-media">
        {url ? (isDirect ? <video src={url} controls autoPlay playsInline /> : <iframe src={url} title={project.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />)
          : <div className="video-placeholder" style={{ backgroundImage: `url(${project.image})` }}><div><Play fill="currentColor" /><span>Add a video URL in <code>src/data/projects.js</code></span></div></div>}
      </div>
      <div className="modal-info"><div><span className="eyebrow">{project.type} / {project.year}</span><h3>{project.title}</h3><p>{project.description}</p></div><span className="modal-role">{project.role}</span></div>
    </div>
  </div>
}

function ProjectCard({ project, index, onOpen }) {
  return <button className={`project-card project-card-${index + 1}`} onClick={() => onOpen(project)} aria-label={`View ${project.title}`}>
    <div className="project-image" style={{ backgroundImage: `url("${project.image}")` }}>
      <span className="project-index">0{index + 1}</span>
      <span className="project-play"><Play size={17} fill="currentColor" /></span>
      <span className="project-duration">{project.duration}</span>
    </div>
    <div className="project-meta"><div><h3>{project.title}</h3><p>{project.type} <span>·</span> {project.year}</p></div><ArrowUpRight className="project-arrow" size={20} /></div>
  </button>
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [showAll, setShowAll] = useState(false)
  const filtered = useMemo(() => projects.filter(p => activeCategory === 'All' || p.type === activeCategory), [activeCategory])
  const visibleProjects = showAll ? filtered : filtered.slice(0, 6)

  return <div id="top">
    <Header />
    <main>
      <section className="hero section-wrap">
        <div className="hero-topline"><span>INDEPENDENT VIDEO EDITOR</span><span className="availability"><i /> AVAILABLE FOR SELECT PROJECTS</span></div>
        <h1>Making ideas<br /> <span>move</span> people<span className="period">.</span></h1>
        <div className="hero-bottom">
          <p className="hero-copy">I’m Yohgen — a video editor and visual storyteller crafting thoughtful, engaging content through rhythm, detail and feeling.</p>
          <a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDown /></a>
          <div className="hero-note"><span>BASED IN INDONESIA</span><span>WORKING WORLDWIDE ↗</span></div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=2000&q=90" alt="Cinematic camera setup" />
          <div className="hero-visual-caption"><span>VISUALS WITH INTENTION</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
      </section>

      <section className="work-section section-wrap" id="work">
        <div className="section-heading"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>A few things<br />I’ve put in motion<span className="period">.</span></h2></div><p>A mix of stories, styles and experiments. Each project has its own pace, purpose and point of view.</p></div>
        <div className="filters" role="group" aria-label="Filter projects">{categories.map(cat => <button key={cat} className={activeCategory === cat ? 'filter active' : 'filter'} onClick={() => { setActiveCategory(cat); setShowAll(false) }}>{cat}</button>)}</div>
        <div className="project-grid">{visibleProjects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} onOpen={setSelectedProject} />)}</div>
        {filtered.length > 6 && <button className="text-link show-more" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show less' : 'Show more'} <ArrowUpRight size={17} /></button>}
      </section>

      <section className="statement-section">
        <div className="statement-inner"><span className="eyebrow">THE APPROACH</span><p>Good editing isn’t just about what you <em>see.</em><br />It’s about what you <em>feel.</em></p><span className="statement-mark">Y.</span></div>
      </section>

      <section className="about-section section-wrap" id="about">
        <div className="section-heading"><div><span className="eyebrow">02 / A LITTLE ABOUT ME</span><h2>Behind the<br />timeline<span className="period">.</span></h2></div><p className="about-copy">I’m an independent editor who enjoys turning raw footage into clear, compelling stories. From a quiet cinematic moment to a fast-paced social edit, I care about finding the right rhythm for every project.</p></div>
        <div className="about-details"><div className="about-image"><img src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=85" alt="Video editing workstation" /></div><div className="about-facts"><div><span className="eyebrow">WHAT I VALUE</span><p>Clarity over clutter.<br />Feeling over formula.<br />Purpose in every frame.</p></div><div><span className="eyebrow">TOOLS OF THE TRADE</span><div className="tool-tags"><span>DaVinci Resolve</span><span>Adobe Premiere Pro</span><span>After Effects</span><span>Audition</span></div></div><div><span className="eyebrow">BASED IN</span><p>Indonesia · Available remotely</p></div></div></div>
      </section>

      <section className="services-section" id="services"><div className="section-wrap"><div className="section-heading"><div><span className="eyebrow">03 / WHAT I DO</span><h2>From raw to<br />remarkable<span className="period">.</span></h2></div><p>Flexible creative support, shaped around the story you want to tell and the people you want to reach.</p></div>
        <div className="services-grid">
          <article><Clapperboard /><span>01</span><h3>Video editing</h3><p>Story structure, pacing, selects and polished final cuts for any platform.</p></article>
          <article><Film /><span>02</span><h3>Color grading</h3><p>Building a consistent visual mood with considered color and contrast.</p></article>
          <article><AudioLines /><span>03</span><h3>Sound design</h3><p>Music, ambience and sound details that give every edit more impact.</p></article>
          <article><WandSparkles /><span>04</span><h3>Motion & titles</h3><p>Clean titles, graphic details and motion elements that support the story.</p></article>
        </div>
      </div></section>

      <section className="contact-section section-wrap" id="contact"><span className="eyebrow">04 / HAVE A PROJECT IN MIND?</span><h2>Let’s make<br />something <em>matter.</em></h2><a className="contact-button" href={`mailto:${email}`}>Start a conversation <ArrowUpRight /></a><div className="contact-bottom"><p>Have a brief, an idea, or just want to say hello?<br />My inbox is open.</p><span>RESPONSE TIME: 1–2 BUSINESS DAYS</span></div></section>
    </main>
    <footer className="footer"><a className="wordmark" href="#top">yohgen<span>®</span></a><span>© {new Date().getFullYear()} YOHGEN. ALL RIGHTS RESERVED.</span><div className="socials"><a href={socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a><a href={socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube /></a><a href={`mailto:${email}`} aria-label="Email"><Mail /></a></div><a className="back-top" href="#top">BACK TO TOP ↑</a></footer>
    {selectedProject && <VideoModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
  </div>
}

export default App
