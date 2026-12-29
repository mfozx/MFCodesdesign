// src/core/curriculum.js
var EXAM = { totalQuestions: 80, pointPerCorrect: 1.25, minutes: 180 };
var SECTIONS = {
  vocab: { label: "Kelime", count: 6, targetSec: 45 },
  grammar: { label: "Dilbilgisi", count: 10, targetSec: 50 },
  cloze: { label: "Cloze test", count: 10, targetSec: 70 },
  sentence: { label: "Cümle tamamlama", count: 10, targetSec: 90 },
  translation: { label: "Çeviri", count: 6, targetSec: 100 },
  reading: { label: "Okuma", count: 20, targetSec: 150 },
  dialogue: { label: "Diyalog", count: 5, targetSec: 90 },
  restatement: { label: "Yakın anlam", count: 4, targetSec: 100 },
  paragraph: { label: "Paragraf tamamlama", count: 4, targetSec: 120 },
  irrelevant: { label: "Anlam bütünlüğü", count: 5, targetSec: 120 }
};
var SKILLS = {
  "grammar.tenses": { section: "grammar", label: "Zamanlar", prereqs: [] },
  "grammar.modals": { section: "grammar", label: "Modal yapılar", prereqs: ["grammar.tenses"] },
  "grammar.passive": { section: "grammar", label: "Edilgen yapı", prereqs: ["grammar.tenses"] },
  "grammar.relative": { section: "grammar", label: "Sıfat cümlecikleri", prereqs: ["grammar.tenses"] },
  "grammar.noun_clause": { section: "grammar", label: "İsim cümlecikleri", prereqs: ["grammar.tenses"] },
  "grammar.conjunctions": { section: "grammar", label: "Bağlaçlar", prereqs: [] },
  "grammar.conditionals": { section: "grammar", label: "Koşul cümleleri", prereqs: ["grammar.tenses"] },
  "grammar.prepositions": { section: "grammar", label: "Edatlar", prereqs: [] },
  "vocab.word": { section: "vocab", label: "Kelime anlamı", prereqs: [] },
  "vocab.phrasal": { section: "vocab", label: "Phrasal verb", prereqs: [] },
  "cloze.mixed": {
    section: "cloze",
    label: "Cloze",
    prereqs: ["grammar.conjunctions", "grammar.prepositions", "grammar.tenses"]
  },
  "reading.main_idea": { section: "reading", label: "Ana fikir", prereqs: [] },
  "reading.detail": { section: "reading", label: "Detay", prereqs: [] },
  "reading.inference": { section: "reading", label: "Çıkarım", prereqs: ["reading.detail"] },
  "reading.vocab_context": { section: "reading", label: "Bağlamda kelime", prereqs: ["vocab.word"] },
  "sentence.completion": { section: "sentence", label: "Cümle tamamlama", prereqs: ["grammar.conjunctions"] },
  "translation.en_tr": { section: "translation", label: "Çeviri (İng → Tr)", prereqs: ["grammar.tenses"] },
  "translation.tr_en": { section: "translation", label: "Çeviri (Tr → İng)", prereqs: ["grammar.tenses"] },
  "dialogue.completion": { section: "dialogue", label: "Diyalog tamamlama", prereqs: [] },
  "restatement.closest": { section: "restatement", label: "Yakın anlamlı cümle", prereqs: ["grammar.conjunctions"] },
  "paragraph.completion": { section: "paragraph", label: "Paragraf tamamlama", prereqs: ["reading.main_idea"] },
  "irrelevant.sentence": { section: "irrelevant", label: "Anlam bütünlüğünü bozan cümle", prereqs: ["reading.main_idea"] }
};
var TRAPS = {
  tense_mismatch: "Zaman uyumsuzluğu",
  form: "Yapı uymuyor",
  wrong_relation: "Bağlaç ilişkisi ters",
  collocation: "Yanlış eşdizim",
  context_misfit: "Bağlama uymuyor",
  in_text_not_answer: "Metinde geçiyor ama soruyu cevaplamıyor",
  too_narrow: "Fazla dar",
  extreme: "Aşırı genelleme",
  contradiction: "Metinle çelişiyor",
  not_in_text: "Metinde yok",
  meaning_shift: "Anlam kayması",
  missing_info: "Eksik ya da fazla bilgi",
  in_flow: "Paragrafın akışına uyuyor"
};
var TRAP_TIPS = {
  tense_mismatch: "Şıktaki zamanı cümledeki zaman ifadesiyle (since, by the time, last year) eşleştir; anlamı tutan şık zamanda kayabilir.",
  form: "Boşluktan sonra ne geldiğine bak: isim mi, tam cümle mi, -ing mi? Anlam doğru olsa da yapı tutmuyorsa şık elenir.",
  wrong_relation: "Önce iki parça arasındaki ilişkiyi adlandır (zıtlık, sebep, sonuç, koşul), sonra o ilişkiyi kuran bağlacı ara.",
  collocation: "Kelimenin hangi kelimeyle birlikte kullanıldığına bak (make a decision, pay attention). Eş anlamlı her kelime her kalıba oturmaz.",
  context_misfit: "Kelimeyi tek başına değil cümlenin geri kalanıyla oku; boşluğa anlam veren ipucu çoğu zaman virgülden sonra gelir.",
  in_text_not_answer: "Şık metinde geçiyor diye doğru değildir. Sorunun tam olarak ne sorduğunu yeniden oku, o soruya cevap veren cümleyi bul.",
  too_narrow: "Ana fikir sorusunda şık metnin tek bir örneğini ya da paragrafını anlatıyorsa fazla dardır; bütün metni kapsayanı seç.",
  extreme: '"All, always, never, only" gibi kesin ifadeli şıkka dikkat: metin çoğu zaman "some, may, often" der.',
  contradiction: "Şık metinle aynı kelimeleri kullanıp tersini söyleyebilir; olumsuzluk ve karşıtlık sözcüklerini (not, rarely, rather than) kontrol et.",
  not_in_text: "Mantıklı görünen ama metinde dayanağı olmayan şık tuzaktır. Cevabı metindeki bir cümleye bağlayamıyorsan ele.",
  meaning_shift: "Şıkkı özgün cümleyle parça parça karşılaştır: kesinlik derecesi (may → will), zaman ya da olumsuzluk değişmiş mi?",
  missing_info: "Her öğenin karşılığını say: zaman ifadesi, nicelik (most, few) ya da koşul düşmüş veya eklenmiş olabilir.",
  in_flow: "Seçtiğin cümle aslında akışın parçası. Önceki cümleye bağlanıp sonrakine geçiş yapıyor mu bak; dışarıdaki cümle anahtar kelimeleri paylaşsa da konuyu kaydırır."
};
function skillsOfSection(section) {
  return Object.keys(SKILLS).filter((id) => SKILLS[id].section === section);
}

