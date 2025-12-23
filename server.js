import http from 'http'
import { readFile } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.join(__dirname, 'dist')
const port = Number.parseInt(process.env.PORT ?? '3000', 10)

let tasks = [
  {
    id: 'seed-1',
    name: 'Write Playwright smoke tests',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'seed-2',
    name: 'Verify API responses',
    createdAt: new Date().toISOString(),
  },
]

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
}

const sendJson = (res, statusCode, payload) => {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
  })
  res.end(JSON.stringify(payload))
}

const readBody = async (req) => {
  let body = ''
  for await (const chunk of req) {
    body += chunk
  }
  if (!body) {
    return null
  }
  return JSON.parse(body)
}

const handleApi = async (req, res, pathname) => {
  if (pathname === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, {
      status: 'ok',
      uptime: process.uptime(),
      tasks: tasks.length,
    })
  }

  if (pathname === '/api/tasks' && req.method === 'GET') {
    return sendJson(res, 200, { tasks })
  }

  if (pathname === '/api/tasks' && req.method === 'POST') {
    try {
      const body = await readBody(req)
      const name = typeof body?.name === 'string' ? body.name.trim() : ''
      if (!name) {
        return sendJson(res, 400, { error: 'Task name is required.' })
      }
      const task = {
        id: `task-${Date.now()}-${Math.random().toString(16).slice(2)}`,
        name,
        createdAt: new Date().toISOString(),
      }
      tasks = [task, ...tasks]
      return sendJson(res, 201, { task })
    } catch (error) {
      return sendJson(res, 400, { error: 'Invalid JSON payload.' })
    }
  }

  if (pathname.startsWith('/api/tasks/') && req.method === 'DELETE') {
    const id = pathname.replace('/api/tasks/', '')
    const initialCount = tasks.length
    tasks = tasks.filter((task) => task.id !== id)
    if (tasks.length === initialCount) {
      return sendJson(res, 404, { error: 'Task not found.' })
    }
    return sendJson(res, 200, { deleted: id })
  }

  return sendJson(res, 404, { error: 'Not found.' })
}

const server = http.createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url ?? '/', `http://${req.headers.host}`)
    const pathname = requestUrl.pathname

    if (pathname.startsWith('/api/')) {
      return await handleApi(req, res, pathname)
    }

    if (req.method !== 'GET') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Method Not Allowed')
      return
    }

    const requestedPath = pathname === '/' ? '/index.html' : pathname
    const normalizedPath = path.normalize(path.join(distDir, requestedPath))
    if (!normalizedPath.startsWith(distDir)) {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Bad Request')
      return
    }

    try {
      const file = await readFile(normalizedPath)
      const ext = path.extname(normalizedPath)
      res.writeHead(200, {
        'Content-Type': contentTypes[ext] ?? 'application/octet-stream',
      })
      res.end(file)
      return
    } catch (error) {
      const indexFile = await readFile(path.join(distDir, 'index.html'))
      res.writeHead(200, { 'Content-Type': contentTypes['.html'] })
      res.end(indexFile)
    }
  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Internal Server Error')
  }
})

server.listen(port, '0.0.0.0', () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on http://localhost:${port}`)
})
