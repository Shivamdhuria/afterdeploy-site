// The two agents as graphs. Press a box to read what it does, or watch the agent walk it.
import {bot} from './draw.js';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fill={ai:'#f6b48f',code:'#fffdf8',device:'#cfe0b4',you:'#fbd982'},who={ai:'The AI decides',code:'Code decides',device:'On a device',you:'You decide'};
// id: [x, y, kind, title, second line, what it does]
const scout={nodes:{
 ready:[20,50,'code','Ready?','key, device, lock','Checks that the device answers, wakes it and unlocks it. When something is missing the run stops here and says what.'],
 fresh:[270,50,'code','Fresh start','wipe and open the app','Wipes the data of your app and opens it, so each run begins the same way.'],
 place:[520,50,'code','Go to new ground','what is not pressed yet','Walks a saved journey to the screen where the most is left to press. It costs no AI call.'],
 think:[790,40,'ai','Look and choose','one step at a time','Reads the names on the screen, or looks at a picture of it, and picks one thing to do: press, type, swipe, or give a wrong value on purpose.'],
 guard:[985,235,'code','May it do that?','your rules','Stops what you said is never pressed. In a payment app it asks for the test words and for one named job.'],
 act:[790,410,'device','Do it','on your primary device','Presses it, and reads what the app shows then. The next turn begins with that.'],
 stuck:[595,235,'code','Getting anywhere?','time, money, loops','Counts time, money and calls. An agent that goes in circles is told so, then moved on, then stopped.'],
 prove:[395,410,'code','Prove the journey','replay from zero','When the AI says a journey is complete, code replays it from a fresh start with nobody steering. It is saved only if every step holds.'],
 you:[60,410,'you','You approve','keep it, or not','You see each new journey as a row of screens. What you keep is what “works” means from now on.']},
 edges:['M220 93H262','M470 93H512','M720 93H782','M1020 105C1065 125 1085 165 1085 227','M1085 321C1085 380 1070 440 1028 456','M790 440C715 425 695 380 695 329','M695 235C695 180 735 140 782 122','M790 470H603','M395 453H268'],
 tour:['ready','fresh','place','think','guard','act','stuck','think','guard','act','prove','you']};
const verify={nodes:{
 read:[20,50,'code','Read the change','branch or pull request','Reads which files changed. It only accepts repositories that you listed, because it is going to run that code.'],
 build:[270,50,'code','Build two apps','before and after','Builds the app without the change and with it, so that like is compared with like.'],
 pick:[520,50,'code','Pick journeys','what it can touch','Finds the screens that use the changed files, and the journeys that pass them. When it is not sure, it walks them all.'],
 split:[790,50,'code','Choose the device','from the saved steps','Another app needs your primary device. What stays in your app goes to simulated devices. The same journey always gets the same answer.'],
 sim:[655,225,'device','Simulated devices','several at once','Each one walks the saved steps on both builds. A journey that stops here gets a second chance on your primary device.'],
 own:[930,225,'device','Primary device','one after the other','Walks the journeys that open other apps, and whatever stopped on a simulated device.'],
 look:[790,400,'ai','Compare the pictures','before and after','Looks at each pair of screens and reads the code change. Did you mean this, or is it a surprise? Then comes the next journey.'],
 fresh:[395,410,'ai','Look for new things','scout, with a lead','A new screen or button in the change? Scout gets one goal, such as “reach Help from the wallet”, records that journey and stops.'],
 you:[60,410,'you','You approve','one page','Changed, broke, new, removed, not tested: all on one page, with the pictures. What you approve becomes the new normal.']},
 edges:['M220 93H262','M470 93H512','M720 93H782','M850 145C835 180 800 190 775 217','M930 145C945 180 990 190 1015 217','M860 268H922','M775 311C790 350 815 370 840 392','M1040 311C1035 350 990 370 965 392','M1030 440C1230 410 1230 100 1030 93','M790 453H603','M395 453H268'],
 tour:['read','build','pick','split','sim','look','split','own','look','fresh','you']};
function draw(el,g){const size=k=>k=='think'||k=='look'?[230,g.nodes[k][2]=='ai'?106:86]:k=='act'||k=='split'?[230,86]:[200,86],svg=el.querySelector('svg'),say=el.querySelector('.told'),play=el.querySelector('.quiet');
 svg.innerHTML=`<defs><marker id="tip-${el.id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1L8 5L1 9" fill="none" stroke="#4a3a26" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><g fill="none" stroke="#4a3a26" stroke-width="3" stroke-linecap="round">${g.edges.map(d=>`<path d="${d}" marker-end="url(#tip-${el.id})"/>`).join('')}</g>`+
 Object.entries(g.nodes).map(([k,[x,y,kind,a,b]])=>{const [w,h]=size(k);return `<g class="node" data-k="${k}" role="button" tabindex="0" aria-label="${a}"><rect x="${x}" y="${y+5}" width="${w}" height="${h}" rx="20" fill="#5b431f" opacity=".13"/><g class="up"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${fill[kind]}" stroke="#cdb98f" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2-3}" text-anchor="middle" font-size="21" font-weight="700">${a}</text><text x="${x+w/2}" y="${y+h/2+21}" text-anchor="middle" font-size="16" font-weight="400">${b}</text></g></g>`}).join('')+`<g class="bot" style="transform:translate(0,0)">${bot(0,0,1,'happy')}</g>`;
 const me=svg.lastChild,all=[...svg.querySelectorAll('.node')];let at=0,run=!calm;
 const show=k=>{const [x,y,kind,a,,text]=g.nodes[k],[w]=size(k);me.style.transform=`translate(${x+w-4}px,${y}px)`;all.forEach(n=>n.classList.toggle('on',n.dataset.k==k));const box=svg.parentElement,s=svg.clientWidth/1200;if(box.scrollWidth>box.clientWidth)box.scrollTo({left:(x+w/2)*s-box.clientWidth/2,behavior:calm?'auto':'smooth'});say.innerHTML=`<h3>${a}</h3><b style="background:${fill[kind]}">${who[kind]}</b><p>${text}</p>`};
 const hold=v=>{run=v;play.textContent=run?'Pause':'Play'};
 all.forEach(n=>{const go=()=>{hold(false);at=g.tour.indexOf(n.dataset.k);show(n.dataset.k)};n.onclick=go;n.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();go()}}});
 play.onclick=()=>hold(!run);hold(run);show(g.tour[0]);setInterval(()=>{if(run&&!document.hidden){at=(at+1)%g.tour.length;show(g.tour[at])}},3400)}
export function agents(){draw(document.getElementById('g-scout'),scout);draw(document.getElementById('g-verify'),verify)}
