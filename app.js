import { esc, parseNum, summary, history, nextDay, weekStart, weekCount, cmp, WATER_GOAL, waterOn, addWater, emptyState, cleanState, encodePlan, decodePlan } from './logic.js';
import { EX, HOW, MUSCLES, CARDIO, TEMPLATES, ING, TIPS, target } from './data.js';
import { RECIPES, GROUPS, nutrition, SOURCES } from './recipes.js';
import { T, CHEERS } from './i18n.js';

const KEY = 'dale-v1', DAY = 864e5, PREVIEW = !!self.claude;
const $ = id => document.getElementById(id);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// --- Speicher ---
let S, group = 'all', chartEx = null, bootMsg = null;
function load() {
  const fresh = () => emptyState(navigator.language.startsWith('es') ? 'es' : 'de', Date.now());
  let raw = null;
  try { raw = localStorage.getItem(KEY); } catch { bootMsg = 'saveFail'; }
  if (!raw) return fresh();
  try { return cleanState(JSON.parse(raw)); } catch {
    try { localStorage.setItem(KEY + '-broken', raw); } catch { /* Original bleibt bis zum nächsten Speichern liegen */ }
    bootMsg = 'broken';
    return fresh();
  }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast(t('saveFail'), true); }
}

// --- Sprache und Formate ---
const t = k => T[S.lang][k];
const loc = () => S.lang === 'de' ? 'de-DE' : 'es-MX';
const nf = n => n.toLocaleString(loc(), { maximumFractionDigits: 2, useGrouping: false });
const df = (ms, o = { weekday: 'short', day: 'numeric', month: 'short' }) => new Date(ms).toLocaleDateString(loc(), o);
const isoDay = ms => { const d = new Date(ms); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
const muscle = m => t(m === 'back' ? 'back_m' : m);
const exName = id => EX[id]?.[S.lang] ?? S.custom.find(c => c.id === id)?.name ?? '?';
// Erklärung zum Aufklappen; eigene Übungen haben keine
const how = (id, key, summary = t('technique')) => {
  if (!HOW[id]) return '';
  const [start, move, mistake] = HOW[id][S.lang];
  return `<details class="how" id="h-${key}"><summary>${summary}</summary><dl>${[['howStart', start], ['howMove', move], ['howCue', EX[id].hint[S.lang]], ['howMistake', mistake]].map(([k, v]) => `<dt>${t(k)}</dt><dd>${v}</dd>`).join('')}</dl><p><small>${t('howSafe')}</small></p></details>`;
};
const setText = s => s.kg ? `${nf(s.kg)} kg × ${s.reps}` : `${s.reps} ${t('reps')}`;
const delta = (a, b) => a.kg !== b.kg ? `${a.kg > b.kg ? '+' : '−'}${nf(Math.abs(a.kg - b.kg))} kg` : `${a.reps > b.reps ? '+' : '−'}${Math.abs(a.reps - b.reps)} ${t('reps')}`;

// --- Bausteine ---
const ICON = {
  plans: '<path d="M2 12h2m16 0h2M8 12h8M5 8v8M8 5.5v13M16 5.5v13M19 8v8"/>',
  progress: '<path d="M4 20h16M5 15l5-5 4 3 6-8M20 9V5h-4"/>',
  recipes: '<path d="M4 11h16v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM2 11h20M9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/>',
  options: '<path d="M4 7h9m5 0h2M4 17h2m5 0h9"/><circle cx="15.5" cy="7" r="2.5"/><circle cx="8.5" cy="17" r="2.5"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M10 7l5 5-5 5"/>', up: '<path d="M6 15l6-6 6 6"/>', down: '<path d="M6 9l6 6 6-6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 12.5l5 5L19 7"/>', plus: '<path d="M12 5v14M5 12h14"/>',
};
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const btn = (a, label, cls = '', arg = '') => `<button type="button" id="b-${a}-${esc(arg)}" class="${cls}" data-a="${a}" data-arg="${esc(arg)}">${label}</button>`;
const iconBtn = (a, ic, label, arg = '') => `<button type="button" id="b-${a}-${esc(arg)}" class="icon" data-a="${a}" data-arg="${esc(arg)}" aria-label="${esc(label)}">${icon(ic)}</button>`;
const h1 = s => `<h1 tabindex="-1">${s}</h1>`;
const options = (list, sel) => list.map(([v, l]) => `<option value="${esc(v)}"${v === sel ? ' selected' : ''}>${esc(l)}</option>`).join('');
const missing = () => `${h1(t('notFound'))}<a class="btn" href="#plans">${t('toPlans')}</a>`;

let toastTimer;
function toast(msg, sticky) {
  $('toast').textContent = msg;
  $('toast').className = sticky ? 'show bad' : 'show';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('toast').className = ''; }, sticky ? 10000 : 2600);
}
// Dialog im Seiteninhalt; liefert FormData bei Ja, sonst null
function ask(html, yes = t('yes')) {
  const d = $('dlg');
  d.innerHTML = `<form>${html}<div class="row"><button type="button" class="ghost" id="d-no">${t('no')}</button><button class="primary" id="d-yes">${esc(yes)}</button></div></form>`;
  d.showModal();
  return new Promise(res => {
    let out = null;
    d.querySelector('form').onsubmit = e => { e.preventDefault(); out = new FormData(e.target); d.close(); };
    $('d-no').onclick = () => d.close();
    d.onclose = () => res(out);
  });
}
const confirmAsk = (q, yes) => ask(`<p>${esc(q)}</p>`, yes);

