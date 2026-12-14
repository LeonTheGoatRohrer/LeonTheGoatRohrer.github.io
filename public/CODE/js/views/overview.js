(function () {
  App.views.overview = function (root) {
    const m = App.money, r = App.state.request;
    const panel = (n, title, body) => `<div>${App.label(n, title)}${App.win(body, 'overview-win')}</div>`;
    const link = '<div class="overview-link"></div>';

    const board = `
      <div class="overview-item"><b>${App.esc(r.title)}</b>${App.tag(r.type)}
        <span class="muted small">${App.euro(r.budget)} · ${App.esc(r.hours)} h · ${App.esc(r.weeks)} weeks</span></div>
      <div class="overview-item"><b>New market concept</b>${App.tag('Concept')}<span class="muted small">540 € · 30 h · 4 weeks</span></div>
      <div class="overview-fake" data-step="board">Apply with a short proposal</div>`;
    const company = `
      <label class="label">Company size</label><div class="field">${App.esc(r.size)}</div>
      <label class="label">Project description</label><div class="field">${App.esc(r.title)}</div>
      <label class="label">Project type</label>
      <div class="seg">${['Analysis', 'Concept', 'Prototype'].map(x => `<button class="${r.type === x ? 'on' : ''}" data-go="company">${x}</button>`).join('')}</div>
      <div class="overview-fake" data-go="company">Upload project</div>`;
    const license = `
      <b>${App.esc(r.title)}</b>
      <div class="muted small">Reviewed · no private data · maintenance terms</div>
      <div class="big overview-price">${App.euro(m.license)} <span class="muted small">/ month (example)</span></div>
      <div class="overview-line"><span>Aylin</span><span>${m.split.aylin} %</span></div>
      <div class="overview-line"><span>Jonas (contribution)</span><span>${m.split.jonas} %</span></div>
      <div class="overview-line"><span>CPP</span><span>${m.split.portal} %</span></div>
      <div class="overview-fake" data-step="license">License this tool</div>`;

    const risk = (title, text) => `<div class="card"><h3 class="pink-text">${title}</h3><p class="small">${text}</p></div>`;
    const goal = (n, text) => `<div class="card"><div class="big green-text">${n}</div><p class="small">${text}</p></div>`;

    root.innerHTML = `
      <div class="overview-head">
        <h1>What if your first student project could also be your first paid job?</h1>
        <div class="row">
          <p>Free for first-generation students: real challenges, mentoring, paid work.</p>
          <button class="btn" data-go="company">Start the demo →</button>
        </div>
      </div>
      <div class="overview-panels">
        ${panel(1, 'For companies', company)}${link}
        ${panel(2, 'For students', board)}${link}
        ${panel(3, 'For the next business', license)}
      </div>
      <div class="overview-arc">
        <svg viewBox="0 0 1000 40" preserveAspectRatio="none"><path d="M2 2 C 60 34, 940 34, 998 2"/></svg>
        <i></i>
        <div>License fee back to the student</div>
      </div>
      <div class="note overview-aylin">Aylin, 19, is the first in her family at university and works shifts at a café.
        A local café pays her ${App.euro(r.budget)} (example) to build a donation tool, and later other cafés license it from her.</div>
      <h2>Honest risks, our answers</h2>
      <div class="grid3">
        ${risk('Cheap labour?', `Minimum rate of ${m.floor} €/h. Pay, hours and €/h are visible upfront.`)}
        ${risk('Little time?', 'Expected hours and time frame are shown before anyone applies.')}
        ${risk('Who maintains it?', 'Handover documentation and a named successor when the student leaves.')}
      </div>
      <h2 class="overview-goal">Our 90-day goal</h2>
      <div class="grid3">
        ${goal(10, 'students')}${goal(3, 'local businesses')}${goal('3+', 'students complete their first paid project')}
      </div>`;
  };
})();
