import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { projects } from '../data/projects'
import { profile } from '../data/profile'
import { useTheme } from './theme'

export function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const navigate = useNavigate()
  const { toggle } = useTheme()
  const [query,setQuery] = useState('')
  const [active,setActive] = useState(0)
  const actions = [
    ['Go to Home', '/'], ['Explore Projects', '/projects'],
    ...projects.map(project => [project.title, '/projects/'+project.slug]),
    ['View Experience', '/about#experience'], ['Open Playground', '/#playground'],
    ['Contact Me', '/contact'], ['Open GitHub', profile.github],
    ...(profile.resume ? [['Download Résumé', profile.resume]] : []),
    ['Switch Theme', 'theme'],
  ].filter(([label]) => label.toLowerCase().includes(query.toLowerCase().trim()))

  function open() {
    if (dialog.current?.open) return
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setQuery(''); setActive(0)
    dialog.current?.showModal()
    input.current?.focus()
  }
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (dialog.current?.open) dialog.current.close()
        else open()
      }
    }
    window.addEventListener('keydown',shortcut)
    return () => window.removeEventListener('keydown',shortcut)
  },[])

  function run(target: string) {
    dialog.current?.close()
    if (target === 'theme') toggle()
    else if (profile.resume && target === profile.resume) {
      const link = document.createElement('a')
      link.href = target
      link.download = ''
      link.click()
    } else if (target.startsWith('https://')) window.open(target,'_blank','noopener,noreferrer')
    else navigate(target,{viewTransition:true})
  }
  return <>
    <button className="icon-button command-trigger" onClick={open} aria-label="Open command palette" title="Command palette (Ctrl or Cmd + K)"><Search size={18}/></button>
    <dialog className="command-dialog" ref={dialog} aria-label="Command palette" onClose={() => opener.current?.focus()} onClick={event => {
      if (event.target === dialog.current) dialog.current?.close()
    }}>
      <div className="command-inner" onKeyDown={event => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault()
          if (actions.length) {
            const next = (active + (event.key === 'ArrowDown' ? 1 : -1) + actions.length) % actions.length
            setActive(next)
            document.getElementById('command-'+next)?.scrollIntoView({block:'nearest'})
            input.current?.focus()
          }
        }
        if (event.key === 'Enter' && event.target === input.current && actions[active]) {event.preventDefault();run(actions[active][1])}
      }}>
        <div className="command-search"><Search size={19}/><input ref={input} value={query} onChange={event => {setQuery(event.target.value);setActive(0)}} placeholder="Find a project or action…" aria-label="Search commands" role="combobox" aria-autocomplete="list" aria-expanded={true} aria-controls="command-results" aria-activedescendant={actions.length ? 'command-'+active : undefined}/><button className="icon-button" aria-label="Close command palette" onClick={() => dialog.current?.close()}><X size={18}/></button></div>
        <ul id="command-results" role="listbox" aria-label="Commands">{actions.map(([label,target],i) => <li key={target} id={'command-'+i} role="option" aria-selected={active===i} onPointerMove={() => setActive(i)}><button tabIndex={-1} onClick={() => run(target)}>{label}<ArrowUpRight size={16}/></button></li>)}</ul>
        {!actions.length && <p role="status">No matching commands.</p>}
      </div>
    </dialog>
  </>
}
