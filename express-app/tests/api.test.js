import { describe, test } from 'node:test'
import assert from 'node:assert'
import supertest from 'supertest'
import app from '../app.js'

const api = supertest(app)

describe('API tests', () => {
  test('GET / should return status ok', async () => {
    const response = await api.get('/')
    assert.strictEqual(response.status, 200)
    assert.deepStrictEqual(response.body, { status: 'ok' })
  })

  test('GET /ping should return ping pong working', async () => {
    const response = await api.get('/ping')
    assert.strictEqual(response.status, 200)
    assert.deepStrictEqual(response.body, 'ping pong working')
  })

  test('GET /unauthorized should return 401 unauthorized', async () => {
    const response = await api.get('/unauthorized')

    assert.strictEqual(response.status, 400)
    assert.deepStrictEqual(response.body, { error: 'unauthorized' })
  })
})