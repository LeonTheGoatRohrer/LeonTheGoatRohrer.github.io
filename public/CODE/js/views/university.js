(function () {
  App.views.university = function (root) {
    const access = App.state.privateAccess;

    const request = {
      none: '<button class="btn block" data-access="requested">Request access</button>',
      requested: '<p class="note university-gap">Access requested. Waiting for the university team.</p>',
      approved: `<div class="university-space"><h3 class="green-text">Restricted workspace</h3>
          <ul class="mono small">
            <li>loans_synthetic.csv <span class="muted">synthetic</span></li>
            <li>visits_anonymised.csv <span class="muted">anonymised</span></li>
            <li>opening_hours.csv <span class="muted">anonymised</span></li>
          </ul>
          <p class="note green">Peer review stays inside the approved group.</p></div>`,
      rejected: '<p class="note pink university-gap">Request rejected. No materials are shared.</p><button class="btn ghost block" data-access="requested">Request again</button>',
    }[access];

    const decision = {
      none: '<span class="muted small">No request yet</span>',
      requested: '<div class="university-actions"><button class="btn okline" data-access="approved">Approve</button><button class="btn ghost" data-access="rejected">Reject</button></div>',
      approved: '<span class="btn ok university-state">Approved</span>',
      rejected: '<span class="tag pink">Rejected</span>',
    }[access];

    root.innerHTML = App.head('Private projects for universities', `${App.tag('Coming later', 'orange')} Sensitive projects for selected students only.`) +
      `<div class="grid2">
        <div>${App.label(1, 'What everyone sees')}${App.win(`<h3>Library usage analysis</h3>${App.tag('Analysis')}
          <p class="muted small university-gap">Example University (fictional) · short public brief</p>
          <p>Find out when and how the library is used, and suggest better opening hours.</p>${request}`)}</div>
        <div>${App.label(2, 'For the university team')}${App.win(`<h3>Exam timetable concept</h3>
          <div class="row">${App.tag('Concept')}<span class="btn ok university-state">Approved</span></div>
          <hr class="sep">
          <h3>Library usage analysis</h3><p class="muted small">Access request: Aylin</p>
          <div class="row">${App.tag('Analysis')}${decision}</div>`)}</div>
      </div>
      <div class="row university-foot">
        <p class="note">Only a version cleared for reuse can later be listed; the original data stays private.</p>
        <button class="btn" data-go="overview">Back to overview</button>
      </div>`;

    root.querySelectorAll('[data-access]').forEach(b => b.onclick = () => { App.state.privateAccess = b.dataset.access; App.render(); });
  };
})();
