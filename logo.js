(function(){
var slots=[].slice.call(document.querySelectorAll('.logo-digit'));
if(slots.length!==4||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var F=[['Space Grotesk','Space+Grotesk:wght@500','1'],['DM Serif Display','DM+Serif+Display','5'],['Syne','Syne:wght@500','0'],['Unbounded','Unbounded:wght@500','9']];
F.forEach(function(f){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+f[1]+'&text='+f[2]+'&display=swap';document.head.appendChild(l)});
var wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
async function swap(i){
  var f=F[i],slot=slots[i],ok=false;
  try{ok=await Promise.race([document.fonts.load('500 32px "'+f[0]+'"',f[2]).then(function(x){return x.length>0}),wait(2500).then(function(){return false})])}catch(e){}
  if(!ok)return;
  var old=slot.querySelector('span:last-child'),n=document.createElement('span');
  n.textContent=f[2];n.style.fontFamily='"'+f[0]+'",sans-serif';n.style.fontWeight='500';n.style.opacity='0';slot.appendChild(n);
  n.style.transform='scale('+Math.min(1,slot.clientWidth/Math.max(n.getBoundingClientRect().width,1))+')';
  var a=n.animate([{opacity:0,filter:'blur(2px)'},{opacity:1,filter:'blur(0)'}],{duration:650,fill:'forwards'});
  if(old)old.animate([{opacity:1},{opacity:0}],{duration:480,fill:'forwards'});
  try{await a.finished}catch(e){}
  n.style.opacity='1';a.cancel();if(old)old.remove();
}
async function run(){await wait(1200);for(var i=0;i<4;i++){if(document.hidden)return;await swap(i);await wait(900)}}
run();
})();