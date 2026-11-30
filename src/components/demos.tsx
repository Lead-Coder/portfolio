import { useEffect, useState } from 'react'
import { ArrowRight, CircleCheck, GitBranch, Play, RotateCcw } from 'lucide-react'

const paths = {
  valid: ['Producer', 'Kafka', 'Validate', 'Enrich', 'Confirm', 'Audit'],
  invalid: ['Producer', 'Kafka', 'Validate', 'Exception', 'Audit'],
  failure: ['Producer', 'Kafka', 'Validate', 'Enrich', 'Dead-letter'],
  replay: ['Dead-letter', 'Kafka', 'Validate', 'Enrich', 'Confirm', 'Audit'],
}
const outcomes = { valid: 'Confirmation recorded', invalid: 'Validation exception recorded', failure: 'Failed trade isolated', replay: 'Recovered trade confirmed' }
type Run = keyof typeof paths
const nodes = ['Producer', 'Kafka', 'Validate', 'Enrich', 'Confirm', 'Exception', 'Dead-letter', 'Audit']
const coordinates = [[38,84],[128,84],[221,84],[320,55],[420,55],[320,125],[420,125],[513,84]]
const edges = [[0,1],[1,2],[2,3],[2,5],[3,4],[3,6],[4,7],[5,7]]

