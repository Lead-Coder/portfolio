import { Link } from 'react-router-dom'
import { Github, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { projectNumber, type Project } from '../data/projects'
import { ProjectArt } from './art'
import { ButtonLink, Tags } from './ui'

export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  return <motion.article layout="position" className={'project-card' + (wide ? ' project-wide' : '')} exit={{ opacity: 0 }} initial={{ opacity: 0.65 }} animate={{ opacity: 1 }} transition={{ duration: .25 }}>
    <Link className="art-link" to={'/projects/' + project.slug} aria-label={'View case study: ' + project.title}
      onPointerMove={event => {
        if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
        if (project.art === 'docs') return
        const rect = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--tilt-x', ((event.clientY - rect.top) / rect.height - .5) * -4 + 'deg')
        event.currentTarget.style.setProperty('--tilt-y', ((event.clientX - rect.left) / rect.width - .5) * 6 + 'deg')
      }}
      onPointerLeave={event => { event.currentTarget.style.removeProperty('--tilt-x'); event.currentTarget.style.removeProperty('--tilt-y') }}>
      <ProjectArt project={project} /><span className="project-serial" aria-hidden="true">{projectNumber(project)}</span><span className="art-action"><ArrowUpRight size={19} aria-hidden="true" /></span>
    </Link>
    <div className="project-copy">
      <p className="project-meta"><span>{projectNumber(project)} /</span> {project.category}</p>
      <h3><Link to={'/projects/' + project.slug}>{project.short}</Link></h3>
      <p>{project.description}</p>
      <Tags items={project.stack.slice(0, wide ? 6 : 4)} />
      <ul className="capabilities">{project.features.slice(0, 2).map(feature => <li key={feature}>{feature}</li>)}</ul>
      <div className="project-actions">
        <ButtonLink to={'/projects/' + project.slug} quiet>View case study</ButtonLink>
        {project.repo && <a className="icon-button" href={project.repo} aria-label={project.title + ' on GitHub'}><Github size={18} /></a>}
      </div>
    </div>
  </motion.article>
}