// --- Seiten ---
const V = {};

V.plans = () => {
  const n = weekCount(S.log, Date.now()), plan = S.plans.find(p => p.id === S.active);
  const dots = Array.from({ length: S.goal }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
  const cheer = CHEERS[S.lang][Math.floor(Date.now() / DAY) % CHEERS.de.length];
  const ml = waterOn(S.water, isoDay(Date.now())), left = WATER_GOAL - ml;
  let hero;
  if (S.cur) hero = `<p>${t('running')}</p><h2>${esc(S.cur.name)}</h2><a class="btn" href="#workout">${t('resume')}</a>`;
  else if (plan) {
    const i = nextDay(plan, S.log), d = plan.days[i];
    hero = `<p>${t('next')}</p><h2>${esc(d.name)}</h2><p>${esc(plan.name)}, ${d.items.length} ${t('exCount')}</p>
      ${d.items.length ? btn('start', t('go'), 'btn', `${plan.id}:${i}`) : `<a class="btn" href="#plan-${esc(plan.id)}">${t('addEx')}</a>`}`;
  } else hero = `<h2>${t('pickFirst')}</h2><p>${t('pickFirstSub')}</p>`;
  const card = (href, name, sub, tag = '') => `<li><a class="item" href="${href}"><span><b>${esc(name)}</b><small>${esc(sub)}</small></span>${tag}${icon('next')}</a></li>`;
  return `${h1(cheer)}
    ${Date.now() - S.backupAt > 14 * DAY && S.log.length && !PREVIEW ? `<a class="notice" href="#options">${t('backupDue')}</a>` : ''}
    <section class="hero">${hero}</section>
    <section class="week"><div><b>${n >= S.goal ? t('goalHit') : t('week')}</b><span>${n} / ${S.goal}</span></div><div class="dots" aria-hidden="true">${dots}</div></section>
    <section class="week water"><div><b>${t('water')}</b><span>${nf(ml / 1000)} / ${nf(WATER_GOAL / 1000)} l</span></div>
      <div class="meter" aria-hidden="true"><i style="--p:${Math.min(1, ml / WATER_GOAL)}"></i></div>
      <p id="waterInfo" aria-live="polite">${left > 0 ? `${t('waterLeft')} ${nf(left / 1000)} l` : t('waterDone')}</p>
      <div class="row">${btn('water', '+250 ml', '', 250)}${btn('water', '+500 ml', '', 500)}<button type="button" id="b-water-minus" class="ghost" data-a="water" data-arg="-250" aria-label="${t('waterUndo')}"${ml ? '' : ' disabled'}>−250 ml</button></div></section>
    <a class="wide" href="#cardio">${icon('plus')}${t('addCardio')}</a>
    ${S.plans.length ? `<h2>${t('myPlans')}</h2><ul class="list">${S.plans.map(p => card('#plan-' + esc(p.id), p.name, p.days.map(d => d.name).join(', '), p.id === S.active ? `<em>${t('active')}</em>` : '')).join('')}</ul>` : ''}
    <h2>${t('templates')}</h2><ul class="list">${TEMPLATES.map(x => card('#template-' + x.id, x[S.lang], x.info[S.lang])).join('')}</ul>
    <div class="row">${btn('newPlan', t('newPlan'), 'ghost')}${btn('paste', t('pastePlan'), 'ghost')}</div>`;
};

V.template = id => {
  const x = TEMPLATES.find(p => p.id === id);
  if (!x) return missing();
  return `${h1(x[S.lang])}<p class="lead">${x.info[S.lang]}</p>
    ${x.days.map((d, di) => `<section class="panel"><h2>${d[S.lang]}</h2><ul class="plain">${d.exs.map((e, i) => { const g = target(e); return `<li>${how(e, `${di}-${i}`, `<b>${esc(exName(e))}</b><small>${g.sets} × ${g.reps}</small>`)}</li>`; }).join('')}</ul></section>`).join('')}
    ${btn('use', t('usePlan'), 'primary', id)}`;
};

V.plan = id => {
  const p = S.plans.find(x => x.id === id);
  if (!p) return missing();
  const exOptions = `<option value="">${t('addEx')}</option>` + MUSCLES.map(m => `<optgroup label="${esc(muscle(m))}">${options([...Object.keys(EX).filter(e => EX[e].m === m).map(e => [e, exName(e)]), ...S.custom.filter(c => c.m === m).map(c => [c.id, c.name])])}</optgroup>`).join('') + `<option value="+own">${t('ownEx')}</option>`;
  return `<h1 tabindex="-1" class="sr">${esc(p.name)}</h1>
    <label class="field">${t('planName')}<input id="pn" data-p="name" value="${esc(p.name)}" maxlength="80"></label>
    ${p.id === S.active ? '' : btn('activate', t('makeActive'), 'primary', id)}
    ${p.days.map((d, di) => `<section class="panel">
      <label class="field">${t('dayName')}<input id="dn${di}" data-p="day:${di}" value="${esc(d.name)}" maxlength="80"></label>
      ${d.items.length ? '' : `<p class="muted">${t('emptyDay')}</p>`}
      ${d.items.map((it, i) => `<div class="edit"><div class="head"><b>${esc(exName(it.ex))}</b>
        ${i ? iconBtn('moveUp', 'up', `${t('up')}: ${exName(it.ex)}`, `${di}:${i}`) : ''}${i < d.items.length - 1 ? iconBtn('moveDown', 'down', `${t('down')}: ${exName(it.ex)}`, `${di}:${i}`) : ''}${iconBtn('delItem', 'x', `${t('remove')}: ${exName(it.ex)}`, `${di}:${i}`)}</div>
        ${how(it.ex, `${di}-${i}`)}
        <div class="three">
        <label>${t('sets')}<input id="s${di}-${i}" inputmode="numeric" data-p="sets:${di}:${i}" value="${it.sets}"></label>
        <label>${t('reps')}<input id="r${di}-${i}" data-p="reps:${di}:${i}" value="${esc(it.reps)}" maxlength="20"></label>
        <label>${t('rest')}<input id="p${di}-${i}" inputmode="numeric" data-p="rest:${di}:${i}" value="${it.rest}"></label></div></div>`).join('')}
      <select id="add${di}" data-add="${di}" aria-label="${t('addEx')}">${exOptions}</select>
      <div class="row">${d.items.length ? btn('start', t('startDay'), 'primary', `${id}:${di}`) : ''}${p.days.length > 1 ? btn('delDay', t('delDay'), 'ghost', di) : ''}</div></section>`).join('')}
    ${btn('addDay', t('addDay'), 'wide')}
    <div class="row">${btn('share', t('sharePlan'), 'ghost', id)}${btn('delPlan', t('delPlan'), 'ghost danger', id)}</div>`;
};

const setInputs = (s, path, n) => `
  <input id="k-${path}" class="num" inputmode="decimal" data-s="kg:${path}" value="${s.kg ? nf(s.kg) : ''}" placeholder="0" aria-label="${t('set')} ${n}, kg">
  <input id="r-${path}" class="num" inputmode="numeric" data-s="reps:${path}" value="${s.reps}" aria-label="${t('set')} ${n}, ${t('reps')}">`;
const setHead = `<div class="set th" aria-hidden="true"><span></span>`;

V.workout = () => {
  const c = S.cur;
  if (!c) return missing();
  return `${h1(esc(c.name))}
    ${c.items.map((it, i) => {
      const past = history(S.log, it.ex).at(-1);
      return `<section class="panel${it.sets.every(s => s.done) ? ' complete' : ''}"><h2>${esc(exName(it.ex))}</h2>
        <p class="muted">${it.sets.length} × ${esc(it.target)}. ${past ? `${t('last')}: <b>${setText(past.best)}</b>` : t('firstTime')}</p>
        ${how(it.ex, i)}
        ${setHead}<span>${t('kg')}</span><span>${t('reps')}</span><span></span></div>
        ${it.sets.map((s, j) => `<div class="set${s.done ? ' done' : ''}"><span>${j + 1}</span>${setInputs(s, `${i}-${j}`, j + 1)}
          <button type="button" id="c-${i}-${j}" class="tick" data-a="tick" data-arg="${i}-${j}" aria-pressed="${s.done}" aria-label="${t('set')} ${j + 1}: ${t('done')}">${icon('check')}</button></div>`).join('')}
        ${btn('addSet', t('addSet'), 'link', i)}</section>`;
    }).join('')}
    ${btn('finish', t('finish'), 'primary')}${btn('cancel', t('cancelWorkout'), 'link danger')}`;
};

V.done = id => {
  const w = S.log.find(x => x.id === id && x.type === 'gym');
  if (!w) return missing();
  const rows = summary(S.log, w), ups = rows.filter(r => r.status === 'up').length;
  return `<section class="hero finish">${rows.some(r => r.record) ? `<div class="confetti" aria-hidden="true">${'<i></i>'.repeat(18)}</div>` : ''}
      ${ups ? `<strong>${ups}</strong>` : ''}${h1(!ups ? t('summaryNone') : ups === 1 ? t('summaryOne').slice(2) : t('summaryMany'))}<p>${esc(w.name)}, ${df(w.at)}</p></section>
    <h2>${t('summarySub')}</h2>
    <ul class="results">${rows.map(r => `<li class="${r.status}"><div><b>${esc(exName(r.ex))}</b>${r.record ? `<em>${t('record')}</em>` : ''}
      <p>${r.prev ? `${setText(r.prev)} → ` : ''}<b>${setText(r.now)}</b></p></div>
      <span>${r.status === 'up' ? delta(r.now, r.prev) : t({ same: 'same', first: 'first', down: 'lighter' }[r.status])}</span></li>`).join('')}</ul>
    <a class="btn primary" href="#plans">${t('toPlans')}</a>`;
};

V.cardio = id => {
  const w = id && S.log.find(x => x.id === id && x.type === 'cardio');
  if (id && !w) return missing();
  return `${h1(t(id ? 'editCardio' : 'addCardio'))}
    <form id="cardioForm" data-id="${esc(id ?? '')}" novalidate>
      <label class="field">${t('kind')}<select id="ck" name="kind">${options(CARDIO.map(k => [k, t(k)]), w?.kind)}</select></label>
      <label class="field">${t('minutes')}<input id="cm" name="min" inputmode="decimal" value="${w ? nf(w.min) : ''}" required></label>
      <label class="field">${t('km')}<input id="cd" name="km" inputmode="decimal" value="${w?.km != null ? nf(w.km) : ''}"></label>
      <label class="field">${t('date')}<input id="ca" name="date" type="date" value="${isoDay(w?.at ?? Date.now())}" max="${isoDay(Date.now())}"></label>
      <label class="field">${t('note')}<textarea id="cn" name="note" rows="2" maxlength="500">${esc(w?.note)}</textarea></label>
      <p class="error" id="err" role="alert"></p>
      <button class="primary" id="csave">${t('save')}</button></form>
    ${id ? btn('delEntry', t('del'), 'link danger', id) : ''}`;
};

V.entry = id => {
  const w = S.log.find(x => x.id === id && x.type === 'gym');
  if (!w) return missing();
  return `${h1(esc(w.name))}
    <label class="field">${t('date')}<input id="ed" type="date" data-date="${esc(id)}" value="${isoDay(w.at)}" max="${isoDay(Date.now())}"></label>
    ${w.items.map((it, i) => `<section class="panel"><h2>${esc(exName(it.ex))}</h2>${setHead}<span>${t('kg')}</span><span>${t('reps')}</span></div>
      ${it.sets.map((s, j) => `<div class="set"><span>${j + 1}</span>${setInputs(s, `${i}-${j}`, j + 1)}</div>`).join('')}</section>`).join('')}
    <a class="btn primary" href="#done-${esc(id)}">${t('summarySub')}</a>${btn('delEntry', t('del'), 'link danger', id)}`;
};

V.progress = () => {
  const log = [...S.log].sort((a, b) => b.at - a.at);
  const exs = [...new Set(log.filter(w => w.type === 'gym').flatMap(w => w.items.map(i => i.ex)))].filter(e => history(S.log, e).length);
  if (!exs.includes(chartEx)) chartEx = exs[0] ?? null;
  const pts = chartEx ? history(S.log, chartEx) : [], best = pts.map(p => p.best).sort(cmp).at(-1);
  const w0 = weekStart(Date.now());
  const weeks = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(w0), a = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 7 * (5 - i)).getTime();
    return { a, min: S.log.filter(w => w.type === 'cardio' && weekStart(w.at) === a).reduce((s, w) => s + w.min, 0) };
  });
  const max = Math.max(...weeks.map(w => w.min));
  return `${h1(t('progress'))}
    <section class="panel"><h2>${t('strength')}</h2>${pts.length ? `
      <select id="cx" data-chart aria-label="${t('strength')}">${options(exs.map(e => [e, exName(e)]), chartEx)}</select>
      <div class="big"><strong>${setText(best)}</strong><span>${t('best')}</span></div>
      <svg id="chart" role="img" aria-label="${esc(exName(chartEx))}: ${esc(pts.map(p => `${df(p.at)} ${setText(p.best)}`).join(', '))}"></svg><p id="read" class="muted"></p>` : `<p class="muted">${t('noStrength')}</p>`}</section>
    <section class="panel"><h2>${t('cardioWeeks')}</h2>${max ? `<div class="bars">${weeks.map(w => `<div><span>${w.min ? nf(w.min) : ''}</span><i style="height:${w.min / max * 100}px"></i><small>${df(w.a, { day: 'numeric', month: 'numeric' })}</small></div>`).join('')}</div>` : `<p class="muted">${t('noCardio')}</p>`}</section>
    <h2>${t('history')}</h2>${log.length ? `<ul class="list">${log.map(w => `<li><a class="item" href="#${w.type === 'gym' ? 'entry' : 'cardio'}-${esc(w.id)}"><span><b>${esc(w.type === 'gym' ? w.name : t(w.kind) ?? w.kind)}</b>
      <small>${df(w.at)}${w.type === 'gym' ? `, ${w.items.length} ${t('exCount')}` : `, ${nf(w.min)} ${t('min')}${w.km != null ? `, ${nf(w.km)} km` : ''}${w.note ? `. ${esc(w.note)}` : ''}`}</small></span>${icon('next')}</a></li>`).join('')}</ul>` : `<p class="muted">${t('noHistory')}</p>`}`;
};

