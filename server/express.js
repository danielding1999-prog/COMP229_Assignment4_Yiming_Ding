import express from 'express'
import bodyParser from 'body-parser'
import cookieParser from 'cookie-parser'
import compress from 'compression'
import cors from 'cors'
import helmet from 'helmet'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import router from './assets-router.js'
import contactRoutes from './routes/contact.routes.js'
import educationRoutes from './routes/Education.routes.js'
import projectRoutes from './routes/project.routes.js'
import userRoutes from './routes/user.routes.js'
import authRoutes from './routes/auth.routes.js'
const app = express()
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(compress())
app.use(helmet())
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true
}))
const clientDist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../client/dist')
app.use(express.static(clientDist))
app.use('/', router)
app.use('/', contactRoutes)
app.use('/', educationRoutes)
app.use('/', projectRoutes)
app.use('/', userRoutes)
app.use('/', authRoutes)
app.get(/^\/(?!api\/|auth\/).*/, (req, res, next) => {
  res.sendFile(path.join(clientDist, 'index.html'), (err) => err && next())
})
app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({ error: 'A valid sign-in token is required.' });
  }
  console.error('Unhandled API error:', err);
  return res.status(500).json({ error: 'An unexpected server error occurred.' });
})
export default app