/* STAR Library: Year map ("Your first year at Sparks"), shown in the Curriculum menu at #/year.
   Loaded before app.js; app.js calls window.STAR_YEAR.init(ctx) once and then STAR_YEAR.view().
   The map layout lives here; titles, hours, owner, deliverable, SETDT and checklist come from the catalogue. */
window.STAR_YEAR = (function () {
  let X = null;
  const STR = { K: ['Know', '#f39a26'], P: ['Plan', '#2f9fe0'], T: ['Teach', '#8b66cc'], A: ['Assess', '#3fa347'] };
  const PP = '#9aeccf';
  const PROGS = [
    { n: 'Little Sparks', a: 'Ages 3-6', m: [['LS-1', 'Wk 11', 'K'], ['LS-2', 'Wk 11', 'K'], ['LS-3', 'Wk 11-13', 'P'], ['LS-4', 'Wk 11-14', 'T'], ['LS-5', 'Wk 11-14', 'T'], ['LS-6', 'Wk 15', 'A']] },
    { n: 'Sparks Kid', a: 'Ages 7-9', m: [['SK-1', 'Wk 11', 'K'], ['SK-4', 'Wk 11-13', 'P'], ['SK-2', 'Wk 11-14', 'T'], ['SK-3', 'Wk 11-14', 'T'], ['SK-5', 'Wk 15', 'A']] },
    { n: 'Sparks Teen', a: 'Ages 10-14', m: [['TN-1', 'Wk 11', 'K'], ['TN-2', 'Wk 11-14', 'T'], ['TN-3', 'Wk 11-14', 'T'], ['TN-4', 'Wk 11-14', 'T'], ['TN-5', 'Wk 15', 'A']] },
    { n: 'Sparks Teen+', a: 'Ages 15-18', m: [['TP-1', 'Wk 11', 'K'], ['TP-2', 'Wk 11-13', 'P'], ['TP-3', 'Wk 11-14', 'T'], ['TP-4', 'Wk 11-14', 'T'], ['TP-5', 'Wk 15', 'A']] },
    { n: 'SLSA', a: 'Leadership and speech', m: [['SL-1', 'Wk 11', 'K'], ['SL-2', 'Wk 11-13', 'P'], ['SL-3', 'Wk 14', 'T']] }
  ];
  // m: [code, when, strand] (strand '' = Professional Practice row); n = title shown on the map, when it differs
  const STAGES = [
    { n: 'Before day 1', w: 'Bootcamp · 3 days', c: '#d9d9e6', pills: ['Entry'], skip: true,
      note: 'Screens only: English and micro-teach (see gate).',
      m: [['NH2', 'Day 1', '', 'Induction + Find Your Sparks (Persona)'], ['S0-2', 'Day 2', ''], ['S0-3', 'Day 3', '']],
      gate: { n: 'Entry screen', ev: ['Persona statement', 'Recorded speaking task and short written task', '10-15 min micro-teach'], std: 'Trainer checklist' } },
    { n: 'Onboarding', w: 'Weeks 1-2', c: '#ffe14d', pills: ['Wk 1', 'Wk 2'],
      note: 'Everyone takes NH0 to NH6, bootcamp graduates too. Each module has a self-paced LMS part and a discussion part. Presale hires take NH0 to NH4 with L&D in 2 days, which unlocks Presale Readiness. For presale hires, NH5 and NH6 are run by the OJT centre team, or by L&D in outer-city centres.',
      m: [['NH0', 'Day 1', ''], ['NH1', 'Day 1', ''], ['NH2', 'Day 1', ''], ['NH3', 'Day 2', ''], ['NH4', 'Day 2', ''], ['NH5', 'Wk 1-2', ''], ['NH6', 'Wk 2', '']],
      gate: { n: 'Onboarding gate', ev: ['Safeguarding test', 'Admin and LMS walkthrough', 'Peer observation reflection', 'STAR new hire checklist complete'],
        std: 'Safeguarding 100%. Walkthrough signed off within 14 days. Other quizzes 80%+. The L&D trainer signs once the checklist is complete.' } },
    { n: 'Core readiness', w: 'Weeks 3-10 · months 1-3', c: '#00d4ff', pills: ['Wk 3-4', 'Wk 5-6', 'Wk 7-8', 'Wk 9-10'], wide: true,
      note: 'Until the readiness gate, new teachers teach with ST support from the provided lesson guides. Presale hires take Stage 3 alongside weekly presale events.',
      m: [['S2-08', 'Wk 3-10', 'K'], ['S2-01', 'Wk 3', 'K'], ['S2-04', 'Wk 3', 'K'], ['S2-02', 'Wk 4', 'K'], ['S2-05', 'Wk 4', 'K'], ['S2-03', 'Wk 5', 'K'], ['S2-06', 'Wk 5', 'K'], ['S2-07', 'Wk 6', 'K'],
        ['S2-09', 'Wk 4', 'P'], ['S2-11', 'Wk 6', 'P'], ['S2-12', 'Wk 6', 'P'], ['S2-10', 'Wk 7', 'P'], ['S2-13', 'Wk 8', 'P'],
        ['S2-14', 'Wk 6', 'T'], ['S2-23', 'Wk 6', 'T'], ['S2-15', 'Wk 7', 'T'], ['S2-16', 'Wk 8', 'T'], ['S2-19', 'Wk 8', 'T'], ['S2-17', 'Wk 9', 'T'], ['S2-20', 'Wk 9', 'T'], ['S2-22', 'Wk 9', 'T'], ['S2-18', 'Wk 10', 'T'], ['S2-21', 'Wk 10', 'T'], ['S2-24', 'Wk 10', 'T'], ['S2-25', 'Wk 10', 'T'],
        ['S2-26', 'Wk 3', 'A'], ['S2-27', 'Wk 5', 'A'], ['S2-28', 'Wk 7', 'A'], ['S2-29', 'Wk 8', 'A'], ['S2-30', 'Wk 9', 'A'],
        ['S2-PP', 'Wk 5', '', 'Reflect and revisit 1'], ['S2-PP', 'Wk 7', '', 'Reflect and revisit 2'], ['S2-PP', 'Wk 9', '', 'Reflect and revisit 3']],
      gate: { n: 'Readiness gate', ev: ['Written readiness check', 'Micro-teach on Observation Rubric 04/26', 'Lesson plan adapted from a provided guide, approved'],
        std: 'Check 80%+. Use level on every Teach criterion. A missed criterion is re-observed on its own.' } },
    { n: 'Your programme and parents', w: 'Weeks 11-16 · months 3-4', c: '#ff9fd0', pills: ['Wk 11-12', 'Wk 13-14', 'Wk 15-16'], prog: true,
      note: 'Each teacher takes only their own programme group plus the four parent-facing modules. Before a first real Trial/PA, OPT, T2T, PTM or Graduation, a teacher completes the matching STAR checklist items. Presale hires pass Demo day instead, which credits S3-P1 and the OPT part of S3-P2.',
      m: [['S3-P1', 'Wk 11', ''], ['S3-P2', 'Wk 12', ''], ['S3-P3', 'Wk 13', ''], ['S3-P4', 'Wk 14', '']],
      gate: { n: 'Programme gate', ev: ['Knowledge test', 'Adapted unit or project plan', 'Teaching demo', 'Panel Q&A', 'Mock parent-facing sessions'],
        std: 'Test 80%+. Demo at P2 tier or above. Panel sign-off. Demo and mock parent conversation: 80%+ Pass, 70% to under 80% Weak Pass (clears), under 70% Not Yet Ready.' } },
    { n: 'Development and specialisation', w: 'Months 5-12', c: '#c9b3ff', pills: ['M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'],
      note: 'No new core modules. Refreshers link back to Stage 3.',
      m: [['X4', 'M10-11', 'P'], ['X6', 'As needed', 'T'], ['X3', 'M5', ''], ['X5', 'M6', ''], ['X1', 'M7', ''], ['X2', 'M8-9', ''], ['X7', 'M9-11', '']],
      gate: { n: 'Annual review (month 12)', ev: ['Individual development plan', 'Observation trend', 'Specialist evidence'], std: 'Set in Stage 4' } }
  ];

  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const st = (k, v) => { try { if (v === undefined) return localStorage.getItem((window.STAR_CONFIG && STAR_CONFIG.prefix || 'starlib-') + k); localStorage.setItem((window.STAR_CONFIG && STAR_CONFIG.prefix || 'starlib-') + k, v); } catch (e) { return null; } };
  const prog = () => PROGS.find((p) => p.n === st('ym-prog')) || null;
  let shown = null;   // programme on screen (saved one first)

  /** Modules of a stage as [code, when, strand, title?]; stage 4 adds the chosen programme. */
  function mods(i, p) {
    const s = STAGES[i];
    return s.prog ? (p ? p.m : []).concat(s.m) : s.m;
  }
  const codes = (i, p) => [...new Set(mods(i, p).map((x) => x[0]))];
  /** Stage the teacher is in: the first one (after Before day 1) with a module still to do that has a training ready. */
  function here() {
    const p = prog();
    for (let i = 0; i < STAGES.length; i++) {
      if (STAGES[i].skip) continue;
      if (STAGES[i].prog && !p) return i;
      if (codes(i, p).some((c) => !X.done(c) && X.readyIn(c))) return i;
    }
    return -1;
  }

  function pill(x, col) {
    const m = X.MOD()[x[0]] || {}, ok = X.done(x[0]);
    return '<button type="button" class="ym-p' + (ok ? ' ok' : '') + '" data-c="' + esc(x[0]) + '" data-w="' + esc(x[1]) + '" data-n="' + esc(x[3] || '') + '" style="--sc:' + col + '">' +
      '<span class="ym-pc">' + esc(x[0]) + (ok ? ' <span class="ym-ok" aria-label="done">✓</span>' : '') + '<span class="ym-pw">' + esc(x[1]) + '</span></span>' +
      '<span class="ym-pt">' + esc(x[3] || m.t || x[0]) + '</span></button>';
  }
  const group = (label, col, list, i, cls) => '<div class="ym-cell ' + cls + (list.length ? '' : ' none') + (STAGES[i].wide ? ' two' : '') + '" style="--col:' + (i + 2) + '">' +
    '<h3 class="ym-gh"><i style="background:' + col + '"></i>' + esc(label) + '</h3><div class="ym-ps">' + list.map((x) => pill(x, x[2] ? STR[x[2]][1] : i < 2 ? STAGES[i].c : PP)).join('') + '</div></div>';

  function stage(i, cur) {
    const s = STAGES[i], p = s.prog ? shown : null, list = mods(i, p), cs = codes(i, p);
    const n = cs.filter((c) => X.done(c)).length;
    const sv = st('ym-o' + i), open = sv == null ? cur === i : sv === '1';
    let h = '<section class="ym-st' + (open ? ' open' : '') + '" data-i="' + i + '" style="--stc:' + s.c + '">' +
      '<button type="button" class="ym-hd" aria-expanded="' + open + '" style="--col:' + (i + 2) + '"><span class="ym-band"></span><span class="ym-ht"><span class="sm ym-no">Stage ' + (i + 1) +
      (cur === i ? ' <span class="ym-here">You are here</span>' : '') + '</span><b>' + esc(s.n) + '</b><span class="sm ym-w">' + esc(s.w) + (cs.length ? ' · ' + n + ' of ' + cs.length + ' done' : '') + '</span>' +
      '<span class="ym-pills">' + s.pills.map((x) => '<span>' + esc(x) + '</span>').join('') + '</span></span><span class="ym-chev" aria-hidden="true">▾</span></button>' +
      '<div class="ym-body">';
    h += '<div class="ym-cell ym-note' + (i < 2 ? ' tall' : '') + '" style="--col:' + (i + 2) + '"><p class="ym-more">' + esc(s.note) + '</p>';
    if (s.prog) {
      h += '<div class="ym-prog"><span class="lbl">' + (prog() ? 'Your programme' : 'Pick your programme') + '</span><div class="chips">' +
        PROGS.map((x) => '<button type="button" class="chip' + (shown && shown.n === x.n ? ' on' : '') + '" data-prog="' + esc(x.n) + '" title="' + esc(x.a) + '">' + esc(x.n) + (prog() && prog().n === x.n ? ' ★' : '') + '</button>').join('') + '</div>' +
        (shown ? '<span class="sm muted">' + esc(shown.n + ' · ' + shown.a) + (prog() && prog().n !== shown.n ? ' · <button type="button" class="ym-link" data-mine="' + esc(shown.n) + '">Make this my programme</button>' : '') + '</span>' : '') + '</div>';
    }
    h += '</div>';
    if (i >= 2) Object.keys(STR).forEach((k) => { h += group(STR[k][0], STR[k][1], list.filter((x) => x[2] === k), i, 'ym-' + k); });
    h += group(i < 2 ? 'Modules' : 'Professional Practice', i < 2 ? s.c : PP, list.filter((x) => !x[2]), i, 'ym-PP');
    h += '<div class="ym-cell ym-gate" style="--col:' + (i + 2) + '"><h3 class="ym-gh"><i class="gt">◆</i>Gate · ' + esc(s.gate.n) + '</h3><ul>' + s.gate.ev.map((e) => '<li>' + esc(e) + '</li>').join('') + '</ul>' +
      '<p class="ym-more ym-std"><b>Standard:</b> ' + esc(s.gate.std) + '</p></div>';
    return h + '</div></section>';
  }

  function draw() {
    const cur = here();
    if (!shown) shown = prog();
    let h = '<section class="sec ym" aria-labelledby="ym-h">' + X.toggle('year') +
      '<div class="ym-top"><div><h1 class="big" id="ym-h" style="font-size:28px">Your first year at Sparks</h1><p class="sm muted" style="margin:4px 0 0">Read left to right, from day one to month 12. Professional Practice (green) runs the whole way.</p></div>' +
      '<div class="ym-ctl"><button type="button" class="btn soft" id="ym-all">Expand all</button><button type="button" class="btn soft" id="ym-none">Collapse all</button></div></div>' +
      '<div class="ym-ppbar"><b>Professional Practice runs through every stage</b><span>Ethics and safeguarding, reflection, working with colleagues and parents, and your own growth. It starts on day one and does not end.</span></div>' +
      '<div class="ym-legend">' + Object.keys(STR).map((k) => '<span><i style="background:' + STR[k][1] + '"></i>' + STR[k][0] + '</span>').join('') + '<span><i style="background:' + PP + '"></i>Professional Practice</span><span><i class="gt">◆</i>Gate</span><span><b class="ym-ok">✓</b> Done</span></div>' +
      '<div class="ym-scroll"><div class="ym-grid">' +
      '<div class="ym-lab" style="--row:1"></div><div class="ym-lab" style="--row:2">Notes</div>' + Object.keys(STR).map((k, j) => '<div class="ym-lab" style="--row:' + (j + 3) + '"><i style="background:' + STR[k][1] + '"></i>' + STR[k][0] + '</div>').join('') +
      '<div class="ym-lab" style="--row:7"><i style="background:' + PP + '"></i>Professional Practice</div><div class="ym-lab" style="--row:8"><i class="gt">◆</i>Gate</div>' +
      STAGES.map((s, i) => stage(i, cur)).join('') + '</div></div>' +
      '<p class="sm muted" style="margin:0;line-height:1.5">Tap a module for its deliverable and SETDT categories. Gates are evidence a teacher shows before moving on, not training modules. The curriculum team provides lesson guides, worksheets, assessments and rubrics: teachers know and use them, and adapt lesson plans, but do not build them. Week numbers are indicative.</p></section>';
    X.view(h, 'curriculum');
    wire();
  }

  function setOpen(i, on) { st('ym-o' + i, on ? '1' : '0'); }
  function wire() {
    const V = document.getElementById('view');
    V.querySelectorAll('.ym-hd').forEach((b) => b.addEventListener('click', () => {
      const S = b.closest('.ym-st'), on = !S.classList.contains('open');
      S.classList.toggle('open', on); b.setAttribute('aria-expanded', on); setOpen(+S.dataset.i, on);
    }));
    const all = (on) => V.querySelectorAll('.ym-st').forEach((S) => { S.classList.toggle('open', on); S.querySelector('.ym-hd').setAttribute('aria-expanded', on); setOpen(+S.dataset.i, on); });
    document.getElementById('ym-all').onclick = () => { all(true); V.querySelector('.ym').classList.remove('less'); };
    document.getElementById('ym-none').onclick = () => { all(false); V.querySelector('.ym').classList.add('less'); };
    V.querySelectorAll('[data-prog]').forEach((b) => b.addEventListener('click', () => {
      shown = PROGS.find((p) => p.n === b.dataset.prog);
      if (!prog()) st('ym-prog', shown.n);
      setOpen(3, true); keep(draw);
    }));
    V.querySelectorAll('[data-mine]').forEach((b) => b.addEventListener('click', () => { st('ym-prog', b.dataset.mine); keep(draw); }));
    V.querySelectorAll('.ym-p').forEach((b) => b.addEventListener('click', () => sheet(b.dataset.c, b.dataset.w, b.dataset.n)));
  }
  /** Redraw without jumping: keep the page and the map's side scroll where they were. */
  function keep(fn) {
    const y = scrollY, sc = document.querySelector('.ym-scroll'), x = sc ? sc.scrollLeft : 0;
    fn(); scrollTo(0, y); const n = document.querySelector('.ym-scroll'); if (n) n.scrollLeft = x;
  }

  function sheet(code, when, name) {
    const m = X.MOD()[code];
    const old = document.getElementById('ym-sheet'); if (old) old.remove();
    const D = document.createElement('div');
    D.id = 'ym-sheet'; D.className = 'ym-ov';
    const row = (l, v) => v ? '<div class="ym-row"><span class="lbl">' + l + '</span><span>' + v + '</span></div>' : '';
    const n = X.readyIn(code), ok = X.done(code);
    const pre = m && m.p.length ? m.p.map((p) => esc(p) + (X.MOD()[p] ? ' · ' + esc(X.MOD()[p].t) : '')).join('<br>') : 'None';
    D.innerHTML = '<div class="ym-sh" role="dialog" aria-modal="true" aria-labelledby="ym-sh-h"><div class="ym-shh"><div><div class="chips"><span class="tag dark">' + esc(code) + '</span>' + (when ? '<span class="tag">' + esc(when) + '</span>' : '') +
      (ok ? '<span class="tag ym-tagok">✓ Done</span>' : '') + '</div><h2 id="ym-sh-h">' + esc(name || (m ? m.t : code)) + '</h2>' + (name && m ? '<p class="sm muted" style="margin:0">' + esc(m.t) + '</p>' : '') + '</div>' +
      '<button type="button" class="ym-x" aria-label="Close">✕</button></div>' +
      (m ? '<div class="ym-rows">' + row('Deliverable', esc(m.d)) + row('SETDT', esc(m.x)) + row('Owner', esc(m.o)) + row('Before this', pre) + row('Hours', esc(m.h)) + row('STAR checklist', esc(m.ck)) + '</div>' : '<p class="muted">This module is not in the catalogue yet.</p>') +
      '<div class="ym-sha"><span class="sm muted">' + (n ? n + ' training' + (n > 1 ? 's' : '') + ' ready' : 'No trainings ready yet') + '</span>' +
      (m ? '<a class="btn" href="#/m/' + encodeURIComponent(code) + '">Open module →</a>' : '') + '</div></div>';
    const close = () => { D.remove(); removeEventListener('keydown', key); removeEventListener('hashchange', close); };
    const key = (e) => { if (e.key === 'Escape') close(); };
    D.addEventListener('click', (e) => { if (e.target === D || e.target.closest('.ym-x')) close(); });
    addEventListener('keydown', key); addEventListener('hashchange', close);
    document.body.appendChild(D);
    D.querySelector('.ym-x').focus();
  }

  /** Shortcut card for Home and My page. */
  function card() {
    if (!X) return '';
    const cur = here();
    return '<a class="ym-card" href="#/year"><span class="ym-cbar">' + STAGES.map((s, i) => '<i style="background:' + s.c + '"' + (i === cur ? ' class="on"' : '') + '></i>').join('') + '</span>' +
      '<span class="ym-ctx"><b>Your first year at Sparks</b><span class="sm muted">' + (cur > -1 ? 'You are here: Stage ' + (cur + 1) + ' · ' + esc(STAGES[cur].n) : 'Five stages, from day one to month 12') + '</span></span><span class="ym-go" aria-hidden="true">→</span></a>';
  }

  return { init: (ctx) => { X = ctx; }, view: draw, card };
})();
