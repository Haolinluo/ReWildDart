const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
let en=true
const tr=(zh,eng)=>en?eng:zh
const evidence=[
['168.78 万平方公里 · 沙化土地','1.6878 million km² of sandy land','第六次全国荒漠化和沙化调查显示，截至 2019 年，中国沙化土地占国土面积的 17.58%。这一范围包含自然沙漠，补播只适用于其中有恢复需求、种源和土壤条件合适的地块。','The sixth national survey found sandy land covered 17.58% of China in 2019. This includes natural deserts. Only degraded sites with appropriate soils and native seed sources are candidates for reseeding.','国家林业和草原局 · 第六次调查','National Forestry and Grassland Administration','https://www.forestry.gov.cn/c/www/zxdt/32277.jhtml'],
['0.8–1.5 亩/日 · 人工撒播','0.8–1.5 mu per day by hand','2025 年正蓝旗治沙现场报道中，人工每日撒播 0.8–1.5 亩，无人机每日飞播 400–600 亩。飞播可以扩大覆盖范围，但裸露种子仍面临风移和失水。这组数据只衡量当地撒播作业量。','A 2025 report from Zhenglan Banner recorded 0.8–1.5 mu per day for manual broadcasting and 400–600 mu for drones. These local work rates measure area sown. Surface seeds remain vulnerable to wind and drying.','锡林郭勒盟林业和草原局 · 2025','Xilingol forestry and grassland authority · 2025','https://lcj.xlgl.gov.cn/lcj/lcdt/mnyw/2025042115530324183/index.html'],
['82.9 个百分点 · 播深的影响','82.9 percentage points · Sowing depth','在每 3 天供水 10 毫米的人工气候室试验中，白沙蒿覆沙 5 毫米时出苗率为 98.3%，覆沙 10 毫米时降至 15.4%。两者相差 82.9 个百分点。这一结果来自特定试验条件，归野种镖的田间表现仍待验证。','In a growth chamber supplied with 10 mm of water every three days, emergence of Artemisia sphaerocephala fell from 98.3% under 5 mm of sand to 15.4% under 10 mm. The 82.9 percentage point difference is specific to this experiment. Field performance of ReWildDart is still unknown.','Annals of Botany · 图 4B','Annals of Botany · Figure 4B','https://pmc.ncbi.nlm.nih.gov/articles/PMC4246910/']]
const mechanics=[
['三臂支撑与落地姿态','Stability and support','三条湿强纸支臂间隔 120°，展开半径设计为 28 毫米。格盒移开后，纸臂依靠弹性回展。重力通过质心，种托朝下还需要空气阻力提供恢复力矩。侧风、开臂不对称和碰撞都可能改变落姿。','Three wet-strength paper arms sit 120° apart with a target radius of 28 mm. They spring back when released. Gravity acts through the center of mass. A restoring aerodynamic moment is needed for seed-first flight. Crosswinds, uneven opening and impacts can upset orientation.'],
['湿敏木卷与反作用力','Wood coil and reaction force','木薄片各方向吸湿膨胀程度不同，卷曲结构随之转动、伸长。种托下移要求推力超过沙土阻力，同时镖体的自重和支臂锚固力要抵住同等大小的向上反力。支点不足时，镖体可能抬起或空转。所需推力须在不同土壤含水量下实测。','Wood veneer swells unevenly along and across the grain, causing the coil to rotate and extend. Thrust must exceed penetration resistance. Weight and anchorage must resist the equal upward reaction and counter-rotation. Without grip, the carrier can lift or spin. Required thrust needs soil tests at different moisture levels.'],
['纤维素种托与回干留种','Cellulose cup and retention','纤维素种托容纳一粒乡土种子。滑舌接头传递推力和扭矩。木卷干燥收缩时，接头的退出阻力应低于土壤对种托的抗拔力，避免将种子带回地表。试验将记录回干后仍处于目标深度的比例。','A cellulose cup holds one native seed. A sliding tab transmits thrust and torque. As the wood dries, the tab must withdraw with less force than the soil exerts to retain the cup. Trials will measure how often the seed remains at target depth after drying.'],
['材料选择与环境验证','Materials and environmental tests','候选纸臂厚 0.08 或 0.10 毫米。纸、木和纤维素可减少一次性金属弹簧与塑料套件的使用，格盒随无人机回收。实际降解周期、湿强剂与胶黏剂的残留、种子活力及土壤影响均需检测。存在持续残留或种子损伤时停止该方案。','Candidates include 0.08 and 0.10 mm paper. Paper, wood and cellulose reduce the need for disposable springs and plastic sleeves. The cassette stays onboard. Test breakdown time, wet-strength agents, adhesives, seed viability and soil effects. Persistent residues or seed damage would stop the trial.']]
const chapters=[[0,'分格装载','Storage'],[5.2,'独立释放','Release'],[9.8,'三臂回展','Unfolding'],[17.5,'接地缓冲','Landing'],[23.2,'吸湿浅埋','Wetting'],[32.4,'回干留种','Drying']]
const elems=$$('[data-en]')
function populate(){
 document.documentElement.lang=en?'en':'zh-CN'
 document.title=tr('归野种镖 ReWildDart · 沙地生态修复','ReWildDart · Restoring sandy grassland')
 elems.forEach(el=>el.innerHTML=en?el.dataset.en:el.dataset.zh)
 $('#lang span').textContent=tr('EN','中文')
 $('#evidence').innerHTML=evidence.map(r=>'<details><summary>'+tr(r[0],r[1])+'</summary><p>'+tr(r[2],r[3])+'</p><a target="_blank" rel="noopener" href="'+r[6]+'">'+tr(r[4],r[5])+'</a></details>').join('')
 $('#mechanism').innerHTML=mechanics.map((r,i)=>'<details '+(i===0?'open':'')+'><summary>'+tr(r[0],r[1])+'</summary><p>'+tr(r[2],r[3])+'</p></details>').join('')
 $$('#mechanism details').forEach((el,i)=>el.addEventListener('toggle',()=>{
 if(!el.open)return
 $$('#mechanism details').forEach(d=>{if(el!==d)d.open=false})
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('#'+['arms','spiral','cup','model'][i]).animate([{filter:'brightness(1.7)'},{filter:'brightness(1)'}],{duration:900})
 }))
 $('#chapters').innerHTML=chapters.map(([t,c,e])=>'<button><small>00:'+String(Math.floor(t)).padStart(2,'0')+'</small>'+tr(c,e)+'</button>').join('')
 $$('#chapters button').forEach((el,i)=>el.onclick=()=>{send('jump',chapters[i][0]);$('#stage').scrollIntoView({block:'center'})})
}
populate()
function showData(i){
 $$('#evidence details').forEach((el,j)=>el.open=i===j)
 $('#data').showModal();$('#data').scrollTop=0
}
$('#sources').onclick=()=>showData(0)
$$('[data-source]').forEach(b=>b.onclick=()=>showData(+b.dataset.source))
$('#data').onclick=e=>{let r=e.currentTarget.getBoundingClientRect();if(e.target===e.currentTarget&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))e.currentTarget.close()}
const menu=$('#menu'),head=$('header'),links=$$('nav a')
function closeNav(){head.classList.remove('open');menu.setAttribute('aria-expanded',false)}
menu.onclick=()=>menu.setAttribute('aria-expanded',head.classList.toggle('open'))
$$('header a').forEach(el=>el.onclick=closeNav)
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()})
function nav(){
 head.classList.toggle('solid',scrollY>25)
 let key=0
 $$('main>section').forEach((el,i)=>{if(el.getBoundingClientRect().top<innerHeight*.36)key=i})
 links.forEach((el,i)=>{el.classList.toggle('active',i===key);if(i===key)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')})
}
addEventListener('scroll',nav,{passive:true});addEventListener('resize',nav);nav()
const divider=$('#divider'),home=$('#home')
function split(x){
 x=Math.max(0,Math.min(100,x))
 home.style.setProperty('--split',x+'%')
 divider.setAttribute('aria-valuenow',Math.round(x))
}
divider.onpointerdown=e=>{divider.setPointerCapture(e.pointerId);home.classList.add('drag')}
divider.onlostpointercapture=()=>home.classList.remove('drag')
divider.onpointermove=e=>{if(divider.hasPointerCapture(e.pointerId))split(100*e.clientX/home.clientWidth)}
divider.ondblclick=()=>split(50)
divider.onkeydown=e=>{let n=+divider.getAttribute('aria-valuenow'),k={Home:0,End:100,ArrowLeft:n-5,ArrowRight:n+5}[e.key];if(k!==undefined){split(k);e.preventDefault()}}
let loaded=false,visible=false,pending=null
const movie=$('iframe')
function send(action,val){
 if(action==='jump')pending=val
 if(loaded){movie.contentWindow.postMessage({action,val},'*');if(action==='jump')pending=null}
}
function loadFilm(){loaded=false;movie.src='film.html?lang='+tr('zh','en')}
addEventListener('message',e=>{
 if(e.source!==movie.contentWindow||e.data!=='rdReady')return
 loaded=true;send('visible',visible)
 if(pending!==null)send('jump',pending)
})
new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!movie.hasAttribute('src'))loadFilm()},{rootMargin:'350px'}).observe(movie)
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;send('visible',visible)},{threshold:.1}).observe(movie)
$('.watch').onclick=()=>{if(!movie.hasAttribute('src'))loadFilm();send('jump',0)}
$('#lang').onclick=()=>{let el=document.elementFromPoint(innerWidth/2,innerHeight*.36)?.closest('section,#spec,#evidenceBlock,.sdgs,#metrics,#stage,.trial');let y=el?.getBoundingClientRect().top;en=!en;populate();if(movie.hasAttribute('src'))loadFilm();if(el&&el!==home)scrollBy({top:el.getBoundingClientRect().top-y,behavior:'instant'});nav()}
function coil(){
 let n=+$('#wet').value/100,w=62*n
 $('#linkage').setAttribute('d','M326 350h-23L268 '+(295+w));$('#cup').setAttribute('transform','translate(0 '+w+')')
 let paths=''
 for(let i=0;i<6;i++){
 let y=132+i*(20+w/6),f=y+20+w/6
 paths+='<path d="M239 '+y+' Q273 '+(y-13)+' 281 '+(y+3)+'" fill="none" stroke="#935728" stroke-width="13"/><path d="M281 '+(y+2)+' C288 '+(y+15)+' 235 '+(f-13)+' 239 '+f+'" fill="none" stroke="url(#wood)" stroke-width="14"/>'
 }
 $('#spiral').innerHTML=paths
}
$('#wet').oninput=coil;coil()

const loadEstimate=()=>{
 const a=Number($('#release').value),b=Number($('#opening').value)
 $('#count').textContent=Math.round(1600*a*b/10000).toLocaleString('en-US')
 $('#rt').value=a+'%';$('#ot').value=b+'%'
 $('#matrix').style.width=a*b/100+'%'
}
$('#release').oninput=$('#opening').oninput=loadEstimate
$('#resetLoad').onclick=()=>{$('#release').value=95;$('#opening').value=90;loadEstimate()}
loadEstimate()
