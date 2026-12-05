// ==UserScript==
// @name         browse-by-tag
// @namespace    browse-by-tag
// @version      0.1.0
// @description  Clickable tags on Netflix hover cards (unofficial)
// @match        https://www.netflix.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(() => {
  'use strict';

  const SELECTOR = '.evidence-tags .evidence-text';

  const searchUrl = (label) => '/search?q=' + encodeURIComponent(label.trim());

  function decorate(root, lang = '') {
    const label = lang.startsWith('fr') ? 'Rechercher' : 'Search';
    let count = 0;
    for (const el of root.querySelectorAll(SELECTOR)) {
      if (el.hasAttribute('role') || !el.textContent.trim()) continue;
      el.setAttribute('role', 'link');
      el.setAttribute('tabindex', '0');
      el.setAttribute('title', label + ' “' + el.textContent.trim() + '”');
      count += 1;
    }
    return count;
  }

  function activate(event, nav) {
    const el = event.target.closest?.(SELECTOR);
    if (!el || !el.textContent.trim()) return;
    if (event.type === 'keydown' && event.key !== 'Enter') return;
    if (event.type === 'click' && event.button !== 0) return;
    if (event.type === 'auxclick' && event.button !== 1) return;
    // The whole card is a link: keep it from opening the title.
    event.preventDefault();
    event.stopImmediatePropagation();
    const newTab = event.ctrlKey || event.metaKey || event.button === 1;
    (newTab ? nav.tab : nav.same)(searchUrl(el.textContent));
  }

  function start(custom) {
    const nav = custom || {
      same: (url) => location.assign(url),
      tab: (url) => window.open(url, '_blank', 'noopener'),
    };
    // Capture phase: run before Netflix handlers.
    for (const type of ['click', 'auxclick', 'keydown']) {
      window.addEventListener(type, (event) => activate(event, nav), true);
    }

    const style = document.createElement('style');
    style.textContent = `
      ${SELECTOR}[role="link"] { cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }
      ${SELECTOR}[role="link"]:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
    `;
    document.head.append(style);

    let pending = false;
    new MutationObserver(() => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        decorate(document, document.documentElement.lang);
      });
    }).observe(document.body, { childList: true, subtree: true });
    decorate(document, document.documentElement.lang);
  }

  if (typeof module !== 'undefined') module.exports = { SELECTOR, searchUrl, decorate, activate };
  else start(window.browseByTagDemoNav);
})();
