import { Component, useId, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight, MoveUpRight } from 'lucide-react'
import type { Stage } from '../data/projects'

export function ButtonLink({ to, href, children, quiet = false, download = false }: {
  to?: string; href?: string; children: ReactNode; quiet?: boolean; download?: boolean
}) {
  const className = 'button' + (quiet ? ' button-quiet' : '')
  if (to) return <Link className={className} to={to}>{children}<ArrowRight size={17} aria-hidden="true" /></Link>
  return <a className={className} href={href} download={download || undefined}>{children}<ArrowUpRight size={17} aria-hidden="true" /></a>
}

export function SectionHeading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><div><p className="eyebrow"><span />{label}</p><h2>{title}</h2></div>{children}</div>
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  return <motion.section className={className} initial={reduced ? false : { opacity: 0.65, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -25px 0px' }} transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.section>
}

export function Tags({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export function Diagram({ stages }: { stages: Stage[] }) {
  const [index, setIndex] = useState(0)
  const id = useId()
  return <div className="diagram">
    <div className="diagram-nodes" role="group" aria-label="Processing stages">
      {stages.map(([name], i) => <button key={name} type="button" aria-pressed={i === index} aria-controls={id} onClick={() => setIndex(i)}>
        <small>{String(i + 1).padStart(2, '0')}</small>{name}<MoveUpRight size={15} aria-hidden="true" />
      </button>)}
    </div>
    <p className="diagram-detail" id={id} aria-live="polite"><strong>{stages[index][0]}.</strong> {stages[index][1]}</p>
  </div>
}

export function Loading() {
  return <div className="wrap route-message" role="status">Loading page…</div>
}

export class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}
