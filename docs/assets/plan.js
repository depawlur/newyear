'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)],key='novy-god-2027-v1';
let state={checked:{},extra:{shop:[],pack:[],prep:[]},notes:''},day=0,list='shop';
function warning(){$('#status').textContent='Browser storage is unavailable. Changes will last until you close or reload this page.'}
try{state=JSON.parse(localStorage.getItem(key))||state}catch{warning()}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{warning()}}
const names={shop:'Shopping',pack:'Packing',prep:'To do'},sections={"shop":[["2-0","2-6"],["2-1","2-2","2-3","2-4","2-5"],["2-7","buy-art","buy-gifts"],[],[]],"pack":[["1-1","pack-swim-adult","pack-swim-child","1-0","1-2","1-3","1-4","1-5","1-6","1-7","0-10","pack-tent","pack-star-lights","pack-vr"],["0-1","0-0","0-2","0-3","0-4","0-5","0-6","0-7","0-8","0-9"],["pack-elf-adult","pack-elf-child","cards","3-0","3-1","3-3","3-4","3-2"],["pack-run","pack-catch-trucks","pack-truck","pack-ramp","pack-hot-wheels-track","pack-hot-wheels-cars"],["pack-adult-drinks","pack-adult-candy"]],"prep":[["4-0","4-1"],["4-2"],["4-3"],["build-run","build-truck"],[]]},scopeLabels=["Whole trip","Cookie night","New Year’s celebration","Building games","Adults only"],taskText={"0-0":"Parchment paper (already have)","0-1":"Chef uniforms for everyone (ordered)","0-2":"Printed cookie recipe","0-3":"Rolling pin and food-safe cutters","0-4":"Hand mixer with beaters and large bowl","0-5":"Spatula, measuring spoons and cups or scale","0-6":"Wrap or 2 bags for chilling dough discs","0-7":"Baking sheets and oven mitts, if needed","0-8":"Cookie box with a tight lid","0-9":"Cooler and ice packs for butter and egg","0-10":"Kitchen towels, dish soap and hand soap","1-0":"Warm layers, hats, mittens and boots","1-1":"Matching family pajamas, spares and clothes","1-2":"Diapers, wipes, bibs and toiletries","1-3":"Water cups, usual snacks and kids’ utensils","1-4":"Any medicines and basic first aid supplies","1-5":"Usual sleep gear, comfort items and book","1-6":"Travel crib or booster seats if needed","1-7":"Chargers, monitor and night-light if used","2-0":"Matching family pajamas (check sizes first)","2-1":"255 g unsalted butter (2 sticks + 2 tbsp)","2-2":"142 g powdered sugar","2-3":"1 large egg (use the yolk)","2-4":"330 g all-purpose flour","2-5":"2 tsp vanilla extract and 1 tsp table salt","2-6":"Familiar soft snacks for the kids","2-7":"Mandarins for the New Year table (optional)","3-0":"Age-appropriate chunky crayons","3-1":"1 sheet of paper per child for extra trees","3-2":"Socks and basket for the snowball game","3-3":"Cloth bag and a surprise per child","3-4":"Optional book or soft toy from home","4-0":"Confirm oven, fridge, baking gear and beds","4-1":"Check food allergies with each family","4-2":"Weigh sugar and flour into separate bags","4-3":"Have an adult cut out the cards on page 3","buy-art":"Chunky crayons and paper, if needed","buy-gifts":"One surprise per child, if needed","cards":"Picture hunt cards and tree coloring sheets","pack-run":"Marble Genius Extreme marble run (300 pcs)","pack-truck":"LECPOP 5-in-1 dump truck kit (received)","pack-ramp":"Wide ramp and large soft ball for toddlers","build-run":"Build a marble run with all the kids and aim for the truck bed","build-truck":"Build the LECPOP dump truck as a family","pack-tent":"Kids’ teepee (вигвам)","pack-star-lights":"Star lights (ordered)","pack-hot-wheels-track":"Blue Hot Wheels track with suction cups","pack-hot-wheels-cars":"Hot Wheels cars","pack-swim-adult":"Swimwear for adult","pack-swim-child":"Swimwear for child (no hot tub under 5)","pack-elf-adult":"Elf pants for adult","pack-elf-child":"Elf pants for child","pack-vr":"VR headset (optional)","pack-catch-trucks":"2 toy trucks with beds for the marble run","pack-adult-drinks":"MyTHC drinks in a locked container","pack-adult-candy":"MyTHC candies in a locked container"};
const icons={
home:'M3 11 12 3 21 11 M5 10V21H19V10 M10 21V14H14V21',
chef:'M6 16C-2 16 0 5 7 7C8 1 16 1 17 7C24 5 26 16 18 16V21H6V16M6 18H18M10 15 9 12M14 15 15 12',
moon:'M20 16A9 9 0 0 1 8 4A9 9 0 1 0 20 16 M17 3V9M14 6H20',
star:'M12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9Z',
tree:'M12 2 5 11H8L3 18H21L16 11H19ZM12 18V22',
gift:'M3 9H21V13H3ZM5 13V21H19V13M12 9V21M12 9C0 9 8-4 12 9C24 9 16-4 12 9',
camera:'M3 7H8L10 4H14L16 7H21V20H3ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13',
cup:'M3 5H16V12Q16 19 10 19Q3 19 3 12ZM16 7H19C23 7 23 14 16 14M2 22H20'};
const kits={
 run:{file:'marble-genius.jpg',alt:'Marble Genius Extreme with translucent towers and colorful chutes',name:'Marble Genius Extreme · 300 pieces'},
 truck:{file:'lecpop.jpg',alt:'Yellow LECPOP dump truck with a tipping bed and black tracks',name:'LECPOP 5-in-1 · Model B · 452 pieces'}
};
function kitPhoto(id){
 const kit=kits[id];
 return '<span class="kit-photo kit-'+id+'"><img alt="'+kit.alt+'" src="assets/'+kit.file+'"></span>';
}
function buildRow(id,time,name,detail){
 const kit=kits[id];
 return '<div class="event build"><a href="assets/'+kit.file+'" target="_blank" rel="noopener" title="View full product photo">'+kitPhoto(id)+'</a><div><div class="eyebrow">'+time+'</div><h4>'+name+'</h4><strong>'+kit.name+'</strong><p>'+detail+'</p><a href="#games-pack">Packing list →</a></div></div>';
}
const days=[
[['home','Arrival','Settle into the house','Check the kitchen and sleeping spaces, soften the butter and get everyone into their chef uniforms for a photo.'],
['chef','Afternoon · 15 min','Open the family bakery','Let the youngest tip in the sugar. Older kids can stir it into the butter before an adult finishes the dough.','cookies','View recipe'],
['tree','While the dough chills · 2 hr','Dinner & a paper ёлочка','Have dinner or take a short walk. Let one dough disc soften for 20–30 minutes while the kids color their trees.','p3','Preview coloring sheet'],
['star','Evening · 10 min turns','Cut out the cookies','Ask “Ёлочка, звезда или варежка?” The youngest chooses a shape. Help older kids press the cutter top. Adults bake and cool the cookies.','cutters','View cutters']],
[['tree','Morning · 20 min','Winter scavenger walk','Find something green, something shiny and a pair of mittens. If the weather turns, play from the window or around the house.'],
['run','Before lunch · Must-do','Build a marble run with all the kids','Each child chooses a bend or a color. Adults build the track and park a truck under the exit. Only show marbles dropping into the truck bed if the whole run and catch area are enclosed and out of reach. For every child’s turn, use a wide ramp, a large soft ball and a toy truck rated for the youngest. <span lang="ru">«Раз, два, три — прямо в кузов!»</span>'],
['truck','After lunch · Short turns','Build a dump truck together','Find model B in the instructions. Kids point to the next part in the picture while adults build the truck out of reach. Take turns calling <span lang="ru">«Вперёд! Стоп! Разгружай!»</span> as an adult drives. Keep both kits, loose marbles and small parts away from toddlers.'],
['gift','After nap · 15 min','Письмо от Деда Мороза','Hide three cards in one room, leaving one in plain sight. Read the note aloud. Let the youngest point and the older kids bring each card back.','p2','Open letter & cards'],
['moon','Before bed · 10 min','Change into matching pajamas','Prop up the colored tree, hold up the star and call out “Раз, два, три, ёлочка, гори!”','pajamas','Check pajama sizes'],
['star','December 31 · 10 min','A little хоровод','Dance in a circle, bring out the bag of surprises and count down together. Три, два, один! С Новым годом!']],
[['camera','Before breakfast · 5 min','Family pajama photo','Gather around the paper trees in your matching pajamas. Let each child hold a favorite picture.'],
['cup','Breakfast · 10 min','Open the pajama café','Use the picture cards as a pretend menu. The kids can take orders while an adult packs the cookies.','p2','See the picture cards'],
['home','While packing · 10 min','Indoor snowballs','Toss rolled socks into a basket. Bring it close for the youngest and count in Russian as you put each pair away.','pack','Review packing list']]];
const steps=[['','01','Mix','Stir softened unsalted butter and powdered sugar together. An adult beats in the egg yolk, vanilla and salt, then slowly mixes in the flour. Let the crumbs bind. If still dry, add up to 1 tablespoon of water a little at a time.'],['','02','Chill','Wrap two flat discs of dough and refrigerate for two hours or overnight. Wash hands, utensils and work surfaces.'],['','03','Roll & cut','Heat the oven to 350°F (175°C). Let one disc soften for 20–30 minutes. Roll between parchment sheets to 3–5 mm thick. Remove the top sheet, cut shapes and lift out scraps. Roll scraps again. Slide the parchment onto a cool baking sheet.','cutters','Explore shapes'],['','04','Bake & cool','Bake each tray for 12–14 minutes until set and just golden at the edges. Cool on the tray and repeat for the other disc. Pack cooled cookies in an airtight box.']];
function eventRow([icon,time,name,detail,link,action]){if(Object.hasOwn(kits,icon))return buildRow(icon,time,name,detail);return '<div class="event"><div class="emblem">'+(icon?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[icon]+'"/></svg>':time)+'</div><div>'+(icon?'<div class="eyebrow">'+time+'</div>':'')+'<h4>'+name+'</h4><p>'+detail+'</p>'+(link?'<a href="#'+link+'">'+action+' →</a>':'')+'</div></div>'}
function itinerary(){all('[data-day]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.day===day));$('#agenda').innerHTML=days[day].map(eventRow).join('')+'<div class="notice">'+['Late arrival? Chill the dough overnight and cut shapes after breakfast.','Use this countdown on December 31, whichever night that is.','Before checkout, look in the fridge for dough and check the beds for favorite toys.'][day]+'</div>'}
all('[data-day]').forEach(b=>b.onclick=()=>{day=+b.dataset.day;history.replaceState(null,'','#day'+(day+1));itinerary()});itinerary();
$('#method').innerHTML=steps.map(eventRow).join('');
function entries(n){return groups[n][1].map((text,i)=>({text,id:n+'-'+i}))}
function addCheck(container,obj,custom=false){
 const label=document.createElement('label'),input=document.createElement('input'),text=document.createElement('span');
 label.className='check';input.type='checkbox';input.dataset.id=obj.id;input.checked=!!state.checked[obj.id];text.textContent=obj.text;
 input.onchange=()=>{state.checked[obj.id]=input.checked;all('input[data-id]').filter(el=>el.dataset.id===obj.id).forEach(el=>el.checked=input.checked);save();progress()};
 label.append(input,text);
 if(['pack-run','pack-truck','build-run','build-truck'].includes(obj.id))label.insertAdjacentHTML('beforeend',kitPhoto(obj.id.split('-')[1]));
 if(custom){const b=document.createElement('button');b.textContent='×';b.title='Remove custom item';b.onclick=e=>{e.preventDefault();state.extra[list]=state.extra[list].filter(i=>i.id!==obj.id);delete state.checked[obj.id];save();showList();progress()};label.append(b)}container.append(label)
}
const collapsed=new Set();
function grouped(k,i){
 const base=sections[k][i].map(id=>({id,text:taskText[id]}));
 return base.concat(state.extra[k].filter(item=>(item.scope??0)===i))
}
function done(items){return items.filter(o=>state.checked[o.id]).length+' / '+items.length}
function progress(){
 const html=Object.keys(names).map(k=>{let tasks=scopeLabels.flatMap((_,i)=>grouped(k,i)),count=tasks.filter(i=>state.checked[i.id]).length;return '<a class="metric" href="#'+k+'"><div class="row"><span>'+names[k]+'</span><span>'+done(tasks)+' &nbsp; ›</span></div><div class="track"><div style="width:'+100*count/tasks.length+'%"></div></div></a>'}).join('');
 $('#progress').innerHTML=$('#progress2').innerHTML=html;
 all('[data-count]').forEach(el=>{el.textContent=done(grouped(list,+el.dataset.count))})
}
function showList(){
 all('[data-list]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.list===list));
 const it=$('#items');it.replaceChildren();
 scopeLabels.forEach((title,i)=>{
   if(!grouped(list,i).length)return;
   const node=document.createElement('details'),k=list+'-'+i;
   node.className='scope';node.id='scope-'+i;node.open=!collapsed.has(k);
   node.ontoggle=()=>{if(node.isConnected){if(node.open)collapsed.delete(k);else collapsed.add(k)}};
   node.innerHTML='<summary><span>'+title+'</span><small data-count="'+i+'">'+done(grouped(list,i))+'</small></summary><div class="scope-body"></div>';
   const body=node.querySelector('.scope-body');
   if(list==='pack'&&i===4)body.insertAdjacentHTML('beforeend','<p class="fine">Keep these separate from family food, locked out of sight and reach of children. <a href="https://www.cdc.gov/cannabis/health-effects/poisoning.html" target="_blank" rel="noopener">CDC guidance ↗</a></p>');
   grouped(list,i).forEach(o=>addCheck(body,o,!Object.hasOwn(taskText,o.id)));
   const f=document.createElement('form');
   f.className='add-item';
   const input=document.createElement('input');input.placeholder='Add an item';input.maxLength=100;input.required=true;
   input.setAttribute('aria-label','Add to '+names[list]+' · '+title);
   const button=document.createElement('button');button.textContent='+ Add';button.className='btn';
   f.append(input,button);
   f.onsubmit=e=>{e.preventDefault();const text=input.value.trim();if(!text)return;
     state.extra[list].push({scope:i,id:'custom'+Date.now(),text});save();showList();progress();$('#scope-'+i+' .add-item input').focus()};
   body.append(f);it.append(node)
 })
}
all('[data-list]').forEach(b=>b.onclick=()=>{list=b.dataset.list;history.replaceState(null,'','#'+list);showList()});
$('#notes').value=state.notes;$('#notes').oninput=e=>{state.notes=e.target.value;save()};
addCheck($('#pjchecks'),{id:'2-0',text:'Buy matching pajamas'});addCheck($('#pjchecks'),{id:'1-1',text:'Pack matching PJs, spares and clothes'});
entries(2).slice(1,6).forEach(o=>addCheck($('#ingredients'),o));progress();
const papers=[['Trip plan','New-Year-2027.pdf',['plan-1','plan-2','plan-3','plan-4']],['Cookie recipe','Vanilla-cutouts.pdf',['cook-1']],['Picture hunt','Picture-hunt.pdf',['plan-3']],['Coloring tree','Coloring-tree.pdf',['plan-4']]];
const modal=$('#preview'),view=$('#viewer'),controls=$('#controls');
$('.close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal && (e.clientX<modal.getBoundingClientRect().left||e.clientX>modal.getBoundingClientRect().right))modal.close()};
function preview(i,n=0){
 const [title,url,pages]=papers[i];$('#caption').textContent=title+(pages.length>1?' · '+(n+1)+' / '+pages.length:'');
 view.innerHTML='<img alt="'+title+' page '+(n+1)+'" src="assets/'+pages[n]+'.png">';controls.innerHTML='<a class="btn" target="_blank" href="'+url+'">Open PDF ↗</a>';
 if(pages.length>1)for(let direction of [-1,1]){const b=document.createElement('button');b.textContent=direction<0?'← Previous':'Next →';b.disabled=!pages[n+direction];b.onclick=()=>preview(i,n+direction);controls.append(b)}
 if(!modal.open)modal.showModal()
}
papers.forEach(([title,url,pages],i)=>{$('#gallery').insertAdjacentHTML('beforeend','<div class="paper"><button data-paper="'+i+'"><img src="assets/'+pages[0]+'.png" alt="">'+title+'</button><a href="'+url+'" target="_blank">Open PDF ↗</a></div>')});
all('[data-paper]').forEach(b=>b.onclick=()=>preview(+b.dataset.paper));
const colors={Tree:'#187063',Star:'#d99431',Mitten:'#c44c36'};
for(const k in shapes){
 const path='<svg viewBox="-55 -55 110 110"><polygon fill="none" stroke-linejoin="round" stroke-width="6" stroke="'+colors[k]+'" points="'+shapes[k].map(([x,y])=>x+','+(-y)).join(' ')+'"/></svg>';
 $('.mini').insertAdjacentHTML('beforeend',path);$('#models').insertAdjacentHTML('beforeend','<div class="model"><button data-model="'+k+'">'+path+k+' · 3D</button><a href="Cutters/'+k+'-75mm.stl" download>Save STL ↓</a></div>')
}
all('[data-model]').forEach(b=>b.onclick=()=>model(b.dataset.model));
function model(k){
 $('#caption').textContent=k+' · 75 mm × 16 mm high';view.innerHTML='<canvas width="860" height="860" tabindex="0" aria-label="Use arrow keys or drag to rotate the cutter"></canvas>';controls.innerHTML='<span>Drag or use arrow keys to rotate</span><a class="btn" href="Cutters/'+k+'-75mm.stl" download>Save STL ↓</a>';
 modal.showModal();const cv=$('#viewer canvas'),ctx=cv.getContext('2d'),col=colors[k].slice(1).match(/../g).map(v=>parseInt(v,16));let yaw=-.35,tilt=.73,drag=null;
 function paint(){
  ctx.clearRect(0,0,860,860);let a=Math.cos(yaw),b=Math.sin(yaw),d=Math.cos(tilt),e=Math.sin(tilt);
  function point(t,i){let x=t[i],y=t[i+1],z=t[i+2]-8,r=b*x+a*y;return [a*x-b*y,d*r+e*z,d*z-e*r]}
  let faces=mesh[k].map(t=>{let u=point(t,0),v=point(t,3),w=point(t,6);return [u,v,w,u[2]+v[2]+w[2]]}).sort((u,v)=>u[3]-v[3]);
  for(let [u,v,w] of faces){
   let x=v[0]-u[0],y=v[1]-u[1],z=v[2]-u[2],i=w[0]-u[0],j=w[1]-u[1],l=w[2]-u[2],nx=y*l-z*j,ny=z*i-x*l,nz=x*j-y*i;if(nz<=0)continue;
   let light=.62+.52*(-.4*nx+.56*ny+.72*nz)/Math.hypot(nx,ny,nz);ctx.fillStyle=ctx.strokeStyle='rgb('+col.map(c=>Math.min(255,Math.round(c*light+12))).join(',')+')';ctx.beginPath();ctx.moveTo(430+u[0]*8.2,430-u[1]*8.2);ctx.lineTo(430+v[0]*8.2,430-v[1]*8.2);ctx.lineTo(430+w[0]*8.2,430-w[1]*8.2);ctx.closePath();ctx.fill();ctx.stroke()
  }
 }
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};cv.onlostpointercapture=()=>drag=null;cv.onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.012;tilt+=(e.clientY-drag[1])*.012;drag=[e.clientX,e.clientY];paint()};
 cv.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();yaw+=e.key==='ArrowLeft'?-.2:e.key==='ArrowRight'?.2:0;tilt+=e.key==='ArrowUp'?-.2:e.key==='ArrowDown'?.2:0;paint()};paint();cv.focus()
}
function route(){
 let h=location.hash.slice(1);if(['p2','p3'].includes(h)){history.replaceState(null,'','#plan');preview(+h[1]);return}
 if(modal.open)modal.close();
 if(/^day[123]$/.test(h)){day=Number(h[3])-1;itinerary()}
 const packScope=h==='baking-pack'?1:h==='games-pack'?3:0;
 let page=['shop','pack','prep','lists','pajamas','baking-pack','games-pack'].includes(h)?'lists':h==='cutters'?'files':['files','cookies'].includes(h)?h:'plan';
 all('main>section').forEach(s=>s.hidden=s.id!==page);all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+page));
 if(page==='lists'){list=packScope?'pack':Object.hasOwn(names,h)?h:'shop';if(packScope)collapsed.delete('pack-'+packScope);showList()}
 if(packScope&&page==='lists')$('#scope-'+packScope).scrollIntoView();else if(h==='pajamas'){$('#sizes').scrollIntoView();$('#notes').focus({preventScroll:true})}else if(h==='cutters')$('#cutters').scrollIntoView();else window.scrollTo(0,0)
}
window.addEventListener('hashchange',route);route();