import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import rateLimit from 'express-rate-limit'
import nodemailer from 'nodemailer'
import path from 'path'
import { projects } from './projects.js'

const Message = mongoose.model('Message', new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, trim: true, maxlength: 120, match: /^\S+@\S+\.\S+$/ },
  message: { type: String, required: true, trim: true, maxlength: 2000 }
}, { timestamps: true }), 'contacts')

const { EMAIL_USER, EMAIL_PASS, ADMIN_PASSWORD } = process.env
const mailer = nodemailer.createTransport({ service: 'gmail', auth: { user: EMAIL_USER, pass: EMAIL_PASS } })

const app = express()
app.set('trust proxy', 1)
app.use(express.json({ limit: '10kb' }))
const limit = max => rateLimit({ windowMs: 15 * 60 * 1000, limit: max })

app.get('/api/projects', (req, res) => res.json(projects))

app.post('/api/contact', limit(5), async (req, res) => {
  try {
    const { name, email, message } = req.body
    const saved = await Message.create({ name, email, message })
    res.status(201).json({ ok: true })
    mailer.sendMail({
      from: EMAIL_USER, to: EMAIL_USER, replyTo: saved.email,
      subject: 'Portfolio par naya message',
      text: `${saved.name} (${saved.email})\n\n${saved.message}`
    }).catch(e => console.error('Email nahi gaya:', e.message))
  } catch (e) {
    console.error(e.message)
    res.status(400).json({ error: 'Message save nahi hua.' })
  }
})

const admin = [limit(50), (req, res, next) =>
  ADMIN_PASSWORD && req.get('x-admin-password') === ADMIN_PASSWORD ? next() : res.sendStatus(401)]

app.get('/api/admin/messages', admin, async (req, res, next) => {
  try { res.json(await Message.find().sort({ createdAt: -1 })) } catch (e) { next(e) }
})
app.delete('/api/admin/messages/:id', admin, async (req, res, next) => {
  try { await Message.findByIdAndDelete(req.params.id); res.sendStatus(204) } catch (e) { next(e) }
})

const dist = path.resolve(import.meta.dirname, '../client/dist')
app.use(express.static(dist))
app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')))

await mongoose.connect(process.env.MONGO_URI)
app.listen(process.env.PORT || 5000, () => console.log('Server running'))