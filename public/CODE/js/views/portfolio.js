// Aylin's portfolio: certificate (slide 6), reference, skills, earnings.
App.views.portfolio = function (root) {
  const S = App.STAGE, m = App.money, r = App.state.request, stage = App.state.stage;
  const paid = stage >= S.PAID, licensed = stage >= S.LICENSED;
  const share = licensed ? m.license * m.split.aylin / 100 : 0;
  const users = licensed ? 2 : paid ? 1 : 0;

  const cert = `<div class="portfolio-cert mono">
    <div class="portfolio-brand"><span class="portfolio-badge">CPP</span> CODE Project Portal</div>
    <div class="portfolio-body">
      <div class="${paid ? 'green-text' : 'orange-text'}">${paid ? 'Certificate' : 'In progress'}</div>
      <div class="portfolio-title">${App.esc(r.title)}</div>
      <div class="portfolio-for">for a local café · Aylin</div>
      <hr class="sep">
      <div class="portfolio-facts">
        <div><span class="muted small">Role</span>Developer</div>
        <div><span class="muted small">Duration</span>${App.esc(r.weeks)} weeks</div>
      </div>
    </div>
  </div>`;

  const side = App.win(`
    <h3>Reference</h3>
    ${paid ? `<p>"Aylin listened, revised after feedback and delivered a tool our staff can use."</p>
      <p class="muted small">${App.esc(r.contact)}, ${App.esc(r.company)} (example)</p>`
      : '<p class="muted">The café adds its reference after the paid pilot.</p>'}
    <hr class="sep">
    <h3>${paid ? 'Verified skills' : 'Skills to be verified'}</h3>
    <div class="portfolio-skills">${['Prototyping', 'User testing', 'Working with feedback', 'Client communication'].map(s => App.tag(s, paid ? 'green' : '')).join('')}</div>
    <hr class="sep">
    <div class="portfolio-stats">
      <div><b>${App.euro(paid ? r.budget : 0)}</b><span class="muted small">pilot, paid once</span></div>
      <div><b>${App.euro(share)}</b><span class="muted small">license share per month</span></div>
      <div><b>${users}</b><span class="muted small">${users === 1 ? 'business' : 'businesses'} using it</span></div>
    </div>
    <p class="muted small">All names and amounts are examples.</p>`);

  root.innerHTML = App.head("Aylin's portfolio", 'Paid work, a reference and a real project for the CV.') +
    `<div class="grid2">${cert}${side}</div>
    <div class="row portfolio-actions">
      <button class="btn" id="portfolio-print">Save as PDF for your CV</button>
      ${paid ? '<button class="btn ghost" data-go="overview">Back to overview</button>' : '<button class="btn ghost" data-go="pilot">Finish the paid pilot</button>'}
    </div>`;
  root.querySelector('#portfolio-print').onclick = () => window.print();
};
