/* Shred Plan tests. Run: npm test
   Boots index.html in jsdom with OLD saved data, clocked at 9:30 pm Texas time
   (03:30 UTC the next day), so any UTC date bug shows up as the wrong day. */
process.env.TZ = 'America/Chicago';
const {JSDOM, VirtualConsole} = require('jsdom');
const fs = require('fs'), path = require('path');
const HTML = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const NOW = new Date(2026, 11, 10, 21, 30).getTime(); // Thu 10 Dec 2026, 9:30 pm local
const DAY = '2026-12-10';

let fails = 0;
const ok = (n, c, extra) => { console.log((c ? 'PASS' : 'FAIL') + '  ' + n); if (!c) { fails++; process.exitCode = 1; if (extra !== undefined) console.log('      ', extra); } };

// Old data, in the exact shapes v5 writes. Proves it carries over untouched.
const SEED = {
  shred5_month: [{batch:'steak',shake:'shake_bulk',shakeDays:7,tuna:3,oats:2,bowl:7},{batch:'korean',shake:'shake_cut',shakeDays:7,tuna:4,oats:1,bowl:7},{batch:'elotes',shake:'shake_cut',shakeDays:7,tuna:4,oats:1,bowl:7},{batch:'chilli',shake:'shake_cut',shakeDays:7,tuna:4,oats:1,bowl:7}],
  shred5_prices: {whey: {heb: 41.5}},
  shred5_pantry: {rice: 900},
  shred5_freezer: [{id: 'chicken_thigh', g: 1000, d: '2026-11-01'}],
  shred5_checks: {oats: true},
  shred5_custom: {c1: {name: 'Turkey Chili', emoji: '🍲', serv: 4, ing: {ground_beef: 800, rice: 200}}},
  shred5_rck: {0: 1, 3: 1},
  shred5_wo: {push_ups: [{d: '2026-12-01', sets: [{r: 20, w: 0}, {r: 18, w: 0}]}]},
  shred5_wt: [{d: '2026-12-01', w: 171.2}, {d: '2026-12-05', w: 170.4}],
  bf_log: [{label: 'Start', bf: 20}, {label: 'Dec', bf: 19.1}],
  intro_seen: '1',
  tracker_today: null // filled in with today's date string below
};

function boot(store) {
  return new Promise(res => {
    const errs = [];
    const vc = new VirtualConsole();
    vc.on('jsdomError', e => { if (!/scrollTo/.test(e.message)) errs.push(e.message + (e.detail ? ' :: ' + String(e.detail).split('\n')[0] : '')); });
    vc.on('error', (...a) => errs.push('console.error: ' + a.join(' ')));
    const dom = new JSDOM(HTML, {runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc, url: 'https://x.test/',
      beforeParse(w) {
        const R = w.Date;
        class D extends R { constructor(...a) { a.length ? super(...a) : super(NOW); } static now() { return NOW; } }
        w.Date = D;
        w.Element.prototype.scrollIntoView = function () {};
        for (const k in store) w.localStorage.setItem(k, store[k]);
      }});
    setTimeout(() => res({dom, w: dom.window, d: dom.window.document, errs}), 400);
  });
}
const raw = o => { const s = {}; for (const k in o) s[k] = typeof o[k] === 'string' ? o[k] : JSON.stringify(o[k]); return s; };
const dump = w => { const s = {}; for (let i = 0; i < w.localStorage.length; i++) { const k = w.localStorage.key(i); s[k] = w.localStorage.getItem(k); } return s; };
const get = (w, k) => JSON.parse(w.localStorage.getItem(k));

