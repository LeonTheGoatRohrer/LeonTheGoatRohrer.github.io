// License page: the reviewed reusable version, shares, terms and the second business.
App.views.license = function (root) {
  const S = App.STAGE, m = App.money, r = App.state.request, stage = App.state.stage;
  const name = `Leftover Link — ${App.esc(r.title)}`;

  if (stage < S.PAID) {
    root.innerHTML = App.head('License page', 'A reusable version can be listed after the first business has paid for the pilot.') +
      App.win(`<p class="note">Not ready yet: finish and get paid for the first pilot for ${App.esc(r.company)}.</p>
        <button class="btn block" data-go="pilot">Go to the paid pilot</button>`, 'license-hint');
    return;
  }

  const people = [['Aylin', m.split.aylin, 'built the tool', 'aylin'], ['Jonas', m.split.jonas, 'added the pickup reminder', 'jonas'], ['CPP', m.split.portal, 'listing, matching, payments', 'portal']];
  const amount = p => App.euro(m.license * p / 100);

  let action;
  if (stage === S.PAID) {
    action = `<div class="license-action"><div><h2>Ready to list</h2>
        <ul class="license-check"><li>Private data of ${App.esc(r.company)} removed</li><li>Contributors and shares agreed</li><li>Peer reviewed</li></ul></div>
      <button class="btn" id="license-list">List reusable version</button></div>`;
  } else if (stage === S.LISTED) {
    action = `<div class="license-action"><div><h2>Listed. Will a second business pay?</h2>
        <p class="muted">Other cafés can license it on the same terms, also in other cities and countries.</p></div>
      <button class="btn" id="license-buy">Demo: a café in Vienna licenses it</button></div>`;
  } else {
    action = `<div class="license-action license-won"><div><h2 class="green-text">Yes. A second business pays.</h2>
        <p>A café in Vienna licensed the tool for ${App.euro(m.license)} per month (example).</p>
        <div class="license-money">${people.map(p => `<div><span class="muted small">${p[0]} this month</span><b>${amount(p[1])}</b></div>`).join('')}</div></div>
      <button class="btn ok" data-go="portfolio">See Aylin's portfolio</button></div>`;
  }

  root.innerHTML = App.head(name, `${App.tag('Peer reviewed', 'green')} ${stage >= S.LISTED ? App.tag('Listed') : App.tag('Not listed yet', 'orange')} Reusable version, without the first café's private data.`) +
    action +
    `<div class="grid3">` +
    App.win(`<h3>Reviewed solution</h3>
      <p>Staff add leftover items in seconds. The food bank gets a pickup message and a reminder.</p>
      <hr class="sep">
      <p class="license-quote">"Clear for a new staff member in under a minute."<span class="muted small">Peer review 1</span></p>
      <p class="license-quote">"Works after the revision: pickup time is now visible."<span class="muted small">Peer review 2</span></p>`) +
    App.win(`<h3>Contributors and shares</h3>
      <div class="license-bar">${people.map(p => `<span class="license-${p[3]}" style="width:${p[1]}%">${p[1]}%</span>`).join('')}</div>
      ${people.map(p => `<div class="license-person"><i class="license-${p[3]}"></i><span>${p[0]} <span class="muted small">${p[2]}</span></span><b>${amount(p[1])}</b></div>`).join('')}
      <hr class="sep">
      <p class="small muted">Mira: review feedback, credit only, no fee share (agreed).</p>
      <hr class="sep">
      <div class="big">${App.euro(m.license)} <span class="muted small">per month (example)</span></div>`) +
    App.win(`<h3>Terms</h3>
      <p class="small"><b>Maintenance:</b> bug fixes while licensed. If the student leaves: handover document and a successor from CPP.</p>
      <p class="small license-gap"><b>Coverage:</b> the license covers this tool, not the idea of donating food.</p>
      <p class="small license-gap"><b>Where:</b> can be licensed in other cities and countries.</p>
      <p class="note small license-gap">Coase: clear usage rights and standard terms make the next deal easier.</p>`) +
    `</div>`;

  const on = (id, next) => { const b = root.querySelector(id); if (b) b.onclick = () => App.advance(next); };
  on('#license-list', S.LISTED);
  on('#license-buy', S.LICENSED);
};
