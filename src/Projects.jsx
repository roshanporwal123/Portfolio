import { motion } from 'framer-motion';
import {
  FaGithub, FaExternalLinkAlt, FaCar, FaBookOpen, FaLaptopCode, FaBriefcase,
} from 'react-icons/fa';
import { siteData } from './data/siteData';

// siteData.projects ke 'icon' field ke hisaab se (screenshot na ho tab dikhega)
const ICONS = {
  road: FaCar,
  library: FaBookOpen,
  book: FaBookOpen,
  saas: FaBriefcase,
  default: FaLaptopCode,
};

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.18 } } };

const cardAnim = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: 'easeOut' } },
};

const techWrap = { hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.4 } } };
const techChip = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 16 } },
};

function ProjectCard({ project, index }) {
  const Icon = ICONS[project.icon] || ICONS.default;

  const handleMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
  };

  const handleLeave = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <motion.article className="pj-wrap" variants={cardAnim}>
      <div className="pj-card" onMouseMove={handleMove} onMouseLeave={handleLeave}>
        <div className="pj-preview">
          <div className="pj-fallback">
            <div className="pj-fallback-icon"><Icon /></div>
          </div>
          {project.image && (
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              className="pj-img"
              loading="lazy"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          )}
          <span className="pj-badge">PROJECT / 0{index + 1}</span>
        </div>

        <div className="pj-body">
          <div className="pj-head">
            <h3>{project.title}</h3>
            <span className="pj-num">0{index + 1}</span>
          </div>
          <p className="pj-desc">{project.description}</p>

          <motion.div className="pj-tech" variants={techWrap}>
            {project.tech.map((t) => (
              <motion.span key={t} className="pj-chip" variants={techChip} whileHover={{ y: -3, scale: 1.08 }}>
                {t}
              </motion.span>
            ))}
          </motion.div>

          <div className="pj-links">
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="pj-btn pj-btn--primary">
                Live Demo <FaExternalLinkAlt />
              </a>
            ) : (
              <span className="pj-btn pj-btn--disabled">Live Demo · Soon</span>
            )}
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="pj-btn pj-btn--outline">
                <FaGithub /> GitHub
              </a>
            ) : (
              <span className="pj-btn pj-btn--disabled">GitHub · Soon</span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const projects = siteData.projects;

  return (
    <section id="projects" className="pj-section">
      <motion.p
        className="pj-eyebrow"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        SELECTED WORK
      </motion.p>

      <motion.h2
        className="pj-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Projects in <span>focus.</span>
      </motion.h2>

      <motion.div
        className="pj-grid"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </motion.div>
    </section>
  );
}