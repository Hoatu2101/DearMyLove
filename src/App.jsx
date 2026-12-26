import { useEffect, useRef, useState } from 'react'
import letter from './letter.json'
import names from './photos.json'

const images = import.meta.glob([
  '../static/**/*.{jpg,jpeg,png,webp,gif,avif,JPG,JPEG,PNG}',
], { eager:true, import:'default' })
const [song] = Object.values(import.meta.glob('../static/Music/*.mp3', { eager:true, import:'default' }))
const lines = letter.flatMap(p => p.trim().split(/(?<=[.!…:]) | (?=có những đêm|nếu anh không|Mãiii)/))
const order = [5,9,17,12,27,16,21,32,19,40,33,8,49,7,37,23,45,6,36,2]

// Visible rectangles in the original 1080 x 2400 screenshots (4:5).
const frames = new Map([
  [images['../static/Anh/1798291196268.jpg'], { top: 365, width: 1080 }],
  [images['../static/Anh/1798291196289.jpg'], { top: 485, width: 924 }],
])

function MemoryImage({src,alt,...props}) {
  const frame = frames.get(src)
  if (!frame) return <img src={src} alt={alt} {...props}/>
  return <span className="portraitCrop">
    <img src={src} alt={alt} {...props} style={{
      width: (1080 / frame.width * 100) + '%',
      top: (-frame.top / (frame.width * 1.25) * 100) + '%'
    }}/>
  </span>
}

function Photo({id,side=''}) {
  return <figure className={side}>
    <MemoryImage src={images['../static/Anh/'+names[id]]} loading={side?'eager':'lazy'} alt="Kỷ niệm của tụi mình"/>
    <span>♥</span>
  </figure>
}

