import {requestStories} from './request-stories.js';

// Each schematic follows the same illustrative request across all three steps.
const dispatchPlan = `<svg viewBox="0 0 520 236" aria-hidden="true">
  <defs><pattern id="floor-grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="#e0c199" opacity=".14"/></pattern></defs>
  <rect width="520" height="236" fill="url(#floor-grid)"/>
  <g class="floor-walls" fill="none" stroke="#d5bca5" stroke-width="3" opacity=".53"><path d="M33 31H172V175H33Z M38 73H108V31 M33 130H77 M109 175V126H171"/><path d="M43 42h46v19H43z M44 144h20v20H44z"/><circle cx="149" cy="151" r="10"/></g>
  <path class="trace-base" d="M107 100H268V128H420"/><path class="trace-lit" pathLength="100" d="M107 100H268V128H420"/>
  <g class="map-node"><circle cx="107" cy="100" r="17"/><path d="M98 100v-3m4 8V94m5 15V90m5 15V94m4 7v-4"/></g>
  <g class="map-node"><rect x="248" y="80" width="40" height="40" rx="7"/><path d="m258 96 10-4 10 4v6q0 6-10 10-10-4-10-10z"/></g>
  <g class="map-node"><rect x="402" y="112" width="36" height="29" rx="4"/><path d="M408 121h23m-23 6h17"/></g>
  <g class="drawing-label"><text x="35" y="202">Tenant report</text><text x="228" y="66">Action API</text><text x="376" y="163">Manager view</text></g>
  <circle class="packet" r="6" cx="0" cy="0"/>
</svg>`;
const routeMap = `<svg viewBox="0 0 520 236" aria-hidden="true">
  <defs><pattern id="street-grid" width="54" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-19)"><rect x="3" y="3" width="48" height="28" rx="3" fill="#314d68"/><path d="M0 0H54M0 0V34" stroke="#7390a3" opacity=".55"/></pattern></defs>
  <rect width="520" height="236" fill="url(#street-grid)"/>
  <path d="M320 -20Q282 49 339 95T353 258" stroke="#233e57" stroke-width="27" fill="none"/>
  <path class="trace-base" d="M86 166L166 138 152 102 255 66 275 117 365 86 380 124 436 105"/>
  <path class="trace-lit" pathLength="100" d="M86 166L166 138 152 102 255 66 275 117 365 86 380 124 436 105"/>
  <g fill="#233e57" stroke="#c5dcec" stroke-width="2"><circle cx="86" cy="166" r="10"/><circle cx="255" cy="66" r="10"/><circle cx="436" cy="105" r="10"/></g>
  <g class="drawing-label"><text x="51" y="196">Pickup</text><text x="225" y="45">Driver</text><text x="385" y="140">Delivery</text></g>
  <circle class="packet" cx="0" cy="0" r="6"/>
</svg>`;

export function mountRequestScenes(container) {
  container.innerHTML=requestStories.map(story=>`<article id="case-${story.id}" class="request-case ${story.id}" aria-labelledby="title-${story.id}">
    <header class="case-cover"><div class="cover-copy"><p class="eyebrow">${story.domain}</p><h3 id="title-${story.id}">${story.name}</h3><p class="case-deck">${story.title}</p><p class="case-ownership">${story.ownership}</p></div>
      <div class="request-slip"><p class="tiny">Illustrative request</p><blockquote>${story.request}</blockquote><p class="case-result"><strong>${story.result}</strong><span>${story.scope} · <a href="assets/Benjamin-Agyekum-Resume.pdf#page=2" target="_blank" rel="noopener">Résumé ↗</a></span></p></div>
    </header>
    <div class="migration-story" data-story="${story.id}">
      <div class="schematic request-board" data-phase="0" aria-label="${story.name} request diagram">
        <div class="schematic-head"><span>${story.name} / request trace</span><span data-phase-label>${story.stages[0].tab}</span></div>
        <div class="request-drawing">${story.id==='opsly'?dispatchPlan:routeMap}</div>
        <div class="event-readout"><span class="tiny" data-component></span><strong data-artifact></strong></div>
        <div class="scene-tabs" aria-label="${story.name} stages">${story.stages.map((s,i)=>`<button type="button" data-stage="${i}" aria-pressed="${i===0}">${s.tab}</button>`).join('')}</div>
      </div>
      <div class="story-notes">${story.stages.map(s=>`<section id="${story.id}-${s.id}" class="story-note"><p class="tiny">${s.label}</p><h4>${s.title}</h4><p>${s.body}</p><button class="decision-link" data-ask="${s.question}">Ask Mini Ben why ↗</button></section>`).join('')}</div>
    </div></article>`).join('');
}