V.recipes = () => `${h1(t('recipes'))}
  <div class="chips">${['all', ...GROUPS].map(g => `<button type="button" id="g-${g}" data-a="group" data-arg="${g}" aria-pressed="${g === group}">${esc(t(g))}</button>`).join('')}</div>
  <ul class="cards" data-key="${group}">${RECIPES.filter(r => group === 'all' || r.group === group).map(r => { const n = nutrition(r); return `<li><a class="recipe g-${r.group}" href="#recipe-${r.id}">
    <span class="plate"><strong>${n[1]} g</strong><small>${t('protein')}</small></span>
    <span class="txt"><b>${esc(r.name[S.lang])}</b><small>${r.min} ${t('min')}, ${n[0]} kcal</small>${r.mx ? `<em>${t('original')}</em>` : ''}</span></a></li>`; }).join('')}</ul>`;

const FRAC = { 0.5: '½', 1.5: '1½' };
const amount = ([id, n]) => `${FRAC[n] ?? nf(n)} ${{ g: 'g', ml: 'ml', st: '', el: S.lang === 'de' ? 'EL' : 'cda', tl: S.lang === 'de' ? 'TL' : 'cdta' }[ING[id].unit]}`.trim();
V.recipe = id => {
  const r = RECIPES.find(x => x.id === id);
  if (!r) return missing();
  const n = nutrition(r), ok = S.cook[id] ?? [], full = ok.length === r.steps.length;
  const tips = r.ings.filter(([i]) => TIPS[i]), src = SOURCES[id];
  return `<section class="cover g-${r.group}">${h1(esc(r.name[S.lang]))}<p>${r.min} ${t('min')}${r.mx ? `, ${t('original')}` : ''}</p></section>
    <h2>${t('perPortion')}</h2>
    <dl class="nut">${[['kcal', n[0]], [t('protein'), n[1] + ' g'], [t('carbs'), n[2] + ' g'], [t('fat'), n[3] + ' g']].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <p class="muted">${t('approx')}</p>
    <h2>${t('ingredients')}</h2><ul class="plain panel">${r.ings.map(i => `<li><span>${esc(ING[i[0]][S.lang])}</span><b>${amount(i)}</b></li>`).join('')}${r.group === 'sweet' ? '' : `<li><span>${t('saltPepper')}</span><small>${t('taste')}</small></li>`}</ul>
    ${tips.map(([i]) => `<p class="tip"><b>${t('tip')}:</b> ${esc(TIPS[i][S.lang])}</p>`).join('')}
    <h2>${t('steps')}</h2><div class="meter"><i style="--p:${ok.length / r.steps.length}"></i></div><p class="muted">${ok.length} / ${r.steps.length} ${t('stepOf')}</p>
    <ol class="steps">${r.steps.map((s, i) => `<li><label class="${ok.includes(i) ? 'ok' : ''}"><input type="checkbox" id="st${i}" data-step="${id}:${i}"${ok.includes(i) ? ' checked' : ''}><i>${icon('check')}</i><span>${esc(s[S.lang])}</span></label></li>`).join('')}</ol>
    ${full ? `<p class="enjoy" role="status">${t('enjoy')}</p>` : ''}${ok.length ? btn('again', t('again'), 'link', id) : ''}
    ${src ? `<p class="source muted">${t('similar')}: <a href="${src.url}" target="_blank" rel="noopener noreferrer">${new URL(src.url).hostname.replace('www.', '')}</a><br>${nf(src.stars)} ${t('ofFive')} (${src.votes} ${t('ratings')}, 12/2026)</p>` : ''}`;
};

