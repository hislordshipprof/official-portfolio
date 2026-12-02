import {mountRequestScenes} from './request-scenes.js';
import {requestStories} from './request-stories.js';

mountRequestScenes(document.querySelector('#request-cases'));
const labels = [
  ['HubL template', 'Syntax tree', 'Astro output'],
  ['Unresolved case', 'Bounded Claude API', 'Module candidate'],
  ['Candidate module', 'CI & isolation checks', 'Verified output']
];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const stories=[...document.querySelectorAll('.migration-story')].map(root=>{
  const board=root.querySelector('.schematic');
  const notes=[...root.querySelectorAll('.story-note')];
  const buttons=[...board.querySelectorAll('[data-stage]')];
  const story=requestStories.find(s=>s.id===root.dataset.story);
  let active=-1;
  function activationLine() {
    return window.innerWidth<=700 && window.innerHeight>540 ? board.offsetHeight+64 : window.innerHeight*.5;
  }
  function update() {
    const line=activationLine();
    let index=0;
    notes.forEach((note,i)=>{ if(note.getBoundingClientRect().top<=line+1) index=i; });
    if (active===index) return;
    active=index;
    board.dataset.phase=String(index);
    board.querySelector('[data-phase-label]').textContent=buttons[index].textContent;
    if (story) {
      board.querySelector('[data-component]').textContent=story.stages[index].label;
      board.querySelector('[data-artifact]').textContent=story.stages[index].artifact;
    } else {
      board.querySelectorAll('.callouts span').forEach((el,i)=>el.textContent=labels[index][i]);
    }
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(index===i)));
    notes.forEach((note,i)=>note.classList.toggle('current-note',i===index));
  }
  buttons.forEach((button,i)=>button.addEventListener('click',()=>{
    const top=scrollY+notes[i].getBoundingClientRect().top-activationLine()+12;
    window.scrollTo({top,behavior:reduced.matches?'instant':'smooth'});
  }));
  return {board,update};
});
function readStage() {
  for(const story of stories) story.update();
}
let pending=false;
function schedule() {
  if (pending) return;
  pending=true;
  requestAnimationFrame(()=>{pending=false; readStage();});
}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',schedule);
window.addEventListener('pageshow',schedule);
const sizes=new ResizeObserver(schedule);
for(const story of stories) sizes.observe(story.board);
readStage();

// Browsers without CSS view timelines can still ease newly visible sections in.
if (!CSS.supports('animation-timeline', 'view()')) {
  const reveal = new IntersectionObserver(entries=>{
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal.unobserve(entry.target);
      if (!reduced.matches) entry.target.animate(
        [{opacity:.75,translate:'0 14px'},{opacity:1,translate:'0 0'}],
        {duration:300,easing:'ease-out'}
      );
    }
  });
  document.querySelectorAll('.section-heading,.system-layout,.timeline article,.case-cover,.migration-intro').forEach(el=>reveal.observe(el));
}
