import { motion } from 'framer-motion';
import { FaCode, FaServer, FaDatabase, FaTools, FaNetworkWired, FaCss3Alt } from 'react-icons/fa';
import {
  SiHtml5, SiJavascript, SiReact, SiTailwindcss,
  SiNodedotjs, SiExpress, SiMongodb, SiGit, SiGithub, SiPostman,
} from 'react-icons/si';
import { siteData } from './data/siteData';

const GROUP_ICONS = {
  frontend: FaCode,
  backend: FaServer,
  database: FaDatabase,
  tools: FaTools,
};

const ITEM_ICONS = {
  'HTML': SiHtml5,
  'CSS': FaCss3Alt,
  'JavaScript': SiJavascript,
  'React': SiReact,
  'Tailwind CSS': SiTailwindcss,
  'Node.js': SiNodedotjs,
  'Express': SiExpress,
  'REST APIs': FaNetworkWired,
  'MongoDB': SiMongodb,
  'Git': SiGit,
  'GitHub': SiGithub,
  'VS Code': FaCode,
  'Postman': SiPostman,
};

const MARQUEE = ['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'Tailwind CSS', 'Git', 'Postman'];

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } };

const card = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const chipsWrap = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } };

const chip = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 16 } },
};

export default function Skills() {
  const groups = siteData.skills;

  return (
    <section id="skills" className="sk-section">
      <motion.p
        className="sk-eyebrow"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        MY TOOLKIT
      </motion.p>

      <motion.h2
        className="sk-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Skills &amp; <span>technologies.</span>
      </motion.h2>

      <motion.div
        className="sk-grid"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {groups.map((g, i) => {
          const GroupIcon = GROUP_ICONS[g.icon] || FaCode;
          return (
            <motion.div
              key={g.name}
              className="sk-card"
              variants={card}
              whileHover={{ y: -10 }}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
              }}
            >
              <div className="sk-top">
                <motion.div
                  className="sk-icon"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
                >
                  <GroupIcon />
                </motion.div>
                <span className="sk-num">0{i + 1}</span>
              </div>

              <h3>{g.name}</h3>

              <motion.div className="sk-chips" variants={chipsWrap}>
                {g.items.map((name) => {
                  const ChipIcon = ITEM_ICONS[name];
                  return (
                    <motion.span
                      key={name}
                      className="sk-chip"
                      variants={chip}
                      whileHover={{ scale: 1.12, y: -3 }}
                    >
                      {ChipIcon && <ChipIcon />} {name}
                    </motion.span>
                  );
                })}
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="sk-marquee">
        <div className="sk-track">
          {[...MARQUEE, ...MARQUEE].map((name, i) => {
            const M = ITEM_ICONS[name];
            return (
              <span key={i} className="sk-m-item">
                {M && <M />} {name}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}