import {projects, roles, toolkit, circuits} from './portfolio.js';

const byId = id => document.getElementById(id);
function chips(items) {
  return '<ul class="chips">' + items.map(item => '<li>' + item + '</li>').join('') + '</ul>';
}

const categories = ['All', 'Agentic AI', 'Infrastructure', 'AI/ML', 'Full stack', 'Mobile', 'Web app'];
let category = 'All';
let expanded = false;
const filters = byId('filters');
const more = byId('more-projects');
for (const label of categories) {
  const button = document.createElement('button');
  button.textContent = label;
  button.onclick = () => { category = label; expanded = false; renderProjects(); };
  filters.append(button);
}
function renderProjects() {
  const matches = projects.filter(p => category === 'All' || p.categories.includes(category));
  const visible = expanded ? matches : matches.slice(0,6);
  byId('infrastructure-work').hidden = category !== 'Infrastructure';
  for (const b of filters.children) b.setAttribute('aria-pressed', String(b.textContent === category));
  byId('project-count').textContent = visible.length + ' of ' + matches.length + ' projects';
  byId('project-grid').innerHTML = visible.map(p => {
    const picture = p.image
      ? '<img loading="lazy" width="700" height="370" alt="" src="assets/projects/' + p.image + '.webp">'
      : '<div class="terraform-art" aria-hidden="true"><span>resource</span><b>{ }</b><span>aws · terraform</span></div>';
    const code = p.repo ? '<a aria-label="View '+p.name+' source on GitHub" href="https://github.com/hislordshipprof/'+p.repo+'" target="_blank" rel="noopener">Code ↗</a>' : '';
    const trace = ['opsly','callsphere'].includes(p.id) ? '<a href="#case-'+p.id+'">Trace a request ↓</a>' : '';
    return '<article id="project-'+p.id+'" class="project-card">'+picture+'<div class="card-body"><p class="tiny">'+p.categories.join(' / ')+'</p><h3>'+p.name+'</h3><p>'+p.summary+'</p>'+chips(p.stack)+'</div><div class="card-links">'+trace+'<button data-ask="Tell me about '+p.name+'">Ask Mini Ben ↗</button>'+code+'</div></article>';
  }).join('');
  more.hidden = matches.length <= 6;
  more.textContent = expanded ? 'Show fewer projects ↑' : 'View all ' + matches.length + ' projects ↓';
  more.setAttribute('aria-expanded',String(expanded));
}
more.onclick = () => {
  expanded = !expanded;
  renderProjects();
  if (!expanded) byId('projects').scrollIntoView();
};
function revealProject() {
  if (!location.hash.startsWith('#project-') || byId(location.hash.slice(1))) return;
  if (!projects.some(p => '#project-'+p.id === location.hash)) return;
  category = 'All'; expanded = true; renderProjects();
  byId(location.hash.slice(1)).scrollIntoView();
}
renderProjects();
window.addEventListener('hashchange',revealProject);
revealProject();

byId('toolkit').innerHTML = toolkit.map(([name,tech]) => '<article><h3>'+name+'</h3>'+chips(tech.split(' · '))+'</article>').join('');
byId('history').innerHTML = roles.map(r => '<article id="role-'+r.id+'"><span class="tiny">'+r.dates+'</span><div><h3>'+r.name+'</h3><p>'+r.role+'</p></div><div><ul class="role-bullets">'+r.bullets.map(b=>'<li>'+b+'</li>').join('')+'</ul>'+chips(r.stack)+'</div></article>').join('');

const menu = byId('circuit-menu');
let selectedCircuit = 0;
function selectStep(index) {
  const circuit = circuits[selectedCircuit];
  for (const [i,b] of [...byId('station-track').querySelectorAll('button')].entries()) b.setAttribute('aria-pressed', String(i === index));
  byId('station-note').textContent = circuit.steps[index][1];
}
function selectCircuit(index) {
  selectedCircuit = index;
  const c = circuits[index];
  [...menu.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  byId('station-company').textContent = c.company;
  byId('station-title').textContent = c.name;
  byId('station-summary').textContent = c.summary;
  byId('station-track').replaceChildren(...c.steps.map(([name],i) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => selectStep(i);
    li.append(button); return li;
  }));
  selectStep(0);
}
circuits.forEach((c,i) => {
  const button = document.createElement('button');
  button.innerHTML = '<span>'+c.label+'</span><span aria-hidden="true">→</span>';
  button.onclick = () => selectCircuit(i);
  menu.append(button);
});
function revealCircuit() {
  const index = circuits.findIndex(c=>'#walkthrough-'+c.id===location.hash);
  if(index<0) return;
  selectCircuit(index);
  byId('systems').scrollIntoView();
}
selectCircuit(0);
revealCircuit();
window.addEventListener('hashchange',revealCircuit);

const dock = document.querySelector('.ben-dock');
new IntersectionObserver(([entry]) => { dock.hidden = entry.isIntersecting; }).observe(document.querySelector('.hero'));
