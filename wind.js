(()=>{
const canvas=$('#breeze'),g=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
let w,h,px=-500,py=-500,live=true,last=0,audio,volume
function fit(){w=home.clientWidth;h=home.clientHeight;let r=Math.min(devicePixelRatio,2);canvas.width=r*w;canvas.height=r*h;g.setTransform(r,0,0,r,0,0)}
fit();addEventListener('resize',fit)
const wind=Array.from({length:28},(_,i)=>({x:Math.random(),y:Math.random()*.67+.1,z:i<4?.45+Math.random()*.52:0,r:Math.random()*10}))
function seed(x,y,sz,a){
 g.save();g.translate(x,y);g.scale(sz,sz);g.rotate(a);g.strokeStyle='#fff5d0d9';g.lineWidth=.85;g.beginPath();g.moveTo(0,5);g.quadraticCurveTo(0,-4,-3,-10);g.stroke()
 for(let i=-7;i<=7;i++){g.beginPath();g.lineWidth=.54;g.moveTo(-3,-9);g.quadraticCurveTo(-4+i,-12,-4+i*1.9,-21+i*i*.2);g.stroke()}
 g.fillStyle='#ffe2a9';g.beginPath();g.ellipse(0,7,1.6,5,-.06,0,7);g.fill();g.restore()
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
