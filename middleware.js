import { next } from '@vercel/functions'
import { canView } from './access.js'

export const config = { runtime:'nodejs', matcher:'/assets/:path*' }

export default function middleware(request){
  const path = new URL(request.url).pathname
  if(/^\/assets\/(index-[\w-]+\.(js|css)|[\w-]+\.woff2?)$/.test(path) ||
    canView(request.headers.get('cookie'))) return next()
  return new Response('Locked',{status:403,headers:{'Cache-Control':'no-store'}})
}
