import { useEffect, useState } from 'react'
import { gallery } from './data.js'
import { Title } from './Sections.jsx'
export default function Gallery() {
  const [i, setI] = useState(null)
  const move = d => setI(x => (x + d + gallery.length) % gallery.length)
  useEffect(() => {
    if (i === null) return
    const key = e => { if (e.key === 'Escape') setI(null); if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1) }
    addEventListener('keydown', key)
    document.body.classList.add('lightbox-lock')
    return () => { removeEventListener('keydown', key); document.body.classList.remove('lightbox-lock') }
  }, [i])
  return <section id="gallery"><div className="wrap">
    <div className="sec-head-row"><div><Title num="06" a="Gallery &" b="Moments" /></div><p className="sec-sub">Snapshots from hackathons, campus life, and Travel & Exploration.</p></div>
    <div className="gallery-grid">{gallery.map((g, n) => <div className="gallery-item" key={g.src} onClick={() => setI(n)}><img src={g.src} alt={g.caption} loading="lazy" /></div>)}</div>
  </div>
  {i !== null && <div className="lightbox open" role="dialog" onClick={e => e.target === e.currentTarget && setI(null)}>
    <button className="lightbox-close" onClick={() => setI(null)}>✕</button>
    <button className="lightbox-prev" onClick={() => move(-1)}>‹</button>
    <div className="lightbox-stage"><img className="lightbox-img show" src={gallery[i].src} alt={gallery[i].caption} /></div>
    <div className="lightbox-caption">{gallery[i].caption}</div>
    <button className="lightbox-next" onClick={() => move(1)}>›</button>
  </div>}
  </section>
}
