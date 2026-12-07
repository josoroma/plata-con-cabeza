import { loadSnapshot } from '@/app/api/bitcoin/utils'

// Written once per build, so readers never call the public APIs themselves.
// The deploy workflow rebuilds on a schedule to keep the figures recent, and
// `npm run build` clears the fetch cache first so every build asks again.
export const dynamic = 'force-static'

export async function GET() {
  return Response.json(await loadSnapshot())
}
