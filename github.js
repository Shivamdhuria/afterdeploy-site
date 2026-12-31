// The GitHub plan, to try: the line that waits for your Mac, and the comment that you answer. Nothing here is built yet.
import {phone} from './draw.js';
import {strip} from './review.js';
const pic=(n,o)=>`<svg viewBox="-14 -14 248 448" role="img" aria-label="The ${n} screen">${phone(0,0,1,n,o)}</svg>`;
function line(box){let awake=false,prs,busy=false,timer;
 const reset=()=>{clearTimeout(timer);busy=awake=false;prs=[{n:42,t:'Choose a pot size',push:1,s:'wait'},{n:43,t:'New order page',push:1,s:'wait'}];draw()};
 const say={wait:p=>`Waiting for your Mac, push ${p.push}`,run:p=>`Your Mac walks push ${p.on} now`,done:p=>`Done with push ${p.on}`};
 const next=()=>{if(!awake||busy)return;const p=prs.find(p=>p.s=='wait');if(!p)return;busy=true;p.s='run';p.on=p.push;draw();
  timer=setTimeout(()=>{busy=false;p.s=p.push>p.on?'wait':'done';draw();next()},2600)};
 const draw=()=>{const f=document.activeElement?.dataset?.do;box.innerHTML=`<div class="mac ${awake?'on':''}"><svg viewBox="0 0 220 150" aria-hidden="true"><rect x="30" y="8" width="160" height="106" rx="10" fill="#4a3a26"/><rect x="38" y="16" width="144" height="90" rx="4" fill="${awake?'#fffdf8':'#2a2117'}"/><path d="M12 122h196l-10 14H22Z" fill="#cdb98f"/>${awake?'<path d="M92 62l14 14 26-30" fill="none" stroke="#5c9a53" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>':'<text x="110" y="72" font-size="28" text-anchor="middle" style="fill:#cdb98f">z z z</text>'}</svg><b>${awake?'Your Mac is on':'Your Mac is asleep'}</b></div>
  <ul>${prs.map(p=>`<li class="${p.s}"><b>#${p.n} ${p.t}</b><span>${say[p.s](p)}</span></li>`).join('')}</ul>
  <div class="row"><button type="button" class="chip" data-do="wake">${awake?'Close the Mac':'Wake the Mac'}</button><button type="button" class="chip" data-do="push">Push to #42 again</button><button type="button" class="chip" data-do="reset">Start again</button></div>`;
  box.querySelector('[data-do=wake]').onclick=()=>{awake=!awake;if(!awake&&busy){clearTimeout(timer);busy=false;prs.forEach(p=>{if(p.s=='run')p.s='wait'})}draw();next()};
  box.querySelector('[data-do=push]').onclick=()=>{const p=prs[0];p.push++;if(p.s!='run')p.s='wait';draw();next()};box.querySelector('[data-do=reset]').onclick=reset;
  if(f)box.querySelector(`[data-do=${f}]`)?.focus({preventScroll:true})};reset()}
function comment(box){const answers=[];let mac=true;
 const opts=[['/approve plant/open_size_guide','<b>Approved. I added plant/open_size_guide to the baseline</b>, as a commit on this branch. It reaches <code>main</code> when you merge, and is checked on every change from then on.</p><p class="commit">Add to the baseline: plant/open_size_guide <span>.afterdeploy/baseline/flows/plant/open_size_guide</span>','n'],
 ['/reject plant/open_size_guide it is not ready','<b>Rejected. I did not add it, and the baseline stays as it was.</b> When you push again, scout looks at it again.','n'],
 ['/approve home/open_the_shop','<b>Approved. I updated the baseline</b> of home/open_the_shop with the new pictures and steps, as a commit on this branch. It reaches <code>main</code> when you merge.</p><p class="commit">Update the baseline: home/open_the_shop <span>.afterdeploy/baseline/flows/home/open_the_shop</span>','a'],
 ['/reject home/open_the_shop the gap is a mistake','<b>Rejected. The baseline stays as it was.</b> Your reason is written down. Push a fix, and I check it again.','a'],
 ['/approve cart/pay','<b>I cannot approve this. The baseline stays as it was.</b> cart/pay is broken, and I found no new way through it. Push a fix, and I check it again.','b']];
 const word=k=>{const a=answers.find(a=>a[2]==k);return a?a[0].startsWith('/approve')?', <b>approved</b>':', <b>rejected</b>':''};
 const draw=()=>{const used=new Set(answers.map(a=>a[2])),open=opts.map((o,i)=>[o,i]).filter(([o])=>!used.has(o[2])&&(mac||o[2]!='n'));
  box.innerHTML=`<div class="when" role="group" aria-label="When you look at the comment"><button type="button" class="chip" aria-pressed="${!mac}" data-mac="0">Before your Mac was on</button><button type="button" class="chip" aria-pressed="${mac}" data-mac="1">After</button></div>
  <article class="gh"><header><b>afterdeploy</b> commented on #42 Choose a pot size, push 3${mac?', updated by your Mac':''}</header><div class="body"><h3>${mac?'1 new, 1 changed, 1 broke':'1 changed, 1 broke, 3 are waiting'}</h3>
  <table class="stack"><tbody><tr><td>✅ Same</td><td>${mac?20:18} journeys</td></tr>${mac?`<tr><td>✨ New</td><td>plant/open_size_guide${word('n')}</td></tr>`:''}<tr><td>👀 Changed</td><td>home/open_the_shop${word('a')}</td></tr><tr><td>❌ Broke</td><td>cart/pay: expected order_placed, landed on cart</td></tr>${mac?'':'<tr><td>⏳ Waiting for the primary device</td><td>cart/pay_with_wallet, plant/share, and scout has to look at the new “Size guide” button</td></tr>'}</tbody></table>
  ${mac?`<div><p><b>plant/open_size_guide</b> is new. This change adds a size guide. No journey went there, so scout did, and recorded it.</p>${strip([['plant','plant'],['size','size','tap add_to_cart'],['size_guide','guide','tap size_guide',1]])}</div>`:''}
  <div><p><b>home/open_the_shop</b> changed: the gap above the plants grew. Nothing in the code change explains it.</p><div class="pair" style="margin-top:10px"><figure><figcaption>Before</figcaption>${pic('home')}</figure><figure><figcaption>After</figcaption>${pic('home',{gap:46,ring:[8,66,204,52]})}</figure></div></div></div></article>
  ${answers.map(a=>`<article class="gh you"><header><b>you</b> commented</header><div class="body"><code>${a[0]}</code></div></article><article class="gh"><header><b>afterdeploy</b> answered</header><div class="body"><p>${a[1]}</p></div></article>`).join('')}
  <div class="reply" aria-live="polite">${open.length?`<span>Answer it:</span>${open.map(([o,i])=>`<button type="button" data-i="${i}"><code>${o[0]}</code></button>`).join('')}`:'<button type="button" data-again>Start again</button>'}</div>`;
  box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{answers.push(opts[b.dataset.i]);draw();box.querySelector('.reply button')?.focus({preventScroll:true})});
  box.querySelectorAll('[data-mac]').forEach(b=>b.onclick=()=>{mac=b.dataset.mac=='1';answers.length=0;draw();box.querySelector(`[data-mac="${+mac}"]`).focus({preventScroll:true})});
  const again=box.querySelector('[data-again]');if(again)again.onclick=()=>{answers.length=0;draw()}};draw()}
export const github=()=>{line(document.getElementById('line'));comment(document.getElementById('comment'))};
