import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react'
import { Download, Github, Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from './data/profile'
import { projects } from './data/projects'
import { CommandPalette } from './components/command'
import { useNavigationType } from 'react-router-dom'
import { useTheme } from './components/theme'
import { Boundary, ButtonLink, Loading } from './components/ui'
import Home from './pages/home'
import { About, Contact, Exhibition } from './pages/pages'

const CaseStudy = lazy(() => import('./pages/case-study'))
const links = [['/', 'Home'], ['/projects', 'Projects'], ['/about', 'About'], ['/contact', 'Contact']]

function Header() {
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <header className={'site-header' + (scrolled ? ' scrolled' : '')}>
    <div className="wrap header-inner" onKeyDown={event => { if (event.key === 'Escape' && open) { setOpen(false); document.getElementById('menu-toggle')?.focus() } }}>
      <Link to="/" className="brand" aria-label="Madhukar Pai, home"><span className="mark">MP</span><span>Madhukar Pai</span></Link>
      <nav id="primary-nav" className={open ? 'nav open' : 'nav'} aria-label="Primary">
        {links.map(([to,label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)} end={to === '/'}>{label}</NavLink>)}
      </nav>
      <div className="header-actions">
        <CommandPalette />
        <a className="icon-button header-github" href={profile.github} aria-label="GitHub profile"><Github size={18} /></a>
        {profile.resume && <a href={profile.resume} download className="icon-button" aria-label="Download résumé"><Download size={18} /></a>}
        <button type="button" className="icon-button" onClick={toggle} aria-label={'Switch to ' + (theme === 'light' ? 'dark' : 'light') + ' theme'}>{theme === 'light' ? <Moon size={18}/> : <Sun size={18}/>}</button>
        <button id="menu-toggle" type="button" className="icon-button mobile-toggle" aria-expanded={open} aria-controls="primary-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X size={21}/> : <Menu size={21}/>}</button>
      </div>
    </div>
  </header>
}

function Footer() {
  return <footer className="site-footer"><div className="wrap footer-inner">
    <Link to="/" className="brand"><span className="mark">MP</span><span>{profile.name}</span></Link>
    <p>Software engineering, AI & systems.</p>
    <div><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a><Link to="/contact">Contact</Link></div>
  </div></footer>
}

export function NotFound({ project = false }: { project?: boolean }) {
  return <div className="wrap route-message"><p className="eyebrow">404</p><h1>{project ? 'Project not found.' : 'Page not found.'}</h1><ButtonLink to={project ? '/projects' : '/'}>{project ? 'Browse projects' : 'Back to home'}</ButtonLink></div>
}

const scrollPositions = new Map<string, number>()

function RouteScroll({ path, hash, entry, restore }: { path: string; hash: string; entry: string; restore: boolean }) {
  const lastRoute = useRef('')
  const reduced = useReducedMotion()
  useEffect(() => {
    const sameRoute = lastRoute.current === path + hash
    lastRoute.current = path + hash
    if (!sameRoute) {
      const target = hash && document.getElementById(hash.slice(1))
      if (target) target.scrollIntoView({ behavior: reduced || restore ? 'instant' : 'smooth' })
      else window.scrollTo({ top: restore ? scrollPositions.get(entry) ?? 0 : 0, behavior: 'instant' })
      if (entry !== 'default') document.getElementById('main')?.focus({ preventScroll: true })
    }
    const remember = () => scrollPositions.set(entry, window.scrollY)
    addEventListener('scroll', remember, { passive: true })
    return () => removeEventListener('scroll', remember)
  }, [path, hash, entry, restore, reduced])
  return null
}

export default function App() {
  const location = useLocation()
  const reduced = useReducedMotion()
  const navigationType = useNavigationType()
  useEffect(() => {
    const previous = history.scrollRestoration
    history.scrollRestoration = 'manual'
    return () => { history.scrollRestoration = previous }
  }, [])
  useEffect(() => {
    const path = location.pathname.replace(/\/$/, '') || '/'
    const project = projects.find(item => path === '/projects/' + item.slug)
    const heading = project?.short ?? links.find(([to]) => path === to)?.[1] ?? 'Page not found'
    const description = project?.description ?? 'Explore Madhukar Pai’s work in software engineering, distributed systems and applied AI.'
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.title = path === '/' ? 'Madhukar Pai — Engineering Portfolio' : heading + ' — Madhukar Pai'
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
  }, [location.pathname, location.hash])
  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1}>
      <AnimatePresence initial={false} mode="wait">
        <motion.div key={location.pathname} initial={reduced ? false : { clipPath: 'inset(12px 0 0 0)', y: 10, opacity: .8 }} animate={{ clipPath: 'inset(0px 0 0 0)', opacity: 1, y: 0 }} exit={reduced ? undefined : { clipPath: 'inset(0 0 12px 0)', opacity: .75 }} transition={{ duration: .19 }}>
          <Boundary fallback={<div className="wrap route-message" role="alert"><h1>This page could not load.</h1><ButtonLink to="/">Back to home</ButtonLink></div>}>
            <Suspense fallback={<Loading />}>
              <Routes location={location}>
                <Route index element={<Home />} />
                <Route path="/projects" element={<Exhibition />} />
                <Route path="/projects/:slug" element={<CaseStudy />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
              <RouteScroll path={location.pathname} hash={location.hash} entry={location.key} restore={navigationType === 'POP'} />
            </Suspense>
          </Boundary>
        </motion.div>
      </AnimatePresence>
    </main>
    <Footer />
  </MotionConfig>
}

