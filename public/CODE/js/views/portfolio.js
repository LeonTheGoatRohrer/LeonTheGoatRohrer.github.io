// Aylin's portfolio: a certificate (one SVG for screen and PDF), reference, skills, earnings.
(function () {
  const NAVY = '#1c2946', GOLD = '#a9842f', INK = '#3d4250';

  // Scalloped outline of the seal.
  const rosette = (cx, cy, outer, inner, points) => Array.from({ length: points * 2 }, (_, i) => {
    const a = Math.PI * i / points, rad = i % 2 ? inner : outer;
    return `${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`;
  }).join(' ');

  function certificate(r, paid, issued, uid) {
    const e = App.esc;
    const text = (x, y, size, content, attrs) => `<text x="${x}" y="${y}" font-size="${size}" ${attrs || ''}>${content}</text>`;
    // Long user input is squeezed to the line width instead of running over the frame.
    const fit = (value, max, width) => String(value).length > max ? `textLength="${width}" lengthAdjust="spacingAndGlyphs"` : '';
    const corner = (x, y, sx, sy) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})" fill="none" stroke="${GOLD}">
      <path d="M0 22 V0 H22" stroke-width="1.6"/><path d="M3.5 17 V3.5 H17" stroke-width="0.5"/>
      <path d="M0 12 A12 12 0 0 0 12 0" stroke-width="0.6"/><circle cx="7" cy="7" r="1.4" fill="${GOLD}" stroke="none"/></g>`;
    const signature = (x, script, name, role) => `
      ${paid ? text(x, 173, 7, script, `class="portfolio-script" fill="${NAVY}"`) : ''}
      <line x1="${x - 33}" y1="176" x2="${x + 33}" y2="176" stroke="${NAVY}" stroke-width="0.4"/>
      ${text(x, 181.5, 3.8, name, `font-weight="700" fill="${NAVY}"`)}
      ${text(x, 186.5, 3.2, role, `fill="${INK}"`)}`;
    const seal = `
      <path d="M140 180 L134 196 L141 193 L145 197.5 L150 182 Z" fill="${NAVY}"/>
      <path d="M157 180 L163 196 L156 193 L152 197.5 L147 182 Z" fill="${NAVY}"/>
      <polygon points="${rosette(148.5, 171, 17, 15.4, 30)}" fill="url(#portfolio-gold-${uid})"/>
      <circle cx="148.5" cy="171" r="13.6" fill="none" stroke="#fff7df" stroke-width="0.6"/>
      <path id="portfolio-ring-${uid}" d="M148.5 160 a11 11 0 1 1 -0.01 0" fill="none"/>
      <text font-size="2.5" font-weight="700" fill="${NAVY}" text-anchor="start"><textPath href="#portfolio-ring-${uid}" textLength="68" lengthAdjust="spacing">PEER REVIEWED • PAID PROJECT • </textPath></text>
      <circle cx="148.5" cy="171" r="7.6" fill="${NAVY}"/>
      ${text(148.5, 172.8, 5, 'CPP', 'font-weight="700" fill="#f6e7b4"')}`;

    return `<svg viewBox="0 0 297 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Certificate for Aylin">
      <defs><linearGradient id="portfolio-gold-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f3dc92"/><stop offset="0.5" stop-color="#c9a246"/><stop offset="1" stop-color="#eed582"/>
      </linearGradient></defs>
      <rect width="297" height="210" fill="#fdfaf1"/>
      <rect x="6" y="6" width="285" height="198" fill="none" stroke="${NAVY}" stroke-width="3"/>
      <rect x="10" y="10" width="277" height="190" fill="none" stroke="${GOLD}" stroke-width="0.9"/>
      <rect x="11.8" y="11.8" width="273.4" height="186.4" fill="none" stroke="${GOLD}" stroke-width="0.3"/>
      ${corner(15, 15, 1, 1)}${corner(282, 15, -1, 1)}${corner(15, 195, 1, -1)}${corner(282, 195, -1, -1)}
      <g text-anchor="middle">
        <rect x="103" y="22" width="15" height="7.5" fill="#35df7b"/>
        ${text(110.5, 27.4, 4.4, 'CPP', 'font-weight="700" fill="#000"')}
        ${text(159, 27.4, 4.2, 'CODE PROJECT PORTAL', `font-weight="700" letter-spacing="0.9" fill="${NAVY}"`)}
        ${text(148.5, 53, 19, 'CERTIFICATE', `class="portfolio-serif" letter-spacing="4.5" fill="${NAVY}"`)}
        <path d="M50 62.5 H91 M206 62.5 H247" stroke="${GOLD}" stroke-width="0.5"/>
        ${text(148.5, 64.3, 4.8, 'OF PAID PROJECT WORK', `class="portfolio-serif" letter-spacing="1.6" fill="${GOLD}"`)}
        ${text(148.5, 78, 4.6, 'This certificate is proudly presented to', `class="portfolio-serif" font-style="italic" fill="${INK}"`)}
        ${text(148.5, 99, 20, 'Aylin', `class="portfolio-serif" font-style="italic" fill="${NAVY}"`)}
        <line x1="88" y1="105" x2="209" y2="105" stroke="${GOLD}" stroke-width="0.7"/>
        ${text(148.5, 114, 4.3, 'for successfully designing, building and testing', `class="portfolio-serif" fill="${INK}"`)}
        ${text(148.5, 126, 9, e(r.title), `class="portfolio-serif" font-weight="700" fill="${NAVY}" ${fit(r.title, 34, 190)}`)}
        ${text(148.5, 134, 4.3, `commissioned and tested by ${e(r.company)}`, `class="portfolio-serif" fill="${INK}" ${fit(r.company, 50, 200)}`)}
        ${text(148.5, 143, 3.8, `Role: Developer  •  ${e(r.weeks)} weeks  •  ${e(r.hours)} hours  •  2 peer reviews`, `font-weight="700" fill="${NAVY}"`)}
        ${text(148.5, 149, 3.3, 'Prototyping · User testing · Working with feedback · Client communication', `fill="${INK}"`)}
        ${paid ? signature(64, e(r.contact), e(r.contact), e(r.company)) + signature(233, 'Sara', 'Sara, mentor', 'CPP team') + seal : ''}
        ${text(paid ? 64 : 148.5, 193, 2.7, `No. CPP-2026-0001  •  Issued ${issued}`, 'fill="#6d7079"')}
        ${text(paid ? 233 : 148.5, paid ? 193 : 188, 2.7, 'Example from a prototype, names are fictional', 'fill="#6d7079"')}
        ${paid ? '' : '<text x="148.5" y="125" font-size="34" font-weight="700" letter-spacing="3" fill="#e8692c" opacity="0.22" transform="rotate(-24 148.5 112)">IN PROGRESS</text>'}
      </g>
    </svg>`;
  }

  App.views.portfolio = function (root) {
    const S = App.STAGE, m = App.money, r = App.state.request, stage = App.state.stage;
    const paid = stage >= S.PAID, licensed = stage >= S.LICENSED;
    const share = licensed ? m.license * m.split.aylin / 100 : 0;
    const users = licensed ? 2 : paid ? 1 : 0;
    const issued = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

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
        <div class="portfolio-cert">${certificate(r, paid, issued, 'screen')}</div>
        <div>${side}
          <div class="row portfolio-actions">
            <button class="btn" id="portfolio-print"${paid ? '' : ' disabled'}>Save certificate as PDF</button>
            ${paid ? '<button class="btn ghost" data-go="overview">Back to overview</button>' : '<button class="btn ghost" data-go="pilot">Finish the paid pilot</button>'}
          </div>
        </div>
      </div>
      ${paid ? `<div class="portfolio-sheet">${certificate(r, true, issued, 'print')}</div>` : ''}`;
    root.querySelector('#portfolio-print').onclick = () => window.print();
  };
})();
