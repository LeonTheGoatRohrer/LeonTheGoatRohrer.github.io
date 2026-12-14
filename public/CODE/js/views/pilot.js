App.views.pilot = function (root) {
  const s = App.state, r = s.request, S = App.STAGE, e = App.esc;
  const paid = s.stage >= S.PAID, locked = s.stage < S.TESTED;
  const biz = paid || s.accept.business, stu = paid || s.accept.student;
  const clause = (t, v) => `<div class="pilot-clause"><span>${t}</span><p>${v}</p></div>`;
  const toggle = (key, who, on) => `<button class="btn ${on ? 'ok' : 'okline'}" data-accept="${key}"${locked || paid ? ' disabled' : ''}>${on ? '✓ ' + who + ' accepted' : who + ': accept'}</button>`;

  let action;
  if (locked) {
    action = `<div class="row"><p class="note small">Preview. You can agree once the café has tested the prototype.</p>
      <button class="btn" data-go="workspace">Go to the workspace</button></div>`;
  } else if (paid) {
    action = `<div class="note green row"><div><b class="green-text">Paid</b> · Aylin earned ${App.euro(r.budget)} and gets a reference.</div>
      <div><button class="btn ghost" data-go="portfolio">See portfolio</button> <button class="btn" data-go="license">List a reusable version</button></div></div>`;
  } else {
    action = '';
  }

  root.innerHTML = `<div class="pilot-head">${App.head('Paid pilot agreement', 'Price, hours and scope were fixed at acceptance. Now confirm handover, rights and payment.')}</div>
    ${App.win(`<div class="row"><h2>${e(r.title)}</h2>${App.tag(paid ? 'Paid' : 'Draft', paid ? 'green' : '')}</div>
      <div class="pilot-grid">
        ${clause('Parties', `${e(r.company)} (business) and Aylin (student)`)}
        ${clause('Scope', e(r.description))}
        ${clause('Price', `<b>${App.euro(r.budget)}</b>, 100% goes to the student`)}
        ${clause('Expected hours', `${e(r.hours)} h · ${App.hourly(r.budget, r.hours)} €/h`)}
        ${clause('Pilot duration', `${e(r.weeks)} weeks`)}
        ${clause('Rights', 'Aylin keeps the reusable tool. The café may use it under these agreed terms.')}
        ${clause('Private data', "The café's private data is never listed.")}
        ${clause('Maintenance', '30 days of bug fixes, then a handover document and a successor if Aylin leaves')}
      </div>
      <div class="row pilot-sign">${toggle('business', 'Café', biz)}${toggle('student', 'Aylin', stu)}
        ${paid ? '' : `<button class="btn" id="pilot-confirm"${!locked && biz && stu ? '' : ' disabled'}>Confirm paid pilot</button>`}</div>
      ${action}`)}`;

  root.querySelectorAll('[data-accept]').forEach(b => b.onclick = () => { s.accept[b.dataset.accept] = !s.accept[b.dataset.accept]; App.render(); });
  const c = root.querySelector('#pilot-confirm');
  if (c) c.onclick = () => App.advance(S.PAID);
};
