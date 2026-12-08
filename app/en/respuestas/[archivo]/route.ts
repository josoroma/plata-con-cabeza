import { answerKeyFor, answerKeyParams } from '@/lib/registry/utils'

// The English answer keys, written at build time: /en/respuestas/<slug>.json.
// Same answers as the Spanish keys, English explanations. The quiz fetches
// it only when the reader submits, so the page never holds it.
export const dynamic = 'force-static'
export const dynamicParams = false

export async function generateStaticParams() {
  return answerKeyParams('en')
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ archivo: string }> },
) {
  const key = answerKeyFor((await params).archivo, 'en')
  return key
    ? Response.json(key)
    : Response.json({ error: 'Not found' }, { status: 404 })
}
