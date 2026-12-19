(()=>{
const canvas=$('#breeze'),g=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
let w,h,px=-500,py=-500,live=true,last=0,drops=[],audio,volume
function fit(){w=home.clientWidth;h=home.clientHeight;let r=Math.min(devicePixelRatio,2);canvas.width=r*w;canvas.height=r*h;g.setTransform(r,0,0,r,0,0)}
fit();addEventListener('resize',fit)
const wind=Array.from({length:28},(_,i)=>({x:Math.random(),y:Math.random()*.67+.1,z:i<4?.45+Math.random()*.52:0,r:Math.random()*10}))
function seed(x,y,sz,a){
 g.save();g.translate(x,y);g.scale(sz,sz);g.rotate(a);g.strokeStyle='#fff5d0d9';g.lineWidth=.85;g.beginPath();g.moveTo(0,5);g.quadraticCurveTo(0,-4,-3,-10);g.stroke()
 for(let i=-7;i<=7;i++){g.beginPath();g.lineWidth=.54;g.moveTo(-3,-9);g.quadraticCurveTo(-4+i,-12,-4+i*1.9,-21+i*i*.2);g.stroke()}
 g.fillStyle='#ffe2a9';g.beginPath();g.ellipse(0,7,1.6,5,-.06,0,7);g.fill();g.restore()
}
function plant(x,y){
 drops.push({x:x/w,y:y/h,t:performance.now(),scale:.68+Math.random()*.5})
 if(drops.length>14)drops.shift()
}
home.onclick=e=>{
 if(e.target.closest('a,button,.landLabels,.slider'))return
 const r=home.getBoundingClientRect()
 plant(e.clientX,Math.max(h*.57,Math.min(h*.769,e.clientY-r.top)))
}
$('#plant').onclick=()=>{let x=(.59+Math.random()*.28)*w;plant(x,h*(.69+.12*Math.random()))}
function leaf(dir,dy,scale){
 g.save();g.translate(0,dy);g.scale(dir*scale,scale)
 let bg=g.createLinearGradient(1,0,30,-20);bg.addColorStop(0,'#4e7523');bg.addColorStop(.55,'#97bf3e');bg.addColorStop(1,'#edff8e')
 g.fillStyle=bg;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(4,-21,33,-19);g.quadraticCurveTo(22,2,0,0);g.fill();g.strokeStyle='#dfff80';g.lineWidth=.8;g.beginPath();g.moveTo(0,0);g.lineTo(31,-18);g.stroke();g.restore()
}
function bloom(d,t){
 const x=d.x*w,y=d.y*h,elapsed=reduce.matches?3:(t-d.t)/1000
 const fade=Math.min(1,(12-(t-d.t)/1000)*.7)
 if(fade<0)return
 g.save();g.globalAlpha=fade;g.translate(x,y);g.scale(d.scale,d.scale)
 if(elapsed<.95){
 const u=Math.min(1,elapsed/.65)
 g.translate(40*(1-u),-y*.82*(1-u*u)-Math.max(0,Math.sin((elapsed-.65)*21))*10*(u===1));g.rotate(.13*Math.sin(elapsed*8))
 g.fillStyle='#9a5d23';g.fillRect(-2,-26,4,24);g.fillStyle='#ffedaa';g.beginPath();g.ellipse(0,-6,4,7,0,0,7);g.fill()
 for(let i=0;i<6;i++){g.fillRect(-2,-13-i*2.3,4,1)}
 leaf(-1,-24,.64);leaf(1,-24,.64);g.restore();return
 }
 let p=Math.min(1,(elapsed-.95)*.62);p=1-(1-p)**3
 g.fillStyle='#3127106b';g.beginPath();g.ellipse(0,0,22*p,3*p,-.08,0,7);g.fill()
 g.rotate(.065*Math.sin(t*.002+d.x*21));g.scale(p,p)
 g.strokeStyle='#98bb43';g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-2,-19,1,-49);g.stroke()
 leaf(-1,-16,1);leaf(1,-29,.98);leaf(-1,-42,.7);leaf(1,-48,.42)
 if(p<.99){g.strokeStyle='rgba(240,255,190,'+(1-p)+')';g.beginPath();g.ellipse(0,0,p*65,p*19,0,0,7);g.stroke()}
 g.restore()
}
function frame(t){
 requestAnimationFrame(frame)
 if(!live||t-last<30)return
 let dt=Math.min((t-last)*.001,.06);last=t
 g.clearRect(0,0,w,h)
 if(!reduce.matches)for(let k of wind){
 k.x+=dt*(8+k.z*16)/w
 if(k.x>1.06)k.x=-.06
 let x=k.x*w,y=k.y*h+Math.sin(t*.00065+k.r)*19
 let angle=Math.atan2(y-py,x-px),near=Math.max(0,1-Math.hypot(x-px,y-py)/150)
 x+=32*near*Math.cos(angle);y+=32*near*Math.sin(angle)
 g.globalAlpha=(.46+.28*Math.sin(k.r+t*.001))*(w<700?.65:1)
 if(k.z)seed(x,y,k.z,.65+Math.sin(k.r+t*.001)*.6)
 else {g.fillStyle='#ffedaf';g.beginPath();g.arc(x,y,.6+k.r*.095,0,7);g.fill()}
 }
 g.globalAlpha=1
 drops=drops.filter(d=>t-d.t<12000);for(let d of drops)bloom(d,t)
}
home.onpointermove=e=>{px=e.clientX;py=e.clientY-home.getBoundingClientRect().top}
new IntersectionObserver(e=>live=e[0].isIntersecting).observe(home)
requestAnimationFrame(frame)
const sound=$('#audio')
sound.onclick=async()=>{
 if(!audio){
 audio=new (window.AudioContext||window.webkitAudioContext)()
 volume=audio.createGain();volume.gain.value=0;volume.connect(audio.destination)
 let buf=audio.createBuffer(1,audio.sampleRate*8,audio.sampleRate),samples=buf.getChannelData(0)
 for(let n=0;n<samples.length;n++)samples[n]=Math.random()*2-1
 for(let i of [0,1]){
 let noise=audio.createBufferSource(),f=audio.createBiquadFilter(),swell=audio.createOscillator(),amp=audio.createGain(),v=audio.createGain()
 noise.buffer=buf;noise.loop=true;noise.playbackRate.value=i?.76:1;f.type=i?'bandpass':'lowpass';f.frequency.value=i?1900:370;f.Q.value=.52;swell.frequency.value=i?.142:.078;amp.gain.value=i?530:160;v.gain.value=i?.14:.94
 swell.connect(amp).connect(f.frequency);noise.connect(f).connect(v).connect(volume);swell.start();noise.start()
 }
 }
 await audio.resume()
 let on=sound.getAttribute('aria-pressed')==='false';sound.setAttribute('aria-pressed',on);volume.gain.setTargetAtTime(on?.44:0,audio.currentTime,.2)
}
document.addEventListener('visibilitychange',()=>{if(audio)volume.gain.setTargetAtTime(!document.hidden&&sound.getAttribute('aria-pressed')==='true'?.44:0,audio.currentTime,.1)})
})()
