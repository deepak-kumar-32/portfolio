import { useEffect, useState } from 'react'
import Header from './Header.jsx'
import useEffects from './effects.js'
import Hero from './Hero.jsx'
import { About, Projects, Journey, Certificates } from './Sections.jsx'
import Gallery from './Gallery.jsx'
import { Connect, Contact } from './Contact.jsx'

export default function App() {
   useEffects()
  const [scroll, setScroll] = useState({ y: 0, pct: 0 })
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setScroll({ y: scrollY, pct: max > 0 ? (scrollY / max) * 100 : 0 })
    }
    addEventListener('scroll', onScroll)
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return
      const fill = e.target.firstElementChild
      fill.style.width = fill.dataset.w + '%'
      io.unobserve(e.target)
    }))
    document.querySelectorAll('.track').forEach(el => io.observe(el))
    return () => { removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])
  return <>
    <Header />
    <Hero /><About /><Projects /><Journey /><Certificates /><Gallery /><Connect /><Contact />
    <footer className="site-footer">© DEEPAK.DEV Designed & built by Deepak. · <a href="/admin">Admin</a></footer>
    <div className="top-link"><a href="#" className={scroll.y > 500 ? 'show' : ''} aria-label="Back to top">↑</a></div>
    <div className="scroll-progress" style={{ width: scroll.pct + '%' }} />
  </>
}