// src/core/diagnosis.js
var MIN_EVIDENCE = 5;
var RECENT = 10;
var measurable = (a) => a.firstAttempt && !a.hinted && !a.warmup;
function skillStats(attempts) {
  const bySkill = {};
  for (const a of attempts.filter(measurable)) (bySkill[a.skill] ??= []).push(a.correct);
  const stats = {};
  for (const [skill, list] of Object.entries(bySkill)) {
    const recent = list.slice(-RECENT);
    const correct = list.filter(Boolean).length;
    stats[skill] = {
      n: list.length,
      correct,
      accuracy: correct / list.length,
      now: recent.filter(Boolean).length / recent.length,
      enoughData: list.length >= MIN_EVIDENCE
    };
  }
  return stats;
}
function weakMap(attempts) {
  return Object.entries(skillStats(attempts)).map(([skill, s]) => ({ skill, ...s })).sort((a, b) => b.enoughData - a.enoughData || a.now - b.now);
}
function repeatedError(attempts, skill, window = 6, threshold = 3) {
  const recent = attempts.filter((a) => measurable(a) && a.skill === skill).slice(-window);
  return recent.filter((a) => !a.correct).length >= threshold;
}

// src/core/select.js
var WARMUP_OFFSET = -300;
var PRACTICE_OFFSET = -150;
var DUE_WORD_BONUS = 0.5;
var MAX_DUE_BONUS = 1;
function pickItems({
  pool,
  skill,
  userRating,
  seenIds = /* @__PURE__ */ new Set(),
  dueLemmas = /* @__PURE__ */ new Set(),
  count = 5,
  mode = "practice",
  warmup = 0
}) {
  const candidates = pool.filter(
    (it) => it.skill === skill && !seenIds.has(it.id) && it.use === mode && (mode === "measure" ? it.status === "core" : it.status === "core" || it.status === "beta")
  );
  const picked = [];
  for (let i = 0; i < count && candidates.length; i++) {
    const target = userRating + (i < warmup ? WARMUP_OFFSET : PRACTICE_OFFSET);
    let best = 0;
    let bestCost = Infinity;
    candidates.forEach((it, idx) => {
      const c = cost(it, target, dueLemmas);
      if (c < bestCost) [best, bestCost] = [idx, c];
    });
    picked.push(candidates.splice(best, 1)[0]);
  }
  return picked;
}
function cost(item, target, dueLemmas) {
  const due = (item.words ?? []).filter((w) => dueLemmas.has(w.lemma)).length;
  return Math.abs(item.difficulty - target) / 100 - Math.min(MAX_DUE_BONUS, due * DUE_WORD_BONUS);
}

// src/core/score.js
function scoreFromCorrect(correct) {
  return correct * EXAM.pointPerCorrect;
}
function requiredCorrect(target) {
  if (!(target >= 0 && target <= 100)) throw new RangeError("Hedef puan 0-100 arası olmalı");
  return Math.max(0, Math.ceil(target / EXAM.pointPerCorrect - 1e-9));
}
function planToTarget(target, accuracy = {}) {
  const required = requiredCorrect(target);
  const rows = Object.entries(SECTIONS).map(([section, { count }]) => {
    const measured = typeof accuracy[section] === "number";
    const current = measured ? count * accuracy[section] : 0;
    return { section, count, measured, current };
  });
  const expected = rows.reduce((s, r) => s + r.current, 0);
  const gap = Math.max(0, required - expected);
  const potential = rows.reduce((s, r) => s + (r.count - r.current), 0);
  const raw = rows.map((r) => Math.min(r.count, r.current + (potential > 0 ? gap * (r.count - r.current) / potential : 0)));
  const targets = raw.map((x) => Math.floor(x + 1e-9));
  let missing = Math.max(required, Math.round(expected)) - targets.reduce((s, x) => s + x, 0);
  for (const i of raw.map((x, i2) => i2).sort((a, b) => raw[b] - targets[b] - (raw[a] - targets[a]))) {
    if (missing <= 0) break;
    if (targets[i] < rows[i].count) {
      targets[i]++;
      missing--;
    }
  }
  const perSection = rows.map((r, i) => ({
    section: r.section,
    label: SECTIONS[r.section].label,
    count: r.count,
    measured: r.measured,
    currentCorrect: round1(r.current),
    targetCorrect: targets[i]
  }));
  return {
    target,
    required,
    expectedCorrect: round1(expected),
    expectedScore: round1(scoreFromCorrect(expected)),
    gap: round1(gap),
    perSection
  };
}
function round1(x) {
  return Math.round(x * 10) / 10;
}

