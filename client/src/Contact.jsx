import { useState } from 'react'
import { socials } from './data.js'
import { Title } from './Sections.jsx'
export function Connect() {
  return <section id="connect"><div className="wrap"><Title num="07" a="Let's" b="Connect" /><br /><br />
    <div className="social-grid">{socials.map(([icon, label, name, url]) => <a className="social-item" key={label} href={url} target="_blank" rel="noopener">
      <div className="si-icon">{icon}</div><div className="si-txt"><span>{label}</span><b>{name}</b></div><div className="si-arrow">↗</div>
    </a>)}</div>
  </div></section>
}
export function Contact() {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault()
    const form = e.target
    setBusy(true)
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) })
      if (!res.ok) throw new Error()
      form.reset()
      setStatus('Message sent successfully!')
    } catch { setStatus('Message not sent. Please try again or email me.') }
    setBusy(false)
  }
  return <section id="contact"><div className="wrap"><Title num="08" a="Get In" b="Touch" /><br /><br />
    <div className="contact-card"><div className="contact-inner">
      <div>
        <h3>Let's build something <span className="accent">great together.</span></h3>
        <p>I'm open to internship opportunities, collaboration on interesting projects, and connecting with fellow developers and tech enthusiasts. Drop a message — I respond within 24 hours.</p>
        <div className="tag-row">{['🎓 Internships','🤝 Collaboration','💬 Mentorship','🚀 Projects'].map(t => <a key={t} href="#contact">{t}</a>)}</div>
        <div className="contact-info-list"><div className="ci-row"><span>Email</span><b>deepakcsesiwan@gmail.com</b></div><div className="ci-row"><span>Location</span><b>Siwan, Bihar, India</b></div></div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" maxLength="80" required /></div>
        <div className="field"><label htmlFor="email">Email</label><input id="email" type="email" name="email" maxLength="120" required /></div>
        <div className="field"><label htmlFor="msg">Message</label><textarea id="msg" name="message" rows="4" maxLength="2000" required /></div>
        <button className="btn btn-primary" disabled={busy} style={{ justifyContent: 'center' }}>{busy ? 'Sending…' : 'Send Message'}</button>
        <p role="status">{status}</p>
      </form>
    </div>
    <div className="avail-bar"><div className="l"><span className="dot" />Available for internships and collaborations</div><div className="r">B.Tech CSE · GEC Siwan · Batch 2025 · Bihar, India</div></div>
    </div>
  </div></section>
}
