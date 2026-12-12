// PYALA website behaviour: FAQ, mobile menu, scroll animations, nomination form
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const faqs=[
 ['Who can apply?','Young Africans aged 18–30, or anyone that age working on an Africa-focused initiative, who has led something in the last 24 months.'],
 ['Can I nominate someone else?','Yes. You can nominate yourself or another young leader.'],
 ['Do I need a registered organisation?','No. We look at the impact of your work, not your status.'],
 ['What evidence do I need?','A short impact statement, a 3–5 minute video, links to your work and people who can confirm it.'],
 ['When do applications open?','Every February and March.']
];
$('#fq').innerHTML=faqs.map((f,i)=>`<div class="qa" data-rv><button type="button" aria-expanded="false" aria-controls="a${i}">${f[0]}<span class="pl" aria-hidden="true"></span></button><div class="an" id="a${i}"><div><p>${f[1]}</p></div></div></div>`).join('');
$$('.qa button').forEach(b=>b.addEventListener('click',()=>{const q=b.parentElement,o=!q.classList.contains('op');$$('.qa').forEach(x=>{x.classList.remove('op');$('button',x).setAttribute('aria-expanded','false')});if(o){q.classList.add('op');b.setAttribute('aria-expanded','true')}}));

const hd=$('#hd'),mb=$('#mb');
const setM=o=>{hd.classList.toggle('op',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')};
mb.addEventListener('click',()=>setM(!hd.classList.contains('op')));
$$('#dr a').forEach(a=>a.addEventListener('click',()=>setM(false)));
document.addEventListener('click',e=>{if(!hd.contains(e.target))setM(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setM(false)});
addEventListener('scroll',()=>hd.classList.toggle('sh',scrollY>10),{passive:true});

if(typeof IntersectionObserver!=='undefined'){
 const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const s=[...e.target.parentElement.children].filter(x=>x.hasAttribute('data-rv'));e.target.style.transitionDelay=Math.min(s.indexOf(e.target)*80,400)+'ms';e.target.classList.add('in');ro.unobserve(e.target)}}),{threshold:.12});
 $$('[data-rv]').forEach(el=>ro.observe(el));
 const so=new IntersectionObserver(es=>{if(es[0].isIntersecting){$('#stc').classList.add('in-view');so.disconnect()}},{threshold:.3});so.observe($('#stc'));
 const lk=$$('.nl a:not(.btn)');const ao=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)lk.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
 lk.forEach(a=>{const s=$(a.getAttribute('href'));if(s)ao.observe(s)});
}else{$$('[data-rv]').forEach(el=>el.classList.add('in'));$('#stc').classList.add('in-view')}
/* ---- nomination form ---- */
const cats=[
 ['Education','Expanding access to learning','<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5"/>'],
 ['Agriculture & Food','Food production and livelihoods','<path d="M12 21V10"/><path d="M12 14c-4 0-6-2.5-6-6 3.5 0 6 2 6 6zM12 11c0-3.5 2.5-6 6-6 0 3.5-2 6-6 6z"/>'],
 ['AI & Technology','Tech that solves real problems','<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'],
 ['Climate','Practical environmental action','<path d="M12 3c4 4 6 7 6 10a6 6 0 01-12 0c0-3 2-6 6-10z"/>'],
 ['Governance','Participation and accountability','<path d="M3 9l9-5 9 5"/><path d="M5 9v9M10 9v9M14 9v9M19 9v9M3 21h18"/>']
];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('#c5').innerHTML=cats.map(c=>`<label class="opt"><input type="radio" name="cat" value="${esc(c[0])}"><span><svg viewBox="0 0 24 24" aria-hidden="true">${c[2]}</svg><span><b>${esc(c[0])}</b><br><small>${c[1]}</small></span></span></label>`).join('');

