(function () {
  App.views.company = function (root) {
    const r = App.state.request, posted = App.state.stage >= App.STAGE.POSTED;
    const input = (key, label, type) => `<div><label class="label">${label}</label>
      <input class="field" type="${type || 'text'}" ${type === 'number' ? 'min="0"' : ''} data-key="${key}" value="${App.esc(r[key])}"></div>`;

    const form = `
      <label class="label">Company size</label>
      <select class="field" data-key="size">${['Startup', 'SME', 'Large'].map(s => `<option${r.size === s ? ' selected' : ''}>${s}</option>`).join('')}</select>
      <label class="label">Project description</label>
      <input class="field" data-key="title" value="${App.esc(r.title)}" aria-label="Project title">
      <textarea class="field company-desc" data-key="description" aria-label="Description">${App.esc(r.description)}</textarea>
      <label class="label">Project type</label>
      <div class="seg">${['Analysis', 'Concept', 'Prototype'].map(t => `<button data-type="${t}" class="${r.type === t ? 'on' : ''}">${t}</button>`).join('')}</div>
      <div class="company-two">${input('budget', 'Budget (€)', 'number')}${input('hours', 'Expected hours', 'number')}
        ${input('weeks', 'Time frame (weeks)', 'number')}${input('contact', 'Contact person')}</div>
      <div class="company-rate small"></div>
      <label class="company-check small"><input type="checkbox" data-key="sensitive"${r.sensitive ? ' checked' : ''}> Contains sensitive data (university approval, coming later)</label>
      <button class="btn block company-upload">${posted ? 'Update project' : 'Upload project'}</button>`;

    root.innerHTML = `
      <div class="company-cols">
        <div>${App.label(1, 'For companies')}${App.win(form, 'company-form')}</div>
        <div><div class="plabel">What students see</div>${App.win('<div class="company-preview"></div>')}
          <p class="muted small company-hint">Example data. Students see pay, hours and scope before they apply.</p></div>
      </div>`;

    const upload = root.querySelector('.company-upload');
    function update() {
      const rate = App.hourly(r.budget, r.hours), low = rate < App.money.floor;
      const box = root.querySelector('.company-rate');
      box.className = 'company-rate small note ' + (low ? 'pink' : 'green');
      box.textContent = low
        ? `${rate} €/h is below the minimum of ${App.money.floor} €/h. Raise the budget or lower the hours.`
        : `${rate} €/h (minimum ${App.money.floor} €/h)`;
      upload.disabled = low;
      root.querySelector('.company-preview').innerHTML = `
        <div class="card">
          <h3>${App.esc(r.title)}</h3>
          ${App.tag(r.type)} ${r.sensitive ? App.tag('Sensitive data', 'orange') : ''}
          <p class="muted small company-meta">${App.esc(r.company)} · ${App.esc(r.size)} · ${App.esc(r.weeks)} weeks</p>
          <p class="company-scope">${App.esc(r.description)}</p>
          <hr class="sep">
          <div class="row"><span class="big">${App.euro(r.budget)}</span><span>${App.esc(r.hours)} h</span>
            <span class="${low ? 'pink-text' : 'green-text'}">${rate} €/h</span></div>
        </div>`;
    }

    root.querySelectorAll('[data-key]').forEach(el => el.addEventListener('input', () => {
      const key = el.dataset.key;
      r[key] = el.type === 'checkbox' ? el.checked : el.type === 'number' ? Number(el.value) : el.value;
      App.save();
      update();
    }));
    root.querySelectorAll('[data-type]').forEach(b => b.addEventListener('click', () => {
      r.type = b.dataset.type;
      App.render();
    }));
    upload.addEventListener('click', () => {
      App.advance(App.STAGE.POSTED);
      App.go('board');
    });
    update();
  };
})();
