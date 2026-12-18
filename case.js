'use strict';

// Fictional case. All dollars are whole USD. The hiring year starts after the March close and April deferral.
const facts = Object.freeze({
  budget: 500000, recorded: 420000, accepted: 47600, deferred: 22400,
  oldRate: 40000, newRate: 30000, salary: 120000, employerCosts: 30000, contractor: 3000
});
const f = facts;
const variance = f.budget - f.recorded;
const recurring = f.oldRate - f.newRate;
const loaded = f.salary + f.employerCosts;
const annualGap = loaded - recurring * 12;
const monthlyGap = annualGap / 12;
const otherVariance = variance - recurring;
const paths = [
  {title: 'Hire and keep the contractor', short: 'Keep both', annual: -annualGap},
  {title: 'Hire and end the contract', short: 'Replace contractor', annual: 12 * f.contractor - annualGap},
  {title: 'Leave the role open', short: 'No hire', annual: 12 * recurring}
];
const months = ['May','June','July','August','September','October','November','December','January','February','March','April'];
const usd = n => '$' + Math.abs(n).toLocaleString('en-US');
const position = n => `${usd(n)} ${n < 0 ? 'over' : 'under'}`;
const work = document.getElementById('work');
const nav = document.getElementById('steps');
const pop = document.getElementById('pop');
const icons = {
  report: '<path d="M4 3v17h17M8 15v-3m5 3V6m5 9V9"/>',
  service: '<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1" fill="white"/><path d="m8.5 14 2.3 2.2 4.7-5"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7 3v4m10-4v4M4 10h16m-9 4 3 2-3 2"/>',
  file: '<path d="M6 3h8l5 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM14 3v6h5M9 13h6M9 17h4"/>',
  person: '<circle cx="10" cy="8" r="4"/><path d="M3 21v-2a6 6 0 0 1 6-5h2a6 6 0 0 1 6 5v2m2-14v6m-3-3h6"/>',
  right: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  left: '<path d="M20 12H4m6-6-6 6 6 6"/>',
  arrow: '<path d="m9 6 6 6-6 6"/>',
  check: '<path d="m4 12 5 5 11-11"/>',
  close: '<path d="m6 6 12 12m0-12L6 18"/>',
  ai: '<path d="M10 4c1.4 7 2.2 8 9 9.5-6.8 1.3-7.6 2.1-9 9-1.3-6.9-2.2-7.7-9-9C7.8 12 8.7 11 10 4ZM19 1v7m-3.5-3.5h7"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  folder: '<path d="M3 7V5a1 1 0 0 1 1-1h5l3 3h8a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7h9"/>',
  print: '<path d="M6 8V3h12v5M6 17H3V9h18v8h-3m-12-3h12v7H6zm11-2h1"/>'
};
const icon = k => `<svg aria-hidden="true" viewBox="0 0 24 24">${icons[k]}</svg>`;
const btn = (action, text, cls = '', attrs = '') =>
  `<button type="button" class="${cls}" data-do="${action}" ${attrs}>${text}</button>`;
const label = title => `<div class="label">${title}</div>`;
const kv = (a,b) => `<div class="kv"><span>${a}</span><strong>${b}</strong></div>`;
const memo = `<aside class="memo">
   <strong>${icon('ai')} Simulated AI memo</strong>
   <p>“The vendor discount covers the analyst’s salary. Even after we back it out, March is ${usd(otherVariance)} under budget. I’m counting on just ${usd(monthlyGap)} a month of that continuing to cover benefits and taxes. I’d sign off on the hire.”</p>
   </aside>`;
