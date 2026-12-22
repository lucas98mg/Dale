export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

export const parseNum = s => {
  const t = String(s ?? '').trim().replace(',', '.');
  return /^\d{1,5}(\.\d{1,3})?$/.test(t) ? +t : null;
};

export const cmp = (a, b) => a.kg - b.kg || a.reps - b.reps;
export const bestSet = sets => sets.filter(s => s.done && s.reps > 0).sort(cmp).at(-1) ?? null;

// Chronologisch: [{at, best}] für eine Übung, nur Trainings mit abgehakten Sätzen
export const history = (log, ex) => log
  .filter(w => w.type === 'gym')
  .map(w => ({ at: w.at, best: bestSet(w.items.filter(i => i.ex === ex).flatMap(i => i.sets)) }))
  .filter(h => h.best)
  .sort((a, b) => a.at - b.at);

export function summary(log, workout) {
  return [...new Set(workout.items.map(i => i.ex))].flatMap(ex => {
    const now = bestSet(workout.items.filter(i => i.ex === ex).flatMap(i => i.sets));
    if (!now) return [];
    const past = history(log.filter(w => w.id !== workout.id && w.at < workout.at), ex).map(h => h.best);
    const prev = past.at(-1) ?? null;
    const d = prev && Math.sign(cmp(now, prev));
    return [{
      ex, now, prev,
      status: !prev ? 'first' : d > 0 ? 'up' : d < 0 ? 'down' : 'same',
      record: past.length > 0 && past.every(p => cmp(now, p) > 0),
    }];
  });
}

export function nextDay(plan, log) {
  const last = log.filter(w => w.type === 'gym' && w.plan === plan.id).sort((a, b) => a.at - b.at).at(-1);
  return last ? (last.day + 1) % plan.days.length : 0;
}

export function weekStart(ms) {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7).getTime();
}
export const weekCount = (log, now) => log.filter(w => w.at >= weekStart(now) && w.at <= now).length;

// --- Prüfung fremder Daten (Backup, eingefügter Plan): nur bekannte Felder werden übernommen ---
const bad = () => { throw new Error('invalid'); };
const str = (v, max = 200) => typeof v === 'string' ? v.slice(0, max) : bad();
const num = (v, min, max) => typeof v === 'number' && v >= min && v <= max ? v : bad();
const int = (v, min, max) => Number.isInteger(v) ? num(v, min, max) : bad();
const arr = (v, f) => Array.isArray(v) && v.length <= 20000 ? v.map(f) : bad();
const opt = (v, f) => v == null ? null : f(v);

const cleanEx = e => ({ id: str(e.id, 60), name: str(e.name, 80), m: str(e.m, 20) });
const cleanSet = s => ({ kg: num(s.kg, 0, 99999), reps: int(s.reps, 0, 99999), done: s.done === true });
const cleanItems = v => arr(v, i => ({ ex: str(i.ex, 60), sets: arr(i.sets, cleanSet) }));
export const cleanPlan = p => ({
  id: str(p.id, 60), name: str(p.name, 80),
  days: p.days?.length ? arr(p.days, d => ({
    name: str(d.name, 80),
    items: arr(d.items, i => ({ ex: str(i.ex, 60), sets: int(i.sets, 1, 20), reps: str(i.reps, 20), rest: int(i.rest, 0, 900) })),
  })) : bad(),
});
const cleanEntry = w => {
  const base = { id: str(w.id, 60), at: num(w.at, 0, 8.64e15) };
  if (w.type === 'gym') return { ...base, type: 'gym', plan: str(w.plan, 60), day: int(w.day, 0, 1000), name: str(w.name), items: cleanItems(w.items) };
  if (w.type === 'cardio') return { ...base, type: 'cardio', kind: str(w.kind, 20), min: num(w.min, 0, 99999), km: opt(w.km, v => num(v, 0, 99999)), note: str(w.note, 500) };
  bad();
};
// Wasser zählt nur für den laufenden Tag, am nächsten Tag beginnt es bei 0
export const WATER_GOAL = 2000;
export const waterOn = (w, day) => w.day === day ? w.ml : 0;
export const addWater = (w, day, ml) => ({ day, ml: Math.min(20000, Math.max(0, waterOn(w, day) + ml)) });

export const emptyState = (lang, now) => ({ v: 1, lang, goal: 3, plans: [], active: null, custom: [], log: [], cur: null, cook: {}, water: { day: '', ml: 0 }, backupAt: now });
export function cleanState(s) {
  if (!s || s.v !== 1) bad();
  const plans = arr(s.plans, cleanPlan);
  return {
    v: 1, lang: s.lang === 'es' ? 'es' : 'de', goal: int(s.goal, 1, 14), plans,
    active: plans.some(p => p.id === s.active) ? s.active : plans[0]?.id ?? null,
    custom: arr(s.custom, cleanEx), log: arr(s.log, cleanEntry),
    cur: opt(s.cur, c => ({
      id: str(c.id, 60), at: num(c.at, 0, 8.64e15), type: 'gym', plan: str(c.plan, 60), day: int(c.day, 0, 1000), name: str(c.name),
      restEnd: num(c.restEnd ?? 0, 0, 8.64e15),
      items: arr(c.items, i => ({ ex: str(i.ex, 60), target: str(i.target, 20), rest: int(i.rest, 0, 900), sets: arr(i.sets, cleanSet) })),
    })),
    cook: Object.fromEntries(Object.entries(s.cook ?? {}).map(([k, v]) => [k, arr(v, n => int(n, 0, 50))])),
    water: s.water ? { day: str(s.water.day, 10), ml: int(s.water.ml, 0, 20000) } : { day: '', ml: 0 },
    backupAt: num(s.backupAt, 0, 8.64e15),
  };
}

const MARK = 'PLAN1:';
export const encodePlan = (plan, custom) =>
  MARK + JSON.stringify({ plan, custom: custom.filter(c => plan.days.some(d => d.items.some(i => i.ex === c.id))) });
export function decodePlan(text) {
  const at = text.indexOf(MARK);
  if (at < 0) bad();
  const o = JSON.parse(text.slice(at + MARK.length).trim());
  return { plan: cleanPlan(o.plan), custom: arr(o.custom, cleanEx) };
}
