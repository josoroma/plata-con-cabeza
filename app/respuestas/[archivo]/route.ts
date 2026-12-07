import { answerKeyFor, answerKeyParams } from '@/lib/registry/utils'

// One file per lesson, written at build time: /respuestas/<slug>.json. The
// quiz fetches it only when the reader submits, so the page never holds it.
export const dynamic = 'force-static'
export const dynamicParams = false

export async function generateStaticParams() {
  return answerKeyParams()
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ archivo: string }> },
) {
  const key = answerKeyFor((await params).archivo)
  return key
    ? Response.json(key)
    : Response.json({ error: 'No existe' }, { status: 404 })
}
