// The deal between café and student, written for someone who has never seen an agreement like this.
App.views.pilot = function (root) {
  const s = App.state, r = s.request, S = App.STAGE, e = App.esc;
  const paid = s.stage >= S.PAID, locked = s.stage < S.TESTED;
  const biz = paid || s.accept.business, stu = paid || s.accept.student;
  const price = App.euro(r.budget);

  const now = locked ? 1 : biz && stu ? 3 : 2;
  const step = (n, text) => {
    const state = paid || (!locked && n < now) ? 'pilot-done' : n === now ? 'pilot-now' : '';
    return `<li class="${state}"><b>${state === 'pilot-done' ? '✓' : n}</b>${text}</li>`;
  };
  const side = (who, headline, lead, items) => App.win(`
    <p class="pilot-who">${who}</p>
    <h2>${headline}</h2>
    <p class="muted small">${lead}</p>
    <ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`, 'pilot-side');
  const yes = (key, who, on) =>
    `<button class="btn ${on ? 'ok' : 'okline'}" data-accept="${key}"${paid ? ' disabled' : ''}>${on ? `✓ ${who} agreed` : `${who}: Yes, I agree`}</button>`;

  let action;
  if (locked) {
    action = `<div class="note row"><span>Not yet. First the café tests what Aylin built. After that, both can agree here.</span>
      <button class="btn" data-go="workspace">Go to the test (step 3)</button></div>`;
  } else if (paid) {
    action = `<div class="note green row">
      <div><b class="green-text">Done. Aylin has been paid ${price}.</b><br>Next: she can offer the tool to other cafés and earn a monthly fee.</div>
      <div><button class="btn ghost" data-go="portfolio">See her certificate</button> <button class="btn" data-go="license">Next: offer it to other cafés →</button></div></div>`;
  } else {
    action = `<div class="pilot-sign">
      <h3>Do both sides agree?</h3>
      ${yes('business', 'Café', biz)}${yes('student', 'Aylin', stu)}
      <button class="btn" id="pilot-confirm"${biz && stu ? '' : ' disabled'}>Pay Aylin ${price}</button>
    </div>
    <p class="muted small">${biz && stu ? 'Both agreed. One click pays Aylin.' : 'Click both “Yes” buttons, then Aylin can be paid.'} In this demo you click for both sides; no real money moves.</p>`;
  }

  root.innerHTML = App.head('Agree on the deal, then Aylin gets paid',
    'This is called a <b>paid pilot</b>: the café pays for the tool Aylin built and tries it in real daily work.') +
    `<ol class="pilot-steps">${step(1, 'Café tests the tool')}${step(2, 'Both say yes')}${step(3, 'Aylin gets paid')}</ol>
    <div class="pilot-deal">
      ${side(`${e(r.company)} (the café)`, `pays ${price}`, 'and gets:', [
        `The “${e(r.title)}” that Aylin built and the café tested`,
        '30 days of free bug fixes',
        'Its private data stays private',
        'If Aylin leaves: written instructions and someone to take over',
      ])}
      <div class="pilot-swap">⇄</div>
      ${side('Aylin (the student)', `gets ${price}`, `the full amount, for about ${e(r.hours)} hours over ${e(r.weeks)} weeks (${App.hourly(r.budget, r.hours)} €/h). She also gets:`, [
        'A written reference and a certificate for her CV',
        'The right to offer a version of the tool to other cafés, without this café’s data',
      ])}
    </div>
    <p class="pilot-why"><b>Why agree in writing?</b> So there are no surprises: the price is fixed, Aylin does not work for free, and both know who may use the tool.</p>
    ${action}`;

  root.querySelectorAll('[data-accept]').forEach(b => b.onclick = () => { s.accept[b.dataset.accept] = !s.accept[b.dataset.accept]; App.render(); });
  const c = root.querySelector('#pilot-confirm');
  if (c) c.onclick = () => App.advance(S.PAID);
};