function Trade() {
  const [run,setRun] = useState<Run | null>(null)
  const [step,setStep] = useState(0)
  const [queued,setQueued] = useState(false)
  const [log,setLog] = useState<string[]>([])
  const active = run ? paths[run][step] : ''
  const point = coordinates[nodes.indexOf(active)]
  useEffect(() => {
    if (!run) return
    const timer = window.setTimeout(() => {
      setLog(lines => [...lines, paths[run][step]])
      if (step + 1 < paths[run].length) setStep(step + 1)
      else {
        if (run === 'failure') setQueued(true)
        if (run === 'replay') setQueued(false)
        setLog(lines => [...lines, outcomes[run]])
        setRun(null)
      }
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 35 : 330)
    return () => clearTimeout(timer)
  },[run,step])
  function start(kind: Run) { setLog([]); setStep(0); setRun(kind) }
  return <>
    <div className="demo-controls">
      <button disabled={!!run} onClick={() => start('valid')}>Send valid trade</button>
      <button disabled={!!run} onClick={() => start('invalid')}>Send invalid trade</button>
      <button disabled={!!run || queued} onClick={() => start('failure')}>Simulate failure</button>
      <button disabled={!!run || !queued} onClick={() => start('replay')}><RotateCcw size={15}/> Replay failed trade</button>
    </div>
    <svg className="demo-pipeline" viewBox="0 0 552 170" role="img" aria-label="Trade pipeline with confirmation, exception and dead-letter paths">
      {edges.map(([a,b]) => <line key={a+'-'+b} x1={coordinates[a][0]} y1={coordinates[a][1]} x2={coordinates[b][0]} y2={coordinates[b][1]} />)}
      <path d="M420 125V153H128V84" className="replay-line"/>
      {nodes.map((name,i) => <g key={name} style={{ transform: 'translate('+coordinates[i][0]+'px,'+coordinates[i][1]+'px)' }} className={name === active ? 'current-node' : ''}><rect x="-35" y="-14" width="70" height="28"/><text textAnchor="middle" y="4">{name}</text></g>)}
      {point && <circle className={'pipeline-packet '+run} r="5" style={{transform: 'translate('+(point[0]+28)+'px,'+(point[1]-16)+'px)'}}/>}
    </svg>
    <div className="demo-log" aria-live="polite"><strong>{queued ? 'Dead-letter queue: one trade' : 'Dead-letter queue: empty'}</strong><p>{log.length ? log.join(' → ') : 'Send a sample trade to trace its route.'}</p></div>
  </>
}

const tasks = [
  { title: 'Draft event schema', owner: 'Mira', due: 'Tuesday', parents: [] },
  { title: 'Build validation', owner: 'Dev', due: 'Thursday', parents: [0] },
  { title: 'Run integration tests', owner: 'Sam', due: 'Friday', parents: [1] },
  { title: 'Write runbook', owner: 'Mira', due: 'Friday', parents: [0] },
]
function dependsOn(task: number, prerequisite: number): boolean {
  return tasks[task].parents.some(parent => parent === prerequisite || dependsOn(parent, prerequisite))
}
function Meeting() {
  const [open,setOpen] = useState(false)
  const [selected,setSelected] = useState(0)
  const [blocked,setBlocked] = useState<number | null>(null)
  return <>
    <blockquote>“Use Kafka for ingestion. Mira, draft the schema by Tuesday. Dev can validate it by Thursday, then Sam can run Friday’s integration tests. Mira, the runbook also needs the schema.”</blockquote>
    <div className="demo-controls"><button onClick={() => setOpen(!open)}><Play size={15}/>{open ? 'Show transcript only' : 'Analyze meeting'}</button></div>
    {open && <div className="demo-output">
      <p><strong>Summary</strong> The team planned the ingestion work and assigned four tasks.</p>
      <p><strong>Decision</strong> Use Kafka for ingestion.</p>
      <svg className="task-edges" viewBox="0 0 400 56" role="img" aria-label="Schema enables validation and runbook. Validation enables integration tests."><path d="M50 49V30H150V49 M150 49V22H250V49 M50 49V10H350V49"/>{[50,150,250,350].map((x,i) => <circle key={x} cx={x} cy="49" r="4" className={i===blocked || (blocked!==null && dependsOn(i,blocked)) ? 'blocked' : i===selected ? 'selected' : ''} />)}</svg>
      <div className="task-grid" role="group" aria-label="Task dependency graph">{tasks.map((task,i) => {
        const relation = i === blocked ? 'Blocked' : blocked !== null && dependsOn(i,blocked) ? 'Downstream blocker' : dependsOn(selected,i) ? 'Prerequisite' : dependsOn(i,selected) ? 'Dependent' : 'Independent'
        return <button key={task.title} aria-pressed={selected === i} onClick={() => setSelected(i)}><GitBranch size={15}/><strong>{task.title}</strong><span>{task.owner} · {task.due}</span><small>{i === selected && i !== blocked ? 'Selected' : relation}</small></button>
      })}</div>
      <p aria-live="polite">{tasks[selected].title} depends on {tasks[selected].parents.map(i => tasks[i].title).join(', ') || 'no earlier task'}.</p>
      <div className="demo-controls"><button onClick={() => setBlocked(blocked === selected ? null : selected)}>{blocked === selected ? 'Clear blocker' : 'Mark selected task blocked'}</button></div>
    </div>}
  </>
}

function Documents() {
  const [analyzed,setAnalyzed] = useState(false)
  return <>
    <div className={'sample-docs'+(analyzed?' compared':'')}>
      <div><small>01 / PURCHASE AGREEMENT</small><p>Payment is due <mark>within 30 days</mark> of the invoice date.</p></div>
      <span aria-hidden="true">↔</span>
      <div><small>02 / BILLING ADDENDUM</small><p>Payment is due <mark>within 60 days</mark> of the invoice date.</p></div>
    </div>
    <div className="demo-controls"><button onClick={() => setAnalyzed(!analyzed)}>{analyzed ? 'Reset comparison' : 'Analyze documents'} <ArrowRight size={15}/></button></div>
    {analyzed && <p className="demo-result" role="status">The passages refer to the same payment and starting date, but specify different deadlines. For example, paying on day 45 would satisfy the addendum and exceed the agreement deadline.</p>}
  </>
}

function Rate() {
  const [rate,setRate] = useState(8)
  const [result,setResult] = useState<number | null>(null)
  const limit = 5
  return <>
    <label className="rate-control">Requests in one window <output>{rate}</output><input type="range" min="1" max="12" value={rate} onChange={event => {setRate(Number(event.target.value));setResult(null)}}/></label>
    <div className="demo-controls"><button onClick={() => setResult(rate)}>Run window <ArrowRight size={15}/></button></div>
    <div className="rate-packets" aria-hidden="true">{Array.from({length: rate},(_,i) => <i key={i} className={result === null ? '' : i < limit ? 'accepted' : 'throttled'} style={{animationDelay: i*35+'ms'}}/>)}</div>
    <p className="demo-result" role="status">{result === null ? 'One API key has a quota of five requests per fixed window.' : Math.min(result,limit)+' accepted · '+Math.max(0,result-limit)+' throttled. The next window starts with a fresh quota.'}</p>
  </>
}

const demos = {
  'trade-confirmation': ['Trade event simulator', Trade],
  'meeting-intelligence': ['Transcript to task graph', Meeting],
  docuconflict: ['Compare two documents', Documents],
  'api-guardian': ['Fixed-window rate limiter', Rate],
} as const
export function hasDemo(slug: string) { return Object.hasOwn(demos,slug) }
export function EngineeringDemo({ slug, heading = true }: { slug: string; heading?: boolean }) {
  if (!hasDemo(slug)) return null
  const [title, Demo] = demos[slug as keyof typeof demos]
  return <section className="engineering-demo">
    {heading && <><p className="eyebrow"><CircleCheck size={15}/> ILLUSTRATIVE DEMONSTRATION</p><h2>{title}</h2></>}
    <Demo />
  </section>
}

export function Playground() {
  const [demo,setDemo] = useState('trade-confirmation')
  return <div className="playground-tabs">
    <div className="demo-controls" role="group" aria-label="Playground experiments">
      {[['trade-confirmation','Event routing'],['meeting-intelligence','Task dependencies'],['api-guardian','API quotas']].map(([slug,label]) => <button key={slug} aria-pressed={demo===slug} onClick={() => setDemo(slug)}>{label}</button>)}
    </div>
    <EngineeringDemo key={demo} slug={demo}/>
  </div>
}
