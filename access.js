import { createHash } from 'node:crypto'

export const release = Date.parse('2026-12-27T20:00:00+07:00')

export function previewCode(value){
  const code = value?.trim().replace(/^"([0-9]{6})"$|^'([0-9]{6})'$/, '$1$2')
  return /^[0-9]{6}$/.test(code) ? code : null
}
export function sessionCookie(){
  const code = previewCode(process.env.PREVIEW_CODE)
  if (!code) return null
  const token = createHash('sha256').update('anniversary:'+release+':'+code).digest('hex')
  return 'anniversary='+token
}

export function canView(cookie, now=Date.now()){
  if(now >= release) return true
  const session = sessionCookie()
  return Boolean(session && cookie?.split(/; */).includes(session))
}

