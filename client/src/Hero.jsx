import { useEffect, useState } from 'react'
const code = `const deepak = {
  skills: ['C++', 'Python', 'Java'],
  passion: 'solving real problems',
  experience: 3,
  learn() {
    // never stop
    return this.grow();
  }
};`
export default function Hero() {
  const [n, setN] = useState(code.length)
  useEffect(() => {
    if (n >= code.length) return
    const t = setTimeout(() => setN(n + 1), 30)
    return () => clearTimeout(t)
  }, [n])
  const shown = code.slice(0, n)
  return <section className="hero" style={{ borderTop: 'none' }}><div className="wrap">
    <div className="badge"><span className="dot" />OPEN TO INTERNSHIPS · 2026</div>
    <div className="hero-grid">
      <div>
        <div className="hero-eyebrow">01 / PORTFOLIO</div>
        <h1>DE<span className="cut">EPAK</span></h1>
        <div className="hero-line" />
        <p className="lede">B.Tech CSE student at GEC Siwan, building real-world web apps, exploring AI, and solving problems one commit at a time.</p>
        <div className="hero-ctas"><a href="#projects" className="btn btn-primary">View Projects →</a><a href="#contact" className="btn btn-outline">Get In Touch</a><a href="/resume.pdf" download="Deepak_Kumar_Resume.pdf" className="btn btn-outline">Download Resume</a></div>
        <div className="hero-stats"><div><b>3+</b><span>Projects</span></div><div><b>7+</b><span>Languages</span></div><div><b>2025</b><span>Batch</span></div></div>
      </div>
      <div className="bento">
        <div className="b-main" onMouseEnter={() => setN(0)} onMouseLeave={() => setN(code.length)}>
          <div className="editor-top"><div className="editor-dots"><span className="d-r" /><span className="d-y" /><span className="d-g" /></div><div className="editor-tab">deepak.js</div></div>
          <div className="editor-body">
            <div className="line-numbers" style={{ whiteSpace: 'pre' }}>{shown.split('\n').map((_, i) => i + 1).join('\n')}</div>
            <pre className="code-typer"><code>{shown}</code><span className="code-cursor" /></pre>
          </div>
          <div className="cap"><span className="tag">Passion</span><h4>Writing Code</h4></div>
        </div>
        <div className="b-side b1">
          <div className="b-tag"><span className="dot" />Web Dev</div>
          <div className="wireframe">
            <div className="wf-browser-bar"><span className="wf-dot r" /><span className="wf-dot y" /><span className="wf-dot g" /><div className="wf-url">deepakfolio.dev<span className="wf-url-cursor" /></div></div>
            <div className="wf-block wf-nav" />
            <div className="wf-row"><div className="wf-block wf-card" /><div className="wf-block wf-card" /></div>
            <div className="wf-block wf-line l1" /><div className="wf-block wf-line l2" />
            <div className="wf-pointer" />
          </div>
        </div>
        <div className="b-side b2">
          <svg className="graph-svg" viewBox="0 0 220 150">
            <path className="g-edge" fill="none" d="M34 112L96 56L164 94L190 60M96 56L120 24M34 112L70 132" />
            {[[34,112],[96,56],[164,94],[120,24],[70,132],[190,60]].map(([x,y]) => <circle key={x} className="g-node" cx={x} cy={y} r="5" />)}
          </svg>
          <div className="cap">AI & DSA</div>
        </div>
        <div className="skills-float">
          <div className="sf-head"><span>Top Skills</span><span>⋯</span></div>
          <div className="chip-row">{['cpp:C++','python:Python','java:Java','javascript:JS','html:HTML'].map(s => { const [id, l] = s.split(':'); return <a key={id} className="chip" href={'#skill-' + id}>{l}</a> })}</div>
          <div className="sf-foot"><span>{'</>'}</span><div><b>Active Learner</b><span>DSA · OS · Java</span></div></div>
        </div>
      </div>
    </div>
  </div></section>
}
