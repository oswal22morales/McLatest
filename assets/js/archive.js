(function () {
  const section = document.body.dataset.archive;
  const list = document.getElementById('archive-list');
  const article = document.getElementById('archive-story');
  let entries = [];
  let selectedIndex = 0;
  let currentLanguage = 'en';
  try { currentLanguage = localStorage.getItem('marcos-site-language') || 'en'; } catch (error) { /* Use English. */ }
  function displayDate(value) {
    if (!value) return '';
    const parts = value.slice(0, 10).split('-');
    return parts.length === 3 ? parts[2] + '/' + parts[1] + '/' + parts[0] : value;
  }
  function version(entry) {
    const translated = entry.translations && entry.translations[currentLanguage];
    if (translated && translated.title && translated.body) return { title: translated.title, body: translated.body, lang: currentLanguage };
    return { title: entry.title, body: entry.body, lang: entry.originalLanguage || null, legacyHtml: entry.legacyHtml };
  }
  function htmlLanguage(language) { return language === 'por' ? 'pt' : language; }
  function render() {
    list.replaceChildren();
    if (!entries.length) { list.textContent = 'No entries yet.'; article.textContent = 'New entries will appear here.'; return; }
    if (selectedIndex >= entries.length) selectedIndex = 0;
    entries.forEach(function (entry, index) {
      const chosen = version(entry);
      const button = document.createElement('button'); button.type = 'button';
      const title = document.createElement('span'); title.textContent = chosen.title;
      if (chosen.lang) title.lang = htmlLanguage(chosen.lang);
      button.append(title);
      if (entry.date) { const date = document.createElement('small'); date.textContent = displayDate(entry.date); button.append(date); }
      if (index === selectedIndex) button.setAttribute('aria-current', 'true');
      button.addEventListener('click', function () { selectedIndex = index; render(); list.children[selectedIndex].focus(); });
      list.append(button);
    });
    const entry = entries[selectedIndex];
    const chosen = version(entry);
    article.replaceChildren();
    article.classList.toggle('is-legacy', Boolean(chosen.legacyHtml));
    if (chosen.lang) article.lang = htmlLanguage(chosen.lang); else article.removeAttribute('lang');
    if (chosen.legacyHtml) {
      article.innerHTML = chosen.legacyHtml;
    } else {
      const title = document.createElement('h2'); title.textContent = chosen.title; article.append(title);
      if (entry.date) { const date = document.createElement('time'); date.dateTime = entry.date.slice(0, 10); date.textContent = displayDate(entry.date); article.append(date); }
      (chosen.body || '').split(/\n\s*\n/).forEach(function (text) { if (text.trim()) { const p = document.createElement('p'); p.textContent = text.trim(); article.append(p); } });
    }
  }
  window.addEventListener('archive-language-change', function (event) {
    currentLanguage = event.detail.language;
    render();
  });
  fetch('content/' + section + '.json', { cache: 'no-store' }).then(function (response) {
    if (!response.ok) throw new Error('Unable to load archive');
    return response.json();
  }).then(function (data) {
    entries = (data.entries || []).slice().sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
    render();
  }).catch(function () { list.textContent = 'Archive unavailable.'; article.textContent = 'Could not load the archive. Please open this page through the local server or try again later.'; });
})();