V.options = () => `${h1(t('options'))}
  <label class="field">${t('language')}<select id="ol" data-o="lang">${options([['de', 'Deutsch'], ['es', 'Español (México)']], S.lang)}</select></label>
  <label class="field">${t('goal')}<select id="og" data-o="goal">${options(Array.from({ length: 14 }, (_, i) => [String(i + 1), String(i + 1)]), String(S.goal))}</select><small>${t('goalSub')}</small></label>
  <section class="panel"><h2>${t('backup')}</h2>${PREVIEW ? `<p>${t('preview')}</p>` : `<p>${t('backupSub')}</p>${btn('backup', t('backupSave'), 'primary')}
  <label class="wide file">${t('backupLoad')}<input type="file" id="of" accept=".json,application/json"></label>`}</section>`;

// --- Diagramm: eine Linie, Ablesen per Berührung oder Maus ---
function drawChart() {
  const svg = $('chart');
  if (!svg) return;
  const pts = history(S.log, chartEx), W = svg.clientWidth, H = 190, L = 40, R = 14, B = 26, Tp = 14;
  const byKg = pts.some(p => p.best.kg), val = p => byKg ? p.best.kg : p.best.reps;
  let lo = Math.min(...pts.map(val)), hi = Math.max(...pts.map(val));
  if (lo === hi) { lo = Math.max(0, lo - 5); hi += 5; }
  const t0 = pts[0].at, span = pts.at(-1).at - t0;
  const x = p => span ? L + (p.at - t0) / span * (W - L - R) : (L + W - R) / 2;
  const y = v => Tp + (hi - v) / (hi - lo) * (H - Tp - B);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = [lo, (lo + hi) / 2, hi].map(v => `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v.toLocaleString(loc(), { maximumFractionDigits: 1 })}</text>`).join('')
    + `<polyline pathLength="1" points="${pts.map(p => `${x(p)},${y(val(p))}`).join(' ')}"/>` + pts.map(p => `<circle cx="${x(p)}" cy="${y(val(p))}" r="4.5"/>`).join('')
    + (span ? `<text x="${L}" y="${H - 6}">${df(t0, { day: 'numeric', month: 'short' })}</text><text x="${W - R}" y="${H - 6}" text-anchor="end">${df(pts.at(-1).at, { day: 'numeric', month: 'short' })}</text>` : '');
  const show = p => {
    $('read').textContent = `${df(p.at)}: ${setText(p.best)}`;
    svg.querySelectorAll('circle').forEach((c, i) => c.classList.toggle('sel', pts[i] === p));
  };
  svg.onpointermove = svg.onpointerdown = e => {
    const px = e.clientX - svg.getBoundingClientRect().left;
    show(pts.reduce((a, b) => Math.abs(x(b) - px) < Math.abs(x(a) - px) ? b : a));
  };
  show(pts.at(-1));
}

