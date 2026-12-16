/* #demo preview: renders pre-captured tool output (js/demo-data.js) in the page language.
   No network calls. Text is always set with textContent, never innerHTML. */
(function () {
  'use strict';
  var D = window.DK_DEMO, T = window.DK_I18N;
  var root = document.getElementById('demo');
  if (!D || !T || !root) return;

  var state = { persona: 'sales', tool: 'find_conflicts' };
  var out = document.getElementById('demo-result');
  var callEl = document.getElementById('demo-call');
  var jsonEl = document.getElementById('demo-json');
  var noteEl = document.getElementById('demo-persona-note');

  function lang() { return document.documentElement.getAttribute('lang') === 'el' ? 'el' : 'en'; }
  function t(key, vars) {
    var s = (T[lang()] && T[lang()][key]) || T.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }
  function date(iso) {
    return new Date(iso).toLocaleDateString(lang() === 'el' ? 'el-GR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  }
  function val(v) {
    if (v === null || v === undefined) return '—';
    return typeof v === 'number' ? v.toLocaleString(lang() === 'el' ? 'el-GR' : 'en-GB') : String(v);
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function entityHead(e, field) {
    var h = el('div', 'dr-head');
    h.appendChild(el('h4', '', e.name));
    h.appendChild(el('span', 'dr-type', e.type));
    if (field) h.appendChild(el('code', 'dr-field', field));
    return h;
  }

  function renderConflicts(r) {
    var frag = document.createDocumentFragment();
    frag.appendChild(el('p', 'dr-count', t(r.count === 1 ? 'demo.r.conflicts1' : 'demo.r.conflictsN', { n: r.count })));
    r.conflicts.forEach(function (c) {
      var card = el('article', 'dr-card');
      card.appendChild(entityHead(c.entity, c.field));
      var ul = el('ul', 'dr-vals');
      c.values.forEach(function (v) {
        var li = el('li');
        li.appendChild(el('span', 'dr-src', v.source));
        li.appendChild(el('b', 'dr-v', val(v.value)));
        li.appendChild(el('time', 'dr-date', date(v.observed_at)));
        ul.appendChild(li);
      });
      card.appendChild(ul);
      var f = el('p', 'dr-foot');
      f.appendChild(el('span', '', t('demo.r.platform') + ': '));
      f.appendChild(el('b', '', val(c.platform_value)));
      f.appendChild(el('span', 'dr-dim', ' · ' + t('demo.r.open', { d: date(c.open_since) })));
      card.appendChild(f);
      frag.appendChild(card);
    });
    if (state.persona === 'admin') frag.appendChild(el('p', 'dr-note dr-extra', t('demo.r.extra')));
    return frag;
  }

  function renderChanges(r) {
    var frag = document.createDocumentFragment();
    frag.appendChild(el('p', 'dr-count', t(r.count === 1 ? 'demo.r.changes1' : 'demo.r.changesN', { n: r.count, d: date(r.since) })));
    var ul = el('ul', 'dr-changes');
    r.changes.forEach(function (c) {
      var li = el('li');
      li.appendChild(el('time', 'dr-date', date(c.at)));
      var main = el('div', 'dr-chg');
      var top = el('p', 'dr-chg-top');
      top.appendChild(el('b', '', c.entity.name));
      top.appendChild(el('code', 'dr-field', c.field));
      top.appendChild(el('span', 'dr-src', c.source));
      top.appendChild(el('span', 'dr-kind', t(c.kind === 'first_seen' ? 'demo.r.new' : 'demo.r.changed')));
      main.appendChild(top);
      var line = el('p', 'dr-delta');
      line.appendChild(el('span', 'dr-from', val(c.from)));
      line.appendChild(el('span', 'dr-arrow', '→'));
      line.appendChild(el('b', '', val(c.to)));
      main.appendChild(line);
      li.appendChild(main);
      ul.appendChild(li);
    });
    frag.appendChild(ul);
    return frag;
  }

  function renderAsOf(r) {
    var frag = document.createDocumentFragment();
    frag.appendChild(el('p', 'dr-count', t('demo.r.asof', { name: r.entity.name, d: date(r.as_of) })));
    var card = el('article', 'dr-card');
    card.appendChild(el('p', 'dr-sub', t('demo.r.facts')));
    var ul = el('ul', 'dr-vals');
    Object.keys(r.facts).forEach(function (field) {
      r.facts[field].forEach(function (f) {
        var li = el('li');
        li.appendChild(el('code', 'dr-field', field));
        li.appendChild(el('b', 'dr-v', val(f.value)));
        li.appendChild(el('span', 'dr-src', f.source));
        ul.appendChild(li);
      });
    });
    card.appendChild(ul);
    if (r.relationships.length) {
      card.appendChild(el('p', 'dr-sub', t('demo.r.rels')));
      var rl = el('ul', 'dr-vals');
      r.relationships.forEach(function (x) {
        var li = el('li');
        li.appendChild(el('code', 'dr-field', t('demo.r.' + x.type)));
        li.appendChild(el('b', 'dr-v', x.other_name));
        li.appendChild(el('span', 'dr-src', x.other_type));
        rl.appendChild(li);
      });
      card.appendChild(rl);
    }
    frag.appendChild(card);
    if (r.differs_from_now.length) {
      var d = el('article', 'dr-card dr-diff');
      d.appendChild(el('p', 'dr-sub', t('demo.r.diff')));
      var dl = el('ul', 'dr-vals');
      r.differs_from_now.forEach(function (x) {
        var li = el('li');
        li.appendChild(el('code', 'dr-field', x.field));
        var p = el('span', 'dr-delta');
        p.appendChild(el('span', 'dr-from', x.then.map(val).join(', ')));
        p.appendChild(el('span', 'dr-arrow', '→'));
        p.appendChild(el('b', '', x.now.map(val).join(' / ')));
        li.appendChild(p);
        dl.appendChild(li);
      });
      d.appendChild(dl);
      frag.appendChild(d);
    }
    frag.appendChild(el('p', 'dr-note', t('demo.r.note')));
    return frag;
  }

  var RENDER = { find_conflicts: renderConflicts, what_changed: renderChanges, get_entity_as_of: renderAsOf };

  function callText(tool) {
    var args = D[tool].call || {};
    var parts = Object.keys(args).map(function (k) { return k + '="' + args[k] + '"'; });
    return tool + '(' + parts.join(', ') + ')';
  }

  function render() {
    var data = D[state.tool][state.persona];
    callEl.textContent = t('demo.call') + '  ›  ' + callText(state.tool);
    out.textContent = '';
    out.appendChild(RENDER[state.tool](data));
    if (state.tool !== 'find_conflicts' && state.persona === 'admin') out.appendChild(el('p', 'dr-note', t('demo.r.same')));
    jsonEl.textContent = JSON.stringify(data, null, 2);
    noteEl.textContent = t('demo.note.' + state.persona);
  }

  function bind(sel, attr, key) {
    Array.prototype.forEach.call(root.querySelectorAll(sel), function (b) {
      b.addEventListener('click', function () {
        state[key] = b.getAttribute(attr);
        Array.prototype.forEach.call(root.querySelectorAll(sel), function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        render();
      });
    });
  }
  bind('.demo-chip', 'data-persona', 'persona');
  bind('.demo-q', 'data-q', 'tool');

  // follow the language switch (main.js sets <html lang>)
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  render();
})();
