import { useEffect, useState } from 'react'
import { nav } from './data.js'
export default function Header() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('deepakfolio-theme') || 'dark' } catch { return 'dark' } })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('deepakfolio-theme', theme) } catch {}
  }, [theme])
  return <header><nav className="wrap">
    <div className="brand"><div className="mark"><img src="/image/logo/deepak.png" alt="" /></div>DEEPAK.DEV</div>
    <div className={'navlinks' + (open ? ' open' : '')} id="navlinks">
      {nav.map(n => <a key={n} href={'#' + n.toLowerCase()} onClick={() => setOpen(false)}>{n}</a>)}
    </div>
    <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">{theme === 'dark' ? '🌙' : '☀️'}</button>
    <a href="#contact" className="hire-btn">Hire Me</a>
    <button className="navbtn" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
  </nav></header>
}
