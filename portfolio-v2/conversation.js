import {projects} from './portfolio.js';
import {requestDecision} from './request-stories.js';

// Editorial explanations of the public work. Each claim travels with its destination.
const evidence = {
  lynton: {
    label: 'Lynton', href: '#migration-verify',
    body: 'At Lynton, he put model-assisted migrations behind 35 verification scripts and 303 CI test suites. That gave the team a way to decide which changes could ship.',
    decision: 'Known HubL patterns went through a transpiler at Lynton. Claude handled the remaining cases with a token budget and retry cap. When a failure kept recurring, Benjamin turned it into a rule.',
    outcome: 'The pipeline converted 243 modules, with 74% production-ready. Separately, the verification harness gated 171 components at a 98.8% pass rate.',
    question: 'What did Benjamin choose to keep deterministic at Lynton?'
  },
  studyfetch: {
    label: 'StudyFetch', href: '#role-studyfetch',
    body: 'At StudyFetch, he owned the path from a student’s document to the passages a tutor could use. That retrieval architecture supported over a million student conversations.',
    decision: 'At StudyFetch, Benjamin owned ingestion, chunking, embeddings and vector retrieval. A student’s question could be answered using passages from their own materials.',
    outcome: 'The tutoring architecture supported over a million conversations. Benjamin also tuned the databases and Node.js APIs to keep API response times under 200 ms at peak load.',
    question: 'How did retrieval work at StudyFetch?'
  },
  teamalfy: {
    label: 'Teamalfy', href: '#role-teamalfy',
    body: 'At Teamalfy, he owned the release path. Docker and GitHub Actions pipelines on AWS cut deployment time in half.',
    decision: 'At Teamalfy, he made deployment repeatable across client systems by packaging services with Docker and running checks in GitHub Actions before release on AWS.',
    outcome: 'Deployment time fell by 50%, saving clients more than ten hours per release cycle. The résumé reports 99.9% uptime.',
    question: 'What changed in the Teamalfy release process?'
  },
  opsly: {
    label: 'OPSLY', href: '#case-opsly',
    body: 'In the OPSLY hackathon prototype, he routed voice-agent actions through authenticated endpoints and left an audit trail for dispatch decisions.',
    decision: 'OPSLY separates a model’s request from the action itself. NestJS checks the caller’s permissions, Pub/Sub carries the dispatch event and Socket.IO updates the manager.',
    outcome: 'In simulation, manager decision time fell by 60%. Dispatch events and workflow transitions took under 300 ms.',
    question: 'What happens after an agent requests an action in OPSLY?'
  },
  callsphere: {
    label: 'CallSphere', href: '#case-callsphere',
    body: 'In CallSphere, he gave a LangGraph dispatch agent two concrete assignment criteria, driver proximity and the delivery deadline.',
    decision: 'CallSphere combines geospatial indexing with a LangGraph agent for dispatch. WebSockets keep the shipment view current after an assignment.',
    outcome: 'The project supported over 50 concurrent shipments and reported a 55% reduction in manual dispatch time.',
    question: 'How does CallSphere choose a driver?'
  },
  luupli: {
    label: 'Luupli', href: '#role-luupli',
    body: 'At Luupli, he owned mobile architecture from the first build to over 10,000 active users and mentored three junior engineers.',
    decision: 'As founding engineer, Benjamin set code review practices and built reusable components for the mobile team.',
    outcome: 'Luupli reached over 10,000 active users, with 45% engagement growth in six months.',
    question: 'What did Benjamin own as a founding engineer at Luupli?'
  },
  terraguard: {
    label:'TerraGuard', href:'#project-terraguard',
    body:'In TerraGuard, he used retrieval to bring AWS schemas and CIS guidance into a Terraform drafting assistant.',
    decision:'TerraGuard grounds infrastructure generation in a knowledge base of AWS resource schemas and structured security rules.',
    outcome:'The documented deliverable is a Terraform code assistant. The portfolio gives no measured deployment outcome for this project.',
    question:'How does TerraGuard ground its Terraform suggestions?'
  }
};
for (const project of projects) {
  if (evidence[project.id]) continue;
  evidence[project.id] = {
    label:project.name, href:'#project-'+project.id, body:project.summary,
    decision:project.name+' uses '+project.stack.join(', ')+'. '+project.summary,
    outcome:project.detail || 'The documented deliverable is '+project.name+'. '+project.summary,
    question:'What does '+project.name+' do?'
  };
}

