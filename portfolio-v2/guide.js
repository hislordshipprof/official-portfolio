import {retrieve} from './retrieval.js';
import {planConversation, referencedExample} from './conversation.js';

const get = id => document.getElementById(id);
const dialog = get('guide');
const input = get('question');
const status = get('guide-status');
const log = get('conversation');
const choices = get('choices');
const suggestions = ['Why would Benjamin be a good fit for an AI infrastructure role?', 'Compare OPSLY and CallSphere.', 'How does he verify AI-generated code?'];

let previousGroup;
let previousStep;
let examples = [];
let lastQuestion = '';
let worker;
let serial = 0;
let timer;
let trailNotes = [];
let trailIndex = 0;
let trailTrigger;
function node(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}
function setState(state,message) {
  dialog.dataset.state = state;
  status.textContent = message;
}
function cancelPending() {
  clearTimeout(timer);
  if (dialog.dataset.state === 'thinking') { worker?.terminate(); worker = undefined; }
  serial++;
}
function suggest(items) {
  choices.replaceChildren(...items.map(text=>{
    const b=node('button','',text); b.type='button'; b.onclick=()=>ask(text); return b;
  }));
}
function reset() {
  cancelPending(); previousGroup=undefined; previousStep=undefined; examples=[]; lastQuestion=''; input.value='';
  log.replaceChildren(node('p','ben-greeting','Hi, I’m Mini Ben. What are you hiring for? I can connect the work that fits your team, or walk through a particular engineering decision.'),
    node('p','model-note','Some factual questions load a 108 MB model on this device. You can read the supporting notes right away.'));
  suggest(suggestions);
  setState('ready','Questions stay in this browser.');
}
function addSource(parent,hit) {
  const a=node('a','source-link',hit.label+' ↗');
  a.href=hit.href;
  if (hit.href.startsWith('#')) {
    a.onclick=()=>{
      dialog.close();
      // A source can refer to a project hidden by the current gallery filter.
      requestAnimationFrame(()=>window.dispatchEvent(new Event('hashchange')));
    };
  } else { a.target='_blank'; a.rel='noopener'; }
  parent.append(a);
}

