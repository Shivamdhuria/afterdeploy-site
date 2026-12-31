// The review page of Afterdeploy, to try: the same words and the same rules, with the made-up shop.
import {phone} from './draw.js';
const pic=(name,o)=>`<svg viewBox="-14 -14 248 448" role="img" aria-label="The ${name} screen">${phone(0,0,1,name,o)}</svg>`;
const strip=list=>`<div class="strip" tabindex="0" role="group" aria-label="The journey, screen by screen">${list.map(([name,shot,did,mark],n)=>`${n?`<span class="did">${did}</span>`:''}<figure${mark?' class="new"':''}><figcaption>${name}${mark?' <i class="tag good">new screen</i>':''}</figcaption>${pic(shot)}</figure>`).join('')}</div>`;
const pair=(step,tag,kind,b,a,what,why='')=>`<div class="pairs"><div class="pair"><figure><figcaption>Before</figcaption>${pic(...b)}</figure><figure><figcaption>After</figcaption>${pic(...a)}</figure></div><div><strong>${step}</strong> <i class="tag ${kind}">${tag}</i><p>${what}</p>${why?`<p class="soft">${why}</p>`:''}</div></div>`;
const runs={
 scout:{title:'New journeys from scout',mode:'These journeys are in the baseline already, because later ones start from them. Approve keeps a journey. Reject takes it out.',
  yes:'It stays in the baseline, signed with your name.',no:'Taken out of the baseline. Scout can find it again in a later run.',cards:[
  {id:'cart/add_a_plant',tag:'new journey',about:'Add a plant to the cart.',body:strip([['home','home'],['plant','plant','tap monstera'],['cart','cart','tap add_to_cart']])},
  {id:'cart/wrong_postcode',tag:'new journey',about:'A postcode that is too short is refused.',body:strip([['cart','cart'],['delivery','address','type postcode']])},
  {id:'cart/pay',tag:'new journey',about:'Pay for the cart. In the payment app: approve the $24 order.',body:strip([['cart','cart'],['payment app','pay','tap pay_button'],['order_placed','done','tap Approve']])}]},
 verify:{title:'#42 Choose a pot size',mode:'Dry run: Approve changes a copy. The real baseline stays as it is.',
  yes:'The baseline is updated with the new pictures and steps. Later changes are compared with it.',no:'The baseline stays as it was. Fix the code, and verify again.',cards:[
  {id:'cart/add_a_plant',tag:'recorded again',about:'The old steps do not reach the cart any more. Scout found the new way and recorded it.',
   body:pair('Step 2','broke','bad',['cart'],['size'],'expected cart, landed on size')+'<p class="soft">The new recording</p>'+strip([['home','home'],['plant','plant','tap monstera'],['size','size','tap add_to_cart',1],['cart','cart','tap size_m']])},
  {id:'plant/open_size_guide',tag:'new journey',yes:'Added to the baseline. From now on it is checked on every change.',no:'Not added. The baseline stays as it was, and nobody checks this screen.',
   about:'This change adds a size guide. No journey went there, so scout did, and recorded it.',body:strip([['plant','plant'],['size','size','tap add_to_cart'],['size_guide','guide','tap size_guide',1]])},
  {id:'home/open_the_shop',tag:'changed',body:pair('Step 1 · home','unexpected','bad',['home'],['home',{gap:46,ring:[8,66,204,52]}],'The gap above the plants grew.','Nothing in the code change explains it.')}],
  after:`<h4>Could not record again: nothing to approve</h4><section class="item"><div class="line"><b>cart/pay</b><i class="tag bad">broke</i></div>${pair('Step 1','broke','bad',['done'],['cart'],'expected order_placed, landed on cart','The Pay button does nothing now. This one is for the developer.')}</section>
   <h4>Could not test: run these again</h4><section class="item"><p>plant/share: it needs another app, and the primary device is Pixel 9, and this is Medium_Phone</p></section>`}};
function window_(box){const run=runs[box.dataset.review],said={};let over=false;
 const draw=focus=>{const keep=[...box.querySelectorAll('.strip')].map(s=>s.scrollLeft),left=run.cards.filter(c=>!said[c.id]).length;
  box.innerHTML=`<div class="bar" aria-hidden="true"><i></i><i></i><i></i><span>afterdeploy review, on your computer only</span></div>
  <div class="head"><h3>${run.title}</h3><span aria-live="polite">${left?`${left} of ${run.cards.length} to decide`:'All decided'}</span>${over?'':left>1?'<button class="yes" data-all>Approve all</button>':''}<button data-end>${over||!left?'Start again':'Finish'}</button></div>
  <div class="page">${over?'<p class="mode">The review is closed. What you did not decide stays open: run <code>afterdeploy review</code> to go on.</p>':`<p class="mode">${run.mode}</p>`+run.cards.map(c=>{const s=said[c.id];
   return `<section class="item ${s||''}"><div class="line"><b>${c.id}</b><i class="tag">${c.tag}</i>${s?`<i class="tag ${s=='yes'?'good':'bad'}">${s=='yes'?'approved':'rejected'}</i>`:''}<span class="acts">${s=='yes'?'':`<button class="yes" data-say="yes" data-id="${c.id}">Approve</button>`}${s?'':`<button data-say="no" data-id="${c.id}">Reject</button>`}</span></div>${s?`<p class="so">${c[s]||run[s]}</p>`:''}${c.about?`<p class="soft">${c.about}</p>`:''}${c.body}</section>`}).join('')+(run.after||'')}</div>`;
  box.querySelectorAll('.strip').forEach((s,n)=>s.scrollLeft=keep[n]||0);
  box.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>{said[b.dataset.id]=b.dataset.say;draw(true)});
  const all=box.querySelector('[data-all]');if(all)all.onclick=()=>{run.cards.forEach(c=>said[c.id]??='yes');draw(true)};
  box.querySelector('[data-end]').onclick=()=>{if(over||!left){over=false;for(const k in said)delete said[k]}else over=true;draw(true)};
  if(focus)box.querySelector('[data-end]').focus({preventScroll:true})};
 draw()}
export {strip};
export const reviews=()=>document.querySelectorAll('[data-review]').forEach(window_);