// src/core/study.js
var DAY = 864e5;
var TR_OFFSET = 3 * 36e5;
var dayOf = (iso) => Math.floor((Date.parse(iso) + TR_OFFSET) / DAY);
var REVIEW_DAYS = [1, 3, 7];
function reviewState(history, now = Date.now()) {
  let stage = 0;
  for (const a of history.slice(1)) stage = a.correct ? stage + 1 : 0;
  if (stage >= REVIEW_DAYS.length) return { done: true, stage };
  const due = Date.parse(history.at(-1).at) + REVIEW_DAYS[stage] * DAY;
  return { done: false, stage, due: new Date(due).toISOString(), isDue: due <= now };
}
var wantsFresh = (state) => !state.done && state.stage === REVIEW_DAYS.length - 1;
function reviewQueue(attempts, now = Date.now()) {
  const byItem = /* @__PURE__ */ new Map();
  const replaced = new Set(attempts.map((a) => a.reviewOf).filter(Boolean));
  for (const a of attempts) byItem.set(a.itemId, [...byItem.get(a.itemId) ?? [], a]);
  const out = [];
  for (const [itemId, list] of byItem) {
    if (!list[0].firstAttempt || list[0].correct && !list[0].unsure) continue;
    out.push({ itemId, ...replaced.has(itemId) ? { done: true, stage: REVIEW_DAYS.length } : reviewState(list, now) });
  }
  return out;
}
function freshFor({ skill, trap, difficulty }, pool, taken = /* @__PURE__ */ new Set()) {
  const fit = pool.filter((it) => it.skill === skill && !taken.has(it.id) && (!trap || it.options.some((o) => o.trap === trap)));
  return fit.sort((a, b) => Math.abs(a.difficulty - difficulty) - Math.abs(b.difficulty - difficulty))[0] ?? null;
}
function habit(attempts, weeklyMinutes, now = Date.now()) {
  const days = new Set(attempts.map((a) => dayOf(a.at)));
  const today = dayOf(new Date(now).toISOString());
  let d = days.has(today) ? today : today - 1;
  let streak = 0;
  while (days.has(d)) {
    streak++;
    d--;
  }
  const msSince = (from) => attempts.filter((a) => dayOf(a.at) >= from && a.ms > 0).reduce((s, a) => s + a.ms, 0);
  return {
    streak,
    activeToday: days.has(today),
    todayMinutes: Math.round(msSince(today) / 6e4),
    streakMinutes: streak ? Math.round(msSince(d + 1) / 6e4) : 0,
    // serideki günlerde soru başında geçen süre
    goalMinutes: weeklyMinutes ? Math.round(weeklyMinutes / 7) : null
  };
}
var PLAN_MAX_WEEKS = 12;
var STUDY_SPLIT = { focus: 0.65, vocab: 0.2, review: 0.15 };
function examPlan({ examDate, weeklyMinutes, perSection, formsLeft = [], now = Date.now() }) {
  if (!examDate || !weeklyMinutes) return null;
  const daysLeft = Math.ceil((Date.parse(examDate) - now) / DAY);
  if (!(daysLeft > 0)) return null;
  const weeks = Math.max(1, Math.ceil(daysLeft / 7));
  const prio = new Map(perSection.map((r) => [r.section, r.measured ? Math.max(0, r.targetCorrect - r.currentCorrect) : r.count]));
  const forms = [...formsLeft];
  const out = [];
  for (let w = 0; w < Math.min(weeks, PLAN_MAX_WEEKS); w++) {
    const fromEnd = weeks - w;
    const ranked = [...prio].sort((a, b) => b[1] - a[1]);
    const focus = ranked.filter(([, p]) => p > 0).slice(0, 2).map(([s]) => s);
    for (const s of focus) prio.set(s, prio.get(s) / 2);
    const mock = fromEnd === 1 || fromEnd % 3 === 0;
    const minutes = Math.round(weeklyMinutes * (fromEnd === 1 ? 0.6 : 1));
    out.push({
      week: w + 1,
      start: new Date(now + w * 7 * DAY).toISOString().slice(0, 10),
      focus: fromEnd === 1 ? [] : focus.map((s) => ({ section: s, label: SECTIONS[s].label, unmeasured: !perSection.find((r) => r.section === s)?.measured })),
      mock: mock ? forms.shift() ?? "review" : null,
      minutes,
      split: fromEnd === 1 ? null : Object.fromEntries(Object.entries(STUDY_SPLIT).map(([k, v]) => [k, Math.round(minutes * v)])),
      finalWeek: fromEnd === 1
    });
  }
  return { daysLeft, weeks, rows: out };
}
var SECTION_RECENT = 20;
function studyPlan(profile, attempts, formsLeft = [], now = Date.now()) {
  if (profile.target_score == null) return { plan: null, examPlan: null, focus: [], daysLeft: null };
  const bySection = {};
  for (const a of attempts.filter(measurable)) (bySection[a.section] ??= []).push(a.correct);
  const accuracy = Object.fromEntries(Object.entries(bySection).filter(([, l]) => l.length >= MIN_EVIDENCE).map(([k, l]) => {
    const r = l.slice(-SECTION_RECENT);
    return [k, r.filter(Boolean).length / r.length];
  }));
  const plan = planToTarget(profile.target_score, accuracy);
  const exam = examPlan({ examDate: profile.exam_date, weeklyMinutes: profile.weekly_minutes, perSection: plan.perSection, formsLeft, now });
  return { plan, examPlan: exam, focus: (exam?.rows[0]?.focus ?? []).map((f) => f.section), daysLeft: exam?.daysLeft ?? null };
}

