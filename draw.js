// A made-up plant shop, drawn. Every picture on this site comes from here.
const R=(x,y,w,h,f,r=6,more='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="var(--${f})" ${more}/>`;
const T=(x,y,s,size=15,more='')=>`<text x="${x}" y="${y}" font-size="${size}" ${more}>${s}</text>`;
const plant=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0C-26-8-30-34-14-48C0-36 4-18 0 0ZM0 0C22-6 32-26 24-44C8-40-2-20 0 0Z" fill="var(--leaf)"/><path d="M-15 0H15L10 24H-10Z" fill="var(--contour)"/></g>`;
const button=(y,s,on=true)=>R(16,y,188,46,on?'blue':'bar',14)+T(110,y+28,s,16,`text-anchor="middle" style="fill:var(--${on?'land':'soft'})"`);
const field=(y,s,bad)=>R(16,y,188,40,'glass',6,`stroke="var(--${bad?'route':'line'})" stroke-width="2"`)+T(28,y+26,s,14);
const screens={
 home:g=>T(16,58,'Fern Lane',22,'font-weight="800"')+R(16,76+g,90,104,'bar',14)+plant(61,144+g)+R(114,76+g,90,104,'bar',14)+plant(159,144+g,.8)+T(16,200+g,'Monstera',14)+T(114,200+g,'Ficus',14)+R(16,218+g,90,104,'bar',14)+plant(61,286+g,.7)+R(114,218+g,90,104,'bar',14)+plant(159,286+g,.95),
 plant:()=>R(16,44,188,176,'bar',14)+plant(110,168,2)+T(16,252,'Monstera',22,'font-weight="800"')+T(16,276,'$24',16)+button(350,'Add to cart'),
 cart:()=>T(16,58,'Your cart',22,'font-weight="800"')+R(16,80,188,62,'bar',14)+plant(44,122,.7)+T(76,116,'Monstera  $24',14)+button(350,'Pay $24'),
 size:()=>T(16,58,'Pot size',22,'font-weight="800"')+['Small','Medium','Large'].map((s,i)=>R(16,80+i*62,188,50,'bar',14)+T(30,111+i*62,s,16)).join('')+T(110,300,'Size guide',15,'text-anchor="middle" style="fill:var(--contour)" text-decoration="underline"')+button(350,'Add to cart'),
 guide:()=>T(16,58,'Size guide',22,'font-weight="800"')+[['Small, 12 cm',.7],['Medium, 18 cm',.95],['Large, 24 cm',1.25]].map(([s,k],i)=>R(16,78+i*96,188,86,'bar',14)+plant(54,136+i*96+k*4,k)+T(96,126+i*96,s,14)).join(''),
 address:()=>T(16,58,'Delivery',22,'font-weight="800"')+field(80,'Sam Reed')+field(132,'12',true)+T(16,194,'Postcode is too short',14,'style="fill:var(--route)"')+button(350,'Continue',false),
 pay:()=>`<g opacity=".35">${screens.cart()}</g>`+R(0,214,220,206,'glass',14)+T(16,246,'Payment app',18,'font-weight="800"')+T(16,270,'Test environment',14,'style="fill:var(--contour)"')+T(16,298,'Fern Lane   $24',15)+button(350,'Approve'),
 done:()=>`<circle cx="110" cy="150" r="42" fill="none" stroke="var(--good)" stroke-width="7"/><path d="M90 150l14 15 27-31" fill="none" stroke="var(--good)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`+T(110,236,'Order placed',20,'text-anchor="middle" font-weight="800"')+button(350,'Back to shop')};
// The agent: a paperclip with opinions. `mood` is happy, wow, sad, shrug or busy; it is in the eyebrows.
const wire='M-6 11V-11a8 8 0 0 1 16 0V15a13 13 0 0 1-26 0V-15a17 17 0 0 1 34 0V9';
const looks={ // left brow, right brow, where the eyes look, how big they are, and one thing more
 happy:['M-19-27q7-8 14-3','M5-30q8-5 14 3',[1,-1],4.6,''],
 busy:['M-19-25l14 1','M5-24l14-1',[2,3],4,''],
 wow:['M-20-33q7-8 14-3','M6-36q8-5 14 3',[0,0],2.6,''],
 sad:['M-20-23l13-6','M7-29l13 6',[0,3],4,'<path d="M-15-2q-5 8 0 10t0-10" fill="#6fa8dc"/>'],
 shrug:['M-19-24l14 1','M5-33q8-6 14 1',[4,-2],4,'']};
export const bot=(x,y,k=1,mood='happy',id='')=>{const [l,r,[dx,dy],size,more]=looks[mood],eye=x=>`<ellipse cx="${x}" cy="-13" rx="9.5" ry="10.5" fill="#fff" stroke="#3a2a1c" stroke-width="1.8"/><circle cx="${x+dx}" cy="${-12+dy}" r="${size}" fill="#1f170e"/><circle cx="${x+dx-1.3}" cy="${-13.5+dy}" r="1.2" fill="#fff"/>`;
 return `<g ${id?`id="${id}"`:''} class="bot" style="transform:translate(${x}px,${y}px) scale(${k})"><g class="body"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${wire}" stroke="#8f3510" stroke-width="7.6"/><path d="${wire}" stroke="var(--route)" stroke-width="5"/><path d="${wire}" stroke="#ffc3a3" stroke-width="1.3" transform="translate(-1 -1)"/></g>${eye(-10)+eye(11)}<g fill="none" stroke="#1f170e" stroke-width="4" stroke-linecap="round"><path d="${l}"/><path d="${r}"/></g>${more}</g></g>`};
export const phone=(x,y,k,name,{gap=0,tilt=0,ring}={})=>`<g transform="translate(${x} ${y}) scale(${k}) rotate(${tilt} 110 210)"><rect x="-8" y="-8" width="236" height="436" rx="33" fill="#fff6e2" stroke="#d6c39b" stroke-width="2"/><rect width="220" height="420" rx="26" fill="var(--glass)" stroke="#e8dcc0" stroke-width="1.5"/>${screens[name](gap)}${ring?`<rect x="${ring[0]}" y="${ring[1]}" width="${ring[2]}" height="${ring[3]}" rx="14" fill="none" stroke="var(--route)" stroke-width="6"/>`:''}</g>`;
export const sticker=(x,y,s,f,tilt=-6,size=26)=>{const w=s.length*size*.56+44;return `<g transform="translate(${x} ${y}) rotate(${tilt})"><g class="pop"><rect x="${-w/2}" y="${-size}" width="${w}" height="${size*2}" rx="${size}" fill="var(--${f})" stroke="#0000001f" stroke-width="2"/><text y="${size*.34}" font-size="${size}" text-anchor="middle" font-weight="700">${s}</text></g></g>`};
const $=id=>document.getElementById(id),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// The run in the first screen: it walks the shop, and the second time something has changed.
const walk=[['home',112,216,'busy'],['plant',300,560,'busy'],['cart',300,560,'busy'],['done',392,300,'happy','Same!','mint'],['home',112,216,'busy'],['home',392,196,'wow','Changed','sun',1],['cart',300,560,'busy'],['cart',392,430,'sad','Broke','coral']];
export function hero(){const svg=$('hero');svg.innerHTML=`<g id="scr"></g><g id="say"></g>${bot(112,216,1.5,'busy','me')}`;
 let at=0,run=!calm;const face=m=>{const b=document.createElementNS('http://www.w3.org/2000/svg','g');b.innerHTML=bot(0,0,1,m);$('me').innerHTML=b.firstChild.innerHTML};
 const show=n=>{const [name,x,y,mood,word,f,gap]=walk[n];$('scr').innerHTML=phone(112,58,1.28,name,{gap:gap?46:0,ring:gap?[8,66,204,52]:null});$('me').style.transform=`translate(${x}px,${y}px) scale(1.5)`;face(mood);$('say').innerHTML=word?sticker(118,104,word,f,-7,30):''};
 const hold=v=>{run=v;$('hold').textContent=run?'Pause':'Play';svg.classList.toggle('still',!run)};
 $('hold').onclick=()=>hold(!run);hold(run);show(calm?3:0);setInterval(()=>{if(run&&!document.hidden)show(at=(at+1)%walk.length)},1900)}
const cards={learn:()=>phone(90,20,1,'home',{tilt:-5})+bot(330,150,1.5,'busy'),wrong:()=>phone(90,20,1,'address',{tilt:4,ring:[10,126,200,76]})+bot(66,120,1.5,'wow'),
 save:()=>[['add a plant','sun'],['wrong postcode','mint'],['pay for it','sun']].map(([s,f],i)=>`<g transform="translate(${36+i*12} ${40+i*84}) rotate(${[-2,1.5,-1][i]})"><rect width="300" height="66" rx="18" fill="var(--${f})" stroke="var(--line)" stroke-width="2"/>${T(24,42,s,23,'font-weight="800"')}</g>`).join('')+bot(350,250,1.4,'happy'),
 yes:()=>phone(40,24,.8,'pay',{tilt:-4})+phone(260,24,.8,'done',{tilt:3})+sticker(560,120,'Keep it','mint',-5,30)+sticker(560,220,'Not right','coral',4,30),
 again:()=>phone(50,24,.8,'home',{tilt:-3})+phone(290,24,.8,'home',{tilt:3,gap:46,ring:[8,66,204,52]})+sticker(590,130,'Changed','sun',6,32)+bot(590,220,1.5,'wow')};
export function home(){hero();for(const k in cards)$('c-'+k).innerHTML=cards[k]();for(const m of ['happy','wow','sad','shrug'])document.querySelectorAll(`[data-face=${m}]`).forEach(s=>s.innerHTML=bot(35,37,1,m))}
const journeys=[['Search for a plant','plain'],['Sign in with a wrong code','plain'],['Allow the camera','system'],['Open it with no internet','system'],['Pay with a payment app','other'],['Share a plant','other'],['Chat with a second person','two']];
const why={plain:'It stays inside your app, so any device can walk it.',other:'It opens another app. Your sign-ins and test money are there and nowhere else.',two:'The second person gets a simulated device of their own. You only add a second test account.',
 system:{apksim:'apksim runs one app and nothing around it: no permission dialog, and no switch for the internet.',emulator:'An emulator is a whole Android, so it has the permission dialog and can go offline.'}};
export function where(){let j=4,kind='apksim';$('picks').innerHTML=journeys.map(([n])=>`<button type="button" class="chip">${n}</button>`).join('');const b=[...$('picks').children];
 const draw=()=>{const [n,t]=journeys[j],own=t=='other'||(t=='system'&&kind=='apksim');b.forEach((x,i)=>x.setAttribute('aria-pressed',i==j));
 document.querySelectorAll('[data-kind]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.kind==kind));
 $('dest').innerHTML=`<svg viewBox="0 0 70 74" aria-hidden="true">${bot(35,37,1,own?'happy':'busy')}</svg>${n} runs on<strong>${own?'your primary device':kind=='apksim'?'a simulated device':'a copy of your emulator'}</strong><p>${t=='system'?why.system[kind]:why[t]}</p>`};
 b.forEach((x,i)=>x.onclick=()=>{j=i;draw()});document.querySelectorAll('[data-kind]').forEach(x=>x.onclick=()=>{kind=x.dataset.kind;draw()});draw()}
export function errand(){$('errand').innerHTML=phone(10,60,.86,'cart',{tilt:-4})+phone(280,60,.86,'pay')+phone(550,60,.86,'done',{tilt:4})+sticker(374,40,'One job: approve $24','sun',-2,24)+bot(484,372,1.35,'busy')+`<path d="M214 250h44m-14-14 14 14-14 14M488 250h44m-14-14 14 14-14 14" fill="none" stroke="var(--soft)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`}
export function copy(){document.querySelectorAll('.cmd').forEach(c=>{const b=document.createElement('button');b.type='button';b.textContent='Copy';b.onclick=async()=>{try{await navigator.clipboard.writeText(c.querySelector('pre').innerText);b.textContent='Copied'}catch{b.textContent='Select it'}setTimeout(()=>b.textContent='Copy',1600)};c.append(b)})}
export function devices(){$('d-own').innerHTML=phone(92,10,1,'pay')+bot(236,60,1.3,'happy');
 $('d-sim').innerHTML=phone(14,40,.5,'home',{tilt:-3})+phone(95,26,.5,'plant')+phone(176,40,.5,'address',{tilt:3});
 $('d-emu').innerHTML=phone(20,16,.86,'home')+phone(56,30,.86,'plant')+phone(92,44,.86,'cart')+bot(262,60,1,'busy')}
export function tabs(){const names=['local','github'],show=n=>names.forEach(m=>{$('t-'+m).setAttribute('aria-selected',m==n);$('t-'+m).setAttribute('aria-pressed',m==n);$('t-'+m).tabIndex=m==n?0:-1;$('p-'+m).hidden=m!=n});
 names.forEach((m,i)=>{$('t-'+m).onclick=()=>{show(m);history.replaceState(null,'','#'+m)};$('t-'+m).onkeydown=e=>{if(e.key=='ArrowRight'||e.key=='ArrowLeft'){const o=names[1-i];$('t-'+o).focus();$('t-'+o).click()}}});
 const from=()=>show(location.hash=='#github'?'github':'local');addEventListener('hashchange',from);from()}
export function guide(){const b=$('copyguide');b.onclick=async()=>{try{await navigator.clipboard.writeText(await (await fetch('afterdeploy-labels.md')).text());b.textContent='Copied'}catch{b.textContent='Use the download'}setTimeout(()=>b.textContent='Copy it',1800)}}
