/* =====================================================================
   Návnada – sdílená logika pro moduly E-maily (index.html) a Weby (web.html)
   Obsah každého modulu je v objektu window.MODULE přímo v HTML stránce.
   ===================================================================== */
(function () {
  'use strict';

  var M = window.MODULE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var behavior = reduceMotion ? 'auto' : 'smooth';
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* ------------------------------------------------------------------
     Ikony (jeden sprite pro obě stránky)
     ------------------------------------------------------------------ */
  var ICONS = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    'arrow-left': '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
    reload: '<path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/>',
    archive: '<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"/>',
    report: '<path d="M7.86 2h8.28L22 7.86v8.28L16.14 22H7.86L2 16.14V7.86z"/><path d="M12 8v4M12 16h.01"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    more: '<circle cx="12" cy="5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="19" r="1.3" fill="currentColor"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    reply: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v3"/>',
    forward: '<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0-6 6v3"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    clip: '<path d="m21 11.5-8.6 8.6a5 5 0 0 1-7-7l8.6-8.6a3.3 3.3 0 0 1 4.7 4.7l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>',
    send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pencil: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4.5L17 13H5z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    square: '<rect x="5" y="5" width="14" height="14" rx="1"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    pointer: '<path d="M4 4l7 17 2.5-7.5L21 11z"/>',
    cert: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5"/>',
    cookie: '<path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-5-5z"/><path d="M8.5 9.5h.01M9 15h.01M15 15.5h.01"/>',
    hook: '<circle cx="14" cy="3.2" r="1.6"/><path d="M14 4.8V15a5 5 0 0 1-10 0v-4l2.6 2.6"/>',
    restart: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    grid: '<circle cx="5" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="19" cy="5" r="1.4" fill="currentColor"/><circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/><circle cx="5" cy="19" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/><circle cx="19" cy="19" r="1.4" fill="currentColor"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3 21 2M17 6l3 3M14 9l2 2"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/>',
    sms: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    exclaim: '<path d="M12 5.5v8.5"/><path d="M12 18.5h.01"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'
  };
  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">';
  Object.keys(ICONS).forEach(function (k) { sprite += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + ICONS[k] + '</symbol>'; });
  document.body.insertAdjacentHTML('afterbegin', sprite + '</svg>');
  function icon(name, cls) { return '<svg class="ic' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }

  /* ------------------------------------------------------------------
     Navigace
     ------------------------------------------------------------------ */
  // 1 = úvod, 2–5 = ukázka se 4 triky, 6 = vyzkoušejte si
  var TOTAL = 6;
  var current = 1;

  function viewFor(n) {
    if (n === 1) return 'intro';
    if (n <= 5) return 'tour';
    return 'caseA';
  }
  function stageFor(n) { return n === 1 ? 0 : n <= 5 ? 1 : 2; }

  function go(n) {
    n = Math.max(1, Math.min(TOTAL, n));
    var prevView = viewFor(current);
    current = n;
    var view = viewFor(n);

    $$('[data-view]').forEach(function (v) { v.hidden = v.dataset.view !== view; });

    var stage = stageFor(n);
    $$('.stepper li').forEach(function (li, i) {
      li.classList.toggle('is-done', i < stage);
      li.classList.toggle('is-current', i === stage);
      if (i === stage) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });

    if (view !== prevView) window.scrollTo({ top: 0, behavior: 'auto' });
    if (view === 'tour') renderTour(n - 2, view !== prevView);
    if (swing) swing.setActive(view === 'intro');
    resetConfirm();
  }

  /* ------------------------------------------------------------------
     Prohlídka se spotlightem (kroky 2–5)
     ------------------------------------------------------------------ */
  function initTour() {
    var segs = $('#tour-segs');
    M.tour.forEach(function (s, i) {
      var el = document.getElementById(s.target);
      if (el) { el.classList.add('tour-target'); el.dataset.step = i + 1; }
      if (segs) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'seg';
        b.dataset.action = 'tour-jump';
        b.dataset.i = i;
        b.setAttribute('aria-label', 'Trik ' + (i + 1));
        segs.appendChild(b);
      }
    });
  }

  function renderTour(i, entering) {
    var steps = M.tour;
    var s = steps[i];
    $('#tour-count').textContent = 'Trik ' + (i + 1) + ' ze ' + steps.length;
    $('#tour-title').textContent = s.title;
    $('#tour-desc').innerHTML = s.desc;
    $('#tour-tip').innerHTML = s.tip;
    $('#tour-next-label').textContent = i < steps.length - 1 ? 'Další trik' : 'Vyzkoušet si to';
    $$('#tour-segs .seg').forEach(function (b, j) {
      b.classList.toggle('is-on', j <= i);
      if (j === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });

    var body = $('.tour-card__body');
    body.classList.remove('is-in'); void body.offsetWidth; body.classList.add('is-in');

    steps.forEach(function (st, j) {
      var el = document.getElementById(st.target);
      if (!el) return;
      el.classList.toggle('is-spot', j === i);
      el.classList.toggle('is-past', j < i);
    });

    var root = $('[data-view="tour"]');
    var win = $('.win', root);
    setPinnedBubble(win, s.bubble || null);
    $$('.siteinfo', root).forEach(function (p) { if (p.id !== s.popover) closePopover(p); });
    if (s.popover) openPopover(document.getElementById(s.popover));

    var target = document.getElementById(s.target);
    window.requestAnimationFrame(function () {
      var r = target.getBoundingClientRect();
      var top = 64 + 16;
      if (r.top < top || r.bottom > window.innerHeight - 24) {
        target.scrollIntoView({ block: 'center', behavior: entering ? 'auto' : behavior });
      }
    });
  }

  /* ------------------------------------------------------------------
     Bublina s cílem odkazu (vlevo dole jako v prohlížeči)
     ------------------------------------------------------------------ */
  var flashTimers = new WeakMap();
  function bubbleIn(el) { var w = el.closest('.win'); return w ? $('.status-bubble', w) : null; }
  function showBubble(b, text) {
    if (!b) return;
    b.textContent = text;
    b.classList.remove('is-pinned');
    b.classList.add('is-visible');
  }
  function hideBubble(b) {
    if (!b) return;
    if (b.dataset.pinned) {
      b.textContent = b.dataset.pinned;
      b.classList.add('is-visible', 'is-pinned');
    } else {
      b.classList.remove('is-visible', 'is-pinned');
    }
  }
  function setPinnedBubble(win, url) {
    var b = win && $('.status-bubble', win);
    if (!b) return;
    if (url) b.dataset.pinned = url; else delete b.dataset.pinned;
    hideBubble(b);
  }
  function flashBubble(link) {
    var b = bubbleIn(link);
    if (!b) return;
    showBubble(b, link.dataset.href);
    clearTimeout(flashTimers.get(b));
    flashTimers.set(b, setTimeout(function () { hideBubble(b); }, 3000));
  }

  document.addEventListener('mouseover', function (e) {
    var a = e.target.closest && e.target.closest('[data-href]');
    if (a && !a.contains(e.relatedTarget)) showBubble(bubbleIn(a), a.dataset.href);
  });
  document.addEventListener('mouseout', function (e) {
    var a = e.target.closest && e.target.closest('[data-href]');
    if (a && !a.contains(e.relatedTarget)) hideBubble(bubbleIn(a));
  });

  /* ------------------------------------------------------------------
     Podrobnosti zprávy a informace o webu
     ------------------------------------------------------------------ */
  function setExpanded(id, open) {
    var box = document.getElementById(id);
    if (!box) return;
    box.hidden = !open;
    $$('[aria-controls="' + id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
  }
  function openPopover(p) { if (!p) return; p.hidden = false; $$('[aria-controls="' + p.id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); }); }
  function closePopover(p) { if (!p) return; p.hidden = true; $$('[aria-controls="' + p.id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); }

  /* ------------------------------------------------------------------
     Označování stop v případech
     ------------------------------------------------------------------ */
  var RING_C = 2 * Math.PI * 26;
  var RING_BIG = 2 * Math.PI * 52;
  function setRing(svgWrap, frac, big) {
    if (!svgWrap) return;
    var c = big ? RING_BIG : RING_C;
    var bar = $('.ring__bar', svgWrap);
    bar.style.strokeDasharray = c;
    bar.style.strokeDashoffset = c * (1 - Math.max(0, Math.min(1, frac)));
  }
  function plural(n, one, few, many) { return n === 1 ? one : (n >= 2 && n <= 4 ? few : many); }

  function initZones() {
    $$('.zone').forEach(function (z) {
      z.tabIndex = 0;
      z.setAttribute('role', 'button');
      z.setAttribute('aria-pressed', 'false');
      $$('a, button:not([data-action]), input', z).forEach(function (el) { el.tabIndex = -1; });
    });
    updateCounter('A');
  }

  function toggleZone(z) {
    var c = z.dataset.case;
    if (!c || z.classList.contains('is-locked')) return;
    var on = z.classList.toggle('is-flagged');
    z.setAttribute('aria-pressed', on ? 'true' : 'false');
    updateCounter(c);
  }

  function updateCounter(c) {
    var root = $('[data-view="case' + c + '"]');
    if (!root) return;
    var total = Object.keys(M.cases[c].clues).length;
    var n = $$('.zone[data-case="' + c + '"].is-flagged').length;
    $('[data-count]', root).textContent = n;
    setRing($('[data-ring]', root), n / total);
    var left = Math.max(0, M.minFlags - n);
    $('[data-helper]', root).textContent = left > 0
      ? 'Označte ještě ' + left + ' ' + plural(left, 'místo', 'místa', 'míst') + ', pak můžete vyhodnotit.'
      : 'Můžete vyhodnotit, nebo hledat dál.';
    $('[data-action="submit"]', root).disabled = n < M.minFlags;
  }

  function submitCase(c) {
    var cfg = M.cases[c];
    var root = $('[data-view="case' + c + '"]');
    var zones = $$('.zone[data-case="' + c + '"]');
    if (zones.filter(function (z) { return z.classList.contains('is-flagged'); }).length < M.minFlags) return;

    var found = 0, fp = 0;
    var total = Object.keys(cfg.clues).length;
    zones.forEach(function (z) {
      var id = z.dataset.id;
      var sel = z.classList.contains('is-flagged');
      var real = Object.prototype.hasOwnProperty.call(cfg.clues, id);
      z.classList.remove('is-flagged');
      z.classList.add('is-locked');
      z.removeAttribute('role');
      z.removeAttribute('aria-pressed');
      z.tabIndex = -1;
      if (real && sel) { z.classList.add('is-correct'); found++; }
      else if (real) z.classList.add('is-missed');
      else if (sel) { z.classList.add('is-false'); fp++; }
    });

    $$('[data-collapsible]', root).forEach(function (b) { setExpanded(b.id, true); });

    $('[data-state="pending"]', root).hidden = true;
    var done = $('[data-state="done"]', root);
    done.hidden = false;

    var ring = $('[data-ring-done]', done);
    ring.classList.remove('ring--ok', 'ring--warn', 'ring--bad');
    ring.classList.add(found >= 6 ? 'ring--ok' : found >= 4 ? 'ring--warn' : 'ring--bad');
    $('[data-found]', done).textContent = found;
    setRing(ring, 0);
    window.requestAnimationFrame(function () { setRing(ring, found / total); });
    $('[data-found-title]', done).textContent = 'Našli jste ' + found + ' z ' + total;
    $('[data-result-msg]', done).textContent = found >= 6 ? cfg.good : cfg.bad;
    var fpEl = $('[data-result-fp]', done);
    fpEl.hidden = fp === 0;
    fpEl.textContent = 'Omylem jste označili ' + fp + ' ' + plural(fp, 'místo, které je v pořádku.', 'místa, která jsou v pořádku.', 'míst, která jsou v pořádku.');

    var list = $('[data-clues]', done);
    list.innerHTML = '';
    Object.keys(cfg.clues).forEach(function (key) {
      var z = $('.zone[data-id="' + key + '"]');
      var ok = z && z.classList.contains('is-correct');
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'clue ' + (ok ? 'clue--found' : 'clue--missed');
      b.dataset.action = 'reveal';
      b.dataset.id = key;
      b.innerHTML = '<span class="clue__ic">' + icon(ok ? 'check' : 'exclaim') + '</span><span></span>';
      b.lastChild.textContent = cfg.clues[key];
      b.setAttribute('aria-label', (ok ? 'Nalezeno: ' : 'Přehlédnuto: ') + cfg.clues[key]);
      li.appendChild(b);
      list.appendChild(li);
    });
    done.scrollTop = 0;
    root.querySelector('.panel').scrollTop = 0;

    // poslední krok je hotový
    var steps = $$('.stepper li');
    steps[steps.length - 1].classList.add('is-done');
  }

  function reveal(id) {
    var z = $('.zone[data-id="' + id + '"]');
    if (!z) return;
    var col = z.closest('[data-collapsible]');
    if (col && col.hidden) setExpanded(col.id, true);
    var pop = z.closest('.siteinfo');
    if (pop && pop.hidden) openPopover(pop);
    z.scrollIntoView({ block: 'center', behavior: behavior });
    z.classList.remove('is-pulse'); void z.offsetWidth; z.classList.add('is-pulse');
    setTimeout(function () { z.classList.remove('is-pulse'); }, 1600);
  }

  /* ------------------------------------------------------------------
     Začít znovu (s potvrzením druhým kliknutím, bez systémových dialogů)
     ------------------------------------------------------------------ */
  var confirmTimer = null;
  var confirmBtn = null;
  function resetConfirm() {
    if (!confirmBtn) return;
    confirmBtn.classList.remove('is-confirm');
    confirmBtn.querySelector('span').textContent = confirmBtn.dataset.label;
    confirmBtn = null;
    clearTimeout(confirmTimer);
  }
  function askConfirm(btn, text) {
    if (confirmBtn === btn) { resetConfirm(); return true; }
    resetConfirm();
    confirmBtn = btn;
    btn.dataset.label = btn.dataset.label || btn.querySelector('span').textContent;
    btn.classList.add('is-confirm');
    btn.querySelector('span').textContent = text;
    confirmTimer = setTimeout(resetConfirm, 4000);
    return false;
  }
  function restart() {
    // nic se neukládá, stačí znovu načíst úvod první části
    if (M.key === 'mail') window.location.reload();
    else window.location.href = 'index.html';
  }

  /* ------------------------------------------------------------------
     Události
     ------------------------------------------------------------------ */
  document.addEventListener('click', function (e) {
    var t = e.target;

    // zavřít informace o webu při kliknutí mimo (jen v případech, ne v prohlídce)
    $$('.siteinfo:not([hidden])').forEach(function (p) {
      if (p.closest('[data-view="tour"]')) return;
      var trigger = $('[aria-controls="' + p.id + '"]');
      if (!p.contains(t) && !(trigger && trigger.contains(t))) closePopover(p);
    });

    var link = t.closest('.win a');
    if (link) e.preventDefault();

    var act = t.closest('[data-action]');
    if (act) {
      var a = act.dataset.action;
      if (a === 'start') go(2);
      else if (a === 'tour-prev') go(current - 1);
      else if (a === 'tour-next') go(current + 1);
      else if (a === 'tour-jump') go(2 + (+act.dataset.i));
      else if (a === 'details') setExpanded(act.getAttribute('aria-controls'), act.getAttribute('aria-expanded') !== 'true');
      else if (a === 'siteinfo') { var p = document.getElementById(act.getAttribute('aria-controls')); if (p.hidden) openPopover(p); else closePopover(p); }
      else if (a === 'close-pop') closePopover(act.closest('.siteinfo'));
      else if (a === 'submit') submitCase(act.dataset.case);
      else if (a === 'reveal') reveal(act.dataset.id);
      else if (a === 'restart-now') restart();
      else if (a === 'restart') {
        // na úvodu e-mailů není co ztratit, jinde se ptáme
        if ((M.key === 'mail' && current === 1) || askConfirm(act, 'Opravdu? Klikněte znovu')) restart();
      }
      return;
    }

    var goBtn = t.closest('[data-go]');
    if (goBtn) { go(+goBtn.dataset.go); return; }

    if (link && link.dataset.href) flashBubble(link);

    var zone = t.closest('.zone');
    if (zone) {
      toggleZone(zone);
      // na dotykové obrazovce není najetí myší – ukážeme cíl odkazu po klepnutí
      var inner = !link && (zone.matches('[data-href]') ? zone : $('[data-href]', zone));
      if (inner) flashBubble(inner);
    }
  });

  document.addEventListener('keydown', function (e) {
    var t = e.target;
    var zone = t.closest && t.closest('.zone');
    if (zone && !zone.classList.contains('is-locked') && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      toggleZone(zone);
      return;
    }
    if (e.key === 'Escape') {
      $$('.siteinfo:not([hidden])').forEach(function (p) { if (!p.closest('[data-view="tour"]')) closePopover(p); });
    }
    if (viewFor(current) === 'tour' && !(t.closest && t.closest('input, textarea'))) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
    }
  });

  /* Odpočet na falešném webu */
  $$('[data-countdown]').forEach(function (el) {
    var start = +el.dataset.countdown;
    var t = start;
    var out = $('[data-countdown-out]', el) || el;
    setInterval(function () {
      t = t > 0 ? t - 1 : start;
      out.textContent = String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
    }, 1000);
  });

  /* ------------------------------------------------------------------
     Návnada na háčku: kyvadlo podle fyziky

     Vlasec je napnuté lanko délky L ukotvené vysoko nad obrazovkou
     (špička prutu). Návnada je tuhá destička zavěšená na háčku, který
     je uprostřed její horní hrany. Dohromady dvojité kyvadlo:
       θ … úhel vlasce od svislice
       φ … úhel destičky (těžiště pod háčkem ⇒ φ = 0)
     Pohybové rovnice jsou z Lagrangeových rovnic, včetně zrychlení
     špičky prutu (trhnutí, chvění ruky), odporu vzduchu a tahu myší.
     Integrace metodou Runge–Kutta 4. řádu s pevným krokem.
     ------------------------------------------------------------------ */
  var swing = null;

  function initSwing() {
    var root = $('[data-swing]');
    if (!root) return null;
    var body = $('[data-swing-body]', root);
    var line = $('[data-swing-line]', root);
    var hook = $('[data-swing-hook]', root);
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var G = 5200;        // tíhové zrychlení v px/s²
    var L = 620;         // délka vlasce od špičky prutu k uzlu na háčku
    var KNOT = 15;       // uzel je 15 px nad horní hranou návnady
    var MH = 0.04;       // hmotnost háčku vůči návnadě
    var DAMP = 0.42;     // odpor vzduchu (1/s)
    var DROP = 230;      // odkud háček spouštíme
    var LIFT = 26;       // o kolik zásek návnadu nadzvedne
    var TUG = -38;       // škubnutí prutem do strany
    var T_DROP = 0.75, T_CATCH = 0.95, T_TUG = 0.5;
    var HX = 16.33, HY = 0.98;   // očko háčku v jeho SVG (28 × 40 px)
    var K_GRAB = 140, C_GRAB = 16, GRAB_MAX = 160;
    var DT = 1 / 240;

    var geo = {};
    var S = [0, 0, 0, 0];      // θ, θ', φ, φ'
    var attached = false, running = false, simT = 0, wallT = 0, last = 0;
    var grab = null;

    function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
    function easeInOut(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
    function easeOut(x) { return 1 - Math.pow(1 - x, 3); }

    function offsetIn(el) {
      var x = 0, y = 0;
      while (el && el !== root) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
      return { x: x, y: y };
    }
    function measure() {
      if (!body.offsetWidth) return;
      var o = offsetIn(body), w = body.offsetWidth, h = body.offsetHeight;
      geo.px = w / 2; geo.py = -KNOT;                 // čep v souřadnicích návnady
      geo.P0x = o.x + geo.px; geo.P0y = o.y + geo.py; // čep v klidu
      geo.d = h / 2 + KNOT;                           // čep → těžiště
      geo.I = (w * w + h * h) / 12;                   // moment setrvačnosti na jednotku hmotnosti
      body.style.transformOrigin = geo.px + 'px ' + geo.py + 'px';
    }

    // Poloha špičky prutu v čase t (relativně ke klidové poloze)
    function anchor(t) {
      var x = 0, y = 0;
      if (t < T_CATCH) {
        y = -DROP * (1 - easeOut(clamp(t / T_DROP, 0, 1)));
      } else {
        var u = t - T_CATCH, k = clamp(u / T_TUG, 0, 1);
        var jerk = Math.sin(Math.PI * k);
        x = TUG * jerk * jerk;          // škubnutí do strany a zpět
        y = -LIFT * easeInOut(k);
        // ruka s prutem se pomalu chvěje (daleko od vlastní frekvence kyvadla)
        var b = clamp((u - T_TUG) / 1.5, 0, 1); b = b * b * (3 - 2 * b);
        x += b * (5 * Math.sin(u * .83) + 2 * Math.sin(u * 1.37 + 1.1));
        y += b * (1.5 * Math.sin(u * 1.11 + .4));
      }
      return { x: geo.P0x + x, y: geo.P0y - L + y };
    }
    function anchorAcc(t) {
      var h = 1 / 480, a = anchor(t - h), b = anchor(t), c = anchor(t + h);
      return { x: (a.x - 2 * b.x + c.x) / (h * h), y: (a.y - 2 * b.y + c.y) / (h * h) };
    }

    // Bod, za který je návnada chycená myší, ve světových souřadnicích
    function grabPoint(st, A) {
      var th = st[0], ph = st[2], c = Math.cos(ph), sn = Math.sin(ph);
      var rx = grab.qx * c + grab.qy * sn, ry = -grab.qx * sn + grab.qy * c;
      return { x: A.x + L * Math.sin(th) + rx, y: A.y + L * Math.cos(th) + ry, rx: rx, ry: ry };
    }

    function deriv(st, t, out) {
      var th = st[0], w1 = st[1], ph = st[2], w2 = st[3];
      var acc = anchorAcc(t), d = geo.d, m = 1 + MH;
      var c = Math.cos(th - ph), sn = Math.sin(th - ph);
      var a11 = m * L * L, a12 = L * d * c, a22 = geo.I + d * d;
      var r1 = -L * d * sn * w2 * w2 - m * G * L * Math.sin(th)
        - m * L * (acc.x * Math.cos(th) - acc.y * Math.sin(th)) - DAMP * a11 * w1;
      var r2 = L * d * sn * w1 * w1 - G * d * Math.sin(ph)
        - d * (acc.x * Math.cos(ph) - acc.y * Math.sin(ph)) - DAMP * a22 * w2;
      if (grab) {
        var A = anchor(t), Q = grabPoint(st, A);
        var jtx = L * Math.cos(th), jty = -L * Math.sin(th);   // ∂Q/∂θ
        var jpx = Q.ry, jpy = -Q.rx;                            // ∂Q/∂φ
        var vx = jtx * w1 + jpx * w2, vy = jty * w1 + jpy * w2;
        var fx = K_GRAB * (grab.tx - Q.x) - C_GRAB * vx;
        var fy = K_GRAB * (grab.ty - Q.y) - C_GRAB * vy;
        r1 += fx * jtx + fy * jty;
        r2 += fx * jpx + fy * jpy;
      }
      var det = a11 * a22 - a12 * a12;
      out[0] = w1; out[1] = (r1 * a22 - a12 * r2) / det;
      out[2] = w2; out[3] = (a11 * r2 - a12 * r1) / det;
    }

    var k1 = [0, 0, 0, 0], k2 = [0, 0, 0, 0], k3 = [0, 0, 0, 0], k4 = [0, 0, 0, 0], tmp = [0, 0, 0, 0];
    function step(t, h) {
      var i;
      deriv(S, t, k1);
      for (i = 0; i < 4; i++) tmp[i] = S[i] + k1[i] * h / 2;
      deriv(tmp, t + h / 2, k2);
      for (i = 0; i < 4; i++) tmp[i] = S[i] + k2[i] * h / 2;
      deriv(tmp, t + h / 2, k3);
      for (i = 0; i < 4; i++) tmp[i] = S[i] + k3[i] * h;
      deriv(tmp, t + h, k4);
      for (i = 0; i < 4; i++) S[i] += h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
    }

    function render(t) {
      var A = anchor(t), th = S[0], alpha = attached ? -S[2] : 0;
      var Px = A.x + L * Math.sin(th), Py = A.y + L * Math.cos(th);
      line.style.transform = 'translate(' + (A.x - .75).toFixed(2) + 'px,' + A.y.toFixed(2) + 'px) rotate(' + (-th).toFixed(5) + 'rad)';
      hook.style.transform = 'translate(' + (Px - HX).toFixed(2) + 'px,' + (Py - HY).toFixed(2) + 'px) rotate(' + alpha.toFixed(5) + 'rad)';
      hook.style.opacity = clamp(t / .2, 0, 1);
      if (attached) {
        body.style.transform = 'translate(' + (Px - geo.P0x).toFixed(2) + 'px,' + (Py - geo.P0y).toFixed(2) + 'px) rotate(' + alpha.toFixed(5) + 'rad)';
        body.style.setProperty('--lift', clamp((geo.P0y - Py) / LIFT, 0, 1.3).toFixed(3));
        body.style.setProperty('--hooked', clamp((t - T_CATCH) / .3, 0, 1).toFixed(3));
      }
    }

    function frame(now) {
      if (!running) return;
      var dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      wallT += dt;
      if (!attached && wallT >= T_CATCH) { attached = true; simT = T_CATCH; }
      if (attached) { while (simT + DT <= wallT) { step(simT, DT); simT += DT; } }
      render(attached ? simT : wallT);
      requestAnimationFrame(frame);
    }

    function toLocal(e) {
      var r = root.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    body.addEventListener('pointerdown', function (e) {
      if (!attached || reduce) return;
      e.preventDefault();
      body.setPointerCapture(e.pointerId);
      var p = toLocal(e), A = anchor(simT);
      var dx = p.x - (A.x + L * Math.sin(S[0])), dy = p.y - (A.y + L * Math.cos(S[0]));
      var c = Math.cos(S[2]), sn = Math.sin(S[2]);
      grab = { qx: dx * c - dy * sn, qy: dx * sn + dy * c, sx: p.x, sy: p.y, tx: p.x, ty: p.y };
      root.classList.add('is-grabbing');
    });
    body.addEventListener('pointermove', function (e) {
      if (!grab) return;
      var p = toLocal(e), dx = p.x - grab.sx, dy = p.y - grab.sy, dist = Math.hypot(dx, dy);
      if (dist > GRAB_MAX) { dx *= GRAB_MAX / dist; dy *= GRAB_MAX / dist; }
      grab.tx = grab.sx + dx; grab.ty = grab.sy + dy;
    });
    function release() { grab = null; root.classList.remove('is-grabbing'); }
    body.addEventListener('pointerup', release);
    body.addEventListener('pointercancel', release);
    body.addEventListener('lostpointercapture', release);

    if (window.ResizeObserver) new ResizeObserver(measure).observe(body);
    measure();

    if (reduce) {
      attached = true;
      wallT = simT = T_CATCH + T_TUG;
      render(simT);
      hook.style.opacity = 1;
      return { setActive: function () { measure(); render(simT); } };
    }

    return {
      setActive: function (on) {
        if (on && !running) { running = true; measure(); last = performance.now(); requestAnimationFrame(frame); }
        else if (!on) { running = false; release(); }
      }
    };
  }

  /* ------------------------------------------------------------------
     Start
     ------------------------------------------------------------------ */
  initTour();
  initZones();
  swing = initSwing();
  go(1);
})();