// src/core/tutor.js
var BRIEF_BELOW = 0.7;
var WEAK_PREREQ = 0.6;
var MAX_SAME_SKILL_BLOCKS = 2;
var PRIOR_RATE = 0.55;
var PRIOR_N = 4;
var UNSURE_WEIGHT = 0.35;
var SIBLING_EVIDENCE = 0.3;
var NOT_READY = 0.4;
var PLAN_FOCUS = 1.4;
var RECENT_RUN = 0.7;
var STALE_AFTER = 14;
var STALE_SPAN = 30;
var STALE_WEIGHT = 0.15;
var COVER_EVERY = 6;
var FINAL_DAYS = 7;
var DAY2 = 864e5;
function weight(skill) {
  const { section } = SKILLS[skill];
  return SECTIONS[section].count / skillsOfSection(section).length;
}
function recentSkills(attempts) {
  const runs = [];
  for (const a of attempts) if (runs.at(-1) !== a.skill) runs.push(a.skill);
  return runs.reverse();
}
function streakBlocks(attempts, blockSize) {
  let n = 0;
  for (let i = attempts.length - 1; i >= 0 && attempts[i].skill === attempts.at(-1).skill; i--) n++;
  return Math.floor(n / blockSize);
}
function nextStep({ attempts, lastSkills = [], briefsSeen = /* @__PURE__ */ new Set(), skills = Object.keys(SKILLS), streakBlocks: streakBlocks2 = 0, focus = [], daysLeft = null, now = Date.now() }) {
  const stats = skillStats(attempts);
  const finalWeek = daysLeft != null && daysLeft <= FINAL_DAYS;
  const label = (s) => SKILLS[s].label;
  const current = lastSkills[0];
  if (current && repeatedError(attempts, current)) {
    const prereq = SKILLS[current].prereqs.find((p) => skills.includes(p) && (!stats[p]?.enoughData || stats[p].now < WEAK_PREREQ));
    if (prereq) {
      return step(prereq, stats, briefsSeen, `${label(current)} sorularında tekrarlayan hata var; temeli olan ${label(prereq)} konusuna dönüyoruz.`);
    }
  }
  const tired = streakBlocks2 >= MAX_SAME_SKILL_BLOCKS;
  const rested = skills.filter((s) => !(tired && s === current));
  const open = rested.length ? rested : skills;
  const known = open.filter((s) => stats[s]?.enoughData);
  const pool = finalWeek && known.length ? known : open;
  const estimate = estimator(attempts);
  const lastAt = {};
  for (const a of attempts) if (a.at) lastAt[a.skill] = Date.parse(a.at);
  const ready = (s) => SKILLS[s].prereqs.every((p) => stats[p]?.enoughData);
  const priority = (s) => {
    const e = estimate(s);
    const idle = lastAt[s] ? (now - lastAt[s]) / DAY2 - STALE_AFTER : 0;
    const stale = STALE_WEIGHT * Math.min(1, Math.max(0, idle / STALE_SPAN));
    return weight(s) * (1 - e.rate + UNSURE_WEIGHT * e.doubt + stale) * (!stats[s]?.enoughData && !ready(s) ? NOT_READY : 1) * (focus.includes(SKILLS[s].section) ? PLAN_FOCUS : 1) * (lastSkills.slice(1, 3).includes(s) ? RECENT_RUN : 1);
  };
  const answered = attempts.filter(measurable).length;
  if (!finalWeek && Math.floor(answered / 5) % COVER_EVERY === COVER_EVERY - 1) {
    const age = (s) => (!stats[s]?.enoughData ? 1e6 : lastAt[s] ? (now - lastAt[s]) / DAY2 : 0) + weight(s) / 100 - (ready(s) ? 0 : 1);
    const cover = pool.reduce((x, y) => age(y) > age(x) ? y : x);
    if (!stats[cover]?.enoughData) return step(cover, stats, briefsSeen, `${label(cover)} konusunda seni henüz tanımıyoruz; kısa bir yoklama yapalım.`);
    if (age(cover) > STALE_AFTER) return step(cover, stats, briefsSeen, `${label(cover)} konusuna ${Math.floor(age(cover))} gündür bakmadık; unutmamak için kısa bir tekrar.`);
  }
  const best = pool.map((s) => [s, priority(s)]).reduce((x, y) => y[1] > x[1] + 1e-9 ? y : x)[0];
  const planned = focus.includes(SKILLS[best].section) ? ` ${SECTIONS[SKILLS[best].section].label} sınav planında bu haftanın odağı.` : "";
  if (!stats[best]?.enoughData) {
    return step(best, stats, briefsSeen, `${label(best)} konusunda seni henüz tanımıyoruz; kısa bir yoklama yapalım.${planned}`);
  }
  const pct = Math.round(stats[best].now * 100);
  const why = finalWeek ? "sınav haftasında yeni konu açmıyoruz, en çok puan bırakabileceğin bildik konu bu." : "sınavda en çok puan kazandıracak konulardan biri bu.";
  return step(best, stats, briefsSeen, `Bugün ${label(best)} çalışıyoruz: son cevaplarında başarın %${pct} ve ${why}${planned}`);
}
function estimator(attempts) {
  const own = {}, section = {};
  let all = { n: 0, ok: 0 };
  const add = (o, k, ok) => {
    const x = o[k] ??= { n: 0, ok: 0 };
    x.n++;
    x.ok += ok;
  };
  const bySkill = {};
  for (const a of attempts.filter(measurable)) (bySkill[a.skill] ??= []).push(a.correct);
  for (const [skill, list] of Object.entries(bySkill)) {
    for (const c of list.slice(-RECENT)) {
      add(own, skill, +c);
      add(section, SKILLS[skill].section, +c);
      all.n++;
      all.ok += +c;
    }
  }
  const pull = (x, prior) => ((x?.ok ?? 0) + PRIOR_N * prior) / ((x?.n ?? 0) + PRIOR_N);
  const general = pull(all, PRIOR_RATE);
  return (skill) => {
    const mine = own[skill], sec = section[SKILLS[skill].section];
    const n = mine?.n ?? 0;
    return {
      // Yeterli verisi olan beceri olduğu gibi: tahmin yalnız boşluğu doldurur.
      rate: n >= MIN_EVIDENCE ? mine.ok / n : pull(mine, pull(sec, general)),
      doubt: Math.max(0, 1 - (n + SIBLING_EVIDENCE * ((sec?.n ?? 0) - n)) / MIN_EVIDENCE)
    };
  };
}
function chosenStep(skill, attempts, briefsSeen = /* @__PURE__ */ new Set()) {
  return step(skill, skillStats(attempts), briefsSeen, "Bu konuyu sen seçtin.");
}
function step(skill, stats, briefsSeen, reason) {
  const s = stats[skill];
  if (!s?.enoughData) return { skill, phase: "diagnose", reason };
  if (s.now < BRIEF_BELOW && !briefsSeen.has(skill)) {
    return { skill, phase: "brief", skippable: true, reason };
  }
  return { skill, phase: "practice", reason };
}

