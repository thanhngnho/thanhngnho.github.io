import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Menu,
  X,
  Download,
  MapPin,
  Move,
} from 'lucide-react'
import { NumberArt } from './NumberArt'
import { Card, Project, work } from './Projects'
import resume from './Thanh-Ho.pdf?inline'
import './style.css'

const mail = 'thanhngnho@gmail.com',
  gh = 'https://github.com/thanhngnho'
const chapters = [
  [
    '01',
    'Syllabus week',
    'I make a list of things I’d like to build. The list is always a little too optimistic.',
  ],
  [
    '02',
    'Between problem sets',
    'I work on small pieces throughout the semester, trying out things I’ve just learned in class. Probability made its way into my meal plan this fall.',
  ],
  [
    '03',
    'After finals',
    'Once my last exam is over, I go back through the rough edges, run tests, write the README and hit publish. That’s why my GitHub gets busy in December.',
  ],
]
const roles = [
  [
    'Herbert Irving Comprehensive Cancer Center',
    'Research Assistant',
    'Sep 2025 – May 2026',
    'I worked with experimental data in SQL and ran genotyping and gel electrophoresis experiments for research on cancer and stem cell signaling.',
  ],
  [
    'Broward County Public Schools',
    'Software Engineering Intern',
    'Jun – Aug 2024',
    'I worked on login and session management for a bus tracking app used by over 400 students. I also tested the backend and documented it for the team.',
  ],
  [
    'Kappa Phi Lambda',
    'Webmistress',
    'May 2026 – Present',
    'I keep our chapter website up to date and maintain a members-only space for resources.',
  ],
  [
    'Code2Change',
    'Co-founder & Python Instructor',
    'Jul 2025',
    'I worked with three teammates to teach Python in English and Vietnamese to 20 students at the General Science Library in Ho Chi Minh City.',
  ],
]
function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Thanh Ho, home">
      <svg viewBox="-24 -24 48 48" width="40" height="40" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse
            key={i}
            rx="7.6"
            ry="21.6"
            transform={'rotate(' + 15 * i + ')'}
            stroke="currentColor"
            strokeWidth="1.35"
            fill="none"
          />
        ))}
      </svg>
      <span>TH</span>
    </a>
  )
}
const time = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: 'America/New_York',
})
function Clock() {
  const [now, set] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => set(new Date()), 10000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="label location">
      <span className="dot" /> New York, NY <span className="slash">/</span>{' '}
      {time.format(now)}
    </div>
  )
}
function App() {
  const [menu, setMenu] = useState(false),
    [tab, select] = useState('All'),
    [item, show] = useState<number | null>(null),
    [copied, copy] = useState('')
  useEffect(() => {
    const dismiss = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false)
    }
    window.addEventListener('keydown', dismiss)
    return () => window.removeEventListener('keydown', dismiss)
  }, [])
  const copyMail = async () => {
    try {
      await navigator.clipboard.writeText(mail)
      copy('Copied!')
    } catch {
      copy('Select the email to copy it.')
    }
    window.setTimeout(() => copy(''), 2600)
  }
  return (
    <div id="home">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header>
        <div
          className="wrap nav"
          onClick={(e) => {
            if ((e.target as Element).closest('a')) setMenu(false)
          }}
        >
          <Brand />
          <nav
            aria-label="Main"
            className={menu ? 'opened' : ''}
            id="navigation"
          >
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href={gh} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={15} />
            </a>
          </nav>
          <div className="navend">
            <a className="contactLink" href="#contact">
              Get in touch <ArrowUpRight size={17} />
            </a>
            <button
              className="hamburger"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              aria-controls="navigation"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="content" onClick={() => setMenu(false)}>
        <section className="hero">
          <div className="wrap split">
            <div className="hello">
              <Clock />
              <h1>
                Thanh <em>Ho.</em>
              </h1>
              <p>
                I study applied math at <strong>Columbia</strong> and write code
                to answer my own questions. A surprising number of them involve
                food.
              </p>
              <div className="actions">
                <a className="primary" href="#projects">
                  See my projects <ArrowDown size={17} />
                </a>
                <a className="resume" href={resume} download="Thanh-Ho.pdf">
                  Résumé <Download size={17} />
                </a>
              </div>
            </div>
            <div className="art">
              <NumberArt />
              <div className="drag">
                <Move size={13} /> Drag to rotate
              </div>
            </div>
          </div>
        </section>
        <section className="wrap projects" id="projects">
          <div className="sectiontop">
            <h2>
              Selected <em>work</em>
              <sup>04</sup>
            </h2>
            <div className="filters" role="group" aria-label="Filter projects">
              {['All', 'Apps', 'Analysis'].map((t) => (
                <button
                  key={t}
                  aria-pressed={t === tab}
                  onClick={() => select(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="cards">
            {work.map(
              (p, i) =>
                (tab === 'All' || tab === p.group) && (
                  <Card key={i} id={i} open={() => show(i)} />
                ),
            )}
          </div>
        </section>
        <section id="about">
          <div className="wrap aboutcols">
            <div>
              <div className="label">
                <MapPin size={15} /> South Florida &nbsp;→&nbsp; New York
              </div>
              <h2>
                A bit <em>about me</em>
              </h2>
              <p>
                I’m Thanh, a sophomore at Columbia Engineering studying applied
                mathematics with minors in computer science and operations
                research.
              </p>
              <p>
                I grew up in South Florida and speak English and Vietnamese.
                I’ve taught Python in both, which is a very good way to find out
                whether you actually understand a loop.
              </p>
              <p>
                I like poker, finding good food around campus and asking “what
                if?” long after everyone else has put the spreadsheet away.
              </p>
            </div>
            <div className="semester">
              <h3>How I build around classes</h3>
              {chapters.map(([n, t, x]) => (
                <div className="chapter" key={n}>
                  <span>{n}</span>
                  <div>
                    <h4>{t}</h4>
                    <p>{x}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="wrap exp" id="experience">
          <h2>
            Experience <em>&amp; leadership</em>
          </h2>
          {roles.map(([t, r, d, x]) => (
            <div className="role" key={t}>
              <div>
                <h3>{t}</h3>
                <time>{d}</time>
              </div>
              <div>
                <h4>{r}</h4>
                <p>{x}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <h2>
            Say <em>hello.</em>
          </h2>
          <p>Especially if you know a good bánh mì spot in New York.</p>
          <div className="reach">
            <a href={'mailto:' + mail}>
              {mail}
              <ArrowUpRight size={19} />
            </a>
            <button onClick={copyMail} aria-label="Copy email address">
              {copied === 'Copied!' ? <Check size={16} /> : <Copy size={16} />}
            </button>
            <span role="status">{copied}</span>
          </div>
          <div className="bottom">
            <span>© Thanh Ho · 2026</span>
            <a href={gh} target="_blank" rel="noreferrer">
              <Github size={16} /> GitHub
            </a>
            <a href="#home">
              Back to top <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </footer>
      {item !== null && (
        <Project
          id={item}
          close={() => show(null)}
          next={() => show((item + 1) % work.length)}
        />
      )}
    </div>
  )
}
createRoot(document.querySelector('#root')!).render(<App />)
