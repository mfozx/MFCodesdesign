// src/core/curriculum.js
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
function reviewQueue(attempts, now = Date.now()) {
  const byItem = /* @__PURE__ */ new Map();
  for (const a of attempts) byItem.set(a.itemId, [...byItem.get(a.itemId) ?? [], a]);
  const out = [];
  for (const [itemId, list] of byItem) {
    if (!list[0].firstAttempt || list[0].correct) continue;
    out.push({ itemId, ...reviewState(list, now) });
  }
  return out;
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

// src/core/tutor.js
var BRIEF_BELOW = 0.7;
var WEAK_PREREQ = 0.6;
var MAX_SAME_SKILL_BLOCKS = 2;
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
function nextStep({ attempts, lastSkills = [], briefsSeen = /* @__PURE__ */ new Set(), skills = Object.keys(SKILLS), streakBlocks: streakBlocks2 = 0 }) {
  const stats = skillStats(attempts);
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
  const pool = rested.length ? rested : skills;
  const ready = (s) => SKILLS[s].prereqs.every((p) => stats[p]?.enoughData);
  const unknown = pool.filter((s) => !stats[s]?.enoughData).sort((a, b) => ready(b) - ready(a) || weight(b) - weight(a));
  if (unknown.length) {
    return step(unknown[0], stats, briefsSeen, `${label(unknown[0])} konusunda seni henüz tanımıyoruz; kısa bir yoklama yapalım.`);
  }
  const best = pool.sort((a, b) => weight(b) * (1 - stats[b].now) - weight(a) * (1 - stats[a].now))[0];
  const pct = Math.round(stats[best].now * 100);
  return step(best, stats, briefsSeen, `Bugün ${label(best)} çalışıyoruz: son cevaplarında başarın %${pct} ve sınavda en çok puan kazandıracak konu bu.`);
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
var emptyLocal = () => ({ attempts: [], items: {}, words: null, added: [], groups: {}, hard: {}, marks: {}, briefs: [] });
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
var seenOf = ({ pack, local }) => /* @__PURE__ */ new Set([...pack.seen, ...local.attempts.map((a) => a.itemId)]);
function wordsOf({ pack, local, now }) {
  const base = local.words ?? pack.words;
  const today = dayOf2(new Date(now));
  const have = new Set(base.words.map((w) => w.lemma));
  return {
    ...base,
    today,
    groups: base.groups.map((g) => {
      const x = { ...g, ...local.groups[g.id] };
      return { ...x, isDue: isDue(x, today) };
    }),
    words: [...local.added.filter((w) => !have.has(w.lemma)), ...base.words].map((w) => ({ ...w, hard: local.hard[w.lemma] ?? w.hard ?? 0 }))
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
  const list = reviewQueue(historyOf(s), s.now).map(({ itemId, ...review }) => {
    const [first, ...later] = byItem.get(itemId);
    return { id: itemId, first, review, fixed: later.some((a) => a.correct) };
  });
  const marked = new Set(s.pack.mistakes.marked);
  for (const [id, on] of Object.entries(s.local.marks)) on ? marked.add(id) : marked.delete(id);
  return {
    list,
    items: list.filter((e) => items.has(e.id)).sort((a, b) => a.fixed - b.fixed || b.first.at.localeCompare(a.first.at)).map((e) => ({ ...row(items.get(e.id), e.first), trapLabel: TRAPS[e.first.trap] ?? null, fromExam: e.first.mode === "exam", fixed: e.fixed, review: e.review })),
    marked: [...marked].filter((id) => items.has(id)).map((id) => row(items.get(id), byItem.get(id)?.at(-1)))
  };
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
  const attempts = practiceOf(s);
  const briefsSeen = /* @__PURE__ */ new Set([...pack.briefsSeen, ...local.briefs]);
  const step2 = chosen ? chosenStep(chosen, attempts, briefsSeen) : nextStep({ attempts, lastSkills: recentSkills(attempts), streakBlocks: streakBlocks(attempts, block), briefsSeen, skills });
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
var dueWords = (d) => {
  const due = new Set(d.groups.filter((g) => g.isDue).map((g) => g.id));
  return d.words.filter((w) => due.has(w.groupId));
};
var ROUTES = {
  "GET /api/me": (s) => {
    const d = wordsOf(s);
    const due = dueWords(d);
    return { ...s.pack.me, habit: habit(practiceOf(s), s.pack.me.profile.weekly_minutes, s.now), dueWords: due.length, dueGroups: new Set(due.map((w) => w.groupId)).size, deckSize: d.words.length };
  },
  // Plan, tuzak ve haftalık özet paketin alındığı andaki halidir; seri, tekrar ve konu haritası güncel hesaplanır.
  "GET /api/report": (s) => {
    const attempts = practiceOf(s);
    const queue = notebook(s).list.map((e) => e.review);
    return {
      ...s.pack.report,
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
    if (q.get("due") === "1") return { total: n.list.length, fixed: 0, limit: LIST_LIMIT, due, items: n.items.filter((it) => it.review.isDue).slice(0, LIST_LIMIT), marked: [] };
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
    const g = wordsOf(s).groups.find((x) => x.id === b.id) ?? fail("Grup bulunamadı");
    const today = dayOf2(new Date(s.now));
    const after = finishSession(g, today);
    s.local.groups[g.id] = { stage: after.stage, due: after.due, reps: b.reps };
    markHard(s, b);
    return { counted: after.stage !== g.stage, group: { ...g, ...s.local.groups[g.id], isDue: isDue(after, today) } };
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
