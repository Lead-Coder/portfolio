import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Braces, Layers3, Network, Trophy } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { lazy, Suspense } from 'react'
import { TechNetwork } from '../components/network'
import { Core } from '../components/core'
import { ProjectCard } from '../components/project-card'
import { ButtonLink, Diagram, Reveal, SectionHeading, Tags } from '../components/ui'
import { achievement, experience, profile, skills } from '../data/profile'
import { featured, type Stage } from '../data/projects'

const Lab = lazy(() => import('../components/demos').then(module => ({default: module.Playground})))

const process: Stage[] = [
  ['Understand', 'Clarify the problem, the people affected and the constraints that shape a useful solution.'],
  ['Design', 'Map the data, define the interfaces and identify failure modes before committing to a design.'],
  ['Build', 'Make the smallest end-to-end version that can test the riskiest assumption.'],
  ['Refine', 'Check edge cases, inspect what failed and use what I learned to revise the system.'],
]

export function TechList({ linked = false }: { linked?: boolean }) {
  return <div className="tech-list">{skills.map(skill => <div key={skill.name}>
    <h3>{linked ? <Link to={'/projects/' + skill.project}>{skill.name}<ArrowUpRight size={15} aria-hidden="true"/></Link> : skill.name}</h3><Tags items={skill.items} />
  </div>)}</div>
}

export default function Home() {
  const reduced = useReducedMotion()
  return <>
    <section className="hero wrap" aria-labelledby="hero-title">
      <motion.div className="hero-copy" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .48 }}>
        <p className="eyebrow hero-label"><span /> SOFTWARE ENGINEER <b>/</b> CREATIVE DEVELOPER</p>
        <h1 id="hero-title">Madhukar <em>Pai.</em></h1>
        <p className="hero-intro">Engineering ideas into reality. I build intelligent applications and explore how software systems fit together.</p>
        <div className="hero-actions"><ButtonLink to="/projects">Explore my work</ButtonLink><ButtonLink href={profile.github} quiet>View GitHub</ButtonLink></div>
      </motion.div>
      <Core />
      <a className="hero-scroll" href="#selected"><ArrowDown size={15} aria-hidden="true" /> <span>SCROLL TO EXPLORE</span></a>
    </section>
    <div className="snapshot-shell"><div className="wrap snapshot" aria-label="Professional snapshot">
      <Link to="/about#experience"><Layers3 size={19}/><span><small>EXPERIENCE</small>{experience.company} internship</span></Link>
      <Link to="/about#achievements"><Trophy size={19}/><span><small>ACHIEVEMENT</small>{achievement.name} finalist</span></Link>
      <Link to="/about#skills"><Braces size={19}/><span><small>BUILDING WITH</small>Full Stack & AI / LLMs</span></Link>
      <Link to="/projects?filter=Backend%20%26%20Systems"><Network size={19}/><span><small>EXPLORING</small>Backend & distributed systems</span></Link>
    </div></div>
    <div className="wrap home-sections">
      <div id="selected">
        <Reveal><SectionHeading label="01 / PROJECTS" title="Selected work."><ButtonLink to="/projects" quiet>All projects</ButtonLink></SectionHeading>
          <div className="work-grid">{featured.map((project,i) => <ProjectCard key={project.slug} project={project} wide={i === 0} />)}</div>
        </Reveal>
      </div>
      <Reveal><SectionHeading label="02 / PROCESS" title="How I build."/><Diagram stages={process}/></Reveal>
      <Reveal><SectionHeading label="03 / TECHNOLOGIES" title="Connected stack."/><TechNetwork/><details className="skills-alternative"><summary>View skills as a list</summary><TechList linked /></details></Reveal>
      <div id="playground"><Reveal><SectionHeading label="04 / PLAYGROUND" title="Try the system."/><Suspense fallback={<p role="status">Loading experiments…</p>}><Lab/></Suspense></Reveal></div>
      <Reveal><SectionHeading label="05 / EXPERIENCE" title="Beyond the projects."><ButtonLink to="/about" quiet>About me</ButtonLink></SectionHeading>
        <div className="experience-preview"><div><p className="eyebrow">INTERNSHIP · {experience.period}</p><h3>{experience.company}</h3></div><div><p className="eyebrow">HACKATHON · {achievement.recognition}</p><h3>{achievement.name}</h3></div></div>
      </Reveal>
      <Reveal className="closing"><h2>Have an interesting problem?<br/><em>Let’s build something.</em></h2><div className="hero-actions"><ButtonLink to="/contact">Get in touch</ButtonLink><ButtonLink href={profile.github} quiet>GitHub</ButtonLink></div></Reveal>
    </div>
  </>
}
