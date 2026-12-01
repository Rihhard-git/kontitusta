import express from 'express'

const app = express()

app.get('/', (_req, res) => {
  res.json({ status: 'ok' })
})

app.get('/ping', (_req, res) => {
  res.json('ping pong working')
})

app.get('/unauthorized', (_req, res) => {
  res.status(401).json({ error: 'unauthorized' })
})

export default app