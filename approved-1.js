window.mountApproved=function(el){
 if(!el||!el.isConnected)return
 const style=document.createElement('style')
 style.textContent=`
html body *{font-style:normal!important}
#reel{display:block!important;padding:0!important;--ink:#181821;--light:#edc59a;--pos:0;--mid:0;--end:0;background:var(--ink);color:white;position:relative;isolation:isolate;text-align:left;width:100%;max-width:none}
#reel .track{height:225svh}
#reel .stage{position:sticky;top:0;min-height:100svh;display:flex;align-items:center;padding:6rem 7vw;overflow:clip;isolation:isolate}
#reel .film,#reel .still,#reel .film:after{position:absolute;inset:0}
#reel .film{z-index:-1;overflow:hidden}
#reel .still{background:center 45%/cover url(/images/story-4k.webp);transform:scale(calc(1 + .14 * var(--pos)))}
#reel .still:nth-child(2){background-image:url(/images/glass-rain.webp);opacity:var(--mid);--step:var(--mid);transform:scale(calc(1.16 - .15 * var(--pos)))}
#reel .still:nth-child(3){background-image:url(/images/glass-room.webp);opacity:var(--end);--step:var(--end)}
#reel.circle .still:not(:first-child){clip-path:circle(calc(var(--step)*125%) at 68% 42%)}
#reel.split .still:not(:first-child){clip-path:inset(0 calc(50% - var(--step)*50%))}
#reel.page .still:not(:first-child){clip-path:polygon(calc(108% - 118% * var(--step)) 0,100% 0,100% 100%,calc(118% - 118% * var(--step)) 100%)}
#reel.rise .still:not(:first-child){clip-path:inset(calc(100% - var(--step)*100%) 0 0)}
#reel .film:after{content:"";background:linear-gradient(90deg,#050912ee,#070912a8 42%,transparent 84%),linear-gradient(0deg,#0609109c,transparent 55%)}
#reel .caption{width:min(54vw,900px);transform:translateY(calc(-3svh * var(--pos)))}
#reel .kicker{display:flex;align-items:center;gap:14px;color:var(--light);font-size:12px;letter-spacing:.15em;font-weight:750;line-height:1.55}
#reel .kicker:before{content:"";width:42px;height:2px;background:currentColor;flex:none}
#reel h1,#reel h2{color:white;letter-spacing:-.048em;line-height:1.06;font-weight:750;max-width:none;text-wrap:balance;margin:22px 0;font-size:clamp(44px,min(5.6vw,9svh),110px)}
#reel p{font-size:clamp(16px,1.3vw,21px);line-height:1.6;color:#fffcf6;max-width:49ch;margin:0 0 28px}
#reel .actions,#reel .routes{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:0}
#reel a{color:white;font-size:15px;font-weight:700;line-height:1.35;text-decoration:none}
#reel .actions a,#reel .routes a{display:inline-flex;align-items:center;gap:8px;padding:14px 21px;border-radius:32px;border:1px solid #ffffff80;background:#0003;transition:background .3s,color .3s}
#reel .actions a:first-child,#reel .actions a:hover,#reel .routes a:hover{background:var(--light);color:var(--ink);border-color:transparent}
#reel .actions a:first-child:hover{background:white}
#reel .meter{position:absolute;bottom:6%;left:7%;height:3px;width:clamp(145px,19vw,350px);background:#fff5}
#reel .meter div{height:100%;width:33.333%;background:var(--light);transform:translateX(calc(var(--pos)*200%))}
#reel .epilogue{display:grid;grid-template-columns:48% 1fr;align-items:center;gap:6vw;padding:8vw 7vw}
#reel .cutaway{background:center/cover url(/images/depth.webp);height:clamp(400px,44vw,720px);border-radius:3px}
#reel.circle .cutaway{border-radius:50% 50% 4% 4%}
#reel .notes{display:flex;flex-direction:column;gap:36px}
#reel h2{font-size:clamp(32px,3.8vw,72px);margin-top:0}
#reel .prompt a{color:var(--light);border-bottom:1px solid;padding-bottom:4px}
#reel .routes a{padding:10px 15px;font-size:14px}
@media(max-width:800px){
#reel .stage{align-items:flex-end;padding:32svh 6vw 10svh}
#reel .caption{width:100%;transform:none}
#reel .film:after{background:linear-gradient(0deg,#040810fa,#050911cb 40%,transparent 93%)}
#reel .still{background-position:62% 35%}
#reel h1{font-size:clamp(32px,9vw,54px);margin:14px 0}
#reel .kicker{font-size:10px}
#reel p{font-size:15px;line-height:1.5;margin-bottom:20px}
#reel .actions a{padding:12px 14px;font-size:13px}
#reel .epilogue{grid-template-columns:1fr;padding:12vw 6vw;gap:9vw}
#reel .cutaway{height:65vw}
#reel .meter{bottom:5%}
}
@media(prefers-reduced-motion:no-preference){
@supports(animation-timeline:view()){
@keyframes focusFrame{from{clip-path:inset(12% 9%);translate:0 32px}to{clip-path:inset(0);translate:0 0}}
#reel .cutaway,body section img:not(header img),body article img{animation:focusFrame linear both;animation-timeline:view();animation-range:entry 0% entry 90%}
}}
@media(prefers-reduced-motion:reduce),(max-height:620px){
#reel .track{height:auto}
#reel .stage{position:relative}
#reel .meter,#reel .still:not(:first-child){display:none}
#reel .still,#reel .caption{transform:none}
}

@media(max-width:800px){#reel .still:first-child{background-position:62% 35%}}`
 document.head.append(style)
 if(el.id==='scene'){
 const words=el.querySelector('.words'),links=el.querySelector('.links'),turn=el.querySelector('.turn')
 if(!words||!links||!turn)return
 const order=links.compareDocumentPosition(turn)&4?[links,turn]:[turn,links]
 el.id='reel';el.className='page'
 words.className='caption';words.querySelector('.tag').className='kicker'
 links.className='routes';turn.className='prompt'
 el.innerHTML='<div class="track"><div class="stage"><div class="film" aria-hidden="true"><div class="still"></div><div class="still"></div><div class="still"></div></div><div class="meter" aria-hidden="true"><div></div></div></div></div><div class="epilogue"><div class="cutaway" aria-hidden="true"></div><div class="notes"></div></div>'
 el.querySelector('.stage').append(words)
 el.querySelector('.notes').append(...order)
 }
 const track=el?.querySelector('.track')
  const stage=el?.querySelector('.stage')
  if(!el||!track||!stage)return
  let frame=0
  const render=()=>{
   frame=0
   const progress=Math.min(1,Math.max(0,-track.getBoundingClientRect().top/Math.max(1,track.offsetHeight-stage.offsetHeight)))
   const ramp=(start)=>Math.min(1,Math.max(0,(progress-start)*3.6))
   el.style.setProperty('--pos',String(progress))
   el.style.setProperty('--mid',String(ramp(.09)))
   el.style.setProperty('--end',String(ramp(.57)))
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(render)}
  render()
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule)
  return ()=>{style.remove();cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule)}

}