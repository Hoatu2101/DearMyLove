import { previewCode } from './access.js'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { randomBytes } from 'node:crypto'

const release = Date.parse('2026-12-27T20:00:00+07:00')

export default defineConfig(({mode})=>{
  const PREVIEW_CODE = previewCode(loadEnv(mode,process.cwd(),'PREVIEW_').PREVIEW_CODE)
  const token = randomBytes(32).toString('hex')
  function install(server){
    const attempts = new Map()
    server.middlewares.use(async (req,res,next)=>{
      const path = req.url.split('?')[0]
      const now = Date.now()
      const allowed = now>=release || req.headers.cookie?.split(/; */).includes('anniversary='+token)
      if(path==='/api/countdown'){
        res.setHeader('Cache-Control','no-store')
        res.setHeader('Content-Type','application/json')
        let open = !!allowed
        if(req.method==='POST' && !open){
          const ip=req.socket.remoteAddress
          const old=attempts.get(ip)
          const state=old?.until>now?old:{until:now+60000,count:0}
          attempts.set(ip,state)
          if(!PREVIEW_CODE) res.statusCode=503
          else if(!req.headers['x-preview-code']) res.statusCode=400
          else if(++state.count>8) res.statusCode=429
          else if(PREVIEW_CODE && req.headers['x-preview-code']===PREVIEW_CODE){
            res.setHeader('Set-Cookie','anniversary='+token+'; HttpOnly; SameSite=Strict; Path=/')
            attempts.delete(ip)
            open=true
          } else res.statusCode=401
        }
        return res.end(JSON.stringify({now,release,open}))
      }
      if(!allowed && (path.includes("..") ||  !/^\/(?:index\.html|src\/(?:main\.jsx|Countdown\.jsx|index\.css)|@vite\/client|@react-refresh|node_modules\/[\w./@-]+|assets\/(?:index-[\w-]+\.(?:js|css)|[\w-]+\.woff2?))?$/.test(path))){
        res.statusCode=403
        return res.end('Locked')
      }
      next()
    })
  }
  return {plugins:[react(),{name:'anniversary',configureServer:install,configurePreviewServer:install}]}
})


