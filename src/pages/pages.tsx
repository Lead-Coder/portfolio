import { useEffect, useState, type FormEvent } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import { ArrowUpRight, Copy, Github, Linkedin, Mail, Radio } from 'lucide-react'
import { profile, achievement, education, experience } from '../data/profile'
import { projects, type Category } from '../data/projects'
import { Constellation } from '../components/core'
import { ProjectCard } from '../components/project-card'
import { ButtonLink, Reveal, SectionHeading } from '../components/ui'
import { TechList } from './home'

const categories: Category[] = ['Full Stack', 'AI / ML', 'Backend & Systems', 'Developer Tools']
const filters = ['All', ...categories.filter(category => projects.some(project => project.category === category || project.groups?.includes(category)))]

export function Exhibition() {
  const [params, setParams] = useSearchParams()
  const [view,setView] = useState(() => { try { return sessionStorage.getItem('portfolio-view') ?? 'exhibition' } catch {return 'exhibition'} })
  function changeView(next: string) {setView(next);try {sessionStorage.setItem('portfolio-view',next)} catch { /* Browsing can continue without persistence. */ }}
  const current = params.get('filter') ?? 'All'
  const filter = filters.includes(current) ? current : 'All'
  const filtered = projects.filter(project => filter === 'All' || project.category === filter || project.groups?.some(group => group === filter))
  const selected = filtered.filter(project => project.featured)
  const more = filtered.filter(project => !project.featured)
  return <div className="wrap page">
    <div className="page-heading"><p className="eyebrow"><span/> PROJECT INDEX</p><h1>Project<br/><em>constellation.</em></h1><p>Case studies in event-driven software, full-stack applications and applied AI.</p></div>
    <div className="filters" role="group" aria-label="Filter projects">{filters.map(item => <button type="button" key={item} aria-pressed={item === filter} onClick={() => setParams(item === 'All' ? {} : { filter: item })}>{item}</button>)}</div>
    <div className="demo-controls view-toggle" role="group" aria-label="Project view"><button aria-pressed={view==='exhibition'} onClick={() => changeView('exhibition')}>Exhibition view</button><button aria-pressed={view==='collection'} onClick={() => changeView('collection')}>Collection view</button></div>
    <p className="result-count" role="status">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p>
    {view==='exhibition' && <Constellation key={filter} projects={filtered}/>}
    {view!=='exhibition' && selected.length > 0 && <section className="project-group"><h2>Featured projects</h2><div className="work-grid"><AnimatePresence>{selected.map((project,i) => <ProjectCard key={project.slug} project={project} wide={i === 0} />)}</AnimatePresence></div></section>}
    {view!=='exhibition' && more.length > 0 && <section className="project-group"><h2>More projects</h2><div className="work-grid"><AnimatePresence>{more.map(project => <ProjectCard key={project.slug} project={project} />)}</AnimatePresence></div></section>}
    {!filtered.length && <p className="empty">No projects match this filter.</p>}
  </div>
}

function Facts({ fields }: { fields: [string, string][] }) {
  return <dl className="facts">{fields.map(([label,value]) => <div key={label}><dt>{label}</dt><dd className={value ? undefined : 'muted'}>{value || 'Details to be added'}</dd></div>)}</dl>
}

export function About() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])
  return <div className="wrap page archive-page">
    <section className="about-top">
      <div className="page-heading"><p className="eyebrow"><span/> ABOUT ME</p><h1>Madhukar <em>Pai.</em></h1><p>{profile.about}</p></div>
      <div className="portrait">{profile.portrait ? <img src={profile.portrait} alt="Madhukar Pai" /> : <span aria-hidden="true">MP</span>}</div>
    </section>
    <div className="about-sections">
      <div id="experience"><Reveal><SectionHeading label="01 / EXPERIENCE" title="Barclays." />
        <div className="timeline"><p className="eyebrow">{experience.period} · INTERNSHIP</p><Facts fields={ [['Role',experience.role],['Team',experience.team],['Responsibilities',experience.responsibilities],['Technologies',experience.technologies],['Contributions',experience.contributions],['Learnings',experience.learnings],['Achievements',experience.achievements]] } /></div>
      </Reveal></div>
      <div id="achievements"><Reveal><SectionHeading label="02 / ACHIEVEMENTS" title="Airavat Hackathon."/><div className="achievement"><p className="eyebrow">{achievement.recognition}</p><Facts fields={ [['Year',achievement.year],['Project',achievement.project],['Team',achievement.team],['Details',achievement.details]] } /></div></Reveal></div>
      <Reveal><SectionHeading label="03 / EDUCATION" title={education.institution + '.'}/><Facts fields={ [['Degree',education.degree],['Specialization',education.specialization],['Graduation year',education.graduation]] } /></Reveal>
      <div id="skills"><Reveal><SectionHeading label="04 / SKILLS" title="Technical toolkit."/><TechList linked /></Reveal></div>
      <Reveal><SectionHeading label="05 / PERSONAL" title="Beyond the code."/><p className="reading">{profile.beyond}</p></Reveal>
    </div>
  </div>
}