// --- Navigation und Zeichnen ---
const TAB = { progress: 'progress', entry: 'progress', recipes: 'recipes', recipe: 'recipes' };
const PARENT = { entry: 'progress', recipe: 'recipes' };
const route = () => { const h = location.hash.slice(1), i = h.indexOf('-'), v = i < 0 ? h : h.slice(0, i); return V[v] ? [v, i < 0 ? undefined : h.slice(i + 1)] : ['plans']; };
// Gleicht den sichtbaren Baum an den neuen an: Unverändertes bleibt stehen, so laufen CSS-Übergänge weich
function morph(a, b) {
  for (const { name, value } of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  for (const { name } of [...a.attributes]) if (!b.hasAttribute(name) && name !== 'open') a.removeAttribute(name);
  const old = [...a.childNodes], neu = [...b.childNodes];
  old.slice(neu.length).forEach(n => n.remove());
  neu.forEach((y, i) => {
    const x = old[i];
    if (!x) a.append(y);
    else if (x.nodeName !== y.nodeName || x.dataset?.key !== y.dataset?.key) x.replaceWith(y);
    else if (x.nodeType !== 1) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; }
    else morph(x, y);
  });
  // Ungespeicherte Eingaben im Cardio-Formular bleiben stehen, alles andere zeigt den gespeicherten Stand
  if (/^(INPUT|SELECT)$/.test(a.nodeName) && a.type !== 'file' && !a.closest('#cardioForm')) { if (a.type === 'checkbox') a.checked = b.checked; else if (a.value !== b.value) a.value = b.value; }
}
function paint(el, html) {
  const next = el.cloneNode(false);
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  next.append(tpl.content);
  morph(el, next);
}
// enter: 'fwd', 'rev' oder 'tab' beim Seitenwechsel, sonst wird die Seite nur angeglichen
function render(enter) {
  const [v, arg] = route(), focus = document.activeElement?.id, tabs = ['plans', 'progress', 'recipes'], tab = TAB[v] ?? 'plans';
  document.documentElement.lang = S.lang === 'de' ? 'de' : 'es-MX';
  paint($('top'), `${tabs.includes(v) ? '<span class="logo">Dale</span>' : `<a class="icon" href="#${arg && v === 'cardio' ? 'progress' : PARENT[v] ?? 'plans'}" aria-label="${t('back')}">${icon('back')}</a>`}
    <span><button type="button" id="lang" data-a="lang" lang="${S.lang === 'de' ? 'es' : 'de'}">${S.lang === 'de' ? 'Español' : 'Deutsch'}</button><a class="icon" href="#options" aria-label="${t('options')}">${icon('options')}</a></span>`);
  paint($('nav'), `<div style="--i:${tabs.indexOf(tab)}"><i></i>${tabs.map(n => `<a href="#${n}"${tab === n ? ' aria-current="page"' : ''}>${icon(n)}<span>${t(n)}</span></a>`).join('')}</div>`);
  const view = $('view');
  view.className = '';
  if (enter) {
    view.innerHTML = V[v](arg);
    void view.offsetWidth; // startet die Einblendung auch bei zwei gleichen Wechseln neu
    view.className = enter;
  } else paint(view, V[v](arg));
  if (focus && document.activeElement?.id !== focus) $(focus)?.focus({ preventScroll: true });
  drawChart();
  tickRest();
  wake(v === 'workout' || v === 'recipe');
}
const go = h => { if (location.hash === '#' + h) render(); else location.hash = h; };
const isTab = v => v === 'plans' || v === 'progress' || v === 'recipes';
const scrolls = {};
let shown = route();
window.history.scrollRestoration = 'manual';
addEventListener('hashchange', () => {
  const [v, id] = route(), [from] = shown;
  scrolls[shown.join('-')] = scrollY;
  shown = [v, id];
  // Fertig gekochtes Rezept beginnt beim nächsten Öffnen von vorn
  if (v === 'recipe' && S.cook[id]?.length === RECIPES.find(r => r.id === id)?.steps.length) { delete S.cook[id]; save(); }
  const back = isTab(v) && !isTab(from);
  render(back ? 'rev' : isTab(v) ? 'tab' : 'fwd');
  document.querySelector('h1')?.focus({ preventScroll: true });
  // Zurück in der Liste geht es an derselben Stelle weiter
  scrollTo(0, back && from !== 'done' ? scrolls[shown.join('-')] ?? 0 : 0);
});
// iOS zeigt :active nur, wenn es einen Touch-Listener gibt
document.addEventListener('touchstart', () => {}, { passive: true });