(async () => {
  SEED.tracker_today = {p: 40, c: 30, f: 10, log: [{name: 'Old meal', p: 40, c: 30, f: 10, time: '12:05 PM'}], date: new Date(NOW).toDateString()};
  const {w, d, errs} = await boot(raw(SEED));
  const q = s => d.querySelector(s), qa = s => [...d.querySelectorAll(s)];
  const click = el => el.dispatchEvent(new w.MouseEvent('click', {bubbles: true}));

  // ── boot + every tab ──
  ok('boots with zero console errors', errs.length === 0, errs);
  ok('intro stays hidden once seen', q('#intro-overlay').style.display === 'none');
  const tabs = qa('#tb [data-a="tab"]');
  ok('five tabs: Today, Meals, Shop, Train, More', tabs.map(b => b.textContent.trim()).join() === 'Today,Meals,Shop,Train,More', tabs.map(b => b.textContent.trim()));
  ok('no inline onclick handlers left', !/\son(click|keydown|mouseover|mouseout)=/.test(HTML));
  ok('opens on Today', q('#tb .on').dataset.t === 'today' && !q('#today').hidden && q('#plan').hidden);
  // every sub-section of every tab shows on its own, with content
  const all = qa('body>section').map(s => s.id), seen = new Set();
  tabs.forEach(t => { click(t);
    qa('#subs [data-a="sub"]').map(x => x.dataset.s).forEach(k => { const sb0 = q('#subs [data-s="' + k + '"]'); click(sb0); const sb = q('#subs [data-s="' + k + '"]');
      const vis = qa('body>section').filter(s => !s.hidden);
      vis.forEach(s => seen.add(s.id));
      ok('tab ' + t.textContent.trim() + ' > ' + sb.textContent.trim() + ' renders alone', vis.length >= 1 && vis.every(s => s.textContent.trim().length > 200) && sb.classList.contains('on'), vis.map(s => s.id)); }); });
  ok('every old section is reachable from a tab (' + all.length + ')', all.every(id => seen.has(id)), all.filter(id => !seen.has(id)));
  click(q('#tb [data-t="today"]'));
  ok('engine panels filled (plan, shop, kitchen, meals, storage, prices)', ['f-plan', 'f-shop', 'f-kit', 'f-bank', 'f-store', 'f-price'].every(i => d.getElementById(i).innerHTML.length > 300));
  ok('today header shows the local day', q('#t-day').textContent === 'Thursday', q('#t-day').textContent);
  // Graphite copy rules
  const body = d.body.textContent;
  ok('no em dashes, en dashes or middle dots in the UI', !/[—–·]/.test(body), (body.match(/.{20}[—–·].{20}/) || [])[0]);
  ok('no emoji in the UI', !/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(body), (body.match(/.{15}[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}].{15}/u) || [])[0]);
  ok('old Bebas/DM fonts gone', !/Bebas|DM Mono|DM Sans/.test(HTML.replace(/data:[^"')]+/g, '')));
  // links inside the content still work
  click(q('[data-a="go"][data-to="workout"]'));
  ok('Training card jumps to Train > Program', q('#tb .on').dataset.t === 'train' && !q('#workout').hidden);
  click(q('#tb [data-t="today"]'));
  ok('all 26 exercise loggers render', qa(".exlog").length === 26 && qa('.exlog').every(e => e.innerHTML.length > 50));
  ok('weight chart renders', !!q('#wc svg') && q('#wst').children.length === 4);
  ok('body-fat log renders', q('#bf-tracker').children.length === 3);

  // ── old data carried over ──
  ok('old month plan loads', w.eval('F.month[0].batch==="steak" && F.month[0].shake==="shake_bulk"'));
  ok('old price edit loads', w.eval('F.prices.whey.heb===41.5'));
  ok('old custom recipe loads', w.eval('RECIPES.c1 && RECIPES.c1.name==="Turkey Chili"') && /Turkey Chili/.test(q('#f-bank').textContent));
  ok('old pantry + freezer load', /Basmati/.test(q('#f-kit').textContent) && /Chicken thighs/.test(q('#f-kit').textContent));
  ok('old workout history shows', /Last \(9 days ago\): 20 reps/.test(q('.exlog[data-ex="push_ups"]').textContent));
  ok('old weigh-ins load', w.eval('WT.length===2'));
  ok('today\'s old meal log loads', w.eval('macros.log.length===1 && macros.p===40'));
  ok('saved keys still shred5_ prefixed', w.eval('FV==="shred5" && TV==="shred5"'));

  // ── meal log ──
  click(q('[data-sh="shake_cut"]'));
  ok('meal log: shake adds a meal', get(w, 'tracker_today').log.length === 2 && qa('#t-lg [data-rmmeal]').length === 2);
  click(qa('[data-ml]')[0]);
  ok('meal log: quick meal adds a meal', get(w, 'tracker_today').log.length === 3);
  const pBefore = w.eval('macros.p'), first = w.eval('macros.log[1].p');
  click(qa('#t-lg [data-rmmeal]')[1]);
  ok('meal log: remove takes it out and subtracts macros', get(w, 'tracker_today').log.length === 2 && w.eval('macros.p') === pBefore - first);

  // ── weigh-ins ──
  q('#wi').value = '169.8'; click(q('#wi').parentNode.querySelector('button'));
  ok('weigh-in adds with today\'s LOCAL date', get(w, 'shred5_wt').some(x => x.d === DAY && x.w === 169.8), get(w, 'shred5_wt'));
  click(q('[data-rmw="' + DAY + '"]'));
  ok('weigh-in delete removes just that one', get(w, 'shred5_wt').length === 2 && !get(w, 'shred5_wt').some(x => x.d === DAY));

  // ── workout session + delete last session ──
  const ex = () => q('.exlog[data-ex="pull_ups_overhand"]');
  const inp = ex().querySelector('input[data-f="r"]'); inp.value = '8'; inp.dispatchEvent(new w.Event('input', {bubbles: true}));
  click(ex().querySelector('[data-xa="save"]'));
  ok('workout saves with today\'s LOCAL date', (get(w, 'shred5_wo').pull_ups_overhand || [])[0]?.d === DAY, get(w, 'shred5_wo').pull_ups_overhand);
  ok('today card says logged', /Logged/.test(q('#t-wd').textContent));
  click(ex().querySelector('[data-xa="undo"]'));
  ok('delete last session removes it', !get(w, 'shred5_wo').pull_ups_overhand && !ex().querySelector('[data-xa="undo"]'));
  click(q('.exlog[data-ex="push_ups"] [data-xa="undo"]'));
  ok('delete last session keeps nothing else', !get(w, 'shred5_wo').push_ups);

  // ── grocery checks (both lists) ──
  const items = qa('.grocery-item.shop-item');
  ok('recipe grocery checks restored from rck', items[0].classList.contains('checked') && items[3].classList.contains('checked') && !items[1].classList.contains('checked'));
  click(items[1]);
  ok('recipe grocery tap saves to shred5_rck', get(w, 'shred5_rck')[1] === 1);
  click(q('#f-shop [data-a="tick"][data-id="rice"]') || q('#f-shop [data-a="tick"]'));
  const tickedId = Object.keys(get(w, 'shred5_checks')).find(k => k !== 'oats');
  ok('shopping list tap saves to shred5_checks', !!tickedId);

  // ── stash uses local date ──
  w.eval('stash()');
  ok('shopped: freezer bags dated with LOCAL day', get(w, 'shred5_freezer').some(x => x.d === DAY), get(w, 'shred5_freezer').map(x => x.d));
  w.eval('F.checks.oats=true;SV();rShop()'); // put a tick back for the reload test

  // ── body fat ──
  q('#bf-input').value = '18.5'; q('#bf-label').value = 'Jan'; click(q('#bf-input').parentNode.querySelector('button'));
  ok('body-fat entry saves', get(w, 'bf_log').length === 3 && get(w, 'bf_log')[2].bf === 18.5);

  // ── reload: everything persists ──
  const store = dump(w);
  const R = await boot(store);
  const ri = [...R.d.querySelectorAll('.grocery-item.shop-item')];
  ok('reload: zero console errors', R.errs.length === 0, R.errs);
  ok('reload: recipe grocery checks persist', ri[0].classList.contains('checked') && ri[1].classList.contains('checked') && ri[3].classList.contains('checked'));
  ok('reload: shopping list checks persist', !!R.d.querySelector('#f-shop .f-it.ck'));
  ok('reload: meal log persists', R.w.eval('macros.log.length===2'));
  ok('reload: body-fat log persists', R.w.eval('bfLog.length===3'));

  // ── failed save is loud, on every save path ──
  const fail = (W, name, act) => {
    const o = W.Storage.prototype.setItem; W.Storage.prototype.setItem = function () { throw new Error('QuotaExceededError'); };
    const t0 = W.document.getElementById('s-toast'); if (t0) { t0.className = ''; t0.textContent = ''; }
    try { act(); } catch (e) { ok(name + ' (threw: ' + e.message + ')', false); W.Storage.prototype.setItem = o; return; }
    W.Storage.prototype.setItem = o;
    const t = W.document.getElementById('s-toast');
    ok('failed save shows red warning: ' + name, !!t && /bad/.test(t.className) && /NOT SAVED/i.test(t.textContent), t && (t.className + ' | ' + t.textContent));
  };
  const rq = s => R.d.querySelector(s), rc = el => el.dispatchEvent(new R.w.MouseEvent('click', {bubbles: true}));
  fail(R.w, 'shopping tick', () => rc(rq('#f-shop [data-a="tick"]')));
  fail(R.w, 'meal log', () => rc(rq('[data-sh="shake_cut"]')));
  fail(R.w, 'weigh-in', () => { rq('#wi').value = '170'; rc(rq('#wi').parentNode.querySelector('button')); });
  fail(R.w, 'recipe grocery tick', () => rc(R.d.querySelectorAll('.grocery-item.shop-item')[2]));
  fail(R.w, 'body-fat entry', () => { rq('#bf-input').value = '18'; rc(rq('#bf-input').parentNode.querySelector('button')); });
  fail(R.w, 'intro dismissed', () => R.w.eval('dismissIntro()'));

  // ── dates are local, in the source too ──
  ok('no toISOString anywhere in the app', !/toISOString/.test(HTML));
  ok('meal log date key is local', R.w.eval('macros.date') === new Date(NOW).toDateString());

  ok('still zero console errors', errs.length === 0 && R.errs.length === 0, errs.concat(R.errs));
  console.log(fails ? '\n' + fails + ' failed' : '\nall passed');
})();
