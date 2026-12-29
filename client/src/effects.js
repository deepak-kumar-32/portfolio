import { useEffect } from 'react'

export default function useEffects() {
  useEffect(() => {
    // Scroll par sections aana
    const reveal = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('revealed'); reveal.unobserve(e.target) }
    }), { threshold: 0.05 })
    document.querySelectorAll('.sec-title, .about-grid, .journey-grid, .cert-grid, .gallery-grid, .social-grid, .contact-card')
      .forEach(el => { el.classList.add('reveal-ready'); reveal.observe(el) })

    // Navbar mein current section
    const spy = new IntersectionObserver(list => list.forEach(e => {
      if (!e.isIntersecting) return
      document.querySelectorAll('#navlinks a').forEach(a =>
        a.classList.toggle('active', a.hash === '#' + e.target.id))
    }), { rootMargin: '-40% 0px -55% 0px' })
    document.querySelectorAll('section[id]').forEach(s => spy.observe(s))

    // Cursor glow aur card tilt
    const glow = document.createElement('div')
    glow.className = 'cursor-glow'
    document.body.appendChild(glow)
    let card = null
    const move = e => {
      glow.style.left = e.clientX + 'px'
      glow.style.top = e.clientY + 'px'
      if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const next = e.target.closest('.pcard')
      if (card && card !== next) card.style.transform = ''
      card = next
      if (!card) return
      const r = card.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      card.style.transform = `perspective(1000px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-8px)`
    }
    addEventListener('pointermove', move)

    return () => { reveal.disconnect(); spy.disconnect(); removeEventListener('pointermove', move); glow.remove() }
  }, [])
}