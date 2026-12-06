(function () {
  const section = document.body.dataset.archive;
  const list = document.getElementById('archive-list');
  const article = document.getElementById('archive-story');
  function displayDate(value) {
    if (!value) return '';
    const parts = value.slice(0, 10).split('-');
    return parts.length === 3 ? parts[2] + '/' + parts[1] + '/' + parts[0] : value;
  }
  fetch('content/' + section + '.json', { cache: 'no-store' }).then(function (response) {
    if (!response.ok) throw new Error('Unable to load archive');
    return response.json();
  }).then(function (data) {
    const entries = (data.entries || []).slice().sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
    list.replaceChildren();
    if (!entries.length) { list.textContent = 'No entries yet.'; article.textContent = 'New entries will appear here.'; return; }
    function show(entry, selected) {
      list.querySelectorAll('button').forEach(function (button) { button.removeAttribute('aria-current'); });
      selected.setAttribute('aria-current', 'true');
      article.replaceChildren();
      article.classList.toggle('is-legacy', Boolean(entry.legacyHtml));
      if (entry.legacyHtml) {
        // Existing project content, preserved as authored in the original pages.
        article.innerHTML = entry.legacyHtml;
      } else {
        const title = document.createElement('h2'); title.textContent = entry.title; article.append(title);
        if (entry.date) { const date = document.createElement('time'); date.dateTime = entry.date.slice(0, 10); date.textContent = displayDate(entry.date); article.append(date); }
        (entry.body || '').split(/\n\s*\n/).forEach(function (text) { if (text.trim()) { const p = document.createElement('p'); p.textContent = text.trim(); article.append(p); } });
      }
    }
    entries.forEach(function (entry, index) {
      const button = document.createElement('button'); button.type = 'button';
      const title = document.createElement('span'); title.textContent = entry.title; button.append(title);
      if (entry.date) { const date = document.createElement('small'); date.textContent = displayDate(entry.date); button.append(date); }
      button.addEventListener('click', function () { show(entry, button); }); list.append(button);
      if (index === 0) show(entry, button);
    });
  }).catch(function () { list.textContent = 'Archive unavailable.'; article.textContent = 'Could not load the archive. Please open this page through the local server or try again later.'; });
})();
