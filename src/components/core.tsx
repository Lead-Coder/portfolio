import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, ScanLine } from 'lucide-react'
import { Boundary } from './ui'
import { CoreFallback, ProjectArt } from './art'
import { ButtonLink } from './ui'
import { projectNumber, type Project } from '../data/projects'

const Scene = lazy(() => import('./scene'))
export const modules = [
  ['Artificial intelligence','AI / ML'], ['Distributed systems','Backend & Systems'],
  ['Backend engineering','Backend & Systems'], ['Frontend development','Full Stack'],
  ['Data processing','AI / ML'], ['Software architecture','Developer Tools'],
]

function SpatialStage({ children, fallback, active, select, projects, wireframe = false, hover }: {
  children?: ReactNode; fallback: ReactNode; active: number; select: (id: number) => void; projects?: Project[]; wireframe?: boolean; hover: (id: number | null) => void
}) {
  const frame = useRef<HTMLDivElement>(null)
  const progress = useRef(0)
  const [eligible,setEligible] = useState(false)
  const [visible,setVisible] = useState(false)
  const [started,setStarted] = useState(false)
  useEffect(() => {
    const query = matchMedia('(min-width: 800px) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const update = () => setEligible(query.matches)
    update(); query.addEventListener('change',update)
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting) setStarted(true)
    })
    const element = frame.current
    if (element) observer.observe(element)
    return () => { observer.disconnect(); query.removeEventListener('change',update) }
  },[])
  useEffect(() => {
    if (!visible || !eligible || projects) return
    const measure = () => {
      const box = frame.current?.getBoundingClientRect()
      if (box) {
        progress.current = Math.min(1, Math.max(0, (150 - box.top) / (box.height * .73)))
        frame.current?.style.setProperty('--system-progress', String(progress.current))
      }
    }
    measure(); addEventListener('scroll',measure,{passive:true})
    return () => removeEventListener('scroll',measure)
  },[visible,eligible,projects])
  return <div className="spatial-stage" ref={frame}>
    {eligible && started ? <Boundary fallback={fallback}><Suspense fallback={fallback}><Scene fallback={fallback} visible={visible} progress={progress} active={active} select={select} projects={projects} wireframe={wireframe} hover={hover}/></Suspense></Boundary> : fallback}
    {children}
  </div>
}

export function Core() {
  const [wireframe,setWireframe] = useState(false)
  const [hovered,setHovered] = useState<number | null>(null)
  const navigate = useNavigate()
  const select = (id: number) => navigate('/projects?filter='+encodeURIComponent(modules[id][1]),{viewTransition:true})
  return <figure className="core-panel universe-panel">
    <div className="core-top"><span><i/> THE ENGINEERING UNIVERSE</span><button type="button" aria-pressed={wireframe} onClick={() => setWireframe(!wireframe)}><ScanLine size={16}/> Blueprint</button></div>
    <SpatialStage active={hovered ?? -1} select={select} hover={setHovered} wireframe={wireframe} fallback={<div className={wireframe?'spatial-fallback blueprint':'spatial-fallback'}><CoreFallback/></div>}>
      <div className="system-readout"><strong>ENGINEERING CORE</strong><span>6 CONNECTED MODULES</span><div aria-hidden="true"><i/></div></div>
      <div className="core-annotation sculpture-hint"><Box size={17}/>{hovered === null ? 'Drag to inspect · Scroll to separate' : modules[hovered][0]}</div>
    </SpatialStage>
    <figcaption className="module-tabs">{modules.map(([label],i) => <button key={label} type="button" onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(i)} onBlur={() => setHovered(null)} onClick={() => select(i)}><span>{String(i+1).padStart(2,'0')}</span>{label}</button>)}</figcaption>
  </figure>
}

export function Constellation({ projects }: { projects: Project[] }) {
  const [selected,setSelected] = useState(projects[0]?.slug)
  const [hovered,setHovered] = useState<number | null>(null)
  if (!projects.length) return null
  const active = Math.max(0,projects.findIndex(project => project.slug===selected))
  const preview = projects[hovered ?? active] ?? projects[active]
  return <section className="constellation" aria-label="Project constellation">
    <SpatialStage projects={projects} active={hovered ?? active} select={id => setSelected(projects[id].slug)} hover={setHovered} fallback={<ProjectArt project={preview}/>}>
      <div className="core-annotation"><Box size={17}/> Select a project to inspect it</div>
    </SpatialStage>
    <div className="inventory">
      <div className="inventory-list" role="group" aria-label="Select project">{projects.map(project => <button type="button" key={project.slug} aria-pressed={project.slug===projects[active].slug} onClick={() => {setHovered(null);setSelected(project.slug)}}><span>{projectNumber(project)}</span>{project.short}</button>)}</div>
      <div className="inventory-detail" aria-live="polite"><p className="eyebrow">{preview.category}</p><h2>{preview.short}</h2><p>{preview.description}</p><ButtonLink to={'/projects/'+preview.slug}>Open case study</ButtonLink></div>
    </div>
  </section>
}