const pathFor = id=>'../static/Anh/'+names[id]
const recent = [
  '2aobormeuewcan6elvwajgeejfla7dthmkegvuom1.jpg',
  '2aobormeugmvdghnr3o5chv5vr7ezae84umao1lg2.jpg',
  '2aobormeusjeoyizacydfha95yz3sbpxeeatpfzg3.jpg',
].map(name=>'../static/Anh/'+name).filter(path=>images[path])
const shown = new Set([18,38,...order.slice(0,lines.length)].map(pathFor))
shown.add('../static/Anh/2aobormeuvoqup7rp4dxmcfrzmwf3v2ptnqw9ufc4.jpg')
const photos = Object.entries(images).filter(([path])=>!shown.has(path))
const loveNotes = {
  50: 'Em ôm cả một bó dâu, còn anh chỉ muốn ôm em thôi.',
  2: 'Anh tính lướt qua tấm này rồi. Mà em cười vậy, anh lại ngồi ngắm thêm chút nữa.',
  3: 'Em mặc áo đơn giản vậy thôi mà anh cứ ngắm hoài.',
  4: 'Gương ơi, cho anh gửi lời nhắn tới cô gái trong gương. Có người nhớ em rồi đó.',
  6: 'Anh thích cái cách em ôm bó hoa. Lần tới, cho anh xin một cái ôm như vậy nha.',
  10: 'Đi hẹn hò với em, anh thích nhất đoạn mình chưa vội về.',
  11: 'Chỗ ngồi anh thích nhất trên đời là chiếc ghế còn trống cạnh em.',
  13: 'Nắng len qua mấy tán cây. Còn anh thì cứ mải nhìn em.',
  14: 'Mai này, anh muốn cùng em đón thật nhiều cái Tết, rồi ngồi coi lại tấm hình này.',
  15: 'Hồi mới quen, anh mong được gặp em. Giờ gặp rồi, anh lại mong đường về xa thêm chút.',
  20: 'Che kín mặt vậy mà anh vẫn nhận ra em. Đôi mắt ấy, anh thuộc lòng rồi.',
  22: 'Có một chuyện anh hay giấu. Đôi khi đang nhắn tin với em, anh cười một mình.',
  24: 'Cứ kể anh nghe cả những chuyện em nghĩ là nhỏ xíu nha. Anh muốn biết một ngày của em.',
  25: 'Có những hôm anh chỉ muốn được ngồi cạnh em, ai làm việc nấy, lâu lâu quay qua thơm em một cái.',
  26: 'Một năm rồi mà thấy em xinh, anh vẫn quên mất mình định nói gì.',
  28: 'Anh mong mai này, mấy nếp nhăn ở đuôi mắt em có phần của những lần anh chọc em cười.',
  30: 'Đi đâu thấy món gì ngon, câu đầu tiên anh nghĩ tới là “Không biết em ăn chưa ta?”',
  31: 'Sau này mình vẫn hẹn hò nha em. Kể cả khi hai đứa đã về chung một nhà.',
  34: 'Hôm nào mệt quá, em cứ tựa vào anh. Chuyện gì khó nói, mình để mai kể cũng được.',
  35: 'Anh thương cả em pé hay cười lẫn em pé đang giận, quay mặt đi mà vẫn chìa tay cho anh nắm.',
  36: 'Nếu được quay lại ngày đầu gặp em, anh sẽ đem theo hết những điều anh đã học được về cách thương em.',
  41: 'Anh thích chữ “mình” trong câu “Mình đi đâu ăn anh ơi?”. Nghe một cái là thấy có đôi.',
  42: 'Máy đếm ngược có vài giây, đủ cho anh tranh thủ nhích lại gần em thêm chút.',
  43: 'Mặc áo đôi ai cũng biết anh có người yêu. Mà anh vẫn muốn khoe thêm là người yêu anh xinh ghê.',
  47: 'Để dành tấm này tới lúc tóc bạc, mình chụp lại y chang nha em.'
}
const chapters = [
  [18,'Một năm iu nhau','Ngày ấy, tụi mình…'],
  ...lines.map((line,i)=>[order[i],'Thư gửi em',line]),
  ...photos.filter(([path])=>!recent.includes(path)).map(([path])=>[path,'Những ngày bên nhau',loveNotes[names.indexOf(path.split('/').pop())] ?? 'Anh vẫn muốn có thêm thật nhiều ngày như thế này bên em.']),
  ...recent.map((path,i)=>[path,'Đến hôm nay',[
    'Anh vẫn thích những lần mình mặc đồ đôi.',
    'Thích cả lúc hai đứa đứng sát vào nhau để vừa một khung hình.',
    'Và thích nhất là được ở bên em.'
  ][i]]),
  [38,'Tròn một năm','Năm sau, mình lại cùng xem những tấm hình này nhé!']
]

function Petals(){
  return <div className="petals" aria-hidden="true">
    {Array.from({length:24},(_,i)=><span key={i} style={{
      left:(i*37%100)+'%',animationDuration:(10+i%8)+'s',
      animationDelay:-(i*5.73%17)+'s',scale:.6+i%5*.16
    }}/>)}
  </div>
}

const heartRows = ['0111001110','1111111111','1111111111','0111111110','0011111100','0001111000','0001110000']
const slots = heartRows.join('').split('').flatMap((bit,i)=>bit==='1'?[i]:[])

