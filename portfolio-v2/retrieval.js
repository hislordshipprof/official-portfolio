import {projects, roles, toolkit, circuits} from './portfolio.js';
import {requestStories} from './request-stories.js';

const cv = 'assets/Benjamin-Agyekum-Resume.pdf';
const records = [];
function add(group,label,href,keywords,body) { records.push({group,label,href,keywords,body}); }
add('research','Does Fixing Break Security?','#research','research paper publications published scholar researchgate ESEM security regression infrastructure code repair','Benjamin Agyekum and Fabio Santos studied 5,968 scenarios to see whether AI repairs to infrastructure code broke previously passing security checks. Under their strictest detection method, 3.3% of scenarios showed a regression. The research section links to the paper, Google Scholar and ResearchGate.');
add('lynton','Lynton Agent CRM','#lynton-agent-crm','Okara AI framework agents natural language SEO analytics CRM CMS dashboards monitoring current building', 'Benjamin built Lynton Agent CRM, a framework with agents that help users manage CRM and CMS work in natural language. He also built the dashboards for SEO, analytics and workflow monitoring.');
add('lynton','Lynton client infrastructure','#lynton-delivery','hosting Cloudflare DNS domains configuration transfer deployment WordPress HubSpot Sveltia Astro client sites','Benjamin handles Cloudflare hosting and deployment, domain configuration and transfers. On client migrations from WordPress or HubSpot to Astro, he also sets up Sveltia CMS.');
for (const story of requestStories) {
  for (const stage of story.stages) add(story.id,story.name+' · '+stage.tab,'#'+story.id+'-'+stage.id,stage.question+' '+stage.label,stage.rationale);
}
for (const p of projects) {
  const target = '#project-'+p.id;
  add(p.id,p.name,target,p.categories.join(' ')+' project overview',p.name+'. '+p.summary+' '+(p.detail || ''));
  add(p.id,p.name+' stack',target,'stack tools technologies '+p.stack.join(' '),p.name+' uses '+p.stack.join(', ')+'.');
}
for (const r of roles) {
  const target = '#role-'+r.id;
  add(r.id,r.name,target,'role dates employment career timeline job',r.name+' · '+r.role+' · '+r.dates+'.');
  r.bullets.forEach(b=>add(r.id,r.name,target,'work experience',r.name+' — '+b));
  add(r.id,r.name+' stack',target,'tools technologies stack '+r.stack.join(' '),r.name+' stack includes '+r.stack.join(', ')+'.');
}
for (const c of circuits) {
  const group = {release:'teamalfy',dispatch:'opsly',tutor:'studyfetch'}[c.id];
  add(group,c.company+' walkthrough','#walkthrough-'+c.id,c.label+' workflow architecture flow',c.company+' — '+c.steps.map(s=>s[1]).join(' '));
}
toolkit.forEach(([name,tech])=>add('stack',name,'#stack','technical stack skills '+name,name+' in Benjamin’s stack include '+tech.split(' · ').join(', ')+'.'));
add('profile','Professional summary',cv+'#page=1','background introduction overview years senior engineer experience hire fit about who','Benjamin Agyekum is a senior full-stack AI engineer with 7+ years of experience shipping production systems in Python, Node.js and TypeScript. His work spans AI verification at Lynton, RAG architecture at StudyFetch and founding mobile engineering at Luupli.');
add('education','Education & research',cv+'#page=2','study studied university degrees education background college masters bachelors school research reinforcement learning GPA','Benjamin earned an MS in Electrical and Computer Engineering at Colorado State University (2023–2025, GPA 3.67) and a BS in Physics at KNUST (2017–2021). His graduate research focused on reinforcement learning reward design.');
add('certifications','Certifications',cv+'#page=2','certified credentials courses certificates training','Benjamin’s certifications include Agentic AI and NLP in TensorFlow from DeepLearning.AI, Introduction to AI from IBM, Convolutional Neural Networks in TensorFlow, and Google Cloud Platform Fundamentals.');
add('lynton','Lynton · verification','#lynton','verification gates verified audited testing quality checks regressions AI generated code','Benjamin reviewed every AI-generated diff before merge. At Lynton, 35 verification scripts and 303 CI test suites checked tenant-specific changes. The harness gated 171 components at a 98.8% pass rate, with zero missing pages, duplicates or slug collisions.');
add('lynton','Lynton · migration','#lynton','migration why combine compiler rules Claude LLM failures reliability deterministic','At Lynton, the HubL transpiler handled known patterns. The Claude API tier handled the remaining cases with token budgets and retry caps. Benjamin turned recurring model failures into deterministic rules.');
add('lynton','Current position','#role-lynton','current currently latest now present employer works where job title','Since June 2026, Benjamin has worked remotely as Senior AI Full-Stack Engineer at Lynton Web LLC. He builds agent dashboards for CRM and CMS work and handles client hosting, deployment and migration infrastructure.');
add('teamalfy','Teamalfy · delivery infrastructure','#role-teamalfy','cloud production devops infrastructure deployment automation CI CD releases pipeline ownership', 'At Teamalfy, Benjamin established AWS deployment pipelines with Docker and GitHub Actions. Deployment time fell by 50%, uptime was 99.9%, and clients saved over ten hours per release cycle.');
add('infra','Infrastructure ownership','#experience','infrastructure built owned cloud production systems experience', 'At Lynton, Benjamin handles Cloudflare hosting and deployment, domain cutovers and verification for multi-tenant migrations. He also built AWS delivery pipelines at Teamalfy and tutoring retrieval infrastructure at StudyFetch.');
add('stack','Engineering stack','#stack','engineering stack technical stack technologies languages frameworks tools', 'Benjamin’s core languages include Python, JavaScript, TypeScript, Go and SQL. His full-stack work includes React, Next.js and NestJS. For AI and infrastructure, his toolkit includes LangChain, LangGraph, Docker, AWS and GitHub Actions.');
add('opsly','OPSLY · agent workflows','#project-opsly','agents agentic workflows automation example orchestration voice audit','In OPSLY, a Gemini Live voice interaction starts a maintenance workflow. Authenticated NestJS endpoints gate agent actions, Google Cloud Pub/Sub carries dispatch events and Socket.IO delivers real-time updates.');
add('callsphere','CallSphere · dispatch','#project-callsphere','agents agentic workflows orchestration routing logistics example','CallSphere uses a LangGraph dispatch agent to assign deliveries by proximity and SLA priority. WebSockets stream shipment updates, and manual dispatch time fell by 55%.');

