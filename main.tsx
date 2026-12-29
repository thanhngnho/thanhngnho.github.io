import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUp, ArrowUpRight, Mail, Github, Copy, Check } from 'lucide-react'
import { NumberArt } from './NumberArt'
import { Card, Project, work } from './Projects'
import { CameraRoll } from './CameraRoll'
import './style.css'

const mail = 'thanhngnho@gmail.com'
const gh = 'https://github.com/thanhngnho'
const roles = [
  [
    'Herbert Irving Comprehensive Cancer Center',
    'Research Assistant',
    'Sep 2025 – May 2026',
    'I used SQL to organize experimental data for a team studying cancer and stem cell signaling.',
  ],
  [
    'Code2Change',
    'Co-founder & Python Instructor',
    'Jul 2025',
    'Three teammates and I taught Python in English and Vietnamese to 20 students in Ho Chi Minh City.',
  ],
  [
    'Broward County Public Schools',
    'Software Engineering Intern',
    'Jun – Aug 2024',
    'I built login and session management for a school bus tracker used by over 400 students.',
  ],
]

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Thanh Ho, home">
      <svg viewBox="-24 -24 48 48" width="31" height="31" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse
            key={i}
            rx="7.6"
            ry="21.6"
            transform={'rotate(' + 15 * i + ')'}
            stroke="currentColor"
            strokeWidth="1.55"
            fill="none"
          />
        ))}
      </svg>
      <span>TH</span>
    </a>
  )
}

// A link to a specific project works on first load and with the Back button.
const activeProject = () =>
  work.findIndex((p) => p.slug === location.hash.slice(1))
function App() {
  const [item, show] = useState(activeProject)
  const [copied, copy] = useState('')
  useEffect(() => {
    // Section links can arrive before React has mounted their targets.
    const section = document.getElementById(location.hash.slice(1))
    if (section?.matches('section, footer')) {
      document.fonts.ready.then(() => {
        if (location.hash === '#' + section.id && window.scrollY === 0)
          section.scrollIntoView({ behavior: 'instant' })
      })
    }
    function readLocation() {
      show(activeProject())
    }
    window.addEventListener('hashchange', readLocation)
    return () => window.removeEventListener('hashchange', readLocation)
  }, [])
  function open(i: number, replace = false) {
    const hash = '#' + work[i].slug
    if (replace) history.replaceState(history.state, '', hash)
    else history.pushState({ project: true }, '', hash)
    show(i)
  }
  function close() {
    if (history.state?.project) history.back()
    else {
      history.replaceState(null, '', '#projects')
      show(-1)
      document.querySelector('#projects')?.scrollIntoView()
    }
  }
  const copyMail = async () => {
    try {
      await navigator.clipboard.writeText(mail)
      copy('Copied!')
    } catch {
      copy('Select the address to copy it.')
    }
    window.setTimeout(() => copy(''), 2200)
  }
  return (
    <div id="home">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header>
        <div className="wrap nav">
          <Brand />
          <nav aria-label="Main">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#about">About</a>
          </nav>
        </div>
      </header>
      <main id="content" className="wrap">
        <section className="hero">
          <div className="hello">
            <h1>
              Thanh{' '}
              <span className="surname">
                Ho
                <svg aria-hidden="true" viewBox="0 0 140 15" fill="none">
                  <path
                    d="M3 11 Q61 0 136 6 C113 6 76 7 41 11"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3.5"
                  />
                </svg>
              </span>
            </h1>
            <p>
              I study applied math at <strong>Columbia</strong>. My projects
              usually start with a question from class or a very real problem
              with my meal plan.
            </p>
            <div className="contact">
              <a href={'mailto:' + mail}>
                <Mail size={17} />
                {mail}
              </a>
              <a href={gh} target="_blank" rel="noreferrer">
                <Github size={17} />
                GitHub
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <NumberArt />
        </section>
        <section id="projects">
          <h2>Projects</h2>
          <div className="list">
            {work.map((p, i) => (
              <Card key={p.slug} id={i} open={() => open(i)} />
            ))}
          </div>
        </section>
        <section id="experience">
          <h2>Experience</h2>
          {roles.map(([org, title, date, description]) => (
            <div className="role" key={org}>
              <div>
                <h3>{org}</h3>
                <span>{title}</span>
              </div>
              <time>{date}</time>
              <p>{description}</p>
            </div>
          ))}
        </section>
        <section id="about">
          <div className="about">
            <h2>About me</h2>
            <p>
              I moved from Vietnam to South Florida when I was ten. Now I’m in
              New York, studying applied math at Columbia Engineering (Class of
              2029) with minors in computer science and operations research.
            </p>
            <p>
              I start each semester with a list of things I want to build. I
              work on them between problem sets, then test and publish them
              after finals. That’s why my GitHub gets busy in December.
            </p>
            <p>
              I love trying new food with my friends. If we’re both torn between
              the same two dishes, let’s just get both and split them. I’m
              always taking bánh mì recommendations, too.
            </p>
            <p>
              I take way too many pictures of New York at dusk. My favorite view
              is right on campus, though. I love sitting on the steps of Low
              Library at night and looking over at Butler all lit up.
            </p>
          </div>
          <section id="campus" aria-labelledby="campus-title">
            <h2 id="campus-title">On campus</h2>
            <ul>
              <li>
                Columbia Kappas <span>· Kappa Phi Lambda</span>
                <p>
                  Webmistress, Recruitment Chair, Sisterhood Chair, Cultural
                  Chair and Social Media Chair
                </p>
              </li>
              <li>Columbia Poker Club</li>
              <li>Undergraduate Society of Women Engineers</li>
            </ul>
            <p className="campus-note">
              I’m learning to play poker and love getting friends together. Two
              favorites lately were ice skating in Central Park and a pajama
              potluck with my Kappas.
            </p>
          </section>
          <CameraRoll />
        </section>
      </main>
      <footer className="wrap" id="contact">
        <a href={'mailto:' + mail}>{mail}</a>
        <button onClick={copyMail} aria-label="Copy email address">
          {copied === 'Copied!' ? <Check size={15} /> : <Copy size={15} />}
        </button>
        <span role="status">{copied}</span>
        <a href="#home">
          Back to top <ArrowUp size={15} />
        </a>
      </footer>
      {item >= 0 && (
        <Project
          id={item}
          close={close}
          next={() => open((item + 1) % work.length, true)}
        />
      )}
    </div>
  )
}
createRoot(document.querySelector('#root')!).render(<App />)