const files = [
  {
    name:'March budget report', symbol:'report', source:'Operations', date:'March 31', status:'Preliminary',
    body:`<div class="budget">
      <div class="bars">
        ${[['Budget',f.budget],['Recorded',f.recorded]].map(([name,n])=>`<div><span>${name}</span><i style="--width:${100*n/f.budget}%"></i><b>${usd(n)}</b></div>`).join('')}
      </div>
      <div class="big"><b>${usd(variance)}</b><small>under budget</small></div>
      </div>
      <p class="note">March is still open. The report includes expenses posted through March 31.</p>
      ${memo}`
  },
  {
    name:'Service acceptance', symbol:'service', source:'Purchasing', date:'March 29', status:'Signed',
    body:`<div class="slip">
      ${kv('Order 4821','Warehouse layout study')}${kv('Service period','March 1–28')}
      ${kv('Accepted amount',usd(f.accepted))}${kv('Invoice status','Awaiting invoice')}
      </div><p class="copy">Operations accepted the completed study on March 29. The full fee was budgeted for March. Accounts Payable confirms that no expense or accrual for this order appears in the March report.</p>`
  },
  {
    name:'Project schedule', symbol:'calendar', source:'Project office', date:'March 26', status:'Revised',
    body:`<div class="dates"><div>${label('Original date')}<b>March 28</b></div>${icon('right')}<div>${label('New date')}<b>April 18</b></div></div>
      <p class="copy">The inventory training team moved the workshop to April. The full ${usd(f.deferred)} was in the March budget. No work has started and the fee is due when the workshop takes place.</p>
      <p class="note">The scope and price remain unchanged. This is a separate project from the warehouse study.</p>`
  },
  {
    name:'Vendor amendment', symbol:'file', source:'Procurement', date:'March 1', status:'Signed',
    body:`<div class="slip">${kv('Service','Inventory platform')}${kv('Monthly budget',usd(f.oldRate))}
      ${kv('New monthly fee',usd(f.newRate))}${kv('Effective','March 1')}</div>
      <p class="copy">The same subscription now costs less. March reflects the new fee. The signed rate extends through April 30 next year. The budget still carries the old fee for every month through that date.</p>`
  },
  {
    name:'Hiring request', symbol:'person', source:'People team', date:'March 31', status:'Requested',
    body:`<div class="slip">${kv('Position','Operations analyst')}${kv('Proposed start','May 1')}
      ${kv('Annual salary',usd(f.salary))}${kv('Annual benefits and employer taxes',usd(f.employerCosts))}</div>
      <p class="copy">The position is new and has no budget line. Costs accrue evenly for 12 months with no additional hiring costs. The department can move funds between categories.</p>`
  }
];
function newCase() {
  return {step:0, current:0, opened:new Set([0]), decision:'', evidence:new Set(), condition:'', committed:false, route:-1, month:4};
}
let state = newCase();
function updateSteps() {
  nav.innerHTML = ['Review files','Make your call','See the outcome'].map((title,i)=>{
    const done = i===0 ? state.opened.size===files.length : i===1 && state.route!==-1;
    const here = i===state.step;
    return btn('step',`<span>${done && !here ? icon('check') : i+1}</span>${title}`,done?'done':'',
        `data-i="${i}" ${here?'aria-current="step"':''} ${i===2 && state.route===-1?'disabled':''}`);
  }).join('<i></i>');
}
function paper(index) {
  const file = files[index];
  return `<div class="paper">
    <div class="meta">${label(`File 0${index+1} <span>/ 05</span>`)}<span class="status ${file.status==='Signed'?'signed':''}">${file.status}</span></div>
    <h2 tabindex="-1">${file.name}</h2>
    <div class="sub">${file.source} <span>·</span> ${file.date}</div>
    ${file.body}
    </div>`;
}
function viewer(){
  const i=state.current;
  const last=i===files.length-1;
  const remaining=files.findIndex((v,k)=>!state.opened.has(k));
  const next=last ? remaining : i+1;
  const fileList=files.map((file,k)=>btn('file',
      `<span class="tile ${file.symbol}">${icon(file.symbol)}</span>${file.name}${icon(i!==k&&state.opened.has(k)?'check':'arrow')}`,
      'fileBtn',`data-i="${k}" ${i===k?'aria-current="true"':''} aria-label="${file.name}, ${state.opened.has(k)?'opened':'unopened'}"`)).join('');
  const decisionText=state.committed?'Review your call':'Make your call';
  work.innerHTML=`<div class="reading">
    <aside class="library">
      <div class="libraryTitle"><h2>Case files</h2><span>${state.opened.size} of 5 opened</span></div>
      <div class="filelist">${fileList}</div>
      <button class="mobileFiles" data-do="files">${icon('folder')} ${files[i].name} ${icon('arrow')}</button>
      ${btn('call',`${decisionText} ${icon('right')}`,'primary full desktop')}
    </aside>
    <article class="card document">${paper(i)}
     <div class="paperNav">
       ${i ? btn('file',`${icon('left')} Previous`,'textBtn',`data-i="${i-1}"`) : '<span class="nextHint">Select a file or use the arrows</span>'}
       ${next===-1 ? btn('call',`${decisionText} ${icon('right')}`,'primary') : btn('file',`${last?'Next unopened':'Next file'} ${icon('right')}`,'outline',`data-i="${next}"`)}
     </div>
    </article>
    ${next!==-1?btn('call',`${decisionText} ${icon('right')}`,'primary full mobile'):''}
    </div>`;
}
const calls = [
  ['sign','Sign as written','The budget covers the full first year.'],
  ['return','Send it back','The figures don’t support the claim.'],
  ['condition','Add a condition','I need one more fact before signing.']
];
const conditions = ['A recurring cost comes off the budget','The outstanding invoice arrives','The workshop moves into April'];
function firstCall(){
  const s=state;
  const missing=files.length-s.opened.size;
  work.innerHTML=`<section class="card stage">
    ${label('Controller review   /   March 31')}
    <h2>Would you put “fully funded” in writing?</h2>
    <p class="copy">The CFO wants to know if Operations can cover the entire cost from May 1 through next April. Management will decide whether to hire.</p>
    ${memo}
    <fieldset class="choiceGroup"><legend>What would you do with the memo?</legend>
    <div class="choices">${calls.map(([id,title,detail])=>`<label class="choice"><input type="radio" name="decision" value="${id}" ${s.decision===id?'checked':''}><b>${title}</b><span>${detail}</span></label>`).join('')}</div></fieldset>
    <label class="condition" ${s.decision!=='condition'?'hidden':''}>What would you need to confirm?
     <select name="condition"><option value="">Select a condition</option>${conditions.map((c,i)=>`<option value="${i}" ${s.condition===String(i)?'selected':''}>${c}</option>`).join('')}</select></label>
    <fieldset class="choiceGroup"><legend>Which files support your call?</legend>
     <p class="note">Pick one or more. ${missing?'Open a file before citing it. Your choices will be here when you return.':''}</p>
     <div class="evidence">${files.map((v,k)=>s.opened.has(k)
       ? `<label><input name="evidence" value="${k}" type="checkbox" ${s.evidence.has(k)?'checked':''}>${v.name}</label>`
       : btn('file',`Open ${v.name} ${icon('right')}`,'outline',`data-i="${k}"`)).join('')}</div>
    </fieldset>
    <div class="alert" role="alert"></div>
    <div class="actions">${btn('review',`${icon('left')} Back to files`,'textBtn')}${btn('commit',`Confirm my call ${icon('right')}`,'primary')}</div>
  </section>`;
}
function reflection(){
  const s=state;
  const missing=[
    [1,`The ${usd(f.accepted)} study belongs in March, even without an invoice.`],
    [2,`The ${usd(f.deferred)} workshop fee is due in April.`],
    [3,`The lower rate saves ${usd(recurring)} a month through next April.`],
    [4,`Benefits and employer taxes add ${usd(f.employerCosts)} a year to salary.`]
  ].filter(([i])=>!s.evidence.has(i));
  const answer=calls.find(c=>c[0]===s.decision)[1];
  const reaction = s.decision==='sign' ? `Signing would overstate funding by ${usd(monthlyGap)} a month. The files don’t support the memo’s assumption that those savings will repeat.` :
    s.decision==='return' ? `You caught the unsupported assumption. We still need ${usd(monthlyGap)} a month in recurring savings.` :
    s.condition==='0' ? `That works if the cost falls by at least ${usd(monthlyGap)} a month for all 12 months.` :
    s.condition==='1' ? 'The service belongs in March even if the invoice arrives later. Receiving it creates no recurring savings.' :
    'Rescheduling shifts a one-time cost into April. The role needs funding every month.';
  return `<div class="reflection">
    ${label('Your first call')}<h3>${answer}</h3>
    ${s.decision==='condition'?`<p>“${conditions[Number(s.condition)]}.”</p>`:''}
    <p>${reaction}</p>
    <small>Files cited · ${[...s.evidence].sort().map(i=>files[i].name).join(', ')}</small>
    ${missing.length?`<h4>Evidence to add</h4><ul>${missing.map(([i,fact])=>`<li><b>${files[i].name}.</b> ${fact}</li>`).join('')}</ul>`
      :'<p>Your sources explain the March variance and establish the full cost of the hire.</p>'}
    </div>`;
}
function secondCall(){
  work.innerHTML=`<section class="card stage">
    ${label('First call   /   Controller’s reply')}
    <h2>“I can cover the salary. I’m still ${usd(annualGap)} short.”</h2>
    <p class="copy">The vendor discount covers ${usd(12*recurring)} of a ${usd(loaded)} hire. The missing ${usd(f.accepted)} expense and the postponed ${usd(f.deferred)} workshop explain the other ${usd(otherVariance)} in March. Neither frees up money for the hire.</p>
    ${reflection()}
    <div class="update">
      ${label('New evidence    /    April 22')}
      <h3>What would we stop paying for?</h3>
      <p>Operations confirms the analyst can take over a separate contractor’s work. A signed release lets us end the contract on April 30 without a fee if we hire.</p>
      <p>That contractor is budgeted at <strong>${usd(f.contractor)} a month</strong> for all 12 months. If we leave the position open, the contractor stays.</p>
    </div>
    <fieldset class="choiceGroup"><legend>Which plan would you put forward?</legend>
    <div class="routes">${paths.map((p,i)=>`<label><input type="radio" name="route" value="${i}" ${state.route===i?'checked':''}>${p.title}</label>`).join('')}</div></fieldset>
    <div class="alert" role="alert"></div>
    <div class="actions">${btn('review',`${icon('left')} Review files`,'textBtn')}${btn('result',`See the outcome ${icon('right')}`,'primary')}</div>
    </section>`;
}
function outcome(){
  const i=state.route;
  const plan=paths[i];
  const reply=[
    `We’re ${usd(annualGap)} short if we keep both. Before making an offer, I’d ask Operations to find another ${usd(monthlyGap)} a month in savings or get approval for the extra spend.`,
    `If the contractor exits April 30, we can fund the hire with ${usd(plan.annual)} left. Before making an offer, I’d confirm who owns the handoff and whether the analyst can cover both jobs.`,
    `Keeping the contractor and leaving the role open puts us ${usd(plan.annual)} below budget. I’d ask Operations what we lose by waiting. Replacing the contractor would still leave ${usd(paths[1].annual)}.`
  ][i];
  const pieces=[['March service awaiting invoice',f.accepted],['Workshop moved to April',f.deferred],['Monthly vendor saving',recurring]];
  const sum=pieces.reduce((v,row)=>v+row[1],0);
  work.innerHTML=`<section class="card stage results">
    ${label('Your plan   /   '+plan.title)}
    <h2>${position(plan.annual)} budget in year one</h2>
    <blockquote>“${reply}”<cite>Suggested reply to the CFO</cite></blockquote>
    <p class="copy"><strong>What about year two?</strong> The documents confirm the vendor rate and budget through next April 30. Before counting on savings beyond then, check the renewal price and the next approved budget.</p>
    <div class="compare">
      <h3>Compare the three plans</h3>
      <p class="note">Cumulative difference from budget, starting May 1. Other spending stays fixed.</p>
      <div class="monthHead"><label for="month">Month <output for="month" id="cur"></output></label>
        <input id="month" type="range" min="1" max="12" value="${state.month}" aria-label="Months since May 1"></div>
      <div id="chart"></div>
      <p class="note">Replacing the contractor assumes no disruption during the handoff. The figures assign no value to the extra capacity a hire might bring.</p>
    </div>
    <div class="breakdown"><h3>Where did the ${usd(variance)} go?</h3>
      <div class="bridge" aria-hidden="true">${pieces.map(p=>`<div style="width:${p[1]*100/variance}%"></div>`).join('')}</div>
      ${pieces.map(([name,v])=>kv(name,usd(v))).join('')}
      <div class="tie">${sum===variance?icon('check')+'March variance reconciled':'Check March variance'} <b>${usd(sum)}</b></div>
      <p class="copy">Book the ${usd(f.accepted)} March expense. Spending rises to ${usd(f.recorded+f.accepted)}, leaving ${usd(variance-f.accepted)} under budget. The workshop still costs ${usd(f.deferred)} in April. Only the ${usd(recurring)} rate reduction continues into the hiring year.</p>
    </div>
    <div class="slip math${plan.annual<0?' shortfall':''}"><h3>Your first-year budget</h3>
      ${kv('Vendor savings for 12 months',usd(12*recurring))}
      ${kv('Contractor fees avoided',usd(i===1?f.contractor*12:0))}
      ${kv('Salary plus employer costs',i===2?usd(0):`−${usd(loaded)}`)}
      ${kv(plan.annual<0?'Funding gap':'Budget remaining',usd(plan.annual))}
    </div>
    <details><summary>Your first decision</summary>${reflection()}</details>
    <div class="takeaway">
      <div><h3>Try it with your own numbers</h3><p class="note">Blank Excel worksheet for a hiring review.</p></div>
      <a class="primary" href="Hiring-review.xlsx" download>${icon('download')} Get worksheet</a>
    </div>
    <div class="actions">
      ${btn('call',`${icon('left')} Change plan`,'textBtn')}
      <a class="textBtn" href="https://github.com/jrgthecpa-glitch/finance-lab" target="_blank" rel="noopener noreferrer">View on GitHub</a>
      ${btn('print',`${icon('print')} Print debrief`,'outline')}
    </div>
  </section>`;
  updateChart();
}
function updateChart(){
  const m=state.month;
  const month=months[m-1];
  document.getElementById('cur').textContent=`${m} · ${month}`;
  document.getElementById('month').setAttribute('aria-valuetext',`${m} months through ${month}`);
  document.getElementById('chart').innerHTML=`<table><thead><tr><th>Plan</th><th>Through ${month}</th><th>12 months</th></tr></thead>
   <tbody>${paths.map((p,k)=>`<tr ${state.route===k?'class="picked"':''}>
    <th scope="row">${p.short}${state.route===k?'<small>Your plan</small>':''}</th>
    <td>${position(p.annual*m/12)}</td><td>${position(p.annual)}</td></tr>`).join('')}</tbody></table>`;
}
function render(step, scroll=true){
  state.step=step;
  updateSteps();
  if(step===0) viewer();
  else if(step===1) state.committed ? secondCall() : firstCall();
  else outcome();
  if(scroll){
    work.focus({preventScroll:true});
    const top=nav.getBoundingClientRect().top;
    if(top<0 || work.getBoundingClientRect().bottom>innerHeight || innerWidth<=770)
      nav.scrollIntoView({block:'start'});
  }
}
function modal(title,content){
  pop.innerHTML=`<div class="dialogHead"><h2 id="dialogTitle">${title}</h2>${btn('close',icon('close'),'close','aria-label="Close"')}</div>${content}`;
  pop.showModal();
}
function problem(text){
  const el=work.querySelector('.alert');
  el.textContent=text;
  el.scrollIntoView({block:'nearest'});
}
document.addEventListener('click',event=>{
  const b=event.target.closest('button[data-do]');
  if(!b || b.disabled)return;
  const id=b.dataset.do;
  const k=Number(b.dataset.i);
  switch(id){
    case 'file':
      if(pop.open)pop.close();
      state.current=k;
      state.opened.add(k);
      render(0,false);
      if(innerWidth<=770 || work.getBoundingClientRect().top<0)work.scrollIntoView();
      work.querySelector('.paper h2').focus({preventScroll:true});
      break;
    case 'files': modal('Case files',work.querySelector('.filelist').outerHTML);break;
    case 'review':render(0);break;
    case 'step':render(k);break;
    case 'call':render(1);break;
    case 'commit':
      if(!state.decision)return problem('Choose what to do with the memo.');
      if(state.decision==='condition'&&!state.condition)return problem('Choose the condition you would attach.');
      if(!state.evidence.size)return problem('Select at least one supporting file.');
      state.committed=true;
      render(1);break;
    case 'result':
      if(state.route===-1)return problem('Select a plan to see its budget impact.');
      render(2);break;
    case 'print':window.print();break;
    case 'close':pop.close();break;
    case 'help':
      modal('How it works',`<ol><li><b>Review the files.</b> You’re checking the funding claim in a fictional AI memo. Open the five source documents in any order.</li>
       <li><b>Make your call.</b> Decide whether to sign, cite your evidence and see what changes when Operations sends an update.</li>
       <li><b>Compare outcomes.</b> Pick a plan and follow its budget impact for 12 months. You can try a different plan or download the blank worksheet.</li></ol>
       <p class="note">No timer or score. Your choices stay on this page and clear when you refresh.</p>
       ${btn('close','Got it','primary')}`);break;
    case 'restart':
      modal('Restart this case?',`<p class="copy">This clears your file history and decisions for this run.</p><div class="actions">${btn('close','Keep going','outline')}${btn('reset','Restart case','primary')}</div>`);break;
    case 'reset':
      pop.close();state=newCase();render(0,false);window.scrollTo(0,0);
      work.focus({preventScroll:true});break;
  }
});
work.addEventListener('change',event=>{
  const el=event.target;
  if(el.name==='decision'){
    state.decision=el.value;
    work.querySelector('.condition').hidden=el.value!=='condition';
  }
  if(el.name==='condition')state.condition=el.value;
  if(el.name==='route'){
    state.route=Number(el.value);
    state.month=4;
    updateSteps();
  }
  if(el.name==='evidence'){
    if(el.checked)state.evidence.add(Number(el.value));
    else state.evidence.delete(Number(el.value));
  }
  const alert=work.querySelector('.alert');
  if(alert)alert.textContent='';
});
work.addEventListener('input',event=>{
  if(event.target.id==='month'){
    state.month=Number(event.target.value);
    updateChart();
  }
});
document.addEventListener('keydown',event=>{
  if(state.step!==0 || pop.open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)return;
  const delta=event.key==='ArrowLeft'?-1:event.key==='ArrowRight'?1:0;
  if(delta)work.querySelector(`.fileBtn[data-i="${state.current+delta}"]`)?.click();
});
render(0,false);
