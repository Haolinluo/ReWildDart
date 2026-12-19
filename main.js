const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
let en=new URLSearchParams(location.search).get('lang')!=='zh'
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
 $$('[data-goal]').forEach(icon=>{
  icon.src='goal'+icon.dataset.goal+'-'+tr('zh-hans','en')+'.svg'
  icon.alt=tr(icon.dataset.altZh,icon.dataset.altEn)
 })
 $('#teamView').setAttribute('aria-label',tr('放大查看归野种镖团队合影','Enlarge the ReWildDart team photograph'))
 $('#teamView img').alt=tr('归野种镖五位团队成员合影','The five members of ReWildDart')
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
const movie=$('#stage iframe')
function send(action,val){
 if(action==='jump')pending=val
 if(loaded){movie.contentWindow.postMessage({action,val},'*');if(action==='jump')pending=null}
}
function loadFilm(){loaded=false;movie.src='film.html?lang='+tr('zh','en')+'&v=7'}
addEventListener('message',e=>{
 if(e.source!==movie.contentWindow||e.data!=='rdReady')return
 loaded=true;send('visible',visible)
 if(pending!==null)send('jump',pending)
})
new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!movie.hasAttribute('src'))loadFilm()},{rootMargin:'350px'}).observe(movie)
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;send('visible',visible)},{threshold:.1}).observe(movie)
$('.watch').onclick=()=>{if(!movie.hasAttribute('src'))loadFilm();send('jump',0)}
$('#lang').onclick=()=>{let el=document.elementFromPoint(innerWidth/2,innerHeight*.36)?.closest('.transect,.anatomy,.fieldGuide,.decision,.gates,section,#spec,#evidenceBlock,#sdgs,#metrics,#stage,.trial');let y=el?.getBoundingClientRect().top;en=!en;const url=new URL(location.href);if(en)url.searchParams.delete('lang');else url.searchParams.set('lang','zh');if(location.protocol!=='file:')history.replaceState(null,'',url);populate();refreshGuide();if(movie.hasAttribute('src'))loadFilm();if(el&&el!==home)scrollBy({top:el.getBoundingClientRect().top-y,behavior:'instant'});nav()}
let anchored=true
$$('[data-hold]').forEach(btn=>btn.onclick=()=>{
 anchored=btn.dataset.hold==='1'
 $$('[data-hold]').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)))
 coil()
})
function coil(){
 let n=+$('#wet').value/100,w=62*n,up=anchored?0:w
 $('#forceNote').textContent=!n?tr('干燥时木卷保持收拢，等待有效降水。','The dry coil stays closed until it takes up moisture.'):anchored?tr('支臂固定时，木卷的伸长可推动种托下移。实际深度仍取决于土壤阻力。','With a foothold the coil can push the cup down. Soil resistance determines the actual depth.'):tr('支臂打滑时，反力可能抬起镖体，种子仍留在地表。','If the arms slip, the reaction force may lift the dart and leave the seed exposed.')
 for(const id of ['arms','spiral'])$('#'+id).setAttribute('transform','translate(0 '+(-up)+')')
 $('#forces').style.opacity=n?1:0
 w-=up
 $('#linkage').setAttribute('d','M326 350h-23L268 '+(295+w));$('#cup').setAttribute('transform','translate(0 '+w+')')
 let paths=''
 for(let i=0;i<6;i++){
 let y=132+i*(20+(w+up)/6),f=y+20+(w+up)/6
 paths+='<path d="M239 '+y+' Q273 '+(y-13)+' 281 '+(y+3)+'" fill="none" stroke="#935728" stroke-width="13"/><path d="M281 '+(y+2)+' C288 '+(y+15)+' 235 '+(f-13)+' 239 '+f+'" fill="none" stroke="url(#wood)" stroke-width="14"/>'
 }
 $('#spiral').innerHTML=paths
}
$('#wet').oninput=coil;coil()

const loadEstimate=()=>{
 const a=Number($('#release').value),b=Number($('#opening').value)
 $('#count').textContent=Math.round(1600*a*b/10000).toLocaleString('en-US')
 $('#opened').textContent=$('#count').textContent
 $('#rt').value=a+'%';$('#ot').value=b+'%'
 $('#matrix').style.width=a*b/100+'%'
}
$('#release').oninput=$('#opening').oninput=loadEstimate
$('#resetLoad').onclick=()=>{$('#release').value=95;$('#opening').value=90;loadEstimate()}
loadEstimate()

const premium=$('#premium')
function estimateCost(){
 const rate=Number(premium.value)
 $('#delta').textContent=(rate>0?'+':'')+rate+'%'
 $('#multiple').textContent=((100+rate)/80).toFixed(2)+'×'
}
premium.oninput=estimateCost
estimateCost()
const teamZoom=$('#teamZoom')
$('#teamView').onclick=()=>{
 $('#teamZoom img').src=$('#teamView img').src
 teamZoom.showModal()
}
teamZoom.onclick=e=>{if(e.target===teamZoom)teamZoom.close()}