const perspectives = [
  {match:/\b(mobile|ios|android|react native)\b/i, groups:['luupli','agentic-map','intervuai'],
   intro:'For a mobile team, I’d start with the platform Benjamin owned at Luupli. His routing and interview apps show how he brings AI into specific interactions on a phone.'},
  {match:/\b(devops|terraform|cloud|sre)\b/i, groups:['teamalfy','terraguard','lynton'],
   intro:'I’d start with release ownership at Teamalfy, then look at how Benjamin applied infrastructure rules to generated code in TerraGuard and Lynton.'},
  {match:/\b(infra(?:structure)?|platform|devops|sre|cloud|reliability|mlops)\b/i, groups:['lynton','studyfetch','teamalfy'],
   intro:'I’d put him on the shortlist for a team taking AI into production. He’s made the call on when model output can ship, owned the retrieval system behind a tutor, and shortened the release cycle for client software.'},
  {match:/\b(agentic|agents?|automation|orchestration)\b/i, groups:['opsly','callsphere','lynton'],
   intro:'For an agent engineering role, I’d look at how Benjamin decides what an agent may do, how it makes a decision and how the result gets checked.'},
  {match:/\b(retrieval|rag|llm|machine learning|ai|ml)\b/i, groups:['studyfetch','lynton','terraguard'],
   intro:'I’d point an AI team to his experience finding the right context for a model, checking its output and grounding generated code in technical guidance.'},
  {match:/\b(mobile|leadership|founding|mentor|lead|full[- ]?stack|backend|software)\b/i, groups:['luupli','studyfetch','teamalfy'],
   intro:'For a team that needs end-to-end ownership, I’d start with the product he led, then look at the services and release pipelines he built.'}
];
const hiring = /\b(fit|candidate|suited|suitable|hire|hiring|qualif\w*|bring to|right person|match|convince|recommend him|why benjamin|make (?:a|the) case|strengths|looking for|we need|our opening|our team needs)\b/i;
const comparison = /\b(compare|comparison|differ\w*|versus|vs|connect\w*|relate\w*|across|contrast|tie together|in common)\b/i;
const outcome = /\b(outcomes?|results?|impact|numbers|metrics|measure\w*|improve\w*|save\w*|difference|changes? in)\b/i;
const deeper = /\b(why|how|explain|decision|details?|first|more|dig|strongest|start|example|keep|happen|choose|own|ground)\b/i;

export function referencedExample(question,examples) {
  const match=question.toLowerCase().match(/\b(first|second|third|1st|2nd|3rd|last|latter|former)\b/);
  if (!match) return undefined;
  return examples[{first:0,'1st':0,former:0,second:1,'2nd':1,third:2,'3rd':2,last:examples.length-1,latter:examples.length-1}[match[1]]];
}

const paperSource = {group:'research', label:'Does Fixing Break Security? · arXiv', href:'https://arxiv.org/abs/2608.13404'};
const paperFinding = {...paperSource, body:'Benjamin and Fabio Santos followed 5,968 scenarios in which a model revised infrastructure code. Even under their strictest measure, a security check that had passed earlier failed after a repair in 3.3% of scenarios. Reporting only the best score would hide that step backward.'};
const migrationChecks = {group:'lynton', label:'Lynton · migration checks', href:'#migration-verify', body:'Think of a migrated component that passes its tests while an entire page goes missing. Benjamin built checks for missing pages, duplicate URLs and changes that cross client boundaries. At Lynton, 35 verification scripts and 303 CI test suites helped check what still worked after each agent change.'};
const researchQuestions = ['What counted as a regression under the strict measure?', 'What could pass a component test and still break at Lynton?'];