function Finale({inline=false}){
  const stage = useRef(null)
  const [active,setActive] = useState(!inline)
  const [round,setRound] = useState(0)
  useEffect(()=>{
    if(!inline) return
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting) setActive(true)
      else setActive(false)
    },{threshold:.25})
    observer.observe(stage.current)
    return ()=>observer.disconnect()
  },[inline])
  return <div ref={stage} className="finale" id={inline?'finale':undefined}>
    {active && <div className="celebration" key={round}>
      <div className="heartWall" aria-label="Trái tim ghép từ ảnh của tụi mình">
        {chapters.map(([id],i)=>{
          const cell=slots[i%slots.length]
          const y=Math.floor(cell/10), x=cell%10+(y === 6 ? 0.5 : 0)
          return <div className="piece" key={id} style={{
            left:x*10+'%',top:y*100/7+'%', '--angle':(i%5-2)*2+'deg',
            '--dx':(4.5-x)*100+'%', '--dy':(3-y)*100+'%',
            '--wait':(i*17%46)*16+'ms'
          }}>
            <MemoryImage src={images[typeof id==='number'?pathFor(id):id]} alt=""/>
          </div>
        })}
      </div>
      <div className="wish">Anh yêu em <em>♥</em><span>Hôm nay, ngày mai và cả những năm sau nữa.</span><span className="promise">Viết tiếp câu chuyện tụi mình, em nhé!</span></div>
      {Array.from({length:6},(_,i)=><div aria-hidden="true" className="firework" key={i} style={{
        left:[12,87,24,78,9,91][i]+'%',top:[25,49,65,18,52,30][i]+'%',
        '--time':(.4+i*.62)+'s','--tone':['#ff608d','#749cf9','#ffb142'][i%3]
      }}>
        {Array.from({length:18},(_,j)=><span key={j} style={{rotate:j*20+'deg','--reach':(j%2?12:17)+'vmin'}}/>)}
      </div>)}
      {inline && <button className="launch" onClick={()=>setRound(r=>r+1)}>✧　Xem lại pháo hoa</button>}
    </div>}
  </div>
}
function Journey({music}){
  const [step,setStep] = useState(-1)
  const [paused,setPaused] = useState(false)
  const modal = useRef(null)
  const swipe = useRef(null)
  const [id,chapter,caption] = chapters[step] || []
  const url = images[typeof id==='number'?pathFor(id):id]
  const duration = caption ? Math.max(4400,2200+caption.length*57) : 2900
  const last = step===chapters.length
  useEffect(()=>{
    if(step<0 || paused || last) return
    const timer=setTimeout(()=>setStep(step+1),duration)
    return ()=>clearTimeout(timer)
  },[step,paused,last,duration])
  useEffect(()=>{
    const hide=()=>{if(document.hidden) setPaused(true)}
    document.addEventListener('visibilitychange',hide)
    return ()=>document.removeEventListener('visibilitychange',hide)
  },[])
  function start(){
    setPaused(false)
    setStep(0)
    modal.current.showModal()
  }
  return <>
    <button className="launch" onClick={start}>▶　Xem lại hành trình</button>
    <dialog className="journey" ref={modal} aria-label="Hành trình một năm"
      onTouchStart={event=>{
        swipe.current=event.touches.length===1 ? event.touches[0] : null
      }}
      onTouchEnd={event=>{
        const origin=swipe.current
        if(!origin) return
        const dx=event.changedTouches[0].clientX-origin.clientX
        const dy=event.changedTouches[0].clientY-origin.clientY
        if(Math.abs(dx)>Math.max(48,Math.abs(dy)*1.5)){
          setStep(Math.max(0,Math.min(chapters.length,step-Math.sign(dx))))
        }
      }} onClose={()=>setStep(-1)}
      onKeyDown={e=>{
        if(e.key==='ArrowLeft' && step>0) setStep(step-1)
        if(e.key==='ArrowRight' && !last) setStep(step+1)
      }}>
      {step>=0 && <>
        <nav><Music music={music}/><button aria-label="Đóng hành trình" onClick={()=>modal.current.close()}>×</button></nav>
        <Petals/>{last?<Finale/>:<div className="scene" key={step}>
          <div className="print"><MemoryImage src={url} alt={'Kỷ niệm '+(step+1)}/></div>
          <div className="story"><small>{chapter}</small><p>{caption || '♡'}</p></div>
        </div>}
        <div className="transport">
          <progress value={step+1} max={chapters.length+1}/>
          <button disabled={!step} onClick={()=>setStep(step-1)} aria-label="Trước">←</button>
          <button onClick={()=>last?start():setPaused(!paused)}>{last?'↻ Xem lại':paused?'▶ Tiếp tục':'Ⅱ Tạm dừng'}</button>
          <button disabled={last} onClick={()=>setStep(step+1)} aria-label="Sau">→</button>
          <span>{step+1} / {chapters.length+1}</span>
        </div>
      </>}
    </dialog>
  </>
}
function Album(){
  const viewer = useRef(null)
  const startX = useRef(null)
  const [index,setIndex] = useState(null)
  const [columns,setColumns] = useState(()=>window.innerWidth<=760?2:4)
  useEffect(()=>{
    const media = window.matchMedia('(max-width:760px)')
    const resize = ()=>setColumns(media.matches?2:4)
    media.addEventListener('change',resize)
    return ()=>media.removeEventListener('change',resize)
  },[])
  useEffect(()=>{
    const observer = new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting){
        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      }
    })
    document.querySelectorAll('.strand').forEach(el=>observer.observe(el))
    return ()=>observer.disconnect()
  },[columns])
  function openPhoto(i){
    setIndex(i)
    viewer.current.showModal()
  }
  function move(step){
    setIndex(i=>(i+step+photos.length)%photos.length)
  }
  if(!photos.length) return null
  return <div id="album">
    <small>♡ &nbsp; {photos.length} khoảnh khắc &nbsp; ♡</small>
    <h2>Album của <em>tụi mình</em></h2>
    <button className="surprise" onClick={()=>openPhoto(Math.floor(Math.random()*photos.length))}>
      ✧ &nbsp; Mở một kỷ niệm ngẫu nhiên
    </button>
    <div className="gallery">
      {Array.from({length:Math.ceil(photos.length/columns)},(_,row)=>{
        const offset = row*columns
        const group = photos.slice(offset,offset+columns)
        return <div className="strand" key={row}>
          <svg aria-hidden="true" viewBox="0 0 1000 100" preserveAspectRatio="none">
            <path d="M0 0 Q500 160 1000 0" stroke="#b88b80" strokeWidth="1.6" vectorEffect="non-scaling-stroke" fill="none"/>
          </svg>
          {Array.from({length:columns*3+1},(_,j)=>{
            const t=j/(columns*3)
            return <span className="bulb" key={j} style={{left:t*100+'%',top:320*t*(1-t)+'%',animationDelay:-j*.67+'s'}}/>
          })}
          {group.map(([path,url],j)=>{
            const i=offset+j
            const t=.5+(j-(group.length-1)/2)/columns
            return <button key={path} onClick={()=>openPhoto(i)} style={{
              left:t*100+'%',top:320*t*(1-t)+'%',
              '--tilt':[ -6,4,-3,6,4,-5,6,-4 ][i%8]+'deg','--delay':j*.1+'s'
            }}>
              <MemoryImage loading="lazy" decoding="async" src={url} alt={'Kỷ niệm '+(i+1)}/>
              <span aria-hidden="true">♥</span>
            </button>
          })}
        </div>
      })}
    </div>
    <dialog ref={viewer} aria-label="Xem ảnh" onClose={()=>setIndex(null)}
      onClick={e=>{if(e.target===viewer.current) viewer.current.close()}}
      onKeyDown={e=>{
        if(e.key==='ArrowLeft') move(-1)
        if(e.key==='ArrowRight') move(1)
      }}>
      {index!==null && <MemoryImage key={index} onTouchStart={e=>{startX.current=e.touches[0].clientX}} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-startX.current; if(Math.abs(dx)>50) move(dx<0?1:-1)}} src={photos[index][1]} alt={'Kỷ niệm '+(index+1)}/>}
      <div>
        <button aria-label="Ảnh trước" onClick={()=>move(-1)}>←</button>
        {index+1} / {photos.length}
        <button aria-label="Ảnh sau" onClick={()=>move(1)}>→</button>
        <button aria-label="Đóng" onClick={()=>viewer.current.close()}>×</button>
      </div>
    </dialog>
  </div>
}
function useMusic(){
  const player = useRef(null)
  const [playing,setPlaying] = useState(false)
  const [error,setError] = useState(false)
  useEffect(()=>{
    const audio = player.current
    audio.volume = .55
    const controller = new AbortController()
    const stop = ()=>controller.abort()
    const options = {signal:controller.signal, capture:true}
    function retry(event){
      if(event.target.closest?.('[data-music]') || event.repeat) return
      if(event.type==='keydown' && ['Shift','Alt','Control','Meta','Escape'].includes(event.key)) return
      if(!audio.paused) return
      audio.play().catch(()=>{})
    }
    audio.addEventListener('playing',stop,options)
    audio.addEventListener('pause',stop,options)
    for(const type of ['click','touchend','keydown']){
      document.addEventListener(type,retry,options)
    }
    audio.play().catch(()=>{})
    return stop
  },[])
  async function toggle(){
    const audio = player.current
    setError(false)
    if(!audio.paused) return audio.pause()
    audio.volume = .55
    try { await audio.play() } catch { setError(true) }
  }
  return {player,playing,error,toggle,setPlaying}
}
function Music({music}){
  const {playing,error,toggle}=music
  return <button data-music="" onClick={toggle} aria-pressed={playing} title="Ngoại Truyện · 502 Ocean">
    
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M9 5L21 2V16a3.6 3.1 0 1 1-2-2.8V7L11 9v10a3.6 3.1 0 1 1-2-2.8Z"/></svg>
    {error?'Thử lại':playing?'Tắt nhạc':'Bật nhạc'}
  </button>
}

