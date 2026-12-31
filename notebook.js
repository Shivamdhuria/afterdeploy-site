// What the agents write down, file by file. The formats are the real ones; the shop is made up.
const files=[
 {g:'You write',f:'knowledge.md',t:'What you tell the agent',s:'Things nobody can see on a screen: which test account to use, how to sign in, what to leave alone. Passwords are only named here; the real value stays in .env.',
  w:'You. The agent adds its questions at the end',u:'Scout reads it at the start. Verify reads it when it looks for something new',y:'Write it like a note to a new tester',
  x:`## Signing in
Use demo@example.com with the password
secret:DEMO_PASSWORD. The code is always 000000.

## Questions from the agent
- 2026-12-30, on \`checkout\`: The test wallet is
  empty. Can you add test money?`},
 {g:'The proof',f:'flows/',t:'The journeys',s:'One folder for each journey: a short recipe, and a picture of every step. This is the baseline. Once you approved it, it is what “works” means.',
  w:'Scout, after code replayed the journey from zero. You approve it',u:'Verify walks them on every change. Scout starts new journeys from them',y:'Approve or reject on the review page',
  x:`flow: cart
variant: add_a_plant
after: sign_in/success      # starts where that ends
steps:
- tap: {id: plant_tile, nth: 0}
  expect: plant             # and must land here
- tap: {id: add_to_cart}
  expect: cart`},
 {g:'The proof',f:'screens/',t:'The cases of a form',s:'One test for each screen that takes input, with every case in it: empty, too short, wrong, no internet. Each case ends with something code can check.',
  w:'The AI thinks of the cases. Code tries them and keeps the proof',u:'The map shows them. Scout does not test the same form twice',y:'Delete a case to have it made again',
  x:`screen: delivery
cases:
- name: postcode_too_short
  kind: short
  steps:
  - type: {into: postcode, text: '12'}
  proof: {disabled: continue}
  state: proved`},
 {g:'What it learned',f:'map.yaml',t:'What every press did',s:'The memory of each button: where it led, or that it did nothing. Without it, every run would press the same dead button again.',
  w:'Code, from what the phone showed',u:'Scout, to skip what is known. A new version of your app makes it look again',y:'Delete a line to have the button pressed again',
  x:`presses:
- screen: home
  state: ''                 # signed out
  control: open_wallet
  did: sign_in              # it led here
  times: 2
  version: 1.4.0 (52)`},
 {g:'What it learned',f:'states.yaml',t:'What changes the app',s:'Some buttons work only after something else, such as signing in or choosing a store. This file says what opened what, so scout goes back to the buttons that were closed before.',
  w:'Code, when a button leads somewhere new after a journey',u:'Scout, to put the app in the right state first',y:'Edit or delete any line. It is learned again',
  x:`states:
- enter: sign_in/success    # after this journey
  wall: sign_in             # this no longer stops you
  opens:
  - {screen: home, control: open_wallet, now: wallet}
  trust: 2`},
 {g:'What it learned',f:'memory.yaml',t:'Its gut feeling',s:'Tips the AI writes for itself about buttons nobody has pressed yet. Each tip makes a prediction, and code counts how often it was right. A tip that keeps being wrong is thrown away.',
  w:'The AI writes, code keeps score. When it is full, the weakest tip makes room',u:'Scout, to choose what to press first',y:'Edit any tip. Set how many it keeps with max_tips in config.yaml: 100 unless you say otherwise',
  x:`tips:
- tip: The category chips only filter the list,
    so one of them is enough.
  'on': home
  press: category_*
  does: same screen         # the prediction
  right: 3
  wrong: 0`},
 {g:'What it learned',f:'lessons.yaml',t:'What it learned the hard way',s:'A press was refused, something else was pressed first, and then it worked. That order is written down and shown on that screen the next time.',
  w:'Code, only when it really happened',u:'Scout, when it stands on that screen again',y:'Edit it, or delete it',
  x:`- screen: checkout
  control: pay
  lesson: 'Press \`choose_delivery\` first, and only
    then \`pay\`. Before that it was refused 2 times.'
  weight: 2                 # goes up or down with use`},
 {g:'What is left',f:'plan.yaml',t:'The to-do list',s:'Every button that was seen and never pressed, and how to get there. What failed twice is set aside, with the reason.',
  w:'Code, each time a journey is saved',u:'Scout, to choose where to go next',y:'Delete a line under tried to have it tried again',
  x:`controls:
- screen: plant
  reach: home/open_a_plant, at its end
  todo: [share, add_to_wishlist]
  tried:
    zoom: {tries: 2, why: 'nothing happens'}`},
 {g:'What is left',f:'map.html',t:'The map for people',s:'All of the above in one picture you open in a browser: every screen, joined by the journeys that cross it. What the last run added is green.',
  w:'Code, after each run',u:'You. The agents do not read it',y:'Click a screen to see its journeys and its cases',x:''}];
export function notebook(){const box=document.getElementById('notebook'),list=box.querySelector('.tabs'),panel=box.querySelector('.leaf');let last='';
 list.innerHTML=files.map((f,i)=>{const h=f.g==last?'':`<span class="group">${last=f.g}</span>`;return `${h}<button type="button" role="tab" id="n${i}" aria-controls="leaf">${f.f}<small>${f.t}</small></button>`}).join('');
 const b=[...list.querySelectorAll('button')],esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const show=i=>{const f=files[i];b.forEach((x,n)=>{x.setAttribute('aria-selected',n==i);x.tabIndex=n==i?0:-1});panel.setAttribute('aria-labelledby','n'+i);
  panel.innerHTML=`<h3>${f.t}</h3><p class="soft">${f.s}</p><dl><div><dt>Who writes it</dt><dd>${f.w}</dd></div><div><dt>Who uses it</dt><dd>${f.u}</dd></div><div><dt>What you can do</dt><dd>${f.y}</dd></div></dl>${f.x?`<pre tabindex="0"><code>${esc(f.x)}</code></pre>`:mini}`};
 b.forEach((x,i)=>{x.onclick=()=>{show(i);if(innerWidth<900)panel.scrollIntoView({block:'nearest',behavior:'smooth'})};x.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=(i+d+b.length)%b.length;b[n].focus();show(n)}}});show(0)}
import {phone} from './draw.js';
const mini=`<svg class="mini" viewBox="0 0 640 250" role="img" aria-label="Four screens of the shop joined by lines, one of them new and green"><g fill="none" stroke="#c9b68c" stroke-width="4"><path d="M130 125H200M290 125H360"/><path d="M450 125H520" stroke="#5c9a53"/></g>${phone(40,30,.42,'home')+phone(200,30,.42,'plant')+phone(360,30,.42,'cart')}<rect x="511" y="21" width="110" height="194" rx="20" fill="none" stroke="#5c9a53" stroke-width="5"/>${phone(520,30,.42,'done')}</svg>`;