// src/core/vocab.js
var TZ_MS = 3 * 36e5;
var DAY_MS = 864e5;
var dayOf2 = (now = /* @__PURE__ */ new Date()) => new Date(now.getTime() + TZ_MS).toISOString().slice(0, 10);
var addDays = (day, n) => new Date(Date.parse(day) + n * DAY_MS).toISOString().slice(0, 10);
var isDue = (group, today) => group.due != null && group.due <= today;
function finishSession(group, today) {
  if (!isDue(group, today)) return group;
  const stage = group.stage + 1;
  const gap = stage > group.gaps.length ? group.every : group.gaps[stage - 1];
  return { ...group, stage, due: gap ? addDays(today, gap) : null };
}
var wordState = (w, group) => w.due == null && !w.stage ? { stage: group.stage, due: group.due } : { stage: w.stage, due: w.due ?? null };
function planWord(state, group, result, today) {
  const tomorrow = addDays(today, 1);
  if (result === "missed") return { stage: Math.floor(state.stage / 2), due: tomorrow };
  if (!result || !isDue(state, today)) return state;
  if (result === "skipped") {
    const gap = state.stage > group.gaps.length ? group.every : group.gaps[state.stage - 1];
    return { stage: state.stage, due: addDays(today, gap ?? 1) };
  }
  const { stage, due } = finishSession({ ...group, ...state }, today);
  return { stage, due };
}
function groupState(states, today) {
  const open = states.filter((s) => s.due != null);
  return {
    due: open.length ? open.map((s) => s.due).sort()[0] : null,
    stage: states.length ? Math.min(...(open.length ? open : states).map((s) => s.stage)) : 0,
    dueCount: states.filter((s) => isDue(s, today)).length
  };
}
var uniq = (a) => [...new Set(Array.isArray(a) ? a.filter((x) => typeof x === "string") : [])];
function sessionResults({ missed, skipped, known }) {
  const out = /* @__PURE__ */ new Map();
  for (const [name, list] of [["known", known], ["skipped", skipped], ["missed", missed]]) for (const l of uniq(list)) out.set(l, name);
  return out;
}
function cleanWord(text) {
  const w = String(text ?? "").replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
  return w.length <= 40 && /^[A-Za-z][A-Za-z'-]*( [A-Za-z][A-Za-z'-]*){0,3}$/.test(w) ? w : null;
}
function lemmaCandidates(word) {
  const [head, ...rest] = word.toLowerCase().split(" ");
  const tail = rest.length ? " " + rest.join(" ") : "";
  const bare = { "can't": "can", "won't": "will", "shan't": "shall" }[head] ?? head.replace(/n't$/, "").replace(/'(s|ll|re|ve|d|m)?$/, "");
  if (bare !== head && bare) return [.../* @__PURE__ */ new Set([head + tail, ...lemmaCandidates(bare + tail)])];
  const forms = [head];
  const add = (f) => f.length > 1 && forms.push(f);
  if (/ie[sd]$/.test(head)) add(head.slice(0, -3) + "y");
  if (head.endsWith("es")) add(head.slice(0, -2));
  if (head.endsWith("s") && !head.endsWith("ss")) add(head.slice(0, -1));
  if (head.endsWith("ves")) {
    add(head.slice(0, -3) + "f");
    add(head.slice(0, -3) + "fe");
  }
  if (head.endsWith("ed")) {
    add(head.slice(0, -2));
    add(head.slice(0, -1));
  }
  if (head.endsWith("ing")) {
    add(head.slice(0, -3));
    add(head.slice(0, -3) + "e");
  }
  const doubled = head.match(/^(.*([b-df-hj-np-tv-z]))\2(ed|ing)$/);
  if (doubled) add(doubled[1]);
  return [...new Set(forms)].map((f) => f + tail);
}
function findSentence(texts, word) {
  const pattern = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+");
  const re = new RegExp(`(^|[^A-Za-z'])${pattern}(?![A-Za-z'])`, "i");
  for (const t of texts) {
    for (const s of String(t).trim().split(/(?<=[.!?])\s+/)) if (re.test(s)) return s;
  }
  return null;
}

