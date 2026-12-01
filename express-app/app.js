import express from 'express'

const app = express()

app.get('/', (req, res) => {
  res.json({ status: 'ok' })
})

app.get('/ping', (req, res) => {
  res.json('ping pong working')
})

app.get('/unauthorized', (req, res) => {
  res.status(401).json({ error: 'unauthorized' })
})

export default app