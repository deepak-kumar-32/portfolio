import { useEffect, useState } from 'react'
import { skills, learning, certs } from './data.js'
export const Title = ({ num, a, b }) => <><div className="sec-num">{num} /</div><h2 className="sec-title">{a} <span className="accent">{b}</span></h2><div className="sec-rule" /></>

export function About() {
  return <section id="about"><div className="wrap">
    <Title num="02" a="About" b="Deepak" /><br /><br />
    <div className="about-grid">
      <div>
        <div className="about-text">
          <p>I'm Deepak, a first-year B.Tech Computer Science & Engineering student at Government Engineering College Siwan (Batch 2025). I'm passionate about building things that live on the internet — from responsive websites to full-stack applications.</p>
          <p>Currently diving deep into Data Structures & Algorithms, Java, Operating Systems, and Digital Electronics. I participate in hackathons to sharpen my problem-solving skills and collaborate with fellow builders.</p>
        </div>
        <div className="label-sm">Interests</div>
        <div className="pill-group">{[['💻 Coding','skills'],['🤖 AI Exploration','journey'],['🌐 Web Dev','projects'],['🎵 Music','contact'],['🎬 Movies','contact'],['⚡ Hackathons','journey']].map(([t, h]) => <a key={t} className="pill" href={'#' + h}>{t}</a>)}</div>
        <div className="quote-card"><p>"Code is not just syntax — it's a way of thinking, a way of solving, and a way of building the future one function at a time."</p><footer>DEEPAK — CSE STUDENT, GEC SIWAN</footer></div>
      </div>
      <div id="skills">
        <div className="label-sm" style={{ marginTop: 0 }}>Technical Skills</div>
        {skills.map(([id, name, cat, pct]) => <div className="skill-bar" id={'skill-' + id} key={id}>
          <div className="lbl"><span><b>{name}</b><span className="cat">{cat}</span></span><span className="pct">{pct}%</span></div>
          <div className="track"><div className="fill" data-w={pct} /></div>
        </div>)}
        <div className="explore-box"><div className="label-sm">Also Exploring</div>
          <div className="pill-group" style={{ marginBottom: 0 }}>{[['DSA','#journey'],['Canva','https://www.canva.com/'],['Gamma','https://gamma.app/'],['AI','#journey'],['Git','#journey'],['Figma','https://www.figma.com/']].map(([t, h]) => <a key={t} className="pill" href={h}>{t}</a>)}</div>
        </div>
      </div>
    </div>
  </div></section>
}

export function Projects() {
  const [list, setList] = useState([])
  const [error, setError] = useState('')
  useEffect(() => {
    fetch('/api/projects').then(r => { if (!r.ok) throw new Error(); return r.json() }).then(setList).catch(() => setError('Projects could not load. Please refresh.'))
  }, [])
  const card = p => <div className="pcard" key={p.title} style={{ background: `linear-gradient(155deg,${p.bg},#0d0d0d)` }}>
    <img className="pcard-img" src={'/image/projects/' + p.img} alt="" onError={e => e.target.style.display = 'none'} />
    <div className="tags">{p.featured && <span className="featured">Featured</span>}<span>{p.tag}</span></div>
    <div className="body"><h3>{p.title}</h3>{p.desc && <p>{p.desc}</p>}
      {p.stack && <div className="stack-tags">{p.stack.map(s => <a key={s} href="#skills">{s}</a>)}</div>}
      <a className="project-link" href={p.link}>View Project ↗</a>
    </div>
  </div>
  return <section id="projects"><div className="wrap">
    <div className="sec-head-row"><div><Title num="03" a="Selected" b="Projects" /></div><p className="sec-sub">Real-world applications built from scratch, solving actual problems.</p></div>
    {error && <p>{error}</p>}
    <div className="proj-grid">{list.slice(0, 2).map(card)}</div>
    <div className="proj-row3">{list.slice(2).map(card)}</div>
  </div></section>
}

export function Journey() {
  return <section id="journey"><div className="wrap">
    <Title num="04" a="Learning" b="Journey" /><br /><br />
    <div className="journey-grid">
      <div>
        <div className="jcard">
          <div className="top-row"><div className="icon-box">🎓</div><div className="cur-badge">Current</div></div>
          <h4>B.Tech in Computer Science & Engineering</h4>
          <div className="sub">Government Engineering College Siwan<br />Bihar, India</div>
          <div className="meta-row"><div><span>Admitted</span><b>2025</b></div><div><span>Stage</span><b>3rd Semester</b></div><div><span>Duration</span><b>4 Years</b></div></div>
        </div>
        <div className="jcard goal"><div className="icon-box" style={{ marginBottom: 14 }}>↑</div><div className="goal-label">Career Goal</div><p>Become a successful software engineer, contributing to impactful products and open-source projects.</p></div>
      </div>
      <div><div className="learn-label">Currently Learning</div><div className="learn-grid">
        {learning.map(([icon, title, text, pct], i) => <div className={'lcard' + (i === 4 ? ' wide' : '')} key={title}>
          <div className="top-row"><div className="icon-box">{icon}</div></div><h4>{title}</h4><p>{text}</p>
          <div className="prog-row"><span>Progress</span><span className="pct">{pct}%</span></div>
          <div className="track"><div className="fill" data-w={pct} /></div>
        </div>)}
      </div></div>
    </div>
  </div></section>
}

export function Certificates() {
  return <section id="certificates"><div className="wrap">
    <div className="sec-head-row"><div><Title num="05" a="Certificates &" b="Achievements" /></div><p className="sec-sub">Courses, hackathons, and credentials earned along the way.</p></div>
    <div className="cert-grid">{certs.map(([icon, year, title, by, url]) => <a className="cert-card" key={title} href={url} target="_blank" rel="noopener">
      <div className="cert-top"><div className="cert-icon">{icon}</div><span className="cert-year">{year}</span></div>
      <h4>{title}</h4><div className="cert-issuer">{by}</div>{url !== '#' && <div className="cert-link">View Certificate ↗</div>}
    </a>)}</div>
  </div></section>
}