const stop = new Set('a an the who how what when where why do did doing does done is was are were can could would should has had have having at in into by of for to from that this those his he she him her their they them you your yours my i me us we with and or about benjamin ben mini agyekum show tell please some which it s as any been give like work experience use used using'.split(' '));
const aliases = [
  [/\b(infra|devops|deployments?|deployed|deploying|releases?|delivery pipeline)\b/g,' infrastructure deployment '],
  [/\b(agentic|agents?|orchestrated|orchestration)\b/g,' agentic agent '],
  [/\b(mentor(?:ing|ed|ship)?|leadership|mentee[s]?|mentors?|led a team)\b/g,' mentored leadership '],
  [/\b(qualification[s]?|degrees?|studied|university|schooling|college)\b/g,' education university '],
  [/\b(certified|certificates?|certification[s]?|credentials?)\b/g,' certifications '],
  [/\b(tech(?:nology|nologies)?|tooling|tools?|frameworks?)\b/g,' stack '],
  [/\b(guardrails?|tests?|verified|verify|checks?|checking|gates?)\b/g,' verification testing '],
  [/\b(aws|amazon web services)\b/g,' aws cloud '],
  [/\b(retrieval.augmented generation|retrieval|embeddings?)\b/g,' rag retrieval '],
  [/\b(languages?|programming)\b/g,' languages '],
  [/\b(sav(?:e|ed|ings)|faster|speedup)\b/g,' time saved '],
  [/\b(now|current(?:ly)?|latest|today)\b/g,' current employer '],
  [/\b(ci\s*\/\s*cd)\b/g,' ci deployment ']
];
function terms(text) {
  let norm = text.toLowerCase();
  for (const [pattern, words] of aliases) norm = norm.replace(pattern,match=>match+' '+words);
  return [...new Set((norm.match(/[a-z0-9]+/g)||[]).filter(t=>!stop.has(t) && t.length>1))];
}
const indexed = records.map(r=>({record:r,words:new Set(terms(r.label+' '+r.body)),tags:new Set(terms(r.keywords))}));
const weights = new Map();
for (const {words,tags} of indexed) for (const term of new Set([...words,...tags])) weights.set(term,(weights.get(term)||0)+1);
const lookup = [...projects.map(p=>[p.name,p.id]),...roles.map(r=>[r.name,r.id]),['lynton','lynton'],['agentic map','agentic-map'],['uber clone','uber']];
export function retrieve(question, previousGroup) {
  let tokens = terms(question);
  if (/\b(years? of experience|introduce|who (is|are)|about yourself|tell me about benjamin|why hire|background|about (your|his) (work|experience)|career summary)\b/i.test(question)) tokens.push('overview','introduction');
  const normalized = question.toLowerCase();
  if (/\b(favou?rite|salary|siblings?|birthday|home address|married|politics|religion)\b/i.test(question)) return [];
  const named = lookup.filter(([name])=>normalized.includes(name.toLowerCase())).map(x=>x[1]);
  const follow = previousGroup && /\b(it|there|that|they|those|its|this|more|else|follow.up)\b/i.test(question);
  const groups = named.length ? named : follow ? [previousGroup] : [];
  const broadFollow = /^(tell me more|what else|go on|more (details|about (it|that)))[ ?.!]*$/i.test(question.trim());
  const hits = indexed.filter(x=>!groups.length || groups.includes(x.record.group)).map(({record,words,tags})=>{
    let score = 0;
    for (const term of new Set(tokens)) {
      const rarity = Math.log(1 + indexed.length / (weights.get(term)||1));
      if (words.has(term) || tags.has(term)) score += rarity * (tags.has(term) ? 1.45 : 1);
    }
    if (broadFollow && groups.length) score += 4;
    if (score>0 && follow && !named.length) score += 1.5;
    if (tokens.includes('stack') && record.label.toLowerCase().endsWith('stack')) score += 4;
    if (record.label==='Engineering stack' && !groups.length && tokens.includes('stack')) score += 2;
    if (record.label==='Infrastructure ownership' && !groups.length && tokens.includes('infrastructure')) score += 5;
    return {...record,score};
  }).sort((a,b)=>b.score-a.score);
  if (!hits.length || hits[0].score < 2.8) return [];
  return hits.filter(h=>h.score >= Math.max(2.8,hits[0].score*.52)).slice(0,3);
}
