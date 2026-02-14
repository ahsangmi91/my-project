import cors from 'cors'
import express from 'express'

import resourceRoutes from './routes/resourceRoutes.js'

export function createApp(clientOrigin: string) {
  const app = express()

  app.use(cors({ origin: clientOrigin }))
  app.use(express.json())

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'pediaassist-api' })
  })

  app.use('/api/resources', resourceRoutes)

  return app
}
