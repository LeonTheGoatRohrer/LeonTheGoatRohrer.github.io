// Shared foundation. Each screen registers App.views.<id> = function (root) { ... }
(function () {
  const STAGE = { NEW: 0, POSTED: 1, APPLIED: 2, ACCEPTED: 3, SUBMITTED: 4, REVISED: 5, TESTED: 6, PAID: 7, LISTED: 8, LICENSED: 9 };
  const KEY = 'cpp-prototype-v1';

  // Example figures for the demo.
  const money = { pilot: 500, hours: 25, floor: 15, license: 40, split: { aylin: 70, jonas: 10, portal: 20 } };

  const initial = () => ({
    view: 'overview',
    stage: STAGE.NEW,
    // The café's request. The company form edits it, the board shows it.
    request: {
      company: 'Café Morgenrot', size: 'SME', title: 'Food donation tool',
      description: 'We throw away food every evening. We want a simple way to donate what we could not sell.',
      type: 'Prototype', budget: money.pilot, hours: money.hours, weeks: 4, contact: 'Lena Vogt', sensitive: false,
    },
    mode: 'solo',
    picked: null,
    proposal: 'I work in a café myself. I would build a one-page list where staff add leftovers and the food bank gets a message.',
    lessons: [false, false, false],
    submission: { link: 'morgenrot-donate.app', note: 'Staff add leftover items in 20 seconds. The food bank gets a pickup message.' },
    accept: { business: false, student: false },
    privateAccess: 'none', // none | requested | approved | rejected
  });

  const others = [
    { id: 'fawn', title: 'Fawn rescue app: map for mowing requests', type: 'Prototype', company: 'Fawn rescue association', size: 'Non-profit', weeks: 4, pay: 600, hours: 30, scope: 'Farmers mark their meadow on a map and pick the mowing date, so drone pilots can search it for fawns before it is mowed.', team: false, note: 'Inspired by a real app' },
    { id: 'aura', title: 'AuraTrack: head and neck pain map', type: 'Prototype', company: 'AuraTrack', size: 'Startup', weeks: 6, pay: 900, hours: 45, scope: 'For people with chronic headaches: tap where and how it hurts, get a drug-free helper, rate it after 30 minutes.', team: false },
    { id: 'supply', title: 'Supply chain cost analysis', type: 'Analysis', company: 'Bakery supplier', size: 'SME', weeks: 6, pay: 990, hours: 45, scope: 'Find the three biggest cost drivers in our deliveries.', team: true },
    { id: 'market', title: 'New market concept', type: 'Concept', company: 'Bike repair startup', size: 'Startup', weeks: 4, pay: 540, hours: 30, scope: 'Should we offer repairs for company fleets? A short concept.', team: false },
    { id: 'app', title: 'App prototype', type: 'Prototype', company: 'Logistics firm', size: 'Large', weeks: 8, pay: 1600, hours: 80, scope: 'Clickable prototype for drivers to report damaged goods.', team: true },
    { id: 'competitor', title: 'Competitor analysis', type: 'Analysis', company: 'Language school startup', size: 'Startup', weeks: 3, pay: 340, hours: 20, scope: 'Compare five competitors: prices, offers, reviews.', team: true },
  ];

  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* storage blocked: start fresh */ }

  const NAV = [
    ['company', 'Company posts'], ['board', 'Challenge board'], ['workspace', 'Workspace'],
    ['pilot', 'Paid pilot'], ['license', 'License page'], ['portfolio', 'Portfolio'],
  ];
  // Lowest stage a screen needs, so the numbered steps can be clicked in any order during a demo.
  const MIN = { board: STAGE.POSTED, workspace: STAGE.ACCEPTED, pilot: STAGE.TESTED, license: STAGE.PAID, portfolio: STAGE.PAID };

  const App = {
    STAGE,
    money,
    views: {},
    state: Object.assign(initial(), saved || {}),

    save() { try { localStorage.setItem(KEY, JSON.stringify(App.state)); } catch (e) { /* ignore */ } },
    render() {
      const s = App.state;
      const root = document.getElementById('app');
      document.getElementById('nav').innerHTML = NAV.map(([id, label], i) =>
        `<button class="step${s.view === id ? ' on' : ''}" data-step="${id}"><span class="num">${i + 1}</span>${label}</button>`).join('');
      document.getElementById('private').classList.toggle('on', s.view === 'university');
      root.className = 'view-' + s.view;
      root.innerHTML = '';
      if (App.views[s.view]) App.views[s.view](root);
      App.save();
    },
    go(id) { App.state.view = id; App.render(); window.scrollTo(0, 0); },
    jump(id) {
      const r = App.state.request;
      if (id !== 'company' && App.hourly(r.budget, r.hours) < money.floor) return App.go('company');
      App.state.stage = Math.max(App.state.stage, MIN[id] || 0); App.go(id);
    },
    advance(stage) { App.state.stage = Math.max(App.state.stage, stage); App.render(); },
    reset() { App.state = initial(); App.go('overview'); },

    // All challenges visible on the board. The café's appears once it is posted.
    challenges() {
      const r = App.state.request;
      const cafe = { id: 'cafe', title: r.title, type: r.type, company: r.company, size: r.size, weeks: r.weeks, pay: r.budget, hours: r.hours, scope: r.description, team: false, isNew: true, sensitive: r.sensitive };
      return (App.state.stage >= STAGE.POSTED ? [cafe] : []).concat(others);
    },

    esc(v) { return String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
    euro(n) { return Number(n).toLocaleString('en-US') + ' €'; },
    hourly(pay, hours) { return hours > 0 ? Math.round(pay / hours) : 0; },
    tag(text, color) { return `<span class="tag ${color || ''}">${App.esc(text)}</span>`; },
    head(title, sub) { return `<div class="head"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>`; },
    label(n, text) { return `<div class="plabel"><span class="num">${n}</span>${text}</div>`; },
    win(body, cls) { return `<div class="win ${cls || ''}"><div class="win-bar"><i></i><i></i><i></i></div><div class="win-body">${body}</div></div>`; },

    start() {
      document.addEventListener('click', e => {
        const step = e.target.closest('[data-step]');
        if (step) return App.jump(step.dataset.step);
        const go = e.target.closest('[data-go]');
        if (go) return App.go(go.dataset.go);
        if (e.target.closest('#reset')) App.reset();
      });
      App.render();
    },
  };
  window.App = App;
})();
