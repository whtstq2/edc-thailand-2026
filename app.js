const $=s=>document.querySelector(s),stages=['Kinetic Field','Circuit Grounds','Neon Garden','Stereo Bloom','Bionic Jungle','Boombox Stage'],colors=['#ff82be','#8acbff','#bb9aff','#72ede1','#dbed78','#ffb475'],week=['FRI','SAT','SUN']
const icons=['M12 1v22M1 12h22M4 4l16 16M4 20L20 4M12 5l7 7-7 7-7-7Z','M14 1L3 14h8l-1 9 11-13h-8Z','M12 21C2 20 1 13 1 8q8 0 11 13Q15 8 23 8q0 10-11 13ZM7 9l5-7 5 7','M2 9v6m5-10v14m5-17v20m5-17v14m5-10v6','M3 22L18 7M5 18Q0 3 22 2q0 21-17 16Z','M2 6h20v15H2zM5 6V2h14v4M11 14a3 3 0 1 1-6 0 3 3 0 1 1 6 0m8 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0']
const svg=p=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+p+'"/></svg>',heart=svg('M12 21L3 12C-3 4 7-1 12 6c5-7 15-2 9 6Z')
$('#mine').insertAdjacentHTML('afterbegin',heart+'내 선택 ')
$('#share').insertAdjacentHTML('afterbegin',svg('M9 11l8-5M9 13l8 5M9 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0'))
$('#save').insertAdjacentHTML('afterbegin',svg('M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5'))
let links={},sets=[],day=0,pick=new Set(),only=false,timer
const time=m=>[Math.floor((960+m)/60)%24,(m+960)%60].map(x=>String(x).padStart(2,'0')).join(':'),range=r=>time(r[3])+' – '+time(r[4])
function notify(t){clearTimeout(timer);$('output').textContent=t;timer=setTimeout(()=>$('output').textContent='',2500)}
function load(){
 let h=location.hash.slice(1);if(!h)try{h=localStorage.edcth26||''}catch{}
 let q=new URLSearchParams(h);day=[0,1,2].includes(+q.get('d'))?+q.get('d'):0
 pick=new Set((q.get('p')||'').split(',').filter(id=>sets.some(r=>r[5]===id)))
 only=false;render()
}
function persist(){let h='d='+day+'&p='+[...pick].join(',');history.replaceState(null,'','#'+h);try{localStorage.edcth26=h}catch{}}
function update(){
 $('#count').textContent=sets.filter(r=>r[0]===day&&pick.has(r[5])).length
 $('#mine').setAttribute('aria-pressed',only)
 for(let b of document.querySelectorAll('.card')){
 let on=pick.has(b.dataset.id);b.classList.toggle('on',on);b.querySelector('button').setAttribute('aria-pressed',on);b.style.display=only&&!on?'none':''}
}
function render(){
 $('#dates').innerHTML=week.map((w,i)=>'<button aria-pressed="'+(day===i)+'" class="'+(day===i?'on':'')+'">12.'+(18+i)+' <small>'+w+'</small></button>').join('')
 ;[...$('#dates').children].forEach((b,i)=>b.onclick=()=>{day=i;only=false;persist();render();$('section').scrollTo(0,0)})
 $('#official').href='https://thailand.edc.com/en/set-times/day-'+(day+1)+'/'
 $('#board').innerHTML='<div class="head corner">ICT</div>'+stages.map((s,i)=>'<div class="head" style="--t:'+colors[i]+'">'+svg(icons[i])+s+'</div>').join('')+'<div class="axis">'+Array.from({length:18},(_,i)=>'<span style="--y:'+i*90+'px">'+time(i*30)+'</span>').join('')+'</div>'+stages.map((s,i)=>'<div class="col" id="col'+i+'"></div>').join('')
 for(let r of sets.filter(r=>r[0]===day).sort((a,b)=>a[3]-b[3])){
 const [d,i,n,x,y,id,photos]=r,b=document.createElement('div');b.dataset.id=id;b.className='card'+(y-x<=35?' short':'')
 b.style.cssText='--y:'+x*3+'px;--h:'+(y-x)*3+'px';const toggle=document.createElement('button');toggle.className='toggle';toggle.setAttribute('aria-label','12.'+(18+d)+' '+stages[i]+' '+n+' '+range(r))
 b.innerHTML='<div class="pic">'+photos.map(p=>'<img src="'+photosById[p]+'" alt="">').join('')+'</div><div><strong></strong><small>'+range(r)+'</small></div>';toggle.innerHTML=heart;b.append(toggle)
 b.querySelector('strong').textContent=n
 if(links[id]){
 const a=document.createElement('a');a.className='live';a.href='https://www.youtube.com/watch?v='+links[id].video;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Live-set';a.title=links[id].title;a.setAttribute('aria-label',n+' Live-set · YouTube');b.querySelector('strong').after(a)
 }
 toggle.onclick=()=>{if(pick.has(id))pick.delete(id);else pick.add(id);persist();if(!sets.some(a=>a[0]===day&&pick.has(a[5])))only=false;update()}
 $('#col'+i).append(b)}
 update()
}
$('#mine').onclick=()=>{if(!+$('#count').textContent)return notify('먼저 공연 사진을 눌러 선택하세요.');only=!only;update();if(only)$('section').scrollTop=Math.min(...sets.filter(r=>r[0]===day&&pick.has(r[5])).map(r=>r[3]))*3}
Promise.all(['sets.json','live.json'].map(src=>fetch(src).then(r=>r.json()))).then(([a,l])=>{sets=a;links=l;load();window.onhashchange=load}).catch(()=>notify('시간표를 다시 불러오려면 새로고침하세요.'))
const dialog=$('dialog'),cache=new Map()
function image(src){if(!cache.has(src)){let i=new Image;i.src=src;cache.set(src,i.decode().then(()=>i).catch(e=>{cache.delete(src);throw e}))}return cache.get(src)}
let serial=0,file,url
async function exportDays(which){
 const token=++serial,ds=which===3?[0,1,2]:[which],list=sets.filter(r=>ds.includes(r[0]))
 $('#opts').innerHTML=[...week.map((w,i)=>'12.'+(18+i)),'3일 전체'].map((t,i)=>'<button class="'+(i===which?'on':'')+'">'+t+'</button>').join('')
 ;[...$('#opts').children].forEach((b,i)=>b.onclick=()=>exportDays(i))
 $('#png').disabled=$('#send').disabled=true;$('#info').textContent='이미지를 만드는 중입니다…';$('#preview').replaceChildren()
 if(!dialog.open)dialog.showModal()
 try{
 const imgs={},W=1800,H=2310
 await Promise.all([...new Set(list.flatMap(r=>r[6]))].map(async p=>imgs[p]=await image(photosById[p])))
 await document.fonts.load('900 68px Pretendard')
 if(token!==serial)return
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H*ds.length
 // Pixel reads ignore canvas translations. Render each day at its own origin.
 const page=ds.length===1?canvas:document.createElement('canvas')
 page.width=W;page.height=H
 const c=page.getContext('2d',{willReadFrequently:true})
 function label(s,x,y,font,color='white',max=1700){c.fillStyle=color;c.font=font;c.fillText(s,x,y,max)}
 for(const [index,d] of ds.entries()){
 c.fillStyle='#100e1e';c.fillRect(0,0,W,H)
 let gradient=c.createLinearGradient(0,0,W,200);gradient.addColorStop(0,'#461c51');gradient.addColorStop(1,'#23194c');c.fillStyle=gradient;c.fillRect(0,0,W,145)
 label('EDC THAILAND 2026',36,94,'900 68px Pretendard')
 label('12.'+(18+d)+'  '+week[d]+'    /    PHUKET   ·   ICT',1050,90,'bold 42px Arial','#ff98d5')
 stages.forEach((s,i)=>label(s,120+i*280,198,'bold 29px Arial',colors[i],265))
 for(let t=0;t<=510;t+=30){let y=226+t*4;label(time(t),15,y+7,'22px Arial','#c1b4d7');c.fillStyle='#352b47';c.fillRect(93,y,1680,2)}
 for(let r of list.filter(r=>r[0]===d)){
 let [,i,n,start,end,id,photos]=r,x=94+i*280,y=230+start*4,w=270,h=(end-start)*4-8,on=pick.has(id)
 c.save();c.beginPath();c.roundRect(x,y,w,h,12);c.clip()
 photos.forEach((p,j)=>{let im=imgs[p],pw=w/photos.length,k=Math.max(pw/im.width,h/im.height)
 c.drawImage(im,(im.width-pw/k)/2,(im.height-h/k)*.31,pw/k,h/k,x+j*pw,y,pw,h)})
 if(!on){let pixels=c.getImageData(x,y,w,h),a=pixels.data;for(let j=0;j<a.length;j+=4)a[j]=a[j+1]=a[j+2]=(.3*a[j]+.59*a[j+1]+.11*a[j+2])*.87;c.putImageData(pixels,x,y)}
 let g=c.createLinearGradient(x,y+h-Math.min(h,175),x,y+h);g.addColorStop(0,'transparent');g.addColorStop(1,on?'#a00f61':'#07070b');c.fillStyle=g;c.fillRect(x,y,w,h)
 if(on){c.lineWidth=9;c.strokeStyle='#ff64b9';c.stroke();label('♥',x+w-39,y+33,'bold 32px Arial','#ff75bc')}
 let font=h<130?'bold 21px Arial':'bold 26px Arial';c.font=font
 let lines=[''];for(let word of n.split(' ')){let t=(lines.at(-1)+' '+word).trim();if(c.measureText(t).width>w-24&&lines.at(-1))lines.push(word);else lines[lines.length-1]=t}
 c.shadowBlur=5;c.shadowColor='black';lines.reverse().forEach((l,j)=>label(l,x+13,y+h-46-j*(h<130?22:28),font,'white',w-26))
 label(range(r),x+13,y+h-16,'21px Arial','#f1ecf4');c.restore()
 }
 if(page!==canvas)canvas.getContext('2d').drawImage(page,0,index*H)
 }
 if(page!==canvas)page.width=1
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));canvas.width=1
 if(token!==serial)return
 if(!blob)throw Error()
 file=new File([blob],'EDC-Thailand-2026-'+(which===3?'3days':'12'+(18+which))+'.png',{type:'image/png'})
 if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob)
 let img=new Image();img.src=url;img.alt='EDC Thailand 선택 시간표';$('#preview').replaceChildren(img)
 $('#info').textContent='선택한 공연 '+list.filter(r=>pick.has(r[5])).length+'개 · 태국 현지 시간 기준'
 $('#png').disabled=$('#send').disabled=false
 }catch(e){if(token===serial)$('#info').textContent='이미지 생성에 실패했습니다. 날짜를 다시 선택해 주세요.'}
}
$('#save').onclick=$('#share').onclick=()=>{if(sets.length)exportDays(day)}
$('#png').onclick=()=>{let a=document.createElement('a');a.href=url;a.download=file.name;a.click()}
$('#send').onclick=async()=>{try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'EDC Thailand 2026'});return}}catch(e){if(e.name==='AbortError')return}$('#png').click();$('#info').textContent='이 브라우저에서는 내려받은 PNG를 직접 공유하세요.'}
$('#link').onclick=async()=>{persist();try{await navigator.clipboard.writeText(location.href);$('#info').textContent='3일간 선택한 공연 링크를 복사했습니다. 링크를 열면 같은 선택이 표시됩니다.'}catch{prompt('선택 링크 복사',location.href)}}
