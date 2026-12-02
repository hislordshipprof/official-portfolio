// Illustrative requests follow the architectures documented in the portfolio résumé.
export const requestStories = [
  {
    id:'opsly', name:'OPSLY', domain:'Property operations · Gemini Live hackathon',
    title:'From a tenant’s voice to a work order.',
    request:'“There’s water pooling under my kitchen sink.”',
    ownership:'I built the voice-agent workflow, event-driven backend and authorization boundary for property operations.',
    result:'60% less manager decision time', scope:'Hackathon simulation',
    stages:[
      {id:'listen',tab:'Listen',label:'Gemini Live',title:'Start where the tenant is.',
       body:'The tenant describes the leak out loud. Gemini Live handles the voice interaction, giving the workflow a maintenance issue to act on.',
       artifact:'Maintenance issue · kitchen leak',question:'Why use a voice agent for OPSLY intake?',
       rationale:'A tenant can describe what they see in their own words. Gemini Live handles that interaction. The backend can then treat the resulting maintenance request as a separate action, with its own permission checks.',
       terms:/voice|intake|gemini|spoken|tenant/i},
      {id:'authorize',tab:'Authorize',label:'NestJS · RBAC',title:'Put permission checks at the point of action.',
       body:'The agent requests a dispatch. The NestJS endpoint checks the caller’s role before allowing the action. The action passes through an auditable API boundary.',
       artifact:'Dispatch action · permission checked',question:'Why route OPSLY agent actions through NestJS?',
       rationale:'An agent can interpret a report, but the application owns permission to change operational state. Routing actions through authenticated NestJS endpoints gives OPSLY one place to enforce roles and trace what the agent did.',
       terms:/auth|permission|role|rbac|audit|nestjs|boundary/i},
      {id:'dispatch',tab:'Dispatch',label:'Pub/Sub · Socket.IO',title:'Let the manager see the handoff.',
       body:'The approved dispatch event travels through Google Cloud Pub/Sub. Socket.IO carries the update to the manager’s view. The prototype reported sub-300 ms dispatch events and workflow transitions.',
       artifact:'Dispatch event · manager updated',question:'Why does OPSLY use both Pub/Sub and Socket.IO?',
       rationale:'They serve different recipients. Pub/Sub carries dispatch events between backend services. Socket.IO delivers changes to a connected manager. The prototype reported sub-300 ms for dispatch events and workflow transitions.',
       terms:/pub.?sub|socket|event|manager|dispatch|latency/i}
    ]
  },
  {
    id:'callsphere',name:'CallSphere',domain:'Logistics · LangGraph dispatch',
    title:'One pickup, from assignment to the live map.',
    request:'“Assign a driver to this pickup before its delivery deadline.”',
    ownership:'I built the dispatch agent and the delivery data model that supports location queries and live shipment tracking.',
    result:'55% less manual dispatch time',scope:'Project-reported result',
    stages:[
      {id:'locate',tab:'Locate',label:'PostgreSQL · geospatial index',title:'Find drivers near the pickup.',
       body:'A delivery request has a pickup location and a deadline. The delivery model in PostgreSQL supports geospatial queries so proximity can inform the assignment.',
       artifact:'Pickup · nearby driver candidates',question:'Why use geospatial indexing in CallSphere?',
       rationale:'Driver proximity is a location question. Geospatial indexing lets the delivery database support those queries and supplies location data for dispatch. The project also uses pgvector, but the résumé specifically attributes location queries to geospatial indexing.',
       terms:/locat|geospatial|spatial|index|database|postgres|pgvector|nearby/i},
      {id:'assign',tab:'Assign',label:'LangGraph',title:'Account for the clock as well as distance.',
       body:'The LangGraph dispatch agent uses driver proximity and SLA priority to assign the delivery. In this example, a nearby driver is a candidate and the delivery deadline is a second input to the decision.',
       artifact:'Assignment · proximity + SLA',question:'Why does CallSphere consider both proximity and SLA?',
       rationale:'Proximity describes how close a driver is. SLA priority describes how urgently the delivery needs service. Giving the dispatch agent both criteria keeps a nearby pickup from being the only consideration. The documented project reports a 55% reduction in manual dispatch time.',
       terms:/sla|priority|deadline|assign|langgraph|proximity|criteria/i},
      {id:'track',tab:'Track',label:'WebSockets',title:'Keep tracking after the decision.',
       body:'After assignment, WebSockets push changes to the tracking interface. The project supported over 50 concurrent shipments with sub-500 ms map refreshes.',
       artifact:'Shipment · live tracking',question:'Why use WebSockets for CallSphere tracking?',
       rationale:'A driver assignment is a point-in-time decision. The shipment keeps moving afterward. WebSockets push changes to the tracking view. The project supported over 50 concurrent shipments with sub-500 ms map refreshes.',
       terms:/websocket|track|refresh|live map|shipment update/i}
    ]
  }
];

export function requestDecision(question, previousProject, previousStep) {
  const exact = requestStories.flatMap(story=>story.stages.map(stage=>({story,stage})))
    .find(({stage})=>stage.question.toLowerCase()===question.trim().toLowerCase());
  let story=exact?.story, stage=exact?.stage;
  if (!exact) {
    if (/compar|versus|\bvs\b|\b(role fit|hire|fit for)\b/i.test(question)) return null;
    const named=requestStories.filter(s=>question.toLowerCase().includes(s.id));
    if (named.length>1) return null;
    story=named[0] || requestStories.find(s=>s.id===previousProject);
    if (!story || !/\b(why|how|reason|tradeoff|trade-off|purpose|decision|explain)\b/i.test(question)) return null;
    stage=story.stages.find(s=>s.terms.test(question));
    if (!stage && /\b(why (is |was )?that|why this|why use (it|that)|why did (he|you) (choose|do) (it|this|that)|what was the trade.?off)\b/i.test(question)) {
      stage=story.stages.find(s=>s.id===previousStep);
    }
    if (!stage) return null;
  }
  const next=story.stages[(story.stages.indexOf(stage)+1)%story.stages.length];
  return {intro:'',groups:[story.id],step:stage.id,
    notes:[{group:story.id,label:story.name+' · '+stage.tab,href:'#'+story.id+'-'+stage.id,body:stage.rationale}],
    suggestions:[next.question,'What results did that produce?']};
}
