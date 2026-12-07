// Serves the static export in out/ the way GitHub Pages does: under an
// optional base path, index.html for folders, 404.html for everything else.
// Usage: node scripts/serve-static.mjs [-p 3230] [--base /plata-con-cabeza]
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(fileURLToPath(new URL('../out', import.meta.url)))

const TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
}

const args = process.argv.slice(2)
const option = (flag, fallback) => {
  const at = args.indexOf(flag)
  return at >= 0 && args[at + 1] ? args[at + 1] : fallback
}

const port = Number(option('-p', process.env.PORT ?? '3230'))
const base = option('--base', process.env.PAGES_BASE_PATH ?? '').replace(
  /\/+$/,
  '',
)

const isFile = (path) => existsSync(path) && statSync(path).isFile()

const send = (response, status, file) => {
  response.writeHead(status, {
    'content-type': TYPES[extname(file)] ?? 'application/octet-stream',
  })
  createReadStream(file)
    .on('error', () => response.end())
    .pipe(response)
}

const redirect = (response, location) => {
  response.writeHead(301, { location })
  response.end()
}

const handle = (request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost')
  const notFound = () => send(response, 404, join(ROOT, '404.html'))

  if (base && pathname === base) return redirect(response, `${base}/`)
  if (base && !pathname.startsWith(`${base}/`)) return notFound()

  const target = resolve(
    ROOT,
    `.${decodeURIComponent(pathname.slice(base.length))}`,
  )
  if (target !== ROOT && !target.startsWith(`${ROOT}${sep}`)) return notFound()

  if (existsSync(target) && statSync(target).isDirectory()) {
    if (!pathname.endsWith('/')) return redirect(response, `${pathname}/`)
    const index = join(target, 'index.html')
    return isFile(index) ? send(response, 200, index) : notFound()
  }
  if (isFile(target)) return send(response, 200, target)
  if (isFile(`${target}.html`)) return send(response, 200, `${target}.html`)
  return notFound()
}

if (!existsSync(ROOT)) {
  console.error('There is no out/ folder yet. Run `npm run build` first.')
  process.exit(1)
}

createServer((request, response) => {
  try {
    handle(request, response)
  } catch {
    response.writeHead(400)
    response.end()
  }
}).listen(port, () => {
  console.log(`Serving out/ at http://localhost:${port}${base}/`)
})
