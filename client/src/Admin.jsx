import { useState } from 'react'

export default function Admin() {
  const [password, setPassword] = useState('')
  const [list, setList] = useState(null)
  const [error, setError] = useState('')

  const call = (url, method = 'GET') => fetch(url, { method, headers: { 'x-admin-password': password } })

  async function load() {
    const res = await call('/api/admin/messages')
    if (!res.ok) return setError('Login nahi hua. Password check karo.')
    setError('')
    setList(await res.json())
  }
  async function remove(id) {
    if (!confirm('Delete karein?')) return
    const res = await call('/api/admin/messages/' + id, 'DELETE')
    if (res.ok) setList(list.filter(m => m._id !== id))
  }

  return <div className="wrap" style={{ padding: '60px 20px', maxWidth: 800 }}>
    <h2>Admin</h2>
    {!list ? <div className="contact-form" style={{ marginTop: 20 }}>
      <div className="field"><input type="password" placeholder="Password" value={password}
        onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === 'Enter' && load()} /></div>
      <button className="btn btn-primary" onClick={load}>Login</button>
      <p>{error}</p>
    </div> : <>
      <p>{list.length} messages</p>
      {list.map(m => <div className="jcard" key={m._id}>
        <h4>{m.name}</h4>
        <div className="sub">{m.email} · {new Date(m.createdAt).toLocaleString()}</div>
        <p style={{ marginBottom: 14 }}>{m.message}</p>
        <button className="btn btn-outline" style={{ background: 'none' }} onClick={() => remove(m._id)}>Delete</button>
      </div>)}
    </>}
  </div>
}