const f=$('#nf'),steps=$$('.stp',f),pgs=$$('.pg',f),bk=$('#bk'),nx=$('#nx');
let cur=0;
const isOther=()=>f.type.value==='other';
const show=i=>{cur=i;steps.forEach((s,j)=>s.classList.toggle('on',j===i));pgs.forEach((p,j)=>p.classList.toggle('on',j<=i));bk.hidden=i===0;nx.textContent=i===2?'Submit nomination':'Continue →';
 if(i===2){$('#sum').innerHTML=`Nominating <b>${esc(f.nm.value)}</b> (${esc(f.ag.value)}, ${esc(f.co.value)}) for <b>${esc(f.cat.value)}</b>.`}};
f.querySelectorAll('input[name=type]').forEach(r=>r.addEventListener('change',()=>{$('#nomr').classList.toggle('on',isOther());$('label[for=nm]').textContent=isOther()?'Nominee’s full name':'Your full name';$('label[for=ag]').textContent=isOther()?'Nominee’s age':'Your age';$('label[for=em]').textContent=isOther()?'Nominee’s email':'Your email'}));
f.querySelectorAll('input[name=type]')[0].dispatchEvent(new Event('change'));

const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const rules={
 nm:v=>v.trim().length>1?'':'Enter a full name.',
 ag:v=>(+v>=18&&+v<=30)?'':'Nominees must be aged 18 to 30.',
 co:v=>v.trim()?'':'Enter a country.',
 em:v=>emailOk(v)?'':'Enter a valid email.',
 yn:v=>!isOther()||v.trim().length>1?'':'Enter your name.',
 ye:v=>!isOther()||emailOk(v)?'':'Enter a valid email.',
 pj:v=>v.trim()?'':'Enter the project name.',
 pr:v=>+v>0?'':'Enter roughly how many people.',
 lk:v=>!v||/^https?:\/\/\S+\.\S+/.test(v)?'':'Enter a full link starting with https://',
 sm:v=>v.trim().length>=40?'':'Tell us a little more (at least 40 characters).'
};
const check=name=>{const el=f[name],m=rules[name](el.value),fd=el.closest('.fd');fd.classList.toggle('bad',!!m);fd.querySelector('.er').textContent=m;el.setAttribute('aria-invalid',!!m);return !m};
const stepFields=[['nm','ag','co','em','yn','ye'],[],['pj','pr','lk','sm']];
Object.keys(rules).forEach(n=>f[n].addEventListener('input',()=>{if(f[n].closest('.fd').classList.contains('bad'))check(n)}));
f.sm.addEventListener('input',()=>$('#cnt').textContent=f.sm.value.length+' / 600');
f.addEventListener('change',e=>{if(e.target.name==='cat')$('#cer').textContent=''});

f.addEventListener('submit',e=>{
 e.preventDefault();
 const res=stepFields[cur].map(check),bad=stepFields[cur][res.indexOf(false)];
 if(bad){f[bad].focus();return}
 if(cur===1&&!f.cat.value){$('#cer').textContent='Choose a category to continue.';return}
 if(cur<2){show(cur+1);$('#nominate').scrollIntoView({behavior:'smooth'});return}
 // TODO: send to backend (Formspree, Supabase, Google Sheets...)
 f.hidden=true;$('#done').hidden=false;$('#dmsg').textContent=`Thank you. ${f.nm.value.trim()}'s nomination for ${f.cat.value} has been received. We’ll email next steps.`;$('#done').focus();
});
bk.addEventListener('click',()=>show(cur-1));
$('#again').addEventListener('click',()=>{f.reset();$$('.fd',f).forEach(d=>{d.classList.remove('bad');d.querySelector('.er').textContent=''});$('#cnt').textContent='0 / 600';f.querySelectorAll('input[name=type]')[0].dispatchEvent(new Event('change'));f.hidden=false;$('#done').hidden=true;show(0);f.nm.focus()});

// category cards pre-select the category
$$('.ct').forEach((c,i)=>c.addEventListener('click',()=>{f.cat[i].checked=true;$('#cer').textContent=''}));

$('#yr').textContent=new Date().getFullYear();
}
