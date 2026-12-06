(function () {
  const key = 'marcos-site-language';
  const section = document.body.dataset.archive;
  const labels = {
    en: {
      nav: ['Home', 'About', 'Chronicles', 'Poems', 'Contact', 'Languages'],
      poems: ['WORDS THAT EVOKE', 'POETRY', 'Poems', 'A collection of words, moments, and reflections.', 'THE COLLECTION', 'Poems archive', 'Choose a poem to read.'],
      chronicles: ['STORIES & OBSERVATIONS', 'Chronicles', 'Moments, places, and stories worth sharing.', 'FROM THE ARCHIVE', 'All stories', 'Select a title to read.']
    },
    es: {
      nav: ['Inicio', 'Sobre', 'Crónicas', 'Poemas', 'Contacto', 'Idiomas'],
      poems: ['PALABRAS QUE EVOCAN', 'POESÍA', 'Poemas', 'Una colección de palabras, momentos y reflexiones.', 'LA COLECCIÓN', 'Archivo de poemas', 'Elige un poema para leer.'],
      chronicles: ['HISTORIAS Y OBSERVACIONES', 'Crónicas', 'Momentos, lugares e historias que vale la pena compartir.', 'DEL ARCHIVO', 'Todas las historias', 'Elige un título para leer.']
    },
    por: {
      nav: ['Início', 'Sobre', 'Crônicas', 'Poemas', 'Contato', 'Idiomas'],
      poems: ['PALAVRAS QUE EVOCAM', 'POESIA', 'Poemas', 'Uma coleção de palavras, momentos e reflexões.', 'A COLEÇÃO', 'Arquivo de poemas', 'Escolha um poema para ler.'],
      chronicles: ['HISTÓRIAS E OBSERVAÇÕES', 'Crônicas', 'Momentos, lugares e histórias que merecem ser compartilhados.', 'DO ARQUIVO', 'Todas as histórias', 'Escolha um título para ler.']
    }
  };
  const toggle = document.getElementById('reading-languages-toggle');
  const dropdown = toggle.closest('.dropdown');
  const menu = dropdown.querySelector('ul');
  function set(selector, value) {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  }
  function selectLanguage(language) {
    if (!labels[language]) language = 'en';
    const chosen = labels[language];
    const ids = ['reading-nav-home','reading-nav-about','reading-nav-chronicles','reading-nav-poems','reading-nav-contact','reading-nav-languages'];
    ids.forEach(function(id, index) { document.getElementById(id).textContent = chosen.nav[index]; });
    document.documentElement.lang = language === 'por' ? 'pt' : language;
    document.title = (section === 'poems' ? chosen.poems[2] : chosen.chronicles[1]) + ' | Marcos Aurélio Barros';
    if (section === 'poems') {
      const eyebrow = document.querySelector('.poetry-eyebrow');
      eyebrow.firstChild.nodeValue = chosen.poems[0] + ' ';
      eyebrow.lastChild.nodeValue = ' ' + chosen.poems[1];
      document.querySelector('.poetry-intro h1').firstChild.nodeValue = chosen.poems[2];
      set('.poetry-subtitle', chosen.poems[3]);
      set('.archive-kicker', chosen.poems[4]);
      set('.archive-menu h2', chosen.poems[5]);
      set('.archive-hint', chosen.poems[6]);
      document.querySelector('.archive-menu').setAttribute('aria-label', chosen.poems[5]);
    } else if (section === 'chronicles') {
      set('.chronicle-eyebrow', chosen.chronicles[0]);
      set('.chronicle-intro h1', chosen.chronicles[1]);
      set('.chronicle-subtitle', chosen.chronicles[2]);
      set('.chronicle-archive-kicker', chosen.chronicles[3]);
      set('.archive-menu h2', chosen.chronicles[4]);
      set('.chronicle-archive-hint', chosen.chronicles[5]);
      document.querySelector('.archive-menu').setAttribute('aria-label', chosen.chronicles[4]);
    }
    try { localStorage.setItem(key, language); } catch (error) { /* Selection remains active for this visit. */ }
    window.dispatchEvent(new CustomEvent('archive-language-change', { detail: { language: language } }));
  }
  toggle.addEventListener('click', function(event) {
    event.preventDefault();
    if (!document.getElementById('navbar').classList.contains('navbar-mobile')) dropdown.classList.toggle('language-open');
    toggle.setAttribute('aria-expanded', String(dropdown.classList.contains('language-open') || menu.classList.contains('dropdown-active')));
  });
  dropdown.querySelectorAll('[data-reading-language]').forEach(function(link) {
    link.addEventListener('click', function(event) {
      event.preventDefault();
      selectLanguage(link.dataset.readingLanguage);
      dropdown.classList.remove('language-open');
      menu.classList.remove('dropdown-active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('click', function(event) {
    if (!dropdown.contains(event.target)) { dropdown.classList.remove('language-open'); toggle.setAttribute('aria-expanded', 'false'); }
  });
  let saved = 'en';
  try { saved = localStorage.getItem(key) || 'en'; } catch (error) { /* Use English by default. */ }
  selectLanguage(saved);
})();
