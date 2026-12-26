import { lazy, Suspense, useEffect, useRef, useState } from 'react'



const App = lazy(()=>import('./App.jsx'))

export default function Countdown(){
  const popup=useRef(null)
  const [open,setOpen]=useState(false)
  const [remaining,setRemaining]=useState(null)
  const [message,setMessage]=useState('')
  const [offline,setOffline]=useState(false)
  useEffect(()=>{
    if(open) return
    let timer, tick, end
    const controller=new AbortController()
    async function sync(){
      clearTimeout(timer)
      let delay=3000
      try{
        const response=await fetch('/api/countdown',{cache:'no-store',signal:controller.signal})
        const data=await response.json()
        if(controller.signal.aborted) return
        if(data.open) return setOpen(true)
        setOffline(false)
        delay=Math.max(50,Math.min(30000,data.release-data.now))
        end=performance.now()+data.release-data.now
        update()
      }catch{
        if(!controller.signal.aborted) setOffline(true)
      }
      if(!controller.signal.aborted) timer=setTimeout(sync,delay)
    }
    function update(){
      if(end) setRemaining(Math.max(0,Math.ceil((end-performance.now())/1000)))
    }
    function resume(){if(!document.hidden) sync()}
    sync()
    tick=setInterval(update,250)
    document.addEventListener('visibilitychange',resume)
    return ()=>{
      controller.abort()
      clearTimeout(timer)
      clearInterval(tick)
      document.removeEventListener('visibilitychange',resume)
    }
  },[open])
  async function unlock(event){
    event.preventDefault()
    const code=event.currentTarget.elements.code.value.trim()
    try{
      const response=await fetch('/api/countdown',{method:'POST',headers:{'X-Preview-Code':code}})
      const data=await response.json()
      if(response.ok && data.open) setOpen(true)
      else {
        const errors={
          400:'Máy chủ chưa nhận được mật mã. Thử tải lại trang nhé.',
          401:'Mật mã chưa đúng rồi.',
          429:'Thử lại sau một phút nhé.',
          503:'Mật mã trên máy chủ chưa được cấu hình đúng 6 chữ số.'
        }
        setMessage(errors[response.status] || 'Chưa xác nhận được mật mã. Thử tải lại trang nhé.')
      }
    }catch{setMessage('Chưa kết nối được, thử lại nhé.')}
  }
  if(open) return <Suspense fallback={<main className="gate">Đang mở thư…</main>}><App/></Suspense>
  return <main className="gate">
    <div className="envelope" aria-hidden="true">♥</div>
    <small>Gửi em pé của anh</small>
    <h1>Hẹn em <em>lúc 8 giờ tối</em></h1>
    <p>27 tháng 12 năm 2026 · Giờ Việt Nam</p>
    <div className="digits" role="timer">
      {[Math.floor(remaining/3600),Math.floor(remaining/60)%60,remaining%60].map((n,i)=>
        <div key={i}>{remaining===null?'– –':String(n).padStart(2,'0')}<span>{['Giờ','Phút','Giây'][i]}</span></div>)}
    </div>
    <div>{offline?'Đang kết nối lại…':'Cứ để trang này mở, đến giờ thư sẽ tự mở nhé.'}</div>
    <div><button className="unlockLink" aria-haspopup="dialog" onClick={()=>{
      setMessage('')
      popup.current.showModal()
      popup.current.querySelector('input').focus()
    }}>Mở thư bằng mật mã</button></div>
    <dialog ref={popup} className="passPopup" aria-labelledby="passTitle"
      onClose={e=>e.currentTarget.querySelector('form').reset()}
      onClick={e=>{if(e.target===popup.current) popup.current.close()}}>
      <form onSubmit={unlock}>
        <h2 id="passTitle">Mở thư bí mật</h2>
        <label htmlFor="passCode">Nhập mật mã 6 chữ số</label>
        <input id="passCode" name="code" type="password" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required autoComplete="off"/>
        <span role="status">{message}</span>
        <button className="launch">Mở thư</button>
        <button className="closePass" type="button" aria-label="Đóng" onClick={()=>popup.current.close()}>×</button>
      </form>
    </dialog>
  </main>
}