let lock = null;
async function wake(on) {
  try {
    if (on && (!lock || lock.released)) lock = await navigator.wakeLock?.request('screen');
    else if (!on) { await lock?.release(); lock = null; }
  } catch { /* Komfortfunktion, darf fehlen */ }
}
// Am nächsten Morgen beginnt das Wasser wieder bei 0, auch wenn die App offen blieb
document.addEventListener('visibilitychange', () => { if (!document.hidden && route()[0] === 'plans') render(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(['workout', 'recipe'].includes(route()[0])); });

// --- Pausentimer: rechnet mit der Uhrzeit, stimmt daher auch nach dem Entsperren ---
let audio, rang = 0, restTotal = 0;
function tickRest() {
  const end = S.cur?.restEnd ?? 0, left = Math.ceil((end - Date.now()) / 1000), box = $('rest');
  box.hidden = !end || left < -5;
  if (box.hidden) return;
  if (!box.firstChild || box.dataset.lang !== S.lang) { box.innerHTML = `<i></i><span></span><b></b>${btn('skipRest', t('skip'), 'link')}`; box.dataset.lang = S.lang; }
  restTotal = Math.max(restTotal, left);
  box.children[0].style.transform = `scaleX(${Math.max(0, left - 1) / restTotal})`;
  box.children[1].textContent = left > 0 ? t('restLabel') : t('restOver');
  box.children[2].textContent = left > 0 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : '';
  if (left <= 0 && rang !== end) {
    rang = end;
    navigator.vibrate?.([200, 100, 200]);
    if (audio) { const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = 880; g.gain.value = 0.15; o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + 0.35); }
  }
}
setInterval(tickRest, 500);

