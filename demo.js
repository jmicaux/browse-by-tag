(() => {
  'use strict';

  const TITLES = [
    ['The Seventh Dawn', ['Dystopian', 'Time loop']],
    ['Neon in the Rain', ['Cyberpunk', 'Dystopian']],
    ['Tuesday, Again', ['Time loop', 'Quirky']],
    ['The Sand Relay', ['Cerebral', 'Time travel']],
    ['Copper Memory', ['Cyberpunk', 'Cerebral']],
    ['Yesterday Comes Tomorrow', ['Time travel', 'Quirky']],
  ];

  const byId = (id) => document.getElementById(id);
  const [cards, status, url, reset, message, enabled] =
    ['cards', 'status', 'url', 'reset', 'message', 'enabled'].map(byId);

  const make = (name, className, ...children) => {
    const el = document.createElement(name);
    if (className) el.className = className;
    el.append(...children);
    return el;
  };

  let current = null;

  function card([title, tags]) {
    // Without the script, tags use another class: the userscript ignores them.
    const tagClass = enabled.checked ? 'evidence-text' : 'plain-tag';
    const link = make('a', 'card',
      make('span', `art art-${TITLES.findIndex(([t]) => t === title) + 1}`, make('strong', '', title)),
      make('span', 'evidence-tags', ...tags.map((t) => make('span', tagClass, t))));
    link.href = '#demo-title';
    link.addEventListener('click', (event) => {
      event.preventDefault();
      message.textContent = `This click opens the title “${title}”.`;
    });
    return make('li', '', link);
  }

  function render() {
    const shown = TITLES.filter(([, tags]) => !current || tags.includes(current));
    cards.replaceChildren(...shown.map(card));
    status.textContent = current ? `Search “${current}”: ${shown.length} titles` : 'All titles';
    url.textContent = current ? '/search?q=' + encodeURIComponent(current) : '/browse';
    reset.hidden = !current;
    message.textContent = '';
  }

  // Replaces the script navigation: opens the real Netflix search in a new tab,
  // and filters the demo cards so the effect also shows here.
  const search = (path) => {
    window.open('https://www.netflix.com' + path, '_blank', 'noopener');
    current = new URLSearchParams(path.split('?')[1]).get('q');
    render();
    message.textContent = 'Netflix search opened in a new tab.';
    status.focus();
  };
  window.browseByTagDemoNav = { same: search, tab: search };

  enabled.addEventListener('change', render);
  reset.addEventListener('click', () => {
    current = null;
    render();
    status.focus();
  });
  render();
})();
