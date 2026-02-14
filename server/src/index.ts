import dotenv from 'dotenv'

dotenv.config()

import { createApp } from './app.js'
import { connectDatabase } from './config/db.js'

const port = Number(process.env.PORT ?? 5000)
const mongoUri = process.env.MONGODB_URI
const clientOrigin = process.env.CLIENT_ORIGIN ?? 'http://localhost:3000'

if (!mongoUri) {
  throw new Error('MONGODB_URI is required')
}

async function start() {
  await connectDatabase(mongoUri)

  const app = createApp(clientOrigin)

  app.listen(port, () => {
    console.log(`API running on http://localhost:${port}`)
  })
}

start().catch((error) => {
  console.error('Failed to start API', error)
  process.exit(1)
})