// --- Aktionen ---
const curPlan = () => S.plans.find(p => p.id === route()[1]);
const addPlan = p => { S.plans.push(p); S.active = p.id; save(); toast(t('planAdded')); go('plan-' + p.id); };
const copyText = async text => {
  try { await navigator.clipboard.writeText(text); toast(t('copied')); }
  catch { await ask(`<label class="field">${t('copyThis')}<textarea id="d-copy" rows="6" readonly>${esc(text)}</textarea></label>`, t('ok')); }
};
const A = {
  lang() { S.lang = S.lang === 'de' ? 'es' : 'de'; save(); render(); },
  group(g) { group = g; render(); },
  water(ml) { S.water = addWater(S.water, isoDay(Date.now()), +ml); save(); render(); },
  use(id) {
    const x = TEMPLATES.find(p => p.id === id);
    addPlan({ id: uid(), name: x[S.lang], days: x.days.map(d => ({ name: d[S.lang], items: d.exs.map(ex => ({ ex, ...target(ex) })) })) });
  },
  newPlan() { addPlan({ id: uid(), name: t('myPlan'), days: [{ name: `${t('day')} 1`, items: [] }] }); },
  async paste() {
    const f = await ask(`<label class="field">${t('pasteHint')}<textarea id="d-paste" name="x" rows="6"></textarea></label>`, t('pastePlan'));
    if (!f) return;
    try {
      const { plan, custom } = decodePlan(f.get('x'));
      S.custom.push(...custom.filter(c => !EX[c.id] && !S.custom.some(o => o.id === c.id)));
      addPlan({ ...plan, id: uid() });
    } catch { toast(t('pasteBad')); }
  },
  async share(id) {
    const text = `${t('shareText')}\n\n${encodePlan(S.plans.find(p => p.id === id), S.custom)}`;
    if (navigator.share && !PREVIEW) { try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    await copyText(text);
  },
  activate(id) { S.active = id; save(); render(); },
  async delPlan(id) {
    if (!await confirmAsk(t('delPlanQ'), t('del'))) return;
    S.plans = S.plans.filter(p => p.id !== id);
    if (S.active === id) S.active = S.plans[0]?.id ?? null;
    save(); go('plans');
  },
  addDay() { const p = curPlan(); p.days.push({ name: `${t('day')} ${p.days.length + 1}`, items: [] }); save(); render(); },
  async delDay(i) { const p = curPlan(); if (await confirmAsk(t('delDayQ'), t('del'))) { p.days.splice(+i, 1); save(); render(); } },
  moveUp(a) { const [d, i] = a.split(':').map(Number), l = curPlan().days[d].items; [l[i - 1], l[i]] = [l[i], l[i - 1]]; save(); render(); },
  moveDown(a) { const [d, i] = a.split(':').map(Number); A.moveUp(`${d}:${i + 1}`); },
  delItem(a) { const [d, i] = a.split(':').map(Number); curPlan().days[d].items.splice(i, 1); save(); render(); },
  start(a) {
    if (S.cur) return go('workout');
    const [id, i] = a.split(':'), p = S.plans.find(x => x.id === id), d = p.days[+i];
    S.cur = { id: uid(), at: Date.now(), type: 'gym', plan: id, day: +i, name: d.name, restEnd: 0, items: d.items.map(it => {
      const old = S.log.filter(w => w.type === 'gym').sort((x, y) => y.at - x.at).flatMap(w => w.items).find(x => x.ex === it.ex && x.sets.length)?.sets;
      return { ex: it.ex, target: it.reps, rest: it.rest, sets: Array.from({ length: it.sets }, (_, j) => {
        const s = old?.[j] ?? old?.at(-1);
        return { kg: s?.kg ?? 0, reps: s?.reps ?? (parseInt(it.reps) || 8), done: false };
      }) };
    }) };
    save(); go('workout');
  },
  tick(a) {
    const [i, j] = a.split('-').map(Number), it = S.cur.items[i], s = it.sets[j];
    s.done = !s.done && s.reps > 0;
    try { audio ??= new AudioContext(); audio.resume(); } catch { /* ohne Ton weiter */ }
    if (s.done) navigator.vibrate?.(12);
    restTotal = 0;
    S.cur.restEnd = s.done && it.rest ? Date.now() + it.rest * 1000 : 0;
    save(); render();
  },
  skipRest() { S.cur.restEnd = 0; save(); tickRest(); },
  addSet(i) { const l = S.cur.items[+i].sets; l.push({ ...(l.at(-1) ?? { kg: 0, reps: 8 }), done: false }); save(); render(); },
  async finish() {
    const c = S.cur, open = c.items.flatMap(i => i.sets).filter(s => !s.done).length;
    const items = c.items.map(i => ({ ex: i.ex, sets: i.sets.filter(s => s.done) })).filter(i => i.sets.length);
    if (!items.length) return toast(t('nothingDone'));
    if (open && !await confirmAsk(`${t('finishQ')} ${open}`, t('finish'))) return;
    S.log.push({ id: c.id, at: c.at, type: 'gym', plan: c.plan, day: c.day, name: c.name, items });
    S.cur = null; save(); navigator.storage?.persist?.(); go('done-' + c.id);
  },
  async cancel() { if (await confirmAsk(t('cancelQ'), t('cancelWorkout'))) { S.cur = null; save(); go('plans'); } },
  async delEntry(id) { if (await confirmAsk(t('delQ'), t('del'))) { S.log = S.log.filter(w => w.id !== id); save(); go('progress'); } },
  again(id) { delete S.cook[id]; save(); render(); },
  async backup() {
    const now = Date.now(), file = new File([JSON.stringify({ ...S, backupAt: now })], `dale-backup-${isoDay(now)}.json`, { type: 'application/json' });
    if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch { return; } }
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
    S.backupAt = now; save(); toast(t('saved'));
  },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a](b.dataset.arg); });

