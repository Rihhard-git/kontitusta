import express from 'express'

let PORT = 3000

const app = express()

app.get('/', (req, res) => {
  res.json({ status: 'ok' })
})

app.get('/ping', (req, res) => {
  res.json('ping pong working')
})

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT} in ${process.env.NODE_ENV} mode`)
})