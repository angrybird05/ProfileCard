import { useEffect, useRef, useState } from 'react';

const GITHUB = 'https://github.com/angrybird05';
const REPOSITORIES = `${GITHUB}?tab=repositories`;

const projects = [
  {
    number: '01',
    title: 'AI Engineer',
    type: 'AI / DL',
    description: 'Turning data into useful, thoughtful experiences.',
    detail: 'Exploring practical deep learning workflows, from preparing data to building models that solve clear problems.',
    icon: '✳',
    tone: 'rose',
  },
  {
    number: '02',
    title: 'Web experiences',
    type: 'REACT.JS',
    description: 'Clean interfaces with a little bit of character.',
    detail: 'Building responsive React interfaces with careful attention to clarity, motion, and the details between screens.',
    icon: '◌',
    tone: 'clay',
  },
  {
    number: '03',
    title: 'Python tools',
    type: 'PYTHON',
    description: 'Small, useful tools built to make work simpler.',
    detail: 'Writing straightforward Python utilities and software that keep the useful parts in focus.',
    icon: '⌘',
    tone: 'plum',
  },
];

function Icon({ name, size = 18 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  if (name === 'sun') return <svg {...common}><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>;
  if (name === 'moon') return <svg {...common}><path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z"/></svg>;
  if (name === 'arrow') return <svg {...common}><path d="M5 12h14m-6-6 6 6-6 6"/></svg>;
  if (name === 'external') return <svg {...common}><path d="M14 4h6v6m-11 3L20 4"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></svg>;
  if (name === 'github') return <svg {...common} fill="currentColor" stroke="none"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.4-1.22.71-1.5-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.06 1.15a10.6 10.6 0 0 1 5.57 0c2.12-1.44 3.06-1.15 3.06-1.15.61 1.53.23 2.67.11 2.95.72.78 1.16 1.78 1.16 3 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>;
}

function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('ba-theme') || 'light'; } catch { return 'light'; }
  });
  const [expanded, setExpanded] = useState(null);
  const cardRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('ba-theme', theme); } catch { /* Storage can be unavailable in private contexts. */ }
  }, [theme]);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0;
    const move = (event) => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
      });
    };
    card.addEventListener('pointermove', move, { passive: true });
    return () => {
      card.removeEventListener('pointermove', move);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const toggleTheme = () => setTheme((current) => current === 'light' ? 'dark' : 'light');

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Bhudevi Ajay, home"><span className="wordmark-dot" /> BA<span className="wordmark-divider">/</span>PORTFOLIO</a>
        <div className="topbar-right">
          <span className="availability"><span className="availability-dot" /> AI/DL · SOFTWARE</span>
          <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            <Icon name={theme === 'light' ? 'moon' : 'sun'} size={17} />
            <span>{theme === 'light' ? 'Dark' : 'Light'} mode</span>
          </button>
        </div>
      </header>

      <section className="intro" id="home" aria-labelledby="intro-title">
        <p className="eyebrow"><span className="eyebrow-line" /> INDEPENDENT DEVELOPER <span className="eyebrow-line" /></p>
        <h1 id="intro-title">Ideas, meet <em>intention.</em></h1>
        <p className="intro-copy">I build thoughtful software at the intersection of<br className="desktop-break" /> intelligence and a good user experience.</p>
      </section>

      <section className="profile-card glass-card" ref={cardRef} aria-label="Profile card">
        <div className="profile-topline"><span>PROFILE <b>—</b> 001</span><span className="card-sparkle">✳</span></div>
        <div className="profile-main">
          <div className="monogram-wrap"><div className="monogram"><span>BA</span><i>✳</i></div><span className="monogram-caption">BHUDEVI · AJAY</span></div>
          <div className="profile-info">
            <p className="profile-kicker">HELLO, I’M</p>
            <h2>Bhudevi Ajay</h2>
            <p className="role">AI/DL <span>＆</span> Software Developer</p>
            <p className="profile-bio">Building useful things with code, curiosity, and care.</p>
            <div className="skills" aria-label="Skills"><span>Python</span><span>React.js</span><span>Deep Learning</span></div>
            <a className="github-link" href={GITHUB} target="_blank" rel="noreferrer"><span className="github-icon"><Icon name="github" size={17} /></span> Explore my GitHub <Icon name="external" size={14} /></a>
          </div>
        </div>
        <div className="profile-footer"><span><span className="footer-mark">✳</span> MAKING THE COMPLEX FEEL SIMPLE</span><span>IDEAS INTO IMPACT <span className="footer-arrow">↗</span></span></div>
      </section>

      <section className="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <div><p className="section-eyebrow">A FEW THINGS I LOVE TO BUILD</p><h2 id="projects-title">Curiosity, <em>in practice.</em></h2></div>
          <a className="all-projects" href={REPOSITORIES} target="_blank" rel="noreferrer">All repositories <Icon name="arrow" size={16} /></a>
        </div>
        <div className="project-grid">
          {projects.map((project) => {
            const isOpen = expanded === project.number;
            return <article className={`project-card project-${project.tone}${isOpen ? ' is-open' : ''}`} key={project.number}>
              <div className="project-art"><span className="project-number">{project.number} / 03</span><span className="project-symbol" aria-hidden="true">{project.icon}</span><span className="art-caption">BH<span>·</span>AJ</span></div>
              <div className="project-content"><p className="project-type">{project.type}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p>
                {isOpen && <p className="project-detail">{project.detail}</p>}
                <div className="project-actions"><button className="explore-button" onClick={() => setExpanded(isOpen ? null : project.number)} aria-expanded={isOpen}>{isOpen ? 'Close details' : 'Explore'} <Icon name={isOpen ? 'arrow' : 'arrow'} size={15} /></button><a className="project-link" href={REPOSITORIES} target="_blank" rel="noreferrer" aria-label={`View ${project.title} repositories on GitHub`}><Icon name="external" size={15} /></a></div>
              </div>
            </article>;
          })}
        </div>
      </section>

      <footer className="site-footer"><span>© 2025 BHUDEVI AJAY</span><span>MADE WITH INTENTION <span className="footer-mark">✳</span></span><a href={GITHUB} target="_blank" rel="noreferrer">GITHUB <span>↗</span></a></footer>
    </main>
  );
}

export default App;
