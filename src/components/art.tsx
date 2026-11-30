import { useId } from 'react'
import type { Project } from '../data/projects'

const drawings: Record<Project['art'], { label: string; nodes: [number, number, string][]; edges: [number, number][] }> = {
  trade: { label: 'TRADE EVENT FLOW', nodes: [[66,181,'Kafka'],[164,181,'Validate'],[263,181,'Enrich'],[370,121,'Confirm'],[370,240,'Exception'],[462,181,'Audit']], edges: [[0,1],[1,2],[2,3],[2,4],[3,5],[4,5]] },
  meeting: { label: 'TRANSCRIPT TO TASK GRAPH', nodes: [[80,181,'Transcript'],[224,181,'Extract'],[353,111,'Task A'],[353,250,'Task B'],[445,181,'Review']], edges: [[0,1],[1,2],[1,3],[2,4],[3,4]] },
  docs: { label: 'CROSS-DOCUMENT CLAIM MATCH', nodes: [[104,120,'Doc A'],[104,243,'Doc B'],[265,181,'Retrieve'],[423,181,'Compare']], edges: [[0,2],[1,2],[2,3]] },
  rate: { label: 'PER-KEY ACCESS CONTROL', nodes: [[95,181,'Client'],[264,181,'Quota'],[427,121,'Allow'],[427,239,'Limit']], edges: [[0,1],[1,2],[1,3]] },
  resume: { label: 'ROLE-TO-RESUME WORKFLOW', nodes: [[84,181,'Role'],[264,181,'Analyze'],[442,181,'LaTeX']], edges: [[0,1],[1,2]] },
  mri: { label: 'IMAGE CLASSIFICATION FLOW', nodes: [[84,181,'Image'],[264,181,'Model'],[442,181,'Report']], edges: [[0,1],[1,2]] },
  stream: { label: 'RECOMMENDATION EVENT STREAM', nodes: [[84,181,'Activity'],[264,181,'Kafka'],[442,181,'Suggest']], edges: [[0,1],[1,2]] },
}

export function ProjectArt({ project }: { project: Project }) {
  const id = useId()
  const { label, nodes, edges } = drawings[project.art]
  if (project.image) return <div className="project-art"><img src={project.image} alt={project.title + ' application screenshot'} loading="lazy" decoding="async" /></div>
  return <div className={'project-art art-' + project.art}>
    <svg viewBox="0 0 528 340" role="img" aria-label={label + ': ' + nodes.map(([, , node]) => node).join(', ')} preserveAspectRatio="xMidYMid meet">
      <defs>
        <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.9" fill="currentColor" opacity=".3" /></pattern>
      </defs>
      <rect width="528" height="340" fill={'url(#' + id + ')'} />
      <path d="M22 52V22H52M476 22h30v30M22 288v30h30m424 0h30v-30" fill="none" stroke="currentColor" opacity=".55"/>
      <text x="38" y="49" className="art-label">{label}</text>
      {project.art === 'docs' && <g fill="none" stroke="currentColor" opacity=".45"><path d="M68 92V66h62l13 13v69M68 213v-25h62l13 13v69M78 80h30m-30 13h40m-40 108h30m-30 13h40"/><path d="M144 120H222M144 243H222" strokeDasharray="3 5"/></g>}
      {edges.map(([a,b]) => {
        const [x,y] = nodes[a], [x2,y2] = nodes[b]
        return <path key={a + '-' + b} d={'M'+x+' '+y+' C'+((x+x2)/2)+' '+y+' '+((x+x2)/2)+' '+y2+' '+x2+' '+y2} className="art-edge" fill="none" strokeWidth="1.4" />
      })}
      {nodes.map(([x,y,name],i) => <g key={name} transform={'translate('+x+' '+y+')'}>
        <rect className={i === 2 ? 'art-node art-node-active' : 'art-node'} x="-42" y="-17" width="84" height="34" rx="2" />
        <text textAnchor="middle" dominantBaseline="middle" className={i === 2 ? 'art-text active' : 'art-text'}>{name}</text>
      </g>)}
      <text x="38" y="303" className="art-label">CONCEPTUAL DIAGRAM</text>
      <path d="M450 298h33m-5-5 5 5-5 5" fill="none" stroke="currentColor" />
    </svg>
  </div>
}

const cubes = [[0,0,100],[0,-1,81],[-1,0,82],[1,0,91],[1,1,76],[-1,-1,65],[0,1,62],[2,0,51],[-2,0,48],[0,-2,52],[1,-1,67],[-1,1,65],[0,0,159],[1,0,131]]
  .sort(([a,b,h],[c,d,j]) => (a+b)*70+h-(c+d)*70-j)
export function CoreFallback() {
  return <svg className="core-fallback" viewBox="0 0 500 430" role="img" aria-label="Isometric sculpture made of interlocking machine blocks and circuit traces">
    <g fill="none" className="core-lines">
      <path d="M44 270 245 390 462 265 265 149Z M87 297 294 177 M126 322 333 202 M167 344 374 226 M207 366 414 249 M94 241 296 361 M138 215 338 335 M181 192 378 312 M223 169 419 288" />
      <path d="M26 310h67l47-28m297-16h43m-404-95h60l45 26m209 116 39 22h38m-220 47v22" strokeDasharray="3 5" />
      <circle cx="26" cy="310" r="3"/><circle cx="480" cy="266" r="3"/><circle cx="76" cy="171" r="3"/><circle cx="467" cy="335" r="3"/>
      <ellipse cx="250" cy="221" rx="205" ry="96" transform="rotate(-23 250 221)" strokeDasharray="4 7" opacity=".45" />
    </g>
    {cubes.map(([x,y,h],i) => {
      const px = 250+(x-y)*52, py = 282+(x+y)*30-h
      return <g key={i} transform={'translate('+px+' '+py+')'} className={'iso-block iso-'+(i%5)}>
        <path className="iso-left" d="M-48 0 0 28v45l-48-28Z" />
        <path className="iso-right" d="M0 28 48 0v45L0 73Z" />
        <path className="iso-top" d="M0-28 48 0 0 28-48 0Z"/>
        <path className="iso-etch" d="M-27 1 0-15 27 1 0 17Z M-39 15l24 14m-24-5 24 14m27-9 26-15m-26 24 26-15"/>
      </g>
    })}
    <g fill="none" className="core-lines" opacity=".8"><path d="M150 103l101-59 100 59v86m-201-86v84m101-143v83m-101-24 101 59 100-59"/><path d="M235 100h31m-16-15v31"/></g>
    <g className="core-nodes"><rect x="92" y="210" width="7" height="7" /><rect x="372" y="166" width="7" height="7" /><rect x="403" y="301" width="7" height="7" /><circle cx="291" cy="68" r="4"/></g>
  </svg>
}
