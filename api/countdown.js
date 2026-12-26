import { release, previewCode, canView, sessionCookie } from '../access.js'

const attempts = new Map()
export default function countdown(req,res){
  const now = Date.now()
  let open = canView(req.headers.cookie,now)
  res.setHeader('Cache-Control','private, no-store')
  res.setHeader('Content-Type','application/json')
  if(req.method==='POST' && !open){
    const ip = req.headers['x-real-ip'] || req.socket?.remoteAddress
    const old = attempts.get(ip)
    const state = old?.until>now ? old : {until:now+60000,count:0}
    if(attempts.size>5000) attempts.clear()
    attempts.set(ip,state)
    const expected=previewCode(process.env.PREVIEW_CODE)
    if(!expected) res.statusCode=503
    else if(!req.headers['x-preview-code']) res.statusCode=400
    else if(++state.count>8) res.statusCode=429
    else if(req.headers['x-preview-code']===expected){
      res.setHeader('Set-Cookie',sessionCookie()+'; HttpOnly; Secure; SameSite=Strict; Path=/')
      attempts.delete(ip)
      open=true
    } else res.statusCode=401
  }
  res.end(JSON.stringify({now,release,open}))
}

