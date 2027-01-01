const soundtrack=(()=>{
 const home=['tunetheme.flac','tunegot.mp3','lose.m4a']
 const drivers=[1,2,3,4,6,18,20,21]
 let homeAudio,held=false,current,route='',previous,queue=[]
 function fade(a,target){
  cancelAnimationFrame(a.ramp)
  const from=a.volume,start=performance.now()
  function frame(now){
   const f=Math.max(0,Math.min(1,(now-start)/1200))
   a.volume=from+(target-from)*f
   if(f<1)a.ramp=requestAnimationFrame(frame)
   else if(!target){a.pause();if(a!==homeAudio){a.removeAttribute('src');a.load()}}
  }
  a.ramp=requestAnimationFrame(frame)
 }
 function next(){
  if(!queue.length){
   queue=[...home]
   for(let i=2;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[queue[i],queue[j]]=[queue[j],queue[i]]
   }
   if(previous===queue[0])queue.push(queue.shift())
  }
  return previous=queue.shift()
 }
 function resume(){
  if(held||document.querySelector('#watcher').open)return
  const a=current
  if(a&&!a.ended)a.play().then(()=>{if(a===current)fade(a,.22)}).catch(()=>{})
 }
 function sync(){
  if(current)fade(current,0)
  current=null
  if(document.querySelector('#watcher').open)return
  const [page,id]=route.split('/')
  const src=route==='home'?(homeAudio?.src||next()):route==='teams/1'?'ferrari.m4a':page==='drivers'&&drivers.includes(+id)?'tune'+id+(id==='4'?'.mp3':'.m4a'):null
  if(!src)return
  const audio=current=(route==="home"&&homeAudio)||new Audio('Resources/Audio/'+src)
  if(route==="home")homeAudio=audio
  if(audio.paused)audio.volume=0
  audio.loop=route!=='home'
  audio.onended=()=>{if(audio===homeAudio)homeAudio=null;if(audio===current)sync()}
  resume()
 }
 document.addEventListener('click',()=>{if(current?.paused)resume()})
 document.addEventListener('keydown',()=>{if(current?.paused)resume()})
 return {hold(value){held=value;if(value){if(current)fade(current,0)}else resume()},sync,select(to){if(route!==to){route=to;sync()}}}
})()