const components=[["The complete dart","整枚种镖","Open in flight, bury when wet","空中展臂，遇水浅埋","An onboard tray holds each dart folded. Once released, three dry paper arms spring open. After landing, the wood coil needs moisture and a firm foothold to drive the seed cup into loose sand.","格盒在机内收拢三条纸臂。离开格盒后，纸臂靠自身弹性展开。着地后，木卷吸湿伸长，借助支臂的支撑将种托送进松沙。","1 seed per dart","每枚搭载 1 粒种子","White sand sagebrush (Artemisia sphaerocephala) is the first proposed test species. Each new species needs its own burial depth trial.","首轮拟选用白沙蒿。更换植物种类时，需要重新试验适宜覆沙厚度。"],["Reusable cassette","周转格盒","How do the arms avoid tangling?","三臂怎样避免缠绕？","A two-piece cell isolates the arms of each dart. The feeder moves one cell away from its neighbors before separating the two halves. The halves stay on the drone for reuse.","每枚种镖单独装进一对半槽。排播器先移出一个格位，再将两半槽打开。相邻格位保持闭合，空槽随无人机回收周转。","32 × 20 × 20 mm","32 × 20 × 20 毫米","The release station needs a clear opening 60 mm across. Bench tests will count jams, double feeds and seeds lost during release.","排播工位须预留直径 60 毫米的舒展空间。台架试验将记录卡料、连投和掉种。"],["Spring-back arms","回弹支臂","A wide stance from a small cell","小格位里收起三条长臂","A single piece of wet-strength kraft paper forms three arms spaced 120° apart. Rounded bends help them reopen in flight. Drag on the open arms can help turn the seed end down, though wind and uneven opening can tip it sideways.","湿强牛皮纸一体模切，三臂间隔 120°。臂根采用圆弯，释放时靠弹性回展。空气阻力有助于种托朝下，但侧风和回展不均仍可能导致侧落。","28 mm open radius","展开半径 28 毫米","Each 4 mm wide arm must recover to at least 25.2 mm within one second and hold that reach at 60 seconds in the proposed test.","纸臂宽 4 毫米。拟要求每条支臂在 1 秒内恢复至至少 25.2 毫米，第 60 秒复测时仍达到该半径。"],["Moisture-driven coil","湿敏木卷","What pushes the cup down?","种托靠什么向下移动？","Wood expands unevenly across and along its grain when wet. The coiled veneer can turn and lengthen. If an arm catches on stubble or a shallow hollow, the reaction force can pass into the ground instead of lifting the dart.","木薄片沿纹和横纹吸湿膨胀量不同，卷曲的薄片因此转动并伸长。支臂若抵住残茬或浅凹处的边缘，地面就能承受一部分反力，减轻镖体被顶起的风险。","3–7 mm target cover","目标覆沙 3～7 毫米","The drive needs water. On dry or hard ground the cup may stay exposed. Thrust, anchorage and burial time still need measurement.","木卷需要有效湿润才能工作。地面干硬或缺少支撑，种托可能留在地表。推力、锚固力及入土时间仍需实测。"],["Seed cup and sliding tab","种托与滑舌","What keeps the seed in place?","回干时如何防止种子被拔出？","A cellulose cup protects the seed. A sliding tab transmits thrust and torque as the coil extends. When the coil dries and contracts, the tab is designed to withdraw while the cup stays in the sand.","纤维素种托容纳种子。木卷伸长时，滑舌将推力和扭矩传给种托。木卷失水回缩时，滑舌应当脱开，让种托留在沙中。","Retention after drying","回干后仍需留种","Sand must grip the cup more strongly than the tab grips the socket. Testers will measure the sand above the seed itself and count exposed or extracted cups as failures.","种托的抗拔力必须大于滑舌退出阻力。试验要量取种子上方的实际覆沙厚度，种托裸露或被回拔均计为失败。"]]
const fields=[["Patchy sandy grassland","沙化草地裸斑","Candidate for a trial","适合开展对照试验","Look for loose topsoil, local native seed, a wetting window and small obstacles such as stubble that can support the arms. Map only the patches that are failing to recover.","优先选择表层疏松、有乡土种源、存在降雨窗口的零散裸斑。残茬等微小支点有助于支臂固定。先划定自然恢复困难的裸斑，再局部补播。"],["Burned ground","火后裸地","Survey natural recovery first","先评估自然更新","Check whether native seedlings are returning and whether rainfall can wet the surface. Consider a small trial only where cover is inadequate, the soil is loose and the arms can find support.","先检查乡土幼苗是否自然恢复、地表能否被降雨湿润。只有植被恢复不足、表土疏松且有支点的局部裸斑，才考虑小区试验。"],["Hard ground or shifting dunes","硬实地面或流动沙丘","Exclude from initial deployment","首轮试验排除","Compacted soil can resist the cup. Moving dunes can remove support or bury the seed too deeply. Where equipment can enter, compare ground drilling. For mobile sand, assess stabilization needs first.","硬土阻碍种托贯入，移动沙丘可能使支点消失或导致种子深埋。机械可达地块可评估开沟补播，流沙地段先判断是否需要固沙。"],["Recovering habitat","自然恢复中的生境","Leave undisturbed","避免扰动","Protect intact biological crusts and areas already recovering through native recruitment. Track seedling density and ground cover before deciding whether any intervention is needed.","保护完整的生物结皮和已有乡土幼苗持续更新的区域。跟踪幼苗密度和地表盖度，再判断是否需要人为干预。"]]
const depths=[
 [0,'0%','Seeds on the surface did not germinate in this study. In the field, uncovered seeds can also move with the wind.','在这项研究中，沙面裸种没有萌发。在野外，未覆沙的种子还可能随风移动。'],
 [5,'98.3%','The study tested seeds at 5 mm. We propose 3–7 mm as a tolerance for engineering tests. Field performance of the dart remains unknown.','该实验测量了白沙蒿在 5 毫米覆沙下的出苗率。种镖以此为中心，拟将 3～7 毫米作为工程试验容差。种镖的田间表现仍待验证。'],
 [10,'15.4%','An extra 5 mm of sand reduced emergence by 82.9 percentage points compared with the 5 mm treatment. The key measurement is sand above the seed, not the depth of the tip.','覆沙从 5 毫米增加至 10 毫米，出苗率下降 82.9 个百分点。因此需要测量种子上方的覆沙厚度，单看镖尖入土深度会高估播深。'],
 [20,'0.9%','Fewer than one seedling per hundred emerged on average. A small seed can exhaust its reserves before the shoot reaches the surface.','这一组平均每百粒种子的出苗数不足一株。小粒种子的储藏养分有限，幼芽可能在到达沙面之前耗尽养分。']
]
let choice=0,field=0,depth=5,benchReady=false
const bench=$('#displayDart')
const choose=(key,num)=>$$('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset[key])===num)))
function tellBench(action,val=0){if(benchReady)bench.contentWindow.postMessage({action,val},'*')}
function selectPart(n){
 choice=n;choose('part',n)
 const r=components[n]
 ;['partH','partP','partN','partT'].forEach((key,i)=>$('#'+key).textContent=r[2+i*2+Number(!en)])
 tellBench('part',n)
 $('#partStill').src='motion-'+[2,0,2,4,5][n]+'.webp'
 $('#partStill').alt=r[Number(!en)]
}
function selectField(n){
 field=n;choose('land',n)
 const r=fields[n];$('#landTitle').textContent=tr(r[3],r[2]);$('#landText').textContent=tr(r[5],r[4])
}
function selectDepth(n){
 depth=n;choose('cover',n)
 const r=depths.find(a=>a[0]===n)
 $('#depthRate').textContent=r[1]
 $('#depthNote').textContent=tr(r[3],r[2])
 $('#depthSeed').style.transform='translateY('+(n===0?124:137+n*9)+'px)'
 $('#windArcs').style.opacity=n===0?1:0
 $('#young').style.opacity=n===5?1:0
 $('#mmLabel').textContent=n+' mm'
}
function refreshGuide(){selectPart(choice);selectDepth(depth);selectField(field);coil()
 $('.brief').href=en?'field-trial-en.html':'field-trial-zh.html'
}
$$('[data-cover]').forEach(b=>b.onclick=()=>selectDepth(+b.dataset.cover))
$$('[data-part]').forEach(b=>b.onclick=()=>selectPart(+b.dataset.part))
$$('[data-land]').forEach(b=>b.onclick=()=>selectField(+b.dataset.land))
$$('[data-view]').forEach(b=>b.onclick=()=>{
 const k=b.dataset.view
 if(k==='reset')return tellBench('part',choice)
 if(k==='rotate')return tellBench('rotate')
 tellBench('zoom',k==='in'?1:-1)
})
$('.segment').onclick=()=>{if(!movie.hasAttribute('src'))loadFilm();send('jump',[10,1,10.25,23.4,32.6][choice])}
addEventListener('message',e=>{
 if(e.source!==bench.contentWindow)return
 if(e.data==='benchReady'){benchReady=true;tellBench('part',choice)}
 if(e.data==='benchStill'){
  benchReady=false;bench.hidden=true;$('#partStill').hidden=false;$('.rotation').classList.add('static')
 }
})
refreshGuide()
bench.src='film.html?bench=1&v=7'
