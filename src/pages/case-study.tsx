import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { projects, projectNumber } from '../data/projects'
import { EngineeringDemo, hasDemo } from '../components/demos'
import { ProjectArt } from '../components/art'
import { ButtonLink, Diagram, Reveal, SectionHeading, Tags } from '../components/ui'
import { NotFound } from '../App'

export default function CaseStudy() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <NotFound project />
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <article className="wrap page case-study">
    <Link to="/projects" className="back-link"><ArrowLeft size={17}/> All projects</Link>
    <div className="page-heading"><p className="eyebrow"><span/> {projectNumber(project)} / {project.category}</p><h1>{project.title}</h1><p>{project.description}</p>
      <div className="hero-actions">{project.repo && <ButtonLink href={project.repo} quiet>View repository</ButtonLink>}{project.demo && <ButtonLink href={project.demo}>Live demo</ButtonLink>}</div>
    </div>
    <figure className="case-figure"><ProjectArt project={project}/><figcaption>{project.image ? 'Application screenshot' : 'Conceptual visualization'}</figcaption></figure>
    <nav className="case-index" aria-label="Case study sections"><a href="#architecture">Architecture</a>{hasDemo(project.slug) && <a href="#demo">Demo</a>}<a href="#implementation">Implementation</a></nav>
    <div className="case-sections">
      <div id="architecture"><Reveal><SectionHeading label="ARCHITECTURE" title="System flow."/><Diagram key={project.slug} stages={project.stages}/></Reveal></div>
      {hasDemo(project.slug) && <div id="demo"><EngineeringDemo key={project.slug} slug={project.slug}/></div>}
      <Reveal className="case-details"><div><h2>Key capabilities</h2><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div><div><h2>Technology stack</h2><Tags items={project.stack} /></div></Reveal>
      <div id="implementation" className="implementation">{project.sections.map(([title,body]) => <Reveal key={title} className="case-text"><h2>{title}</h2><p>{body}</p></Reveal>)}</div>
      <Reveal className="closing"><p className="eyebrow">NEXT PROJECT</p><h2>{next.short}</h2><ButtonLink to={'/projects/' + next.slug}>View case study</ButtonLink></Reveal>
    </div>
  </article>
}