function explainPaper(question, focus) {
  const namesPaper = /does fixing break security|(?:this|the|your|his|benjamin’s|benjamin's) paper\b|\bESEM\b/i.test(question);
  const connectsResearch = /\bresearch\b/i.test(question) && /\blynton\b/i.test(question);
  const inDiscussion = focus === 'research';
  const rates = /\b(3\.3|13\.8|strict|two (?:regression )?rates|detection methods)\b/i.test(question);
  const checks = /\b(component test|migration checks?|missing pages?)\b/i.test(question);
  if (!namesPaper && !connectsResearch && !(inDiscussion && (rates || checks || /\b(findings?|takeaway|what did (?:you|they) find|how does (?:that|it|this).*lynton)\b/i.test(question)))) return null;

  let notes = [paperFinding, migrationChecks];
  if (rates) {
    notes = [{...paperSource, body:'The broader method flagged 13.8% of scenarios. A check could pass for one resource and fail for another in the same revision, which made some changes look like new failures. Counting only unambiguous failures brought the estimate to 3.3%. Both percentages describe the same set of scenarios.'}];
  } else if (inDiscussion && checks && !namesPaper && !connectsResearch) {
    notes = [migrationChecks];
  }
  return {intro:'', groups:['research'], notes, suggestions:researchQuestions};
}

export function planConversation(question, context = [], focus, step) {
  const paper = explainPaper(question, focus);
  if (paper) return paper;
  const previous=context.filter(key=>Object.hasOwn(evidence,key));
  const lower = question.toLowerCase();
  const mention = key => [key.replaceAll('-',' '),evidence[key].label.toLowerCase()]
    .map(name=>lower.indexOf(name)).filter(pos=>pos>=0);
  const named = Object.keys(evidence).filter(key=>mention(key).length).sort((a,b)=>Math.min(...mention(a))-Math.min(...mention(b)));
  const perspective = perspectives.find(p=>p.match.test(question));
  const isFit = hiring.test(question) || (perspective && /\b(role|position|engineer|team)\s*[.!?]?$/i.test(question.trim()) && question.trim().split(/\s+/).length<=7);
  const comparing = comparison.test(question);
  let groups, intro, field='body';
  const chooseStart = /\b(start with|start|look at first|dig into first|strongest example)\b/i.test(question);
  const referent = referencedExample(question,previous);
  if (/\bokara\b/i.test(question) && (comparing || /similar|like|reference|agent crm/i.test(question))) {
    return {intro:'The overlap is giving users an agent workspace for operational tasks. The scope Benjamin described at Lynton is CRM and CMS management.',groups:['lynton'],notes:[
      {group:'lynton',label:'Lynton Agent CRM',href:'#lynton-agent-crm',body:'Benjamin built the natural-language agent framework and the dashboards for SEO, analytics and workflow monitoring.'},
      {group:'lynton',label:'Okara AI · product reference',href:'https://okara.ai/',body:'Okara describes its product as an AI CMO with agents for marketing work such as SEO and content creation. Benjamin cites it as a product comparison.'}
    ],suggestions:['What did Benjamin build in Lynton Agent CRM?','What infrastructure does Benjamin handle for Lynton client sites?']};
  }
  const currentLynton = /lynton|okara|sveltia|cloudflare|agent crm/i.test(question) || (!named.length && focus==='lynton');
  if (currentLynton && !comparing && !isFit && /crm|cms|okara|seo|analytics|dashboard|cloudflare|hosting|domain|sveltia|client sites/i.test(question)) {
    const delivery=/cloudflare|hosting|deploy|domain|sveltia|wordpress|client sites/i.test(question);
    const href=delivery?'#lynton-delivery':'#lynton-agent-crm';
    let body=delivery
      ? 'Benjamin handles Cloudflare hosting and deployment, plus domain configuration and transfers. On WordPress or HubSpot migrations to Astro, he also sets up Sveltia CMS so the client has an editing environment.'
      : 'Benjamin built Lynton Agent CRM and its agent dashboards. Users manage CRM and CMS work in natural language, and the dashboards cover SEO, analytics and workflow monitoring.';
    if (/okara/i.test(question)) body+=' Benjamin describes Okara AI as a reference for the kind of agent framework he is developing at Lynton.';
    return {intro:'',groups:['lynton'],notes:[{group:'lynton',label:delivery?'Lynton · client infrastructure':'Lynton Agent CRM',href,body}],
      suggestions:[delivery?'What did Benjamin build in Lynton Agent CRM?':'What infrastructure does Benjamin handle for Lynton client sites?', 'How does he verify AI-generated code?']};
  }
  const decision = !isFit && !comparing && requestDecision(question,focus,step);
  if (decision) return decision;
  if (/^(hi|hey|hello|thanks|thank you)[!. ]*$/i.test(question.trim()) || (isFit && !perspective && !named.length)) {
    const intro=/^thank/i.test(question) ? 'You’re welcome. Is there a project you’d like to look at more closely?' :
      'What kind of role do you have in mind? Tell me what the team owns, and I can point you to relevant work.';
    return {intro,notes:[],groups:[],suggestions:['AI infrastructure role','We’re hiring for agentic workflows','Mobile engineer']};
  }

  if (isFit && perspective) {
    groups = perspective.groups; intro = perspective.intro;
  } else if ((comparing || named.length>1) && (named.length>1 || previous.length>1)) {
    groups = named.length>1 ? named : previous;
    if (!named.length && /last two/i.test(question)) groups=previous.slice(-2);
    if (!named.length && /first two/i.test(question)) groups=previous.slice(0,2);
    field = outcome.test(question) ? 'outcome' : 'decision';
    intro = field==='outcome' ? 'Here’s what changed in each case.' : 'I’d compare them by the decision Benjamin owned in each system.';
  } else if (previous.length && !named.length && /\b(evidence|back that up|show me the proof)\b/i.test(question)) {
    groups=previous; intro='Here’s the work behind that assessment.'; field='outcome';
  } else if (previous.length && !named.length && /\b(all|each|those|their|both|the results)\b/i.test(question) && outcome.test(question)) {
    groups=previous; intro='Here’s what was measured in each example.'; field='outcome';
  } else if ((referent || deeper.test(question) || outcome.test(question)) &&
      (named.length===1 || referent || (previous.length && (chooseStart || /\b(that|it|more|there|the results)\b/i.test(question))))) {
    const key=named[0] || referent || (chooseStart ? previous[0] : previous.includes(focus) ? focus : previous[0]);
    // Specific factual questions (stacks, dates, counts, etc.) use the search index.
    if (/\b(stack|tools?|languages?|when|dates?|how many|who|salary|compensation|education)\b/i.test(question)) return null;
    if (named.length && !outcome.test(question) && !deeper.test(question)) return null;
    if (named.length && !outcome.test(question) && !evidence[key].question.toLowerCase().includes(lower.replace(/[?.!]+$/,'')) && !/\b(decision|tradeoff|trade-off|dig|more|example|approach)\b/i.test(question) && !referent) return null;
    groups=[key]; field=outcome.test(question)?'outcome':'decision';
    intro = chooseStart ? 'I’d start with '+evidence[key].label+'.' : '';
  } else return null;

  const notes=groups.map(group=>{
    const entry=evidence[group];
    let href=entry.href;
    if (group==='lynton' && isFit && /agentic|agent[s]?\b|CRM|CMS/i.test(question)) {
      return {group,label:'Lynton Agent CRM',href:'#lynton-agent-crm',body:'At Lynton, Benjamin built the natural-language agent framework for CRM and CMS work and the dashboards users rely on to monitor SEO and analytics workflows.'};
    }
    if (group==='lynton' && field==='decision') href='#migration-resolve';
    if (group==='lynton' && field==='outcome') href='assets/Benjamin-Agyekum-Resume.pdf#page=1';
    return {group,label:entry.label,href,body:entry[field]};
  });
  const suggestions=groups.length>1
    ? ['Which example should I dig into first?', 'What were the results for each?']
    : [field==='outcome' ? evidence[groups[0]].question : 'What results did that produce?',
       previous.length>1 ? 'How does that compare with the other examples?' : 'Why would Benjamin be a good fit for an AI infrastructure role?'];
  return {intro,notes,groups,suggestions};
}
