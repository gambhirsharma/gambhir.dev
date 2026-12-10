import type { APIRoute } from 'astro'
import resume from '../../resume.json'

// `basics.image` is repo-relative because scripts/generate-cv.mjs reads it
// from disk to render the PDF; API consumers need an absolute URL instead.
const payload = structuredClone(resume)
if (payload.basics.image && !/^https?:\/\//.test(payload.basics.image))
  payload.basics.image = `https://gambhir.dev/${payload.basics.image.replace(/^public\//, '')}`

export const GET: APIRoute = () =>
  new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  })
