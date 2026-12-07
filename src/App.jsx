import { useEffect, useState } from 'react'
import Skills from './Skills';
import Projects from './Projects';
import { motion } from 'framer-motion'
import {
  FaArrowDown,
  FaArrowRight,
  FaArrowUp,
  FaBars,
  FaBookOpen,
  FaBriefcase,
  FaCarSide,
  FaCheck,
  FaCode,
  FaDatabase,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaGlobe,
  FaLinkedinIn,
  FaPaperPlane,
  FaServer,
  FaTimes,
  FaTools,
  FaChartLine,
} from 'react-icons/fa'
import { SiMongodb, SiNodedotjs, SiReact } from 'react-icons/si'
import { siteData } from './data/siteData'

const currentYear = new Date().getFullYear()

const sectionLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function SocialLink({ kind, label, href, email }) {
  const Icon = kind === 'github' ? FaGithub : kind === 'linkedin' ? FaLinkedinIn : FaEnvelope
  const resolvedHref = email ? `https://mail.google.com/mail/?view=cm&fs=1&to=${email}` : href;

  if (!resolvedHref) {
    return (
      <span className="social-link social-link--disabled" title={`TODO: add ${label} link`} aria-label={`${label} link to be added`}>
        <Icon aria-hidden="true" />
      </span>
    )
  }

  return (
    <a className="social-link" href={resolvedHref} aria-label={label} target={kind === 'email' ? undefined : '_blank'} rel={kind === 'email' ? undefined : 'noreferrer'}>
      <Icon aria-hidden="true" />
    </a>
  )
}

function ResumeLink({ className = '' }) {
  return (
    <a className={`button button--outline resume-link ${className}`} href={siteData.resume} download>
      Resume <FaArrowDown aria-hidden="true" />
    </a>
  )
}

function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActiveSection(visible[0].target.id)
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.2, 0.5] },
    )
    sectionLinks.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="nav-shell page-wrap" aria-label="Main navigation">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label={`${siteData.name}, home`}>
          <span className="wordmark-mark">&lt;/&gt;<span></span></span>
          <span>{siteData.name.split(' ')[0]}<span className="wordmark-dot"></span></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
        <div className={`nav-content${menuOpen ? ' is-open' : ''}`}>
          <div className="nav-links">
            {sectionLinks.map(({ label, id }) => (
              <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </div>
          <ResumeLink />
        </div>
      </nav>
    </header>
  )
}

function SectionHeading({ eyebrow, title, highlight }) {
  return (
    <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title} <span>{highlight}</span></h2>
    </motion.div>
  )
}

function RoleTypewriter() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const role = siteData.roles[roleIndex]
    const complete = text === role
    const empty = text.length === 0
    const delay = complete && !deleting ? 1500 : deleting ? 45 : 85
    const timer = window.setTimeout(() => {
      if (!deleting && !complete) setText(role.slice(0, text.length + 1))
      else if (deleting && !empty) setText(role.slice(0, text.length - 1))
      else if (complete) setDeleting(true)
      else {
        setDeleting(false)
        setRoleIndex((current) => (current + 1) % siteData.roles.length)
      }
    }, delay)
    return () => window.clearTimeout(timer)
  }, [deleting, roleIndex, text])

  return <span className="typed-role" aria-label={siteData.roles[roleIndex]}>{text}<span className="typing-caret" aria-hidden="true">|</span></span>
}

function Portrait() {
  const [photoMissing, setPhotoMissing] = useState(false)
  return (
    <div className="portrait-frame">
      <div className="portrait-orbit portrait-orbit--one" />
      <div className="portrait-orbit portrait-orbit--two" />
      <div className="portrait">
        {!photoMissing ? (
          <img src={siteData.photo} alt={`${siteData.name} portrait`} onError={() => setPhotoMissing(true)} />
        ) : (
          <div className="avatar-fallback" aria-label={`${siteData.name} avatar placeholder`}>
            <span className="avatar-spark">✳</span>
            <span>RP</span>
            <small>ADD PHOTO</small>
          </div>
        )}
      </div>
      <div className="float-icon float-icon--react" title="React"><SiReact aria-hidden="true" /></div>
      <div className="float-icon float-icon--node" title="Node.js"><SiNodedotjs aria-hidden="true" /></div>
      <div className="float-icon float-icon--mongo" title="MongoDB"><SiMongodb aria-hidden="true" /></div>
      <span className="portrait-caption"><span className="status-dot" /> MERN stack · {siteData.experience}</span>
    </div>
  )
}

