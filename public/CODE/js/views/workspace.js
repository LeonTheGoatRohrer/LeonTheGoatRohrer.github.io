App.views.workspace = function (root) {
  const s = App.state, r = s.request, S = App.STAGE, st = s.stage, e = App.esc;
  const lessons = ['Ask the café what happens at closing time', 'Build the smallest version that works', 'Test with one real user and write down problems'];
  const progress = [['Submit', S.SUBMITTED], ['Peer review', S.SUBMITTED], ['Revise', S.REVISED], ['Café test', S.TESTED]]
    .map(([t, at]) => `<span class="${st >= at ? 'done' : ''}">${st >= at ? '✓' : '○'} ${t}</span>`).join('');

  const review = (who, text) => `<div class="card"><h3>${who}</h3><p class="small">${text}</p></div>`;
  const reviews = `<div class="grid2 workspace-gap">
    ${review('Jonas · peer', 'Add a pickup reminder 30 minutes before closing, so the food bank does not miss it.')}
    ${review('Mira · peer', 'Use big one-tap buttons for common items. Nobody types with full hands.')}</div>`;

  let main;
  if (st < S.ACCEPTED) {
    main = `<h2>Not open yet</h2><p class="note">The workspace opens once ${e(r.company)} accepts Aylin's proposal.</p>
      <button class="btn block" data-go="board">Go to the challenge board</button>`;
  } else if (st < S.SUBMITTED) {
    main = `<h2>Submit your prototype</h2>
      <label class="label">Link</label><input class="field" id="workspace-link" value="${e(s.submission.link)}">
      <label class="label">What it does</label><textarea class="field" id="workspace-note">${e(s.submission.note)}</textarea>
      <button class="btn block" id="workspace-submit">Submit prototype</button>`;
  } else {
    const v2 = st >= S.REVISED;
    main = `<div class="row"><h2>Prototype ${v2 ? 'v2' : 'v1'}</h2>${App.tag(v2 ? 'Revised' : 'In peer review', v2 ? 'green' : 'orange')}</div>
      <p class="mono purple-text">${e(s.submission.link)}</p><p class="small">${e(s.submission.note)}</p>
      ${v2 ? '<p class="small green-text">New in v2: pickup reminder and one-tap item buttons.</p>' : ''}
      ${reviews}`;
    if (!v2) {
      main += '<button class="btn block" id="workspace-revise">Apply suggestions &amp; resubmit</button>';
    } else {
      main += `<p class="note small">Jonas contributed the pickup reminder. He gets ${App.money.split.jonas}% of future license fees, agreed before listing. Mira is credited for review feedback, without a fee share.</p>`;
      main += st < S.TESTED
        ? '<button class="btn block" id="workspace-test">Demo: café tests it</button>'
        : `<p class="note green small workspace-gap"><b>${e(r.contact)}, ${e(r.company)}:</b> "We used it for a week. Adding leftovers took seconds and the food bank came on time."</p>
           <button class="btn block" data-go="pilot">${st >= S.PAID ? 'View the paid pilot' : 'Agree on the paid pilot'}</button>`;
    }
  }

  root.innerHTML = `<div class="workspace-head">${App.head('Learning and review workspace', `${e(r.title)} · ${e(r.company)}`)}</div>
    <div class="workspace-cols">
      ${App.win(`<h3>Brief</h3><p class="small">${e(r.description)}</p>
        <div class="workspace-facts"><div><b>${App.euro(r.budget)}</b><span>pay</span></div><div><b>${e(r.hours)} h</b><span>expected</span></div><div><b>${App.hourly(r.budget, r.hours)} €/h</b><span>rate</span></div></div>
        <p class="small muted">Scope: one working prototype, ${e(r.weeks)} weeks.</p><hr class="sep">
        <h3>Short lessons</h3>
        ${lessons.map((t, i) => `<label class="workspace-lesson"><input type="checkbox" data-lesson="${i}"${s.lessons[i] ? ' checked' : ''}> ${t}</label>`).join('')}
        <p class="note small workspace-gap"><b>Mentor Sara:</b> "Keep it to one screen. The staff are busy at closing."</p>`)}
      ${App.win(`<div class="workspace-progress">${progress}</div>${main}`)}
    </div>`;

  root.querySelectorAll('[data-lesson]').forEach(c => c.onchange = () => { s.lessons[c.dataset.lesson] = c.checked; App.save(); });
  const on = (id, ev, fn) => { const el = root.querySelector('#workspace-' + id); if (el) el[ev] = fn; };
  on('link', 'oninput', ev => { s.submission.link = ev.target.value; App.save(); });
  on('note', 'oninput', ev => { s.submission.note = ev.target.value; App.save(); });
  on('submit', 'onclick', () => App.advance(S.SUBMITTED));
  on('revise', 'onclick', () => App.advance(S.REVISED));
  on('test', 'onclick', () => App.advance(S.TESTED));
};
