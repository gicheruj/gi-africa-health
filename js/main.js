const partnerLogos=[];
const logoRow=document.querySelector('.logo-row');
for(const {name,src} of partnerLogos){const image=new Image();image.alt=name;image.onload=()=>{logoRow.append(image);logoRow.parentElement.hidden=false};image.src=src}
const q=s=>document.querySelector(s),nav=q('nav'),m=q('#menu');m.onclick=()=>m.setAttribute('aria-expanded',nav.classList.toggle('open'));nav.onclick=()=>{nav.classList.remove('open');m.setAttribute('aria-expanded',false)}
const h=q('h1'),p=q('.hero p'),slides=[[h.innerHTML,p.textContent],['Trusted voices.<br><span>Clear guidance.</span>','We train influencers, podcasters and other content creators to share accurate health information with their online communities.'],['From a post<br><span>to an enquiry.</span>','We advise care teams on how to turn interest on social media into patient enquiries and respond to requests for care.']],buttons=[...document.querySelectorAll('.controls button')],pause=q('#pause');let n=0,t;
function show(i){n=i;document.querySelectorAll(".photos img").forEach((img,j)=>img.classList.toggle("active",i===j));h.innerHTML=slides[i][0];p.textContent=slides[i][1];buttons.slice(0,3).forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',j===i)})}
function run(active){clearInterval(t);t=active?setInterval(()=>show((n+1)%3),6500):null;pause.textContent=t?'Ⅱ':'▶';pause.setAttribute('aria-label',t?'Pause slideshow':'Play slideshow');q('.hero').classList.toggle('paused',!t)}
buttons.forEach((b,i)=>b.onclick=()=>{run(false);show(i)});pause.onclick=()=>run(!t);show(0);run(!matchMedia('(prefers-reduced-motion: reduce)').matches)
const stages=[
['Attention','We help the host open with a question listeners recognise. “If I feel fine, why check my blood pressure?”'],
['Awareness','We train the host to explain that hypertension can go unnoticed and to direct listeners to a health professional.'],
['Understanding','We help the host explain what a blood pressure check involves and where listeners can find reliable information.'],
['Intention','Brian wants to know what screening costs. We advise the provider to make prices and available times easy to compare before anyone needs to book.'],
['Health Action','Brian chooses a Saturday screening. We help the provider distinguish interest in the episode from a decision to use the service.'],
['Continued Care','Brian asks what his reading means and discusses his options with a health professional before deciding what to do next.'],
['Population Insight','We look at patterns in anonymised questions, link clicks and screening enquiries. If cost comes up often, we recommend explaining fees earlier in the episode.']
];
const steps=q('#steps');stages.forEach(([name,copy],i)=>{const b=document.createElement('button');b.textContent=name;steps.append(b);b.onclick=()=>{for(const el of steps.children){el.classList.toggle('on',el===b);el.setAttribute('aria-pressed',el===b)}q('#example').textContent=copy}});steps.firstChild.click()