function visitTrail(index) {
  trailIndex=index;
  const note=trailNotes[index];
  const trail=get('evidence-trail');
  trail.hidden=false;
  get('trail-position').textContent=(index+1)+' / '+trailNotes.length+' · '+note.label;
  get('trail-back').disabled=index===0;
  get('trail-next').hidden=index===trailNotes.length-1;
  if (location.hash!==note.href) location.hash=note.href;
  else window.dispatchEvent(new Event('hashchange'));
  const dest=document.getElementById(note.href.slice(1));
  dest?.scrollIntoView({block:'start'});
  const focusTarget=index===trailNotes.length-1 ? get('trail-close') : get('trail-next');
  focusTarget.focus({preventScroll:true});
}
function returnToChat() {
  get('evidence-trail').hidden=true;
  dialog.showModal();
  (trailTrigger?.isConnected ? trailTrigger : input).focus({preventScroll:true});
}
get('trail-back').onclick=()=>visitTrail(trailIndex-1);
get('trail-next').onclick=()=>visitTrail(trailIndex+1);
get('trail-close').onclick=returnToChat;
function ask(raw) {
  const question=raw.trim();
  if (!question) return;
  const prior=previousGroup;
  const priorQuestion=lastQuestion;
  cancelPending();
  const id=serial;
  const turn=planConversation(question,examples,prior,previousStep);
  previousStep=turn?.step;
  if (log.querySelector('.ben-greeting')) log.replaceChildren();
  log.append(node('p','visitor-message',question));
  const reply=node('article','ben-reply','');
  log.append(reply);
  input.value='';
  const viewport=document.querySelector('.guide-body');
  if (turn) {
    if (turn.groups.length) {
      if (turn.groups.length>1 || !examples.includes(turn.groups[0])) examples=turn.groups;
      previousGroup=turn.groups[0]; lastQuestion=question;
    }
    if (turn.intro) reply.append(node('p','conversational-lead',turn.intro));
    for (const note of turn.notes) {
      const passage=node('div','linked-note','');
      passage.append(node('p','',note.body));
      addSource(passage,note);
      reply.append(passage);
    }
    const destinations=turn.notes.filter(note=>note.href.startsWith('#'));
    if (destinations.length>1) {
      const tour=node('button','tour-button','Walk through these '+destinations.length+' examples →');
      tour.onclick=()=>{
        trailNotes=destinations; trailTrigger=tour;
        dialog.close(); visitTrail(0);
      };
      reply.append(tour);
    }
    suggest(turn.suggestions.filter(q=>q!==question));
    setState('answered','Answered from the portfolio on this device.');
    // A longer answer should open at its first sentence.
    viewport.scrollTop += reply.getBoundingClientRect().top - viewport.getBoundingClientRect().top - 16;
    input.focus({preventScroll:true}); return;
  }
  const referred = referencedExample(question,examples);
  const searchQuestion = referred ? question+' '+referred.replaceAll('-',' ') : question;
  const hits=retrieve(searchQuestion,prior);
  if (!hits.length) {
    reply.append(node('p','','I couldn’t find that detail in Benjamin’s portfolio. Try a project name, a technology or a role from his résumé.'));
    previousGroup=undefined; examples=[]; lastQuestion='';
    suggest(suggestions.slice(0,2));
    setState('ready','Questions stay in this browser.');
    viewport.scrollTop=viewport.scrollHeight;
    input.focus(); return;
  }
  previousGroup=hits[0].group; lastQuestion=question;
  if (!examples.includes(previousGroup)) examples=[previousGroup];
  // Publish the matching evidence immediately, including on devices without WASM.
  const leading=node('p','answer-text',hits[0].body);
  reply.append(leading);
  const citations=node('div','sources','');
  addSource(citations,hits[0]);
  reply.append(citations);
  const next=hits[0].group==='lynton'
    ? ['Why combine rules with Claude at Lynton?', 'What did the Lynton verification checks cover?']
    : ['What stack did he use there?', 'How does he verify AI-generated code?'];
  suggest(next.filter(q=>q!==question).slice(0,2));
  viewport.scrollTop=viewport.scrollHeight;
  input.focus();
  const finish=(text,failed=false)=>{
    if (id!==serial) return;
    clearTimeout(timer);
    // Accept only a verifiable answer span. Always show the evidence with it.
    const normal=s=>s.toLowerCase().replace(/[^\p{L}\p{N}%]+/gu,' ').trim();
    const excerpt=normal(text||'');
    const match=excerpt.length>=3 && hits.find(h=>normal(h.body).includes(excerpt));
    if (match && excerpt!==normal(leading.textContent)) {
      const headline=node('strong','short-answer',text.trim());
      reply.prepend(headline);
      leading.textContent=match.body;
      citations.replaceChildren(); addSource(citations,match);
    }
    setState('answered',failed?'Local evidence search · questions stay here.':'Answered on this device.');
  };
  try {
    worker ??= new Worker(new URL('./model-worker.js',import.meta.url),{type:'module'});
    setState('thinking','Reading the matching notes on this device…');
    worker.onmessage=({data})=>{ if(data.id===id) finish(data.text,data.error); };
    worker.onerror=()=>{ worker?.terminate(); worker=undefined; finish('',true); };
    const followup=prior===previousGroup && priorQuestion && /\b(it|there|that|they|those|its|this|more)\b/i.test(question);
    const prompt=followup ? 'Regarding '+hits[0].label+', '+question : question;
    worker.postMessage({id,question:prompt,passages:hits.map(h=>h.body)});
    timer=setTimeout(()=>{worker?.terminate(); worker=undefined; finish('',true);},45000);
  } catch { finish('',true); }
}
document.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-guide],[data-topic],[data-ask]');
  if (!trigger) return;
  get('evidence-trail').hidden=true;
  dialog.showModal(); input.focus();
  if(trigger.dataset.ask) ask(trigger.dataset.ask);
  if(trigger.dataset.topic==='lynton') ask('How does the Lynton migration work?');
});
get('ask-form').onsubmit=e=>{e.preventDefault();ask(input.value);};
input.addEventListener('input',()=>{if(dialog.dataset.state!=='thinking') setState(input.value?'listening':'ready',input.value?'Listening…':'Questions stay in this browser.');});
get('new-chat').onclick=()=>{reset();input.focus();};
document.querySelector('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{
  if(e.target!==dialog) return;
  const b=dialog.getBoundingClientRect();
  if(e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom) dialog.close();
};
reset();
