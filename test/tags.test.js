const test = require('node:test');
const assert = require('node:assert/strict');
const { SELECTOR, searchUrl, decorate, activate } = require('../browse-by-tag.user.js');

function tag(text) {
  const attrs = {};
  return {
    textContent: text,
    attrs,
    hasAttribute: (n) => n in attrs,
    setAttribute: (n, v) => { attrs[n] = v; },
    closest(s) { return s === SELECTOR ? this : null; },
  };
}
function event(target, extra = {}) {
  const e = { type: 'click', button: 0, target, stopped: false, prevented: false, ...extra };
  e.preventDefault = () => { e.prevented = true; };
  e.stopImmediatePropagation = () => { e.stopped = true; };
  return e;
}
function nav() {
  const calls = [];
  return { calls, same: (u) => calls.push(['same', u]), tab: (u) => calls.push(['tab', u]) };
}

test('searchUrl encodes the label', () => {
  assert.equal(searchUrl('  Boucle temporelle '), '/search?q=Boucle%20temporelle');
  assert.equal(searchUrl('Action & aventure'), '/search?q=Action%20%26%20aventure');
});

test('decorate makes a tag focusable once and skips empty ones', () => {
  const full = tag('Cyberpunk');
  const empty = tag('  ');
  const root = { querySelectorAll: () => [full, empty] };
  assert.equal(decorate(root), 1);
  assert.equal(full.attrs.role, 'link');
  assert.equal(full.attrs.tabindex, '0');
  assert.deepEqual(empty.attrs, {});
  assert.equal(decorate(root), 0);
});

test('clicking a tag opens the search, not the title', () => {
  const n = nav();
  const e = event(tag('Cyberpunk'));
  activate(e, n);
  assert.deepEqual(n.calls, [['same', '/search?q=Cyberpunk']]);
  assert.ok(e.prevented && e.stopped);
});

test('Ctrl, Cmd and middle click open a tab; Enter navigates', () => {
  for (const extra of [{ ctrlKey: true }, { metaKey: true }, { type: 'auxclick', button: 1 }]) {
    const n = nav();
    activate(event(tag('Cyberpunk'), extra), n);
    assert.equal(n.calls[0][0], 'tab');
  }
  const n = nav();
  activate(event(tag('Cyberpunk'), { type: 'keydown', key: 'Enter' }), n);
  assert.equal(n.calls[0][0], 'same');
});

test('outside a tag, right click or other key: nothing is intercepted', () => {
  const outside = { closest: () => null };
  for (const e of [
    event(outside),
    event(tag('Cyberpunk'), { type: 'auxclick', button: 2 }),
    event(tag('Cyberpunk'), { type: 'keydown', key: 'Tab' }),
    event(tag(' ')),
  ]) {
    const n = nav();
    activate(e, n);
    assert.deepEqual(n.calls, []);
    assert.equal(e.prevented, false);
  }
});

test('the tooltip follows the page language', () => {
  for (const [lang, expected] of [['fr-FR', 'Rechercher “Cyberpunk”'], ['en', 'Search “Cyberpunk”']]) {
    const el = tag('Cyberpunk');
    decorate({ querySelectorAll: () => [el] }, lang);
    assert.equal(el.attrs.title, expected);
  }
});
