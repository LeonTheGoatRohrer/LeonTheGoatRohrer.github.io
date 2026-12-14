// Aylin's portfolio: a certificate (one SVG for screen and PDF), reference, skills, earnings.
(function () {
  const DARK = '#14151a', GREY = '#6b6e76', LINE = '#e4e3de', GREEN = '#35df7b';

  // Clean online-course style: white space, one accent, and the facts that matter (who, what, how long).
  function certificate(r, paid, issued, period) {
    const e = App.esc;
    const text = (x, y, size, content, attrs) => `<text x="${x}" y="${y}" font-size="${size}" ${attrs || ''}>${content}</text>`;
    // Long user input is squeezed to the line width instead of running off the page.
    const fit = (value, max, width) => String(value).length > max ? `textLength="${width}" lengthAdjust="spacingAndGlyphs"` : '';
    const label = (x, y, content) => text(x, y, 3.1, content, `fill="${GREY}" font-weight="600" letter-spacing="0.7"`);
    const fact = (x, name, value) => label(x, 138, name) + text(x, 147, 6, value, `fill="${DARK}" font-weight="600"`);
    const signer = (x, name, role) => `<line x1="${x}" y1="180" x2="${x + 62}" y2="180" stroke="${DARK}" stroke-width="0.35"/>
      ${text(x, 186, 4, name, `fill="${DARK}" font-weight="600"`)}${text(x, 191, 3.2, role, `fill="${GREY}"`)}`;
    // Small dot grid, taken from the company buildings on the slides.
    const dots = Array.from({ length: 36 }, (_, i) =>
      `<rect x="${238 + (i % 6) * 7}" y="${48 + Math.floor(i / 6) * 7}" width="3" height="3" fill="${GREEN}" opacity="${0.25 + ((i % 6) + Math.floor(i / 6)) * 0.075}"/>`).join('');

    return `<svg viewBox="0 0 297 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Certificate for Aylin">
      <rect width="297" height="210" fill="#ffffff"/>
      <rect x="8" y="8" width="281" height="194" fill="none" stroke="${LINE}" stroke-width="0.6"/>
      <rect x="22" y="21" width="15" height="8" fill="${GREEN}"/>
      ${text(29.5, 26.7, 4.4, 'CPP', 'font-weight="700" fill="#000" text-anchor="middle"')}
      ${text(41, 26.8, 4.6, 'CODE Project Portal', `font-weight="700" fill="${DARK}"`)}
      ${text(275, 26.5, 3.2, 'Certificate ID  CPP-2026-0001', `fill="${GREY}" text-anchor="end"`)}
      ${dots}
      ${label(22, 52, 'CERTIFICATE OF PROJECT COMPLETION')}
      ${text(22, 75, 22, 'Aylin', `fill="${DARK}" font-weight="600"`)}
      ${text(22, 89, 5, 'has successfully completed the paid project', `fill="${GREY}"`)}
      ${text(22, 105, 13, e(r.title), `fill="${DARK}" font-weight="700" ${fit(r.title, 28, 200)}`)}
      ${text(22, 116, 5, `for ${e(r.company)}`, `fill="${GREY}" ${fit(r.company, 60, 200)}`)}
      <line x1="22" y1="126" x2="275" y2="126" stroke="${LINE}" stroke-width="0.6"/>
      ${fact(22, 'PROJECT PERIOD', period)}
      ${fact(116, 'DURATION', `${e(r.weeks)} weeks`)}
      ${fact(169, 'TIME WORKED', `${e(r.hours)} hours`)}
      ${fact(226, 'ROLE', 'Developer')}
      ${label(22, 159, 'SKILLS')}
      ${text(22, 166, 4, 'Prototyping  ·  User testing  ·  Working with feedback  ·  Client communication', `fill="${DARK}"`)}
      ${paid ? signer(22, e(r.contact), `${e(r.company)}, client`) + signer(100, 'Sara', 'Mentor, CPP') : ''}
      ${text(275, 186, 3.4, paid ? `Issued ${issued}` : 'Not issued yet', `fill="${DARK}" text-anchor="end"`)}
      ${text(275, 191, 3, 'Example from a prototype, names and data are fictional', `fill="${GREY}" text-anchor="end"`)}
      ${paid ? '' : '<text x="148.5" y="125" font-size="34" font-weight="700" letter-spacing="3" fill="#e8692c" opacity="0.2" text-anchor="middle" transform="rotate(-24 148.5 112)">IN PROGRESS</text>'}
    </svg>`;
  }

  App.views.portfolio = function (root) {
    const S = App.STAGE, m = App.money, r = App.state.request, stage = App.state.stage;
    const paid = stage >= S.PAID, licensed = stage >= S.LICENSED;
    const share = licensed ? m.license * m.split.aylin / 100 : 0;
    const users = licensed ? 2 : paid ? 1 : 0;
    const today = new Date(), start = new Date(today.getTime() - (Number(r.weeks) || 0) * 7 * 864e5);
    const day = (d, opts) => d.toLocaleDateString('en-GB', opts);
    const issued = day(today, { day: 'numeric', month: 'long', year: 'numeric' });
    // Example period: the project ran for the agreed number of weeks up to today.
    const period = `${day(start, { day: 'numeric', month: 'short' })} – ${day(today, { day: 'numeric', month: 'short', year: 'numeric' })}`;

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

    root.innerHTML = App.head("Aylin's portfolio", 'Paid work, a reference and a certificate for the CV.') +
      `<div class="portfolio-layout">
        <div class="portfolio-cert">${certificate(r, paid, issued, period)}</div>
        <div>${side}
          <div class="row portfolio-actions">
            <button class="btn" id="portfolio-print"${paid ? '' : ' disabled'}>Save certificate as PDF</button>
            ${paid ? '<button class="btn ghost" data-go="overview">Back to overview</button>' : '<button class="btn ghost" data-go="pilot">Finish the paid pilot</button>'}
          </div>
        </div>
      </div>
      ${paid ? `<div class="portfolio-sheet">${certificate(r, true, issued, period)}</div>` : ''}`;
    root.querySelector('#portfolio-print').onclick = () => window.print();
  };
})();