// src/offline.js
var BLOCK = { short: 5, long: 10 };
var LIST_LIMIT = 40;
var HARD = 2;
var emptyLocal = () => ({ attempts: [], items: {}, words: null, added: [], groups: {}, sched: {}, hard: {}, marks: {}, briefs: [] });
var fail = (msg) => {
  throw Object.assign(new Error(msg), { offline: true });
};
var lexFor = null;
var lex = null;
function lexiconOf(pack) {
  if (lexFor === pack.lexicon) return lex;
  lex = new Map(pack.lexicon.map((w) => [w.lemma.toLowerCase(), w]));
  for (const w of pack.lexicon) for (const f of w.forms ?? []) if (!lex.has(f)) lex.set(f, w);
  lexFor = pack.lexicon;
  return lex;
}
var itemsOf = ({ pack, local }) => new Map([...pack.items, ...Object.values(local.items)].map((it) => [it.id, it]));
var historyOf = ({ pack, local }) => [...pack.attempts, ...local.attempts];
var practiceOf = (s) => historyOf(s).filter((a) => a.mode === "practice");
var planOf = (s) => studyPlan(s.pack.me.profile, historyOf(s), (s.pack.report.forms ?? []).filter((f) => !s.pack.report.miniTests?.some((m) => m.form === f)), s.now);
var seenOf = ({ pack, local }) => /* @__PURE__ */ new Set([...pack.seen, ...local.attempts.map((a) => a.itemId)]);
function wordsOf({ pack, local, now }) {
  const base = local.words ?? pack.words;
  const today = dayOf2(new Date(now));
  const have = new Set(base.words.map((w) => w.lemma));
  const groups = base.groups.map((g) => ({ ...g, ...local.groups[g.id] }));
  const byId = new Map(groups.map((g) => [g.id, g]));
  const words = [...local.added.filter((w) => !have.has(w.lemma)), ...base.words].map((w) => {
    const g = byId.get(w.groupId);
    const plan = g ? wordState({ ...w, ...local.sched?.[w.lemma] }, g) : { stage: 0, due: null };
    return { ...w, ...plan, isDue: isDue(plan, today), hard: local.hard[w.lemma] ?? w.hard ?? 0 };
  });
  return {
    ...base,
    today,
    groups: groups.map((g) => {
      const x = groupState(words.filter((w) => w.groupId === g.id), today);
      return { ...g, ...x, isDue: x.dueCount > 0 };
    }),
    words
  };
}
function markHard(s, { missed = [], known = [] }) {
  const cur = new Map(wordsOf(s).words.map((w) => [w.lemma, w.hard]));
  for (const l of known) if (cur.has(l)) s.local.hard[l] = Math.max(0, cur.get(l) - 1);
  for (const l of missed) if (cur.has(l)) s.local.hard[l] = HARD;
}
function senseOf({ pack }, texts, raw, typed, own = []) {
  const word = cleanWord(raw) ?? fail("Bir kelime ya da kısa bir kalıp seç");
  const example = findSentence(texts, word) ?? fail("Bu kelime metinde geçmiyor");
  if (typed) return { lemma: word.toLowerCase(), sense: typed, pos: null, source: "user", example };
  const map = lexiconOf(pack);
  const forms = lemmaCandidates(word);
  const hit = own.find((w) => forms.includes(w.lemma.toLowerCase())) ?? map.get(forms.find((f) => map.has(f)));
  if (!hit) fail("Bu kelime çevrimdışı sözlükte yok. Anlamını kendin yazabilirsin.");
  return { lemma: hit.lemma, sense: hit.sense, pos: hit.pos ?? map.get(hit.lemma.toLowerCase())?.pos ?? null, source: "list", example };
}
var itemTexts = (it) => [it.passage, it.stem, ...it.options.map((o) => o.text)].filter(Boolean);
var itemOf = (s, id) => itemsOf(s).get(id) ?? fail("Bu soru çevrimdışı pakette yok. Bağlantı gelince tekrar dene.");
var textOf = (s, id) => s.pack.library.find((t) => t.id === id) ?? fail("Metin bulunamadı");
var itemSense = (s, id, w, typed) => {
  const it = itemOf(s, id);
  return senseOf(s, itemTexts(it), w, typed, it.words);
};
var textSense = (s, id, w, typed) => senseOf(s, [textOf(s, id).text], w, typed);
var withHave = (s, { example, ...e }) => ({ ...e, have: wordsOf(s).words.some((w) => w.lemma === e.lemma) });
function addWord(s, e) {
  const old = wordsOf(s).words.find((w) => w.lemma === e.lemma);
  if (old) return { lemma: old.lemma, sense: old.sense, pos: old.pos, source: old.source, added: false };
  s.local.added.unshift({ ...e, groupId: null, exampleTr: null, exampleSrc: null, hard: 0 });
  return { lemma: e.lemma, sense: e.sense, pos: e.pos, source: e.source, added: true };
}
var typedOf = (b) => typeof b.sense === "string" ? b.sense.trim().slice(0, 60) : "";
function notebook(s) {
  const items = itemsOf(s);
  const byItem = /* @__PURE__ */ new Map();
  for (const a of historyOf(s)) byItem.set(a.itemId, [...byItem.get(a.itemId) ?? [], a]);
  const row = (it, a) => ({ ...it, chosen: a?.chosen ?? null, at: a?.at ?? null });
  const passed = new Set(historyOf(s).filter((a) => a.reviewOf && a.correct).map((a) => a.reviewOf));
  const list = reviewQueue(historyOf(s), s.now).map(({ itemId, ...review }) => {
    const [first, ...later] = byItem.get(itemId);
    return { id: itemId, first, review, fixed: later.some((a) => a.correct) || passed.has(itemId) };
  });
  const marked = new Set(s.pack.mistakes.marked);
  for (const [id, on] of Object.entries(s.local.marks)) on ? marked.add(id) : marked.delete(id);
  return {
    list,
    items: list.filter((e) => items.has(e.id)).sort((a, b) => a.fixed - b.fixed || b.first.at.localeCompare(a.first.at)).map((e) => ({ ...row(items.get(e.id), e.first), trapLabel: TRAPS[e.first.trap] ?? null, unsure: e.first.correct, fromExam: e.first.mode === "exam", fixed: e.fixed, review: e.review })),
    marked: [...marked].filter((id) => items.has(id)).map((id) => row(items.get(id), byItem.get(id)?.at(-1)))
  };
}
function withFresh(s, list) {
  const pool = [...itemsOf(s).values()], taken = seenOf(s);
  return list.map((it) => {
    const trap = it.options.find((o) => o.key === it.chosen)?.trap ?? null;
    const fresh = wantsFresh(it.review) && freshFor({ skill: it.skill, trap: it.chosen === it.answer ? null : trap, difficulty: it.difficulty }, pool, taken);
    if (!fresh) return it;
    taken.add(fresh.id);
    return { ...fresh, reviewOf: it.id, trapLabel: it.trapLabel, review: it.review };
  });
}
function next(s, q) {
  const { pack, local } = s;
  const prefs = pack.me.profile;
  const block = BLOCK[prefs.session_pref] ?? BLOCK.short;
  const seenIds = seenOf(s);
  const pool = [...itemsOf(s).values()];
  const explainAtEnd = prefs.explain_pref === "end";
  const trap = q.get("trap");
  if (trap) {
    const items2 = pool.filter((it) => !seenIds.has(it.id) && it.options.some((o) => o.trap === trap)).sort((a, b) => Math.abs(a.difficulty - pack.ratings[a.skill] - PRACTICE_OFFSET) - Math.abs(b.difficulty - pack.ratings[b.skill] - PRACTICE_OFFSET)).slice(0, block);
    if (!items2.length) return { exhausted: true, offline: true };
    return { step: { phase: "practice", skill: items2[0].skill, skillLabel: `Tuzak: ${TRAPS[trap]}`, reason: TRAP_TIPS[trap] }, items: items2, warmup: 0, explainAtEnd };
  }
  const chosen = q.get("skill");
  const skills = Object.keys(SKILLS).filter((k) => (!chosen || k === chosen) && pool.some((it) => it.skill === k && !seenIds.has(it.id)));
  if (!skills.length) return { exhausted: true, offline: true };
  const attempts = historyOf(s), practice = practiceOf(s);
  const { focus, daysLeft } = planOf(s);
  const briefsSeen = /* @__PURE__ */ new Set([...pack.briefsSeen, ...local.briefs]);
  const step2 = chosen ? chosenStep(chosen, attempts, briefsSeen) : nextStep({ attempts, lastSkills: recentSkills(practice), streakBlocks: streakBlocks(practice, block), briefsSeen, skills, focus, daysLeft, now: s.now });
  const out = { step: { ...step2, skillLabel: SKILLS[step2.skill].label } };
  if (q.get("peek") === "1") return { ...out, size: block };
  if (step2.phase === "brief") {
    if (pack.briefs[step2.skill]) return { ...out, brief: pack.briefs[step2.skill] };
    out.step.phase = "practice";
  }
  const asked = Number(q.get("size"));
  const dueLemmas = new Set(dueWords(wordsOf(s)).map((w) => w.lemma));
  const items = pickItems({
    pool,
    skill: step2.skill,
    userRating: pack.ratings[step2.skill],
    seenIds,
    dueLemmas,
    count: asked >= 3 && asked <= 10 ? asked : block
  });
  return { ...out, items, warmup: 0, explainAtEnd };
}
var dueWords = (d) => d.words.filter((w) => w.isDue);
var ROUTES = {
  "GET /api/me": (s) => {
    const d = wordsOf(s);
    const due = dueWords(d);
    return { ...s.pack.me, habit: habit(historyOf(s), s.pack.me.profile.weekly_minutes, s.now), dueWords: due.length, dueGroups: new Set(due.map((w) => w.groupId)).size, deckSize: d.words.length };
  },
  // Tuzak ve haftalık özet paketin alındığı andaki halidir; plan, seri, tekrar ve konu haritası güncel hesaplanır.
  "GET /api/report": (s) => {
    const attempts = historyOf(s);
    const { plan, examPlan: examPlan2 } = planOf(s);
    const queue = notebook(s).list.map((e) => e.review);
    return {
      ...s.pack.report,
      ...plan && { plan, examPlan: examPlan2 },
      answered: attempts.length,
      weak: weakMap(attempts).map((w) => ({ ...w, label: SKILLS[w.skill]?.label ?? w.skill })),
      habit: habit(attempts, s.pack.me.profile.weekly_minutes, s.now),
      review: { due: queue.filter((q) => q.isDue).length, waiting: queue.filter((q) => !q.done && !q.isDue).length, done: queue.filter((q) => q.done).length }
    };
  },
  "GET /api/next": next,
  "GET /api/skills": (s) => {
    const seen = seenOf(s);
    const left = {};
    for (const it of itemsOf(s).values()) if (!seen.has(it.id)) left[it.skill] = (left[it.skill] ?? 0) + 1;
    return { sections: s.pack.skills.sections.map((sec) => ({ ...sec, skills: sec.skills.map((k) => ({ ...k, left: left[k.skill] ?? 0 })) })) };
  },
  "GET /api/brief": (s, q) => ({ brief: s.pack.briefs[q.get("skill")] ?? fail("Konu anlatımı bulunamadı") }),
  "GET /api/strategy": (s) => s.pack.strategy,
  "GET /api/connectors": (s) => s.pack.connectors,
  "GET /api/library": (s) => ({ texts: s.pack.library.map(({ text, ...meta }) => meta) }),
  "GET /api/library/text": (s, q) => textOf(s, q.get("id")),
  "GET /api/library/word": (s, q) => withHave(s, textSense(s, q.get("id"), q.get("w"))),
  "GET /api/words/sense": (s, q) => withHave(s, itemSense(s, q.get("itemId"), q.get("w"))),
  "GET /api/words": wordsOf,
  "GET /api/mistakes": (s, q) => {
    const n = notebook(s);
    const due = n.list.filter((e) => e.review.isDue).length;
    if (q.get("due") === "1") return { total: n.list.length, fixed: 0, limit: LIST_LIMIT, due, items: ((l) => q.get("fresh") === "1" ? withFresh(s, l) : l)(n.items.filter((it) => it.review.isDue).slice(0, LIST_LIMIT)), marked: [] };
    return { total: n.list.length, fixed: n.list.filter((e) => e.fixed).length, limit: LIST_LIMIT, due, items: n.items.slice(0, LIST_LIMIT), marked: n.marked.slice(0, LIST_LIMIT) };
  },
  "POST /api/answer": (s, q, b) => {
    const it = itemOf(s, b.itemId);
    const chosen = it.options.find((o) => o.key === b.chosen) ?? fail("Geçersiz şık");
    const correct = chosen.key === it.answer;
    const firstAttempt = !seenOf(s).has(it.id);
    s.local.attempts.push({
      itemId: it.id,
      skill: it.skill,
      section: SKILLS[it.skill].section,
      correct,
      chosen: chosen.key,
      trap: correct ? null : chosen.trap ?? null,
      ms: b.ms ?? null,
      hinted: !!b.hinted,
      warmup: false,
      firstAttempt,
      mode: "practice",
      unsure: b.unsure === true,
      reviewOf: b.reviewOf && b.reviewOf !== it.id ? b.reviewOf : null,
      at: b.at
    });
    s.local.items[it.id] ??= it;
    return {
      correct,
      answer: it.answer,
      explanation: it.explanation,
      options: it.options,
      trapLabel: correct ? null : chosen.trapLabel ?? null,
      words: it.words,
      evidence: it.evidence,
      firstAttempt
    };
  },
  "POST /api/brief-seen": (s, q, b) => {
    s.local.briefs.push(b.skill);
    return { ok: true };
  },
  "POST /api/mark": (s, q, b) => {
    s.local.marks[b.itemId] = !!b.on;
    return { on: !!b.on };
  },
  "POST /api/vocab": (s, q, b) => {
    const it = itemOf(s, b.itemId);
    const w = it.words.find((x) => x.lemma === b.lemma) ?? fail("Kelime bulunamadı");
    addWord(s, { lemma: w.lemma, sense: w.sense, pos: lexiconOf(s.pack).get(w.lemma.toLowerCase())?.pos ?? null, source: "list", example: findSentence(itemTexts(it), w.lemma) });
    return { ok: true };
  },
  "POST /api/words/pick": (s, q, b) => addWord(s, itemSense(s, b.itemId, b.word, typedOf(b))),
  "POST /api/library/word": (s, q, b) => addWord(s, textSense(s, b.id, b.word, typedOf(b))),
  "POST /api/words/practice": (s, q, b) => {
    markHard(s, b);
    return { ok: true };
  },
  "POST /api/groups/done": (s, q, b) => {
    const g = wordsOf(s).groups.find((x2) => x2.id === b.id) ?? fail("Grup bulunamadı");
    const today = dayOf2(new Date(s.now));
    const results = sessionResults(b);
    let counted = false;
    const after = wordsOf(s).words.filter((w) => w.groupId === g.id).map((w) => {
      if (results.has(w.lemma) && w.isDue) counted = true;
      const plan = planWord({ stage: w.stage, due: w.due }, g, results.get(w.lemma), today);
      (s.local.sched ??= {})[w.lemma] = plan;
      return plan;
    });
    s.local.groups[g.id] = { reps: b.reps };
    markHard(s, b);
    const x = groupState(after, today);
    return { counted, group: { ...g, ...x, reps: b.reps, isDue: x.dueCount > 0 } };
  }
};
var supports = (method, path) => `${method} ${path.split("?")[0]}` in ROUTES;
function handle(pack, local, method, path, body = {}, now = Date.now()) {
  const [name, query] = path.split("?");
  return ROUTES[`${method} ${name}`]?.({ pack, local, now }, new URLSearchParams(query), body);
}
export {
  emptyLocal,
  handle,
  supports
};
