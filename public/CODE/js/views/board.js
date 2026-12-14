(function () {
  App.views.board = function (root) {
    const S = App.STAGE, s = App.state, esc = App.esc;
    s.stage = Math.max(s.stage, S.POSTED); // the board needs the café's post
    const team = s.mode === 'team';
    const picked = s.picked;
    const list = App.challenges().filter(c => c.team === team);
    const applied = s.stage >= S.APPLIED;
    const panel = !team && (picked === 'cafe' || (applied && !picked));
    const other = list.find(c => c.id === picked && c.id !== 'cafe');

    const card = c => `<div class="card board-card${c.id === 'cafe' ? ' board-cafe' : ''}">
      <div class="row"><h3>${esc(c.title)}</h3>${c.id === 'cafe' ? App.tag('New', 'green') : ''}</div>
      <div>${App.tag(c.type)} ${c.sensitive ? App.tag('Sensitive · approval later', 'orange') : ''} ${c.note ? App.tag(c.note, 'pink') : ''}</div>
      <p class="muted small">${esc(c.company)} · ${esc(c.size)} · ${esc(c.weeks)} weeks</p>
      <p class="small board-scope">${esc(c.scope)}</p>
      <div class="board-pay"><span class="big">${App.euro(c.pay)}</span> <span class="green-text">${App.hourly(c.pay, c.hours)} €/h</span></div>
      <p class="muted small">${esc(c.hours)} h expected · about ${Math.round(c.hours / (c.weeks || 1))} h per week</p>
      ${team ? `<p class="small purple-text">${App.euro(Math.round(c.pay / 3))} per person (team of 3)</p>` : ''}
      <button class="btn block" data-pick="${c.id}">Pick project</button>
    </div>`;

    let side = '';
    if (panel) {
      const r = s.request;
      let body;
      if (!applied) {
        body = `<label class="label" for="board-text">Your short proposal</label>
          <textarea id="board-text" class="field" rows="6">${esc(s.proposal)}</textarea>
          <button class="btn block" id="board-send">Send proposal</button>`;
      } else if (s.stage < S.ACCEPTED) {
        body = `<p class="note">Proposal sent to ${esc(r.company)}.</p>
          <p class="small muted board-quote">${esc(s.proposal)}</p>
          <button class="btn ok block" id="board-accept">Demo: café accepts</button>`;
      } else {
        body = `<p class="note green">${esc(r.company)} accepted your proposal. Pay, hours and scope are now fixed.</p>
          <p class="small muted board-quote">${esc(s.proposal)}</p>
          <button class="btn block" data-go="workspace">Open workspace</button>`;
      }
      side = App.win(`<h3>${esc(r.title)}</h3><p class="muted small">${App.euro(r.budget)} · ${esc(r.hours)} h · ${esc(r.weeks)} weeks</p>${body}`, 'board-side');
    }

    root.innerHTML = App.head('Challenge board', 'Real problems, with pay, hours and scope upfront. Everyone sees every challenge.') +
      App.label(2, 'For students') +
      `<div class="board-layout${panel ? ' board-split' : ''}">
        ${App.win(`<div class="row board-top"><div class="seg">
            <button data-mode="solo" class="${team ? '' : 'on'}">Solo</button>
            <button data-mode="team" class="${team ? 'on' : ''}">Team</button>
          </div><span class="muted small">Example challenges · free for students</span></div>
          ${other ? `<p class="note board-note">The demo follows the café project. Switch to Solo and pick "${esc(s.request.title)}".</p>` : ''}
          <div class="board-grid">${list.map(card).join('')}</div>`)}
        ${side}
      </div>`;

    root.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { s.mode = b.dataset.mode; s.picked = null; App.render(); });
    root.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { s.picked = b.dataset.pick; App.render(); });
    const text = root.querySelector('#board-text');
    if (text) text.oninput = () => { s.proposal = text.value; App.save(); };
    const send = root.querySelector('#board-send');
    if (send) send.onclick = () => App.advance(S.APPLIED);
    const accept = root.querySelector('#board-accept');
    if (accept) accept.onclick = () => App.advance(S.ACCEPTED);
  };
})();