export default function App(){
  const music=useMusic()
  const {player,setPlaying}=music
  useEffect(()=>{
    const observer = new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting){
        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      }
    },{rootMargin:'0px 0px -15%'})
    document.querySelectorAll('article').forEach(el=>observer.observe(el))
    return ()=>observer.disconnect()
  },[])
  return <main><Petals/>
    <header><svg width="38" height="32" viewBox="0 0 38 32" fill="#fff" stroke="#e87999" strokeWidth="1.6">
      <rect x="2" y="5" width="34" height="24" rx="4"/><path d="M3 7L19 20 35 7M3 27l12-10m20 10L23 17"/>
      <path fill="#fa87a4" d="M19 13C13 7 7 15 19 22C31 15 25 7 19 13"/></svg>Chuyện đôi mình</header>
    <audio ref={player} loop preload="auto" src={song} onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
    <Music music={music}/>
    <section id="top">
      <div className="decor" aria-hidden="true">{Array.from('♡✦♥✧♥✦♡✧♥✦♡✦', (s,i)=><i key={i} style={{left:[9,29,22,4,34,67,81,93,88,24,61,74][i]+'%',top:[19,25,85,62,73,19,13,46,78,14,80,85][i]+'%', animationDelay:-i*.7+'s'}}>{s}</i>)}</div>
      <Photo id={18} side="left"/>
      <div className="title">
        <small>Happy Anniversary</small>
        <h1>Một năm<br/><em>iu nhau</em></h1>
        <svg viewBox="0 0 300 32" width="65%" fill="none" stroke="#f792ae" strokeWidth="4" strokeLinecap="round"><path d="M4 23 Q120 -8 293 14 Q175 9 89 28"/></svg>
        <p>365 ngày có anh và em</p>
      </div>
      <Photo id={38} side="right"/>
      <div className="entry"><Journey music={music}/><a href="#letter">Đọc thư ↓</a></div>
    </section>
    <div id="letter">{lines.map((line,i)=><article key={i}>
      <Photo id={order[i%order.length]}/><div><b>♡</b>{line}</div>
    </article>)}</div>
    <Album/>
    <Finale inline/><footer><a href="#top">Về đầu trang ↑</a></footer>
  </main>
}