function ContactForm({ onSignal }: { onSignal: () => void }) {
  const [status, setStatus] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = String(fields.get('name')).trim()
    const email = String(fields.get('email')).trim()
    const subject = String(fields.get('subject')).trim()
    const message = String(fields.get('message')).trim()
    if (!name || !email || !subject || !message) { setStatus('Fill in all four fields.'); return }
    onSignal()
    if (!profile.email) { setStatus('An email address is pending. You can reach me on LinkedIn.'); return }
    window.location.href = 'mailto:' + profile.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message + '\n\n' + name + '\n' + email)
    setStatus('Review and send the draft in your email app.')
  }
  return <form onSubmit={submit} className="contact-form" onFocus={onSignal} onChange={onSignal}>
    <h2>Write a message</h2>
    <p>{profile.email ? 'This opens a draft in your email app.' : 'Email setup is pending. LinkedIn is available in the meantime.'}</p>
    <div className="form-pair"><label>Name<input name="name" required maxLength={100} autoComplete="name"/></label><label>Email<input name="email" type="email" required maxLength={254} autoComplete="email"/></label></div>
    <label>Subject<input name="subject" required maxLength={150}/></label>
    <label>Message<textarea name="message" required rows={5} maxLength={2000}/></label>
    <button className="button" type="submit">Open in email app<ArrowUpRight size={17} aria-hidden="true"/></button>
    <p role="status" className="form-status">{status}</p>
  </form>
}

export function Contact() {
  const [status, setStatus] = useState('')
  const [pulse, setPulse] = useState(0)
  return <div className="wrap page">
    <div className="page-heading"><p className="eyebrow"><span/> CONTACT</p><h1>Good things start<br/>with <em>a conversation.</em></h1></div>
    <div className="contact-grid">
      <div className="contact-links">
        {profile.email && <div className="email-row"><a href={'mailto:' + profile.email}><Mail size={20}/>{profile.email}</a><button type="button" className="icon-button" aria-label="Copy email" onClick={async () => {
          try { await navigator.clipboard.writeText(profile.email); setStatus('Email copied.') } catch { setStatus('Select the address to copy it.') }
        }}><Copy size={17}/></button><span role="status">{status}</span></div>}
        <a href={profile.github}><Github size={20}/> GitHub <ArrowUpRight size={17}/></a>
        <a href={profile.linkedin}><Linkedin size={20}/> LinkedIn <ArrowUpRight size={17}/></a>
        {profile.resume && <ButtonLink href={profile.resume} download quiet>Download résumé</ButtonLink>}
        <div className="signal"><div className="signal-graphic" key={pulse} aria-hidden="true"><i/><i/><i/><svg className="signal-machine" viewBox="0 0 180 120" aria-hidden="true"><path d="M30 65 87 36 151 65 94 96Z M30 65v15l64 30 57-30V65 M94 96v14 M77 63V28l19-10 20 10v35l-20 11Z M77 28l19 11 20-11 M96 39v35" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M41 71 66 83 M112 88l28-14" stroke="currentColor" strokeWidth="3"/></svg><Radio size={25}/></div><button type="button" onClick={() => setPulse(value => value + 1)}>Replay signal</button></div>
      </div>
      <ContactForm onSignal={() => setPulse(value => value + 1)} />
    </div>
  </div>
}
