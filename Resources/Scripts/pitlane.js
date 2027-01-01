function startSlides(root,still){
 const layer=document.createElement('div')
 layer.id='trackCanvas'
 layer.setAttribute('aria-hidden','true')
 root.prepend(layer)
 let bag=[],previous=-1,timer,done=false
 async function slide(){
  if(done)return
  if(!bag.length){
   bag=Array.from({length:11},(_,i)=>i)
   for(let i=10;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[bag[i],bag[j]]=[bag[j],bag[i]]
   }
   if(bag[10]===previous)bag.unshift(bag.pop())
  }
  previous=bag.pop()
  const photo=new Image()
  photo.alt=''
  photo.src='Resources/Images/pass'+previous+'.webp'
  try{await photo.decode()}catch{timer=setTimeout(slide,700);return}
  if(done)return
  const last=layer.lastChild
  layer.append(photo)
  if(last)photo.animate([{opacity:0},{opacity:1}],{duration:1350,easing:'ease-in-out'}).onfinish=()=>last.remove()
  if(!still){
   photo.animate([{transform:'scale(1.055) translateX(-2%)'},{transform:'scale(1.13) translateX(2%)'}],{duration:6500,fill:'forwards'})
   timer=setTimeout(slide,4500)
  }
 }
 slide()
 return ()=>{done=true;clearTimeout(timer);layer.remove()}
}
function photoCycle(count){
 let pool=[],last=-1
 return function(){
  if(!pool.length)pool=Array.from({length:count},(_,i)=>i)
  let i=Math.floor(Math.random()*pool.length)
  while(count>1&&pool[i]===last)i=Math.floor(Math.random()*pool.length)
  last=pool.splice(i,1)[0]
  return last
 }
}
