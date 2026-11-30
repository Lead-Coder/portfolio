import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'

const clusters = [
  ['Frontend','React','TypeScript','Tailwind CSS'],
  ['Backend','Spring Boot','FastAPI','Flask'],
  ['Artificial intelligence','LangChain','DeBERTa NLI','TensorFlow'],
  ['Databases','MongoDB','ChromaDB','SQLite'],
  ['Infrastructure','Docker','Prometheus','Grafana'],
  ['Distributed systems','Apache Kafka','CouchDB'],
]
export function TechNetwork() {
  const [selected,setSelected] = useState('Apache Kafka')
  const matches = projects.filter(project => project.stack.includes(selected))
  const group = clusters.find(cluster => cluster.slice(1).includes(selected))?.[0]
  return <div className="tech-network">
    <div className="tech-clusters">{clusters.map(([label,...nodes]) => <fieldset key={label}><legend>{label}</legend>{nodes.map(node => <button key={node} aria-pressed={selected===node} onClick={() => setSelected(node)}>{node}</button>)}</fieldset>)}</div>
    <div className="tech-output" aria-live="polite"><p className="eyebrow">{group}</p><h3>{selected}</h3><ul>{matches.map(project => <li key={project.slug}><Link viewTransition to={'/projects/'+project.slug}>{project.short}<ArrowUpRight size={16}/></Link></li>)}</ul></div>
  </div>
}