function HomeSection() {
  return (
    <section className="hero-section page-wrap" id="home">
      <div className="hero-copy">
        <motion.div initial="hidden" animate="visible" variants={reveal}>
          <p className="hero-kicker"><span className="kicker-line" /> Hi, I’m</p>
          <h1>Roshan <span>Porwal.</span></h1>
          <p className="hero-role">A <RoleTypewriter /></p>
          <p className="hero-intro">{siteData.intro}</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#projects">View Projects <FaArrowRight aria-hidden="true" /></a>
            <ResumeLink className="hero-resume" />
          </div>
          <div className="hero-socials" aria-label="Social links">
            <SocialLink kind="github" label="GitHub" href={siteData.github} />
            <SocialLink kind="linkedin" label="LinkedIn" href={siteData.linkedin} />
            <SocialLink kind="email" label="Email" email={siteData.email} />
            <span className="social-caption">Let’s connect</span>
          </div>
        </motion.div>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
        <div className="visual-glow" />
        <Portrait />
        <div className="hero-index"><span>01</span> / 05</div>
      </motion.div>
      <a className="scroll-cue" href="#about"><span>Scroll to explore</span><FaArrowDown aria-hidden="true" /></a>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="section section-about" id="about">
      <div className="page-wrap">
        <SectionHeading eyebrow="A little about me" title="Building with" highlight="purpose." />
        <div className="about-grid">
          <motion.div className="about-copy glass-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span className="card-overline"><FaBriefcase aria-hidden="true" /> THE PERSON BEHIND THE CODE</span>
            <p>{siteData.bio}</p>
            <a className="text-link" href="#contact">Let’s work together <FaArrowRight aria-hidden="true" /></a>
          </motion.div>
          <div className="stats-grid">
            {siteData.stats.map((stat, index) => (
              <motion.article className="stat-card glass-card" key={stat.label} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <span className="stat-number">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
                {stat.value === 'TODO' && <span className="stat-note">Add your verified figure</span>}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const skillIcons = { frontend: FaCode, backend: FaServer, database: FaDatabase, tools: FaTools }

function SkillsSection() {
  return (
    // <section className="section section-skills" id="skills">
    //   <div className="page-wrap">
    //     <SectionHeading eyebrow="My toolkit" title="Skills &" highlight="technologies." />
    //     <div className="skills-grid">
    //       {siteData.skills.map((group, index) => {
    //         const Icon = skillIcons[group.icon]
    //         return (
    //           <motion.article className="skill-card glass-card" key={group.name} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
    //             <div className="skill-card-head"><span className="skill-icon"><Icon aria-hidden="true" /></span><span className="skill-number">0{index + 1}</span></div>
    //             <h3>{group.name}</h3>
    //             <div className="skill-tags">{group.items.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
    //           </motion.article>
    //         )
    //       })}
    //     </div>
    //     <motion.div className="stack-ribbon" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
    //       <span>CORE STACK</span><i /><SiReact title="React" /><SiNodedotjs title="Node.js" /><SiMongodb title="MongoDB" /><span>React · Node · MongoDB</span>
    //     </motion.div>
    //   </div>
    // </section>
    <Skills />
  )
}

const projectIcons = { road: FaCarSide, library: FaBookOpen, dashboard: FaChartLine, web: FaGlobe }

function ProjectAction({ url, label }) {
  if (!url) return <span className="project-action project-action--disabled" title={`TODO: add ${label} URL`}>{label} <FaExternalLinkAlt aria-hidden="true" /></span>
  return <a className="project-action" href={url} target="_blank" rel="noreferrer">{label} <FaExternalLinkAlt aria-hidden="true" /></a>
}

function ProjectsSection() {
  return (
    // <section className="section section-projects" id="projects">
    //   <div className="page-wrap">
    //     <SectionHeading eyebrow="Selected work" title="Projects in" highlight="focus." />
    //     <div className="projects-grid">
    //       {siteData.projects.map((project, index) => {
    //         const Icon = projectIcons[project.icon]
    //         return (
    //           <motion.article className="project-card glass-card" key={project.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} transition={{ delay: (index % 2) * 0.1 }}>
    //             <div className={`project-art project-art--${project.icon}`}>
    //               <span className="project-art-index">PROJECT / 0{index + 1}</span>
    //               <div className="project-art-grid" />
    //               <Icon aria-hidden="true" />
    //               <span className="project-art-orbit" />
    //               <span className="project-art-label">{project.title}</span>
    //             </div>
    //             <div className="project-content">
    //               <div className="project-title-line"><h3>{project.title}</h3><span className="project-count">0{index + 1}</span></div>
    //               <p>{project.description}</p>
    //               <div className="project-tags">{project.tech.map((tag) => <span key={tag}>{tag}</span>)}</div>
    //               <div className="project-actions"><ProjectAction url={project.liveUrl} label="Live Demo" /><ProjectAction url={project.githubUrl} label="GitHub" /></div>
    //             </div>
    //           </motion.article>
    //         )
    //       })}
    //     </div>
    //   </div>
    // </section>
    <Projects />
  )
}

function ContactSection() {
  const [formStatus, setFormStatus] = useState({ type: '', message: '' })
  const [sending, setSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const payload = {
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      message: formData.get('message').trim(),
    }

    setSending(true)
    setFormStatus({ type: '', message: '' })
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error(`Contact endpoint returned ${response.status}`)
      setFormStatus({ type: 'success', message: 'Thanks for reaching out. Your message has been sent.' })
      form.reset()
    } catch {
      const subject = encodeURIComponent(`Portfolio message from ${payload.name}`)
      const body = encodeURIComponent(`Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`)
      if (!siteData.email) {
        setFormStatus({ type: 'error', message: 'The contact endpoint is unavailable and no email address is configured yet. Please add one in src/data/siteData.js.' })
      } else {
        window.location.href = `mailto:${siteData.email}?subject=${subject}&body=${body}`
        setFormStatus({ type: 'fallback', message: 'Your email app should open with this message ready to send.' })
      }
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section section-contact" id="contact">
      <div className="page-wrap">
        <SectionHeading eyebrow="Have a project in mind?" title="Let’s make" highlight="something great." />
        <div className="contact-grid">
          <motion.div className="contact-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p>I’m always open to a conversation about ideas, collaboration, or opportunities. Send a note and let’s start there.</p>
            <a className="contact-email" href={siteData.email ? `mailto:${siteData.email}` : '#contact'} onClick={!siteData.email ? (event) => event.preventDefault() : undefined}>
              <span className="contact-icon"><FaEnvelope aria-hidden="true" /></span>
              <span><small>WRITE ME AN EMAIL</small><strong>{siteData.email || 'TODO: add email address'}</strong></span>
              <FaArrowRight className="contact-arrow" aria-hidden="true" />
            </a>
            <div className="contact-socials">
              <span>FIND ME ELSEWHERE</span>
              <SocialLink kind="linkedin" label="LinkedIn" href={siteData.linkedin} />
              <SocialLink kind="github" label="GitHub" href={siteData.github} />
            </div>
          </motion.div>
          <motion.form className="contact-form glass-card" onSubmit={handleSubmit} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="form-heading"><span>01 — SAY HELLO</span><FaPaperPlane aria-hidden="true" /></div>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" type="text" placeholder="Jane Smith" autoComplete="name" required maxLength={100} />
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" placeholder="jane@example.com" autoComplete="email" required maxLength={254} />
            <label htmlFor="contact-message">Your message</label>
            <textarea id="contact-message" name="message" rows="4" placeholder="Tell me a little about what you have in mind..." required maxLength={5000} />
            {formStatus.message && <p className={`form-status form-status--${formStatus.type}`} role="status">{formStatus.type === 'success' ? <FaCheck aria-hidden="true" /> : null}{formStatus.message}</p>}
            <button className="button button--primary form-submit" type="submit" disabled={sending}>
              {sending ? 'Sending...' : 'Send message'} <FaArrowRight aria-hidden="true" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-wrap footer-content">
        <a className="footer-name" href="#home">{siteData.name}<span>.</span></a>
        <span className="footer-note">Made with intention <span>© {currentYear}</span></span>
        <div className="footer-right">
          <div className="footer-socials">
            <SocialLink kind="github" label="GitHub" href={siteData.github} />
            <SocialLink kind="linkedin" label="LinkedIn" href={siteData.linkedin} />
            <SocialLink kind="email" label="Email" email={siteData.email} />
          </div>
          <a className="back-top" href="#home" aria-label="Back to top"><FaArrowUp aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HomeSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