// Zahlen sofort speichern; Ungültiges wird markiert und beim Verlassen zurückgesetzt
const readSet = el => {
  const [f, path] = el.dataset.s.split(':'), [i, j] = path.split('-').map(Number);
  const [v, id] = route(), w = v === 'workout' ? S.cur : S.log.find(x => x.id === id);
  return { f, s: w.items[i].sets[j] };
};
document.addEventListener('input', e => {
  const el = e.target;
  if (!el.dataset.s) return;
  const { f, s } = readSet(el), n = f === 'kg' && !el.value.trim() ? 0 : parseNum(el.value), ok = n !== null && (f === 'kg' || Number.isInteger(n) && n > 0);
  el.setAttribute('aria-invalid', !ok);
  if (ok) { s[f] = n; save(); }
});
const fromDate = v => { const [y, m, d] = v.split('-').map(Number), at = new Date(y, m - 1, d, 12).getTime(); return isoDay(Date.now()) === v ? Date.now() : at <= Date.now() ? at : null; };
document.addEventListener('change', async e => {
  const el = e.target, d = el.dataset;
  if (d.s) { const { f, s } = readSet(el); el.value = f === 'kg' && !s.kg ? '' : nf(s[f]); el.removeAttribute('aria-invalid'); }
  else if (d.p) {
    const p = curPlan(), [f, di, i] = d.p.split(':'), v = el.value.trim(), it = i && p.days[+di].items[+i];
    if (f === 'name') p.name = v || p.name;
    else if (f === 'day') p.days[+di].name = v || p.days[+di].name;
    else if (f === 'reps') it.reps = v || it.reps;
    else { const n = parseNum(v); if (Number.isInteger(n) && (f === 'sets' ? n >= 1 && n <= 20 : n <= 900)) it[f] = n; }
    // Nur den Wert angleichen, damit ein gleichzeitiger Tipp auf einen Knopf nicht verloren geht
    el.value = f === 'name' ? p.name : f === 'day' ? p.days[+di].name : it[f];
    save();
  } else if (d.add) {
    const items = curPlan().days[+d.add].items;
    let ex = el.value;
    if (ex === '+own') {
      const f = await ask(`<label class="field">${t('exName')}<input id="d-name" name="name" maxlength="80" required></label><label class="field">${t('muscle')}<select id="d-m" name="m">${options(MUSCLES.map(m => [m, muscle(m)]))}</select></label>`, t('save'));
      const name = f?.get('name').trim();
      ex = name ? 'c' + uid() : '';
      if (ex) S.custom.push({ id: ex, name, m: f.get('m') });
    }
    if (ex) items.push({ ex, ...target(ex) });
    save(); render();
  } else if (d.step) {
    const [id, i] = d.step.split(':'), l = (S.cook[id] ?? []).filter(n => n !== +i);
    S.cook[id] = el.checked ? [...l, +i] : l; save(); render();
  } else if ('chart' in d) { chartEx = el.value; render(); }
  else if (d.o) { S[d.o] = d.o === 'goal' ? +el.value : el.value; save(); render(); }
  else if (d.date) { const at = el.value && fromDate(el.value), w = S.log.find(x => x.id === d.date); if (at) { w.at = at; save(); toast(t('saved')); } else { el.value = isoDay(w.at); toast(t('badDate')); } }
  else if (el.id === 'of' && el.files[0]) {
    let next;
    try { next = cleanState(JSON.parse(await el.files[0].text())); } catch { toast(t('backupBad')); }
    el.value = '';
    if (next && await confirmAsk(t('backupQ'), t('backupLoad'))) { S = next; save(); render(); toast(t('backupOk')); }
  }
});
document.addEventListener('submit', e => {
  if (e.target.id !== 'cardioForm') return;
  e.preventDefault();
  const f = new FormData(e.target), id = e.target.dataset.id, min = parseNum(f.get('min')), kmRaw = f.get('km').trim(), km = kmRaw ? parseNum(kmRaw) : null;
  const old = S.log.find(w => w.id === id), at = f.get('date') && (old && isoDay(old.at) === f.get('date') ? old.at : fromDate(f.get('date')));
  const err = !min ? ['needMin', 'cm'] : kmRaw && km === null ? ['badKm', 'cd'] : !at ? ['badDate', 'ca'] : null;
  if (err) { $('err').textContent = t(err[0]); $(err[1]).focus(); return; }
  const w = { id: id || uid(), at, type: 'cardio', kind: f.get('kind'), min, km, note: f.get('note').trim() };
  S.log = [...S.log.filter(x => x.id !== w.id), w];
  save(); toast(t('saved')); go(id ? 'progress' : 'plans');
});
addEventListener('storage', e => { if (e.key === KEY) { S = load(); render(); } });
let width = innerWidth;
addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; drawChart(); } });

S = load();
render('tab');
if (bootMsg) toast(t(bootMsg), true);
if (!PREVIEW && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { /* läuft dann nur online */ });
