const DAYS = [
  { i: 0, name: "Sunday", short: "Sun", conway: "Noneday", tip: "Sunday is 0. Hook: Noneday." },
  { i: 1, name: "Monday", short: "Mon", conway: "Oneday", tip: "Monday is 1. Hook: Oneday." },
  { i: 2, name: "Tuesday", short: "Tue", conway: "Twosday", tip: "Tuesday is 2. Hook: Twosday." },
  { i: 3, name: "Wednesday", short: "Wed", conway: "Treblesday", tip: "Wednesday is 3. Hook: Treblesday." },
  { i: 4, name: "Thursday", short: "Thu", conway: "Foursday", tip: "Thursday is 4. Hook: Foursday." },
  { i: 5, name: "Friday", short: "Fri", conway: "Fiveday", tip: "Friday is 5. Hook: Fiveday." },
  { i: 6, name: "Saturday", short: "Sat", conway: "Sixaday", tip: "Saturday is 6. Hook: Sixaday." },
];

const MONTHS = [
  null,
  { name: "January", short: "Jan", common: 3, leap: 4, group: "ends", hook: "3 / 4", tip: "January 3 in common years, 4 in a leap year. The 3rd in 3 years of 4." },
  { name: "February", short: "Feb", common: 28, leap: 29, group: "ends", hook: "last", tip: "Last day of February. 28, or 29 in a leap year. Self-correcting." },
  { name: "March", short: "Mar", common: 14, leap: 14, group: "ends", hook: "Pi", tip: "March 14 is Pi Day. Or March 0: the last day of February." },
  { name: "April", short: "Apr", common: 4, leap: 4, group: "double", hook: "4/4", tip: "Even months are doubles. April 4." },
  { name: "May", short: "May", common: 9, leap: 9, group: "work", hook: "5/9", tip: "9-to-5 at the 7-11. May 9." },
  { name: "June", short: "Jun", common: 6, leap: 6, group: "double", hook: "6/6", tip: "Even months are doubles. June 6." },
  { name: "July", short: "Jul", common: 11, leap: 11, group: "work", hook: "7/11", tip: "9-to-5 at the 7-11. July 11." },
  { name: "August", short: "Aug", common: 8, leap: 8, group: "double", hook: "8/8", tip: "Even months are doubles. August 8." },
  { name: "September", short: "Sep", common: 5, leap: 5, group: "work", hook: "9/5", tip: "9-to-5 at the 7-11. September 5." },
  { name: "October", short: "Oct", common: 10, leap: 10, group: "double", hook: "10/10", tip: "Even months are doubles. October 10." },
  { name: "November", short: "Nov", common: 7, leap: 7, group: "work", hook: "11/7", tip: "9-to-5 at the 7-11. November 7." },
  { name: "December", short: "Dec", common: 12, leap: 12, group: "double", hook: "12/12", tip: "Even months are doubles. December 12." },
];

const CENTURIES = [
  { rem: 0, name: "Tue", i: 2, years: "16/20/24", hook: "Y-Tue-K", tip: "1600s, 2000s, 2400s. Tuesday. Y2K sat at the head of this century." },
  { rem: 1, name: "Sun", i: 0, years: "17/21/25", hook: "Sunday", tip: "1700s, 2100s, 2500s land on Sunday." },
  { rem: 2, name: "Fri", i: 5, years: "18/22/26", hook: "Friday", tip: "1800s, 2200s, 2600s land on Friday." },
  { rem: 3, name: "Wed", i: 3, years: "19/23", hook: "We-in-dis-day", tip: "1900s and 2300s. Wednesday. Most living people were born in a Wednesday century." },
];

const RANGES = {
  recent: [1980, 2035],
  modern: [1900, 2099],
  wide: [1600, 2299],
};

const CENTURY_YEARS = [1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300];

const FAMOUS = [
  { y: 1776, m: 7, d: 4, label: "US Independence" },
  { y: 1861, m: 4, d: 12, label: "Fort Sumter" },
  { y: 1910, m: 5, d: 31, label: "Union of South Africa" },
  { y: 1941, m: 12, d: 7, label: "Pearl Harbor" },
  { y: 1944, m: 6, d: 6, label: "D-Day" },
  { y: 1963, m: 11, d: 22, label: "JFK" },
  { y: 1967, m: 12, d: 3, label: "First heart transplant" },
  { y: 1969, m: 7, d: 20, label: "Moon landing" },
  { y: 1976, m: 6, d: 16, label: "Soweto uprising" },
  { y: 1989, m: 11, d: 9, label: "Berlin Wall" },
  { y: 1990, m: 2, d: 11, label: "Mandela released" },
  { y: 1994, m: 4, d: 27, label: "SA first democratic vote" },
  { y: 2001, m: 9, d: 11, label: "September 11" },
  { y: 2010, m: 6, d: 11, label: "World Cup kickoff" },
  { y: 2020, m: 3, d: 11, label: "WHO pandemic" },
];

const LESSONS = [
  { id: "odd11", title: "Year", copy: "y is the last two digits. Odd? +11. Halve. Odd? +11. That working total is t. Then t ≡ r (mod 7) and share s = 7 − r." },
  { id: "centuries", title: "Century", copy: "16/20 Tue, 17/21 Sun, 18/22 Fri, 19/23 Wed. Start with 19xx Wed and 20xx Tue." },
  { id: "leap", title: "Leap", copy: "÷4 leap. ÷100 common. ÷400 leap. 2000 leap, 1900 common. Jan 4 and Feb 29 only in leap years." },
  { id: "months", title: "Months", copy: "Evens from April are doubles. Odds: 9-to-5 at 7-11. Jan 3 (4 if leap). Feb last day. Mar 14." },
  { id: "days", title: "Days", copy: "Sun 0, then count up. Nicknames: Noneday, Oneday, Twosday, Treblesday, Foursday, Fiveday, Sixaday." },
  { id: "full", title: "Full", copy: "Century + year share = year day. Use the month list. Count the gap." },
];

const STORE = "dayhooks-v1";

function mod7(n) {
  return ((n % 7) + 7) % 7;
}

function isLeap(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function daysInMonth(year, month) {
  return [0, 31, isLeap(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month];
}

function centuryAnchor(year) {
  return [2, 0, 5, 3][Math.floor(year / 100) % 4];
}

const MK_TIP = {
  year: "y last two digits of the year",
  century: "c century Doomsday",
  share: "s year share",
  day: "d day of the month",
  month: "m month Doomsday hook",
  wkd: "weekday 0 Sun through 6 Sat",
};

function tipSafe(text) {
  return String(text).replace(/[=,\\{}]/g, " ").replace(/\s+/g, " ").trim();
}

function tipTex(tex, text, kind) {
  const cls = kind ? `mk-${kind} math-tip` : "math-tip";
  return `\\htmlClass{${cls}}{\\htmlData{tip=${tipSafe(text)}}{${tex}}}`;
}

function mk(kind, value, tag) {
  const label = MK_TIP[kind] || kind;
  const tip = tag ? `${value} is ${label}` : label;
  const body = tipTex(value, tip, kind);
  return tag ? `${body}_{\\mathrm{${tag}}}` : body;
}

const SYM = {
  eq: () => tipTex("=", "equals"),
  plus: () => tipTex("+", "add"),
  minus: () => tipTex("-", "subtract"),
  equiv: () => tipTex("\\equiv", "congruent"),
  pmod: (n) => tipTex(`\\pmod{${n}}`, `remainder modulo ${n}`),
  eleven: () => tipTex("11", "add 11 because it is odd"),
  two: () => tipTex("2", "halve"),
  seven: () => tipTex("7", "a week is 7 days"),
  lp: () => tipTex("(", "open group"),
  rp: () => tipTex(")", "close group"),
  t: () => tipTex("t", "working total after odd+11"),
  r: () => tipTex("r", "remainder after dividing by 7"),
};

function odd11(y) {
  const Y = mk("year", y, "y");
  const eqs = [{ lhs: mk("year", "y"), rhs: Y }];
  let t = y;
  if (t % 2 === 1) {
    eqs.push({ lhs: `${Y} ${SYM.plus()} ${SYM.eleven()}`, rhs: String(t + 11) });
    t += 11;
  }
  eqs.push({ lhs: t === y ? Y : String(t), rhs: String(t / 2), op: "/" });
  t /= 2;
  if (t % 2 === 1) {
    eqs.push({ lhs: `${t} ${SYM.plus()} ${SYM.eleven()}`, rhs: String(t + 11) });
    t += 11;
  }
  const rem = t % 7;
  const share = (7 - rem) % 7;
  eqs.push({ lhs: String(t), op: "equiv", rhs: tipTex(String(rem), "remainder r"), mod: 7 });
  eqs.push({ lhs: `${SYM.seven()} ${SYM.minus()} ${tipTex(String(rem), "remainder r")}`, rhs: mk("share", share, "s") });
  return { share, rem, t, eqs, steps: eqs.map(eqLine) };
}

function conway12(y) {
  const dozens = Math.floor(y / 12);
  const leftover = y % 12;
  const fours = Math.floor(leftover / 4);
  const total = dozens + leftover + fours;
  const share = total % 7;
  const Y = mk("year", y, "y");
  const eqs = [
    { lhs: tipTex(`\\lfloor ${Y}/12 \\rfloor`, "how many 12s fit in y"), rhs: String(dozens) },
    { lhs: tipTex(`${Y} \\bmod 12`, "leftover after groups of 12"), rhs: String(leftover) },
    { lhs: tipTex(`\\lfloor ${leftover}/4 \\rfloor`, "how many 4s fit in the leftover"), rhs: String(fours) },
    { lhs: `${dozens} ${SYM.plus()} ${leftover} ${SYM.plus()} ${fours}`, rhs: String(total) },
    { lhs: String(total), op: "equiv", rhs: mk("share", share, "s"), mod: 7 },
  ];
  return { share, rem: share, t: total, eqs, steps: eqs.map(eqLine) };
}

function plainTex(value) {
  let text = String(value);
  let prev;
  do {
    prev = text;
    text = text
      .replace(/\\htmlData\{[^}]+\}\{([\s\S]*?)\}/g, "$1")
      .replace(/\\htmlClass\{[^}]+\}\{([\s\S]*?)\}/g, "$1");
  } while (text !== prev);
  return text.replace(/_\\mathrm\{[^}]+\}/g, "");
}

function eqLine(eq) {
  const tail = eq.mod ? ` (mod ${eq.mod})` : "";
  return `${plainTex(eq.lhs)} ${eq.op || "="} ${plainTex(eq.rhs)}${tail}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function texOf(eq) {
  const rhs = eq.mod ? `${eq.rhs} ${SYM.pmod(eq.mod)}` : eq.rhs;
  if (eq.op === "/") return `\\dfrac{${eq.lhs}}{${SYM.two()}} ${SYM.eq()} ${eq.rhs}`;
  if (eq.op === "equiv") return `${eq.lhs} ${SYM.equiv()} ${rhs}`;
  return `${eq.lhs} ${SYM.eq()} ${rhs}`;
}

function alignedTex(eqs) {
  return `\\begin{aligned}${eqs.map((eq) => {
    const rhs = eq.mod ? `${eq.rhs} ${SYM.pmod(eq.mod)}` : eq.rhs;
    if (eq.op === "/") return `\\dfrac{${eq.lhs}}{${SYM.two()}} & ${SYM.eq()} ${eq.rhs}`;
    if (eq.op === "equiv") return `${eq.lhs} & ${SYM.equiv()} ${rhs}`;
    return `${eq.lhs} & ${SYM.eq()} ${rhs}`;
  }).join(" \\\\ ")}\\end{aligned}`;
}

function renderEqs(eqs) {
  if (!eqs.length) return "";
  const head = eqs.slice(0, -1);
  const last = eqs[eqs.length - 1];
  const headHtml = head.length
    ? `<div class="tex tex-block">${escapeHtml(alignedTex(head))}</div>`
    : "";
  return `<div class="math-block">
    ${headHtml}
    <div class="eq-final">
      <div class="tex tex-lg">${escapeHtml(texOf(last))}</div>
      ${last.note ? `<span class="note">${escapeHtml(last.note)}</span>` : ""}
    </div>
  </div>`;
}

function typeset() {
  if (!window.katex) return;
  document.querySelectorAll(".tex:not(.is-set)").forEach((el) => {
    window.katex.render(el.textContent, el, {
      displayMode: true,
      throwOnError: false,
      trust: (ctx) => ctx.command === "\\htmlClass" || ctx.command === "\\htmlData",
    });
    el.classList.add("is-set");
  });
}

function finalMath(w) {
  const signedOffset = w.offset < 0 ? `-${Math.abs(w.offset)}` : String(w.offset);
  const c = mk("century", w.century, "c");
  const s = mk("share", w.year.share, "s");
  const d = mk("day", w.d, "d");
  const m = mk("month", w.monthDay, "m");
  return renderEqs([
    ...(w.year.eqs || []),
    { lhs: `${c} ${SYM.plus()} ${s}`, rhs: String(w.doom), note: w.doomName.short },
    { lhs: `${d} ${SYM.minus()} ${m}`, rhs: signedOffset, note: w.month.short },
    {
      lhs: `${SYM.lp()}${c} ${SYM.plus()} ${s} ${SYM.plus()} ${SYM.lp()}${d} ${SYM.minus()} ${m}${SYM.rp()}${SYM.rp()}`,
      op: "equiv",
      rhs: mk("wkd", w.weekday),
      mod: 7,
      note: w.day.name,
    },
  ]);
}

function yearShare(y, method) {
  return method === "conway" ? conway12(y) : odd11(y);
}

function monthAnchor(month, leap) {
  const item = MONTHS[month];
  return leap ? item.leap : item.common;
}

function walkthrough(y, m, d, method) {
  const leap = isLeap(y);
  const y2 = y % 100;
  const century = centuryAnchor(y);
  const year = yearShare(y2, method);
  const doom = mod7(century + year.share);
  const monthDay = monthAnchor(m, leap);
  const offset = d - monthDay;
  const weekday = mod7(doom + offset);
  return {
    y, m, d, leap, y2, century, year, doom, monthDay, offset, weekday, method,
    centuryName: DAYS[century],
    doomName: DAYS[doom],
    day: DAYS[weekday],
    month: MONTHS[m],
  };
}

function weekdayOf(y, m, d) {
  return walkthrough(y, m, d, "odd11").weekday;
}

function jsWeekday(y, m, d) {
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCFullYear(y);
  return dt.getUTCDay();
}

function verifyEngine() {
  let fail = 0;
  for (let y = 1600; y <= 2299; y += 1) {
    for (let m = 1; m <= 12; m += 1) {
      const last = daysInMonth(y, m);
      for (const d of [1, 8, 15, last]) {
        if (weekdayOf(y, m, d) !== jsWeekday(y, m, d)) fail += 1;
      }
      const a = odd11(y % 100).share;
      const b = conway12(y % 100).share;
      const c = mod7((y % 100) + Math.floor((y % 100) / 4));
      if (a !== b || a !== c) fail += 1;
    }
  }
  return fail;
}

function rand(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function formatDate(y, m, d) {
  return `${d} ${MONTHS[m].name} ${y}`;
}

function loadState() {
  const today = new Date();
  const blank = {
    mode: "drill",
    lesson: 0,
    focus: "full",
    range: "recent",
    method: "odd11",
    sheet: "coach",
    question: null,
    hint: 0,
    answered: null,
    startedAt: 0,
    anchor: null,
    lab: { y: today.getFullYear(), m: today.getMonth() + 1, d: today.getDate() },
    stats: { attempts: 0, hits: 0, streak: 0, bestStreak: 0, bestMs: null },
  };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || "{}");
    return {
      ...blank,
      ...saved,
      question: null,
      hint: 0,
      answered: null,
      anchor: saved.anchor && saved.anchor.y ? saved.anchor : null,
      lab: { ...blank.lab, ...(saved.lab || {}) },
      stats: { ...blank.stats, ...(saved.stats || {}) },
    };
  } catch {
    return blank;
  }
}

const state = loadState();

function persist() {
  localStorage.setItem(STORE, JSON.stringify({
    mode: state.mode,
    lesson: state.lesson,
    focus: state.focus,
    range: state.range,
    method: state.method,
    sheet: state.sheet,
    anchor: state.anchor,
    lab: state.lab,
    stats: state.stats,
  }));
}

function yearBounds() {
  return RANGES[state.range] || RANGES.recent;
}

function centuryStarts() {
  const [lo, hi] = yearBounds();
  const starts = [];
  for (let year = Math.floor(lo / 100) * 100; year <= Math.floor(hi / 100) * 100; year += 100) {
    starts.push(year);
  }
  return starts.length >= 4 ? starts : CENTURY_YEARS;
}

function lastCentury() {
  const walk = state.question && state.question.walk;
  return walk ? Math.floor(walk.y / 100) * 100 : null;
}

function pickCentury(rem) {
  const pool = rem == null
    ? centuryStarts()
    : centuryStarts().filter((year) => Math.floor(year / 100) % 4 === rem);
  const avoid = lastCentury();
  const fresh = pool.filter((year) => year !== avoid);
  return pick(fresh.length ? fresh : pool);
}

function pickYear(wantLeap) {
  const [lo, hi] = yearBounds();
  const years = [];
  for (let year = lo; year <= hi; year += 1) {
    if (isLeap(year) === wantLeap) years.push(year);
  }
  return pick(years.length ? years : [wantLeap ? 2024 : 2023]);
}

function lastLeapYear() {
  const q = state.question;
  return q && q.walk && q.walk.y != null ? q.walk.y : null;
}

function pickLeapYear() {
  const [lo, hi] = yearBounds();
  const edges = [1600, 1700, 1800, 1900, 2000, 2100, 2200].filter((year) => year >= lo - 400 && year <= hi + 200);
  const avoid = lastLeapYear();
  if (Math.random() < 0.42 && edges.length) {
    const pool = edges.filter((year) => year !== avoid);
    return pick(pool.length ? pool : edges);
  }
  const year = pickYear(Math.random() < 0.5);
  return year === avoid ? pickYear(!isLeap(avoid)) : year;
}

function leapWhy(year) {
  if (year % 400 === 0) return `${year} ÷ 400 · leap`;
  if (year % 100 === 0) return `${year} ÷ 100, not 400 · common`;
  if (year % 4 === 0) return `${year} ÷ 4 · leap`;
  return `${year} not ÷ 4 · common`;
}

function leapHit(year) {
  if (year == null) return "";
  if (year % 400 === 0) return "d400";
  if (year % 100 === 0) return "d100";
  if (year % 4 === 0) return "d4";
  return "";
}

function yearMark(year, hide) {
  if (hide || year == null) return String(year);
  const leap = isLeap(year);
  return `<span class="year-mark ${leap ? "leap" : "common"}">${year}<small>${leap ? "Leap" : "Common"}</small></span>`;
}

function randomDate(forceFamous) {
  if (forceFamous || state.focus === "famous") return { ...pick(FAMOUS) };
  const [lo, hi] = yearBounds();
  const y = rand(lo, hi);
  const m = rand(1, 12);
  const d = rand(1, daysInMonth(y, m));
  return { y, m, d };
}

function dateInRange(date) {
  if (!date || !date.y) return false;
  const [lo, hi] = yearBounds();
  return date.y >= lo && date.y <= hi && date.m >= 1 && date.m <= 12;
}

function currentDate() {
  if (!dateInRange(state.anchor)) {
    state.anchor = randomDate();
    persist();
  }
  return state.anchor;
}

function freshDate() {
  state.anchor = randomDate();
  persist();
  return state.anchor;
}

const DICE = `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.8" y="1.8" width="12.4" height="12.4" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="5.4" cy="5.4" r="1.05"/><circle cx="10.6" cy="5.4" r="1.05"/><circle cx="8" cy="8" r="1.05"/><circle cx="5.4" cy="10.6" r="1.05"/><circle cx="10.6" cy="10.6" r="1.05"/></svg>`;

function diceBtn() {
  return `<button type="button" class="dice" data-act="roll" title="New date" aria-label="New date">${DICE}</button>`;
}

function rollDate() {
  if (state.mode === "lab") {
    const date = randomDate();
    state.lab = { y: date.y, m: date.m, d: date.d };
    persist();
    render();
    return;
  }
  showQuestion(state.question ? state.question.type : nextType(), true);
}

function dayChoices() {
  return DAYS.map((day) => ({
    value: day.i,
    label: day.short,
    note: String(day.i),
    kind: "day",
  }));
}

function monthChoices() {
  return [...new Set(MONTHS.slice(1).flatMap((entry) => [entry.common, entry.leap]))]
    .sort((a, b) => a - b)
    .map((value) => ({ value, label: String(value), note: "th" }));
}

function makeQuestion(type) {
  const date = currentDate();
  const walk = walkthrough(date.y, date.m, date.d, state.method);

  if (type === "days") {
    const day = DAYS[walk.weekday];
    return {
      type,
      title: day.name,
      sub: "What number?",
      answer: day.i,
      choices: DAYS.map((item) => ({ value: item.i, label: String(item.i), note: item.conway })),
      walk,
    };
  }

  if (type === "months") {
    return {
      type,
      title: `${walk.month.name} ${date.y}`,
      sub: "Which date is Doomsday?",
      answer: walk.monthDay,
      choices: monthChoices(),
      walk,
    };
  }

  if (type === "leap") {
    return {
      type,
      title: String(date.y),
      sub: "Leap year?",
      answer: walk.leap ? 1 : 0,
      choices: [
        { value: 1, label: "Leap", kind: "leap" },
        { value: 0, label: "Common", kind: "leap" },
      ],
      walk,
    };
  }

  if (type === "centuries") {
    const century = Math.floor(date.y / 100) * 100;
    return {
      type,
      title: `${String(century).slice(0, 2)}xx`,
      sub: "Century Doomsday?",
      answer: walk.century,
      choices: dayChoices(),
      walk,
    };
  }

  if (type === "odd11") {
    return {
      type,
      title: String(date.y).padStart(4, "0").slice(-2),
      sub: state.method === "conway" ? "Conway 12s year share?" : "Odd+11 year share?",
      answer: walk.year.share,
      choices: DAYS.map((day) => ({ value: day.i, label: String(day.i), note: day.short })),
      walk,
    };
  }

  if (type === "year") {
    return {
      type,
      title: String(date.y),
      sub: "Year Doomsday?",
      answer: walk.doom,
      choices: dayChoices(),
      walk,
    };
  }

  if (type === "offset") {
    return {
      type,
      title: `${date.d} ${walk.month.name}`,
      sub: `Doomsday is ${walk.doomName.name}. Month anchor is ${walk.monthDay}.`,
      answer: walk.weekday,
      choices: dayChoices(),
      walk,
    };
  }

  return {
    type: "full",
    title: formatDate(date.y, date.m, date.d),
    sub: date.label || "What weekday?",
    answer: walk.weekday,
    choices: dayChoices(),
    walk,
  };
}

function nextType() {
  if (state.mode === "learn") return LESSONS[state.lesson].id;
  if (state.focus === "mix") {
    return pick(["days", "leap", "months", "centuries", "odd11", "year", "offset", "full"]);
  }
  if (state.focus === "famous") return "famous";
  return state.focus;
}

function makeCenturyQuestion() {
  return makeQuestion("centuries");
}

function showQuestion(type, fresh) {
  if (fresh) freshDate();
  else currentDate();
  state.question = makeQuestion(type);
  state.hint = 0;
  state.answered = null;
  state.startedAt = performance.now();
  state.sheetOpen = defaultSheetOpen();
  render();
}

function nextQuestion() {
  if (state.mode === "learn") {
    const last = state.lesson >= LESSONS.length - 1;
    if (last) {
      state.lesson = 0;
      state.focus = LESSONS[0].id;
      persist();
      showQuestion(LESSONS[0].id, true);
      return;
    }
    state.lesson += 1;
    state.focus = LESSONS[state.lesson].id;
    persist();
    showQuestion(LESSONS[state.lesson].id);
    return;
  }
  showQuestion(nextType(), true);
}

function reasonHtml(q) {
  if (q.type === "days") {
    return `<p class="reason">${DAYS[q.answer].name} = ${q.answer}</p>`;
  }
  const w = q.walk;
  if (!w) return "";
  if (q.type === "leap") {
    return `<p class="reason">${leapWhy(w.y)}</p>`;
  }
  if (q.type === "months") {
    return `<p class="reason">${w.month.name} ${w.monthDay} · ${leapWhy(w.y)}</p>`;
  }
  if (q.type === "odd11") return renderEqs(w.year.eqs);
  if (q.type === "centuries") {
    return renderEqs([{
      lhs: `${mk("century", Math.floor(w.y / 100))}xx`,
      rhs: mk("century", w.century, "c"),
      note: w.centuryName.short,
    }]);
  }
  if (q.type === "year") {
    return renderEqs([
      ...(w.year.eqs || []),
      { lhs: `${mk("century", w.century, "c")} + ${mk("share", w.year.share, "s")}`, op: "equiv", rhs: String(w.doom), mod: 7, note: w.doomName.name },
    ]);
  }
  return finalMath(w);
}

function toast(message, kind) {
  const el = document.getElementById("toast");
  el.hidden = false;
  el.className = `toast ${kind || ""}`;
  el.textContent = message;
  clearTimeout(toast.tid);
  toast.tid = setTimeout(() => {
    el.hidden = true;
  }, 1400);
}

function answer(value) {
  const q = state.question;
  if (!q || state.answered) return;
  const ms = Math.round(performance.now() - state.startedAt);
  const correct = Number(value) === Number(q.answer);
  state.answered = { value: Number(value), correct, ms };
  state.stats.attempts += 1;
  if (correct) {
    state.stats.hits += 1;
    state.stats.streak += 1;
    state.stats.bestStreak = Math.max(state.stats.bestStreak, state.stats.streak);
    if (q.type === "full" && (state.stats.bestMs == null || ms < state.stats.bestMs)) {
      state.stats.bestMs = ms;
    }
    const label = q.type === "leap"
      ? (q.answer ? "Leap" : "Common")
      : (DAYS[q.answer] ? DAYS[q.answer].name : q.answer);
    toast(`${label} · ${(ms / 1000).toFixed(1)}s`, "ok");
  } else {
    state.stats.streak = 0;
    toast("Wrong. Sheet has the path.", "bad");
  }
  persist();
  render();
}

function hint() {
  if (!state.question || state.answered) return;
  state.hint = Math.min(state.hint + 1, 5);
  render();
}

function setMode(mode) {
  state.mode = mode;
  if (mode === "learn") state.focus = LESSONS[state.lesson].id;
  persist();
  if (mode === "lab") {
    state.sheetOpen = defaultSheetOpen();
    render();
  } else showQuestion(nextType());
}

function setLesson(index) {
  state.lesson = index;
  state.focus = LESSONS[index].id;
  persist();
  showQuestion(LESSONS[index].id);
}

function dayButtons(selected, answer, locked) {
  return DAYS.map((day) => {
    let cls = "day-btn";
    if (locked && selected === day.i && selected === answer) cls += " on-ok";
    if (locked && selected === day.i && selected !== answer) cls += " on-bad";
    if (locked && selected !== answer && day.i === answer) cls += " on-miss";
    return `<button class="${cls}" type="button" data-d="${day.i}" data-answer="${day.i}" ${locked ? "disabled" : ""}><b>${day.i}</b><small>${day.short}</small></button>`;
  }).join("");
}

function choiceButtons(q) {
  if (!q.choices) return "";
  const locked = Boolean(state.answered);
  if (q.choices[0] && q.choices[0].kind === "day") {
    return `<div class="choices">${dayButtons(state.answered && state.answered.value, q.answer, locked)}</div>`;
  }
  const wrap = q.choices[0] && q.choices[0].kind === "leap" ? "leap" : "wrap";
  return `<div class="choices ${wrap}">${q.choices.map((choice) => {
    let cls = "choice";
    if (locked && Number(choice.value) === state.answered.value && state.answered.correct) cls += " on-ok";
    if (locked && Number(choice.value) === state.answered.value && !state.answered.correct) cls += " on-bad";
    if (locked && !state.answered.correct && Number(choice.value) === q.answer) cls += " on-miss";
    return `<button class="${cls}" type="button" data-answer="${choice.value}" ${locked ? "disabled" : ""}><b>${choice.label}</b></button>`;
  }).join("")}</div>`;
}

function renderScore() {
  const el = document.getElementById("score");
  if (!el) return;
  const s = state.stats;
  const pct = s.attempts ? Math.round((s.hits / s.attempts) * 100) : 0;
  const best = s.bestMs == null ? "-" : `${(s.bestMs / 1000).toFixed(1)}s`;
  el.innerHTML = `<span>Hit <b>${s.hits}/${s.attempts}</b></span><span>${pct}%</span><span>Streak <b>${s.streak}</b></span><span>Best ${best}</span>`;
}

function labWalkHtml(w) {
  return `
    <p class="prompt"><b>${w.d}</b> ${w.month.name} ${yearMark(w.y)}</p>
    <p class="sub">${w.day.name}</p>
    ${finalMath(w)}
    <div class="choices">${dayButtons(w.weekday, w.weekday, true)}</div>
  `;
}

function refreshLabView() {
  const view = document.getElementById("lab-view");
  if (!view) return;
  const w = walkthrough(state.lab.y, state.lab.m, state.lab.d, state.method);
  view.innerHTML = labWalkHtml(w);
  renderSheet();
}

function renderPlay() {
  const root = document.getElementById("play");
  if (state.mode === "lab") {
    const w = walkthrough(state.lab.y, state.lab.m, state.lab.d, state.method);
    root.innerHTML = `
      <div class="lab-row">
        <input id="lab-d" type="number" min="1" max="31" value="${w.d}" aria-label="Day">
        <input id="lab-m" type="number" min="1" max="12" value="${w.m}" aria-label="Month">
        <input id="lab-y" type="number" min="1600" max="2299" value="${w.y}" aria-label="Year">
        <button class="cta cta-ghost" type="button" data-lab="today">Today</button>
        <button class="cta cta-ghost" type="button" data-lab="random" title="New date">${DICE} Random</button>
        <button class="cta cta-primary" type="button" data-lab="famous">Famous</button>
      </div>
      <div id="lab-view">${labWalkHtml(w)}</div>
    `;
    return;
  }

  const q = state.question;
  const lessonNav = state.mode === "learn"
    ? `<div class="lessons">${LESSONS.map((lesson, i) =>
      `<button type="button" data-lesson="${i}" class="${i === state.lesson ? "on" : ""}">${lesson.title}</button>`
    ).join("")}</div>
    <div class="lesson-copy">${LESSONS[state.lesson].copy}</div>`
    : "";

  const reason = state.answered
    ? reasonHtml(q)
    : state.hint
      ? `<p class="reason">${hintText(q, state.hint)}</p>`
      : "";

  root.innerHTML = `
    ${lessonNav}
    ${pinHtml()}
    ${promptHtml(q)}
    <p class="sub">${q.sub}</p>
    ${choiceButtons(q)}
    <div class="actions">
      <button class="cta cta-ghost" type="button" data-act="hint">Hint</button>
      <button class="cta cta-primary" type="button" data-act="next">${nextLabel()}</button>
    </div>
    ${reason}
  `;
}

function pinHtml() {
  const date = state.anchor;
  if (!date || !state.question || state.question.type === "full") return "";
  const hideLeap = state.question.type === "leap" && !state.answered;
  return `<p class="date-pin">${date.d} ${MONTHS[date.m].name} ${yearMark(date.y, hideLeap)}${diceBtn()}</p>`;
}

function nextLabel() {
  if (state.mode === "learn" && state.lesson >= LESSONS.length - 1) {
    return state.answered ? "New date" : "Skip";
  }
  return "Next";
}

function promptHtml(q) {
  const roll = q.type === "full" || q.type === "famous" ? diceBtn() : "";
  if (q.type === "leap" && q.walk) {
    return `<p class="prompt">${yearMark(q.walk.y, !state.answered)}</p>`;
  }
  if (q.type === "months" && q.walk) {
    return `<p class="prompt">${q.walk.month.name} ${yearMark(q.walk.y)}</p>`;
  }
  if ((q.type === "full" || q.type === "year" || q.type === "offset" || q.type === "famous") && q.walk) {
    const day = q.walk.d != null && q.type !== "year" ? `<b>${q.walk.d}</b> ` : "";
    const month = q.walk.month && q.type !== "year" ? `${q.walk.month.name} ` : "";
    return `<p class="prompt"><span>${day}${month}${yearMark(q.walk.y)}</span>${roll}</p>`;
  }
  return `<p class="prompt">${q.title}</p>`;
}

function hintText(q, level) {
  if (q.type === "days") return `${q.title[0]}… number sits in 0-6.`;
  const w = q.walk;
  if (!w) return "Use the sheet.";
  if (q.type === "leap") return "÷4 leap. Century years need ÷400.";
  if (q.type === "months") return w.month.tip;
  if (q.type === "centuries") return `${Math.floor(w.y / 100) % 4} in the 400-year cycle.`;
  if (level === 1) return `Century: ${w.centuryName.name} (${w.century}).`;
  if (level === 2) return w.year.steps.slice(0, 2).join(" · ");
  if (level === 3) return `Year share ${w.year.share}. Year Doomsday ${w.doomName.name}.`;
  if (level === 4) return `${w.month.name} anchor is ${w.monthDay}.`;
  return `Gap ${w.offset}.`;
}

function defaultSheetOpen() {
  const type = state.mode === "lab" ? "full" : state.question && state.question.type;
  if (!type || type === "full" || type === "famous") {
    const open = ["days", "sevens", "leap", "century", "months", "year"];
    if (state.method === "conway") open.splice(2, 0, "twelves");
    return new Set(open);
  }
  const map = {
    days: ["days"],
    leap: ["leap"],
    centuries: ["century"],
    months: ["months"],
    odd11: state.method === "conway" ? ["sevens", "twelves", "year"] : ["sevens", "year"],
    year: state.method === "conway" ? ["sevens", "twelves", "year"] : ["sevens", "year"],
    offset: ["months"],
  };
  return new Set(map[type] || ["year"]);
}

const FOLD_ICON = {
  days: `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="2.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 1.7v1.8M8 12.5v1.8M1.7 8h1.8M12.5 8h1.8M3.4 3.4l1.3 1.3M11.3 11.3l1.3 1.3M3.4 12.6l1.3-1.3M11.3 4.7l1.3-1.3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  sevens: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2h12v12H2zM2 6h12M2 10h12M6 2v12M10 2v12" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`,
  leap: `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="3" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 5.5v5M5.5 8h5" stroke="currentColor" stroke-width="1.2"/></svg>`,
  century: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13V6l5-3 5 3v7H3z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`,
  months: `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2 7h12M6 3v11M10 3v11" stroke="currentColor" stroke-width="1.2"/></svg>`,
  year: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 11c3-6 8-6 8 0" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="11.5" cy="11" r="1.4"/></svg>`,
  twelves: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`,
};

function foldBlock(key, title, body) {
  if (!state.sheetOpen) state.sheetOpen = defaultSheetOpen();
  const open = state.sheetOpen.has(key) ? " open" : "";
  const icon = FOLD_ICON[key] || FOLD_ICON.year;
  return `<details class="fold" data-fold="${key}"${open}>
    <summary><span class="fold-title">${icon}<span>${title}</span></span></summary>
    <div class="fold-body">${body}</div>
  </details>`;
}

function sevensGrid(live) {
  const y2 = live && live.y2;
  const work = live && live.year && live.year.t;
  const rem = live && live.year ? live.year.rem : null;
  const head = DAYS.map((day) => `<span class="sev-h d-${day.i}">${day.i}</span>`).join("");
  const cells = [];
  for (let n = 0; n <= 104; n += 1) {
    const r = n % 7;
    const cls = [`sev`, `d-${r}`];
    if (r === 0) cls.push("week");
    if (n === y2 || n === work) cls.push("hot");
    if (rem != null && r === rem) cls.push("col");
    cells.push(`<span class="${cls.join(" ")}" data-tip="${n} ≡ ${r} (mod 7)">${n}</span>`);
  }
  return `<div class="sev-head">${head}</div><div class="sev-grid">${cells.join("")}</div>`;
}

function twelvesGrid(live) {
  const y2 = live && live.y2;
  const dozens = y2 != null ? Math.floor(y2 / 12) : null;
  const leftover = y2 != null ? y2 % 12 : null;
  const rows = [];
  for (let n = 0; n <= 9; n += 1) {
    const prod = n * 12;
    const on = n === dozens;
    rows.push(`<div class="twelve-row${on ? " hot" : ""}" data-tip="${n} twelves is ${prod}">
      <b>${n}</b><span>×</span><span>12</span><span>=</span><strong>${prod}</strong>
    </div>`);
  }
  const left = [];
  for (let n = 0; n < 12; n += 1) {
    const fours = Math.floor(n / 4);
    const cls = ["sev"];
    if (n % 4 === 0) cls.push("week");
    if (n === leftover) cls.push("hot");
    left.push(`<span class="${cls.join(" ")}" data-tip="leftover ${n} has ${fours} fours">${n}</span>`);
  }
  return `<div class="twelve-table">${rows.join("")}</div>
    <p class="hook-label">Leftover</p>
    <div class="twelve-left">${left.join("")}</div>`;
}

function hookBtn(cls, tip, html, attrs = "") {
  return `<button type="button" class="hook ${cls}" data-tip="${escapeHtml(tip)}"${attrs}>${html}</button>`;
}

function monthGroup(label, group, live, hotMonth, coach) {
  const items = MONTHS.map((item, m) => ({ item, m })).filter((row) => row.item && row.item.group === group);
  return `<div class="hook-group">
    <p class="hook-label">${label}</p>
    <div class="hook-row">${items.map(({ item, m }) => {
      const used = live && live.leap ? item.leap : item.common;
      const mark = item.leap !== item.common ? `${item.common}/${item.leap}` : String(item.common);
      const extra = coach && m === hotMonth ? ` · use ${used}` : "";
      return hookBtn(
        `g-${group}${m === hotMonth ? " hot" : ""}`,
        item.tip,
        `<b>${item.short}</b><span>${item.hook}</span><small>${mark}${extra}</small>`
      );
    }).join("")}</div>
  </div>`;
}

function renderSheet() {
  const root = document.getElementById("sheet");
  const coach = state.sheet === "coach";
  const q = state.question;
  const live = state.mode === "lab"
    ? walkthrough(state.lab.y, state.lab.m, state.lab.d, state.method)
    : q && q.walk;
  const hotCentury = live ? Math.floor(live.y / 100) % 4 : -1;
  const hotMonth = live ? live.m || live.month && MONTHS.indexOf(live.month) : -1;

  const days = DAYS.map((day) => hookBtn(
    `d-${day.i}`,
    day.tip,
    `<b>${day.i}</b><span>${day.short}</span><small>${day.conway}</small>`
  )).join("");

  const centuries = CENTURIES.map((item) => hookBtn(
    `century${item.rem === hotCentury ? " hot" : ""}`,
    item.tip,
    `<b>${item.years}</b><span>${item.name} ${item.i}</span><small>${item.hook}</small>`,
    ` data-century="${item.rem}"`
  )).join("");

  let recipe = "";
  if (coach && live && live.year) {
    recipe = state.answered || state.mode === "lab" ? finalMath(live) : renderEqs(live.year.eqs);
  } else {
    recipe = state.method === "conway"
      ? renderEqs([
        { lhs: mk("year", "y"), rhs: "\\text{last two digits}" },
        { lhs: mk("share", "s"), rhs: `\\lfloor ${mk("year", "y")}/12 \\rfloor + (${mk("year", "y")} \\bmod 12) + \\lfloor (${mk("year", "y")} \\bmod 12)/4 \\rfloor` },
      ])
      : `${renderEqs([
        { lhs: mk("year", "y"), rhs: "\\text{last two digits}" },
        { lhs: SYM.t(), rhs: `\\text{odd+11 of } ${mk("year", "y")}` },
        { lhs: SYM.t(), op: "equiv", rhs: SYM.r(), mod: 7 },
        { lhs: `${SYM.seven()} ${SYM.minus()} ${SYM.r()}`, rhs: mk("share", "s") },
      ])}<p class="hook-help">Odd? +11. Halve. Odd? +11. That working total is t.</p>`;
  }

  const year = live && live.y;
  const hit = coach ? leapHit(year) : "";
  const leaps = [
    { id: "d4", label: "÷ 4", sub: "leap", tip: "If the year divides by 4, it is usually a leap year." },
    { id: "d100", label: "÷ 100", sub: "common", tip: "Century years drop the leap, unless they also divide by 400. 1900 is common." },
    { id: "d400", label: "÷ 400", sub: "leap", tip: "1600 and 2000 leap. 1700, 1800, 1900, 2100 common." },
  ].map((item) => hookBtn(
    `leap-rule ${item.sub}${item.id === hit ? " hot" : ""}`,
    item.tip,
    `<b>${item.label}</b><span>${item.sub}</span>`
  )).join("");

  root.innerHTML = [
    foldBlock("days", "Days", `<div class="hook-row days">${days}</div>`),
    foldBlock("leap", "Leap", `<div class="hook-row leap-rules">${leaps}</div>`),
    foldBlock("century", "Century", `<div class="hook-row centuries">${centuries}</div>`),
    foldBlock("months", "Months", [
      monthGroup("Doubles", "double", live, hotMonth, coach),
      monthGroup("9 to 5 at 7-11", "work", live, hotMonth, coach),
      monthGroup("Jan / Feb / Pi", "ends", live, hotMonth, coach),
    ].join("")),
    foldBlock("sevens", "Sevens", sevensGrid(live)),
    state.method === "conway" ? foldBlock("twelves", "Twelves", twelvesGrid(live)) : "",
    foldBlock("year", state.method === "conway" ? "12s" : "Odd+11", recipe),
  ].join("");
}

function syncChrome() {
  document.querySelectorAll("[data-mode]").forEach((btn) => {
    const on = btn.dataset.mode === state.mode;
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
  document.querySelectorAll("[data-sheet]").forEach((btn) => {
    btn.classList.toggle("on", btn.dataset.sheet === state.sheet);
  });
  document.getElementById("focus").value = state.focus;
  document.getElementById("range").value = state.range;
  document.getElementById("method").value = state.method;
  document.getElementById("focus").disabled = state.mode === "learn";
  document.body.classList.toggle("sheet-off", state.sheet === "off");
  document.getElementById("sheet").classList.toggle("is-off", state.sheet === "off");
}

function render() {
  syncChrome();
  renderPlay();
  renderSheet();
  renderScore();
  typeset();
  if (state.answered) {
    document.querySelector(".eq-final")?.scrollIntoView({ block: "nearest" });
  }
}

function bind() {
  document.querySelector("[data-mode]").closest(".seg").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-mode]");
    if (btn) setMode(btn.dataset.mode);
  });

  document.querySelector(".sheet-toggle").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-sheet]");
    if (!btn) return;
    state.sheet = btn.dataset.sheet;
    persist();
    render();
  });

  document.getElementById("focus").addEventListener("change", (event) => {
    state.focus = event.target.value;
    persist();
    showQuestion(nextType());
  });
  document.getElementById("range").addEventListener("change", (event) => {
    state.range = event.target.value;
    persist();
    if (state.mode === "lab") render();
    else showQuestion(nextType(), !dateInRange(state.anchor));
  });
  document.getElementById("method").addEventListener("change", (event) => {
    state.method = event.target.value;
    persist();
    if (state.mode === "lab") render();
    else showQuestion(nextType());
  });

  document.getElementById("sheet").addEventListener("toggle", (event) => {
    const fold = event.target;
    if (!fold.dataset || !fold.dataset.fold) return;
    if (!state.sheetOpen) state.sheetOpen = new Set();
    if (fold.open) state.sheetOpen.add(fold.dataset.fold);
    else state.sheetOpen.delete(fold.dataset.fold);
  });

  document.getElementById("sheet").addEventListener("click", (event) => {
    const century = event.target.closest("[data-century]");
    if (!century || state.mode === "lab") return;
    state.focus = "centuries";
    if (state.mode === "learn") {
      state.lesson = LESSONS.findIndex((lesson) => lesson.id === "centuries");
    }
    persist();
    showQuestion("centuries");
  });

  document.getElementById("play").addEventListener("click", (event) => {
    const lesson = event.target.closest("[data-lesson]");
    if (lesson) {
      setLesson(Number(lesson.dataset.lesson));
      return;
    }
    const act = event.target.closest("[data-act]");
    if (act && act.dataset.act === "hint") {
      hint();
      return;
    }
    if (act && act.dataset.act === "next") {
      nextQuestion();
      return;
    }
    if (act && act.dataset.act === "roll") {
      rollDate();
      return;
    }
    const lab = event.target.closest("[data-lab]");
    if (lab) {
      if (lab.dataset.lab === "today") {
        const now = new Date();
        state.lab = { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
      } else if (lab.dataset.lab === "famous") {
        const item = pick(FAMOUS);
        state.lab = { y: item.y, m: item.m, d: item.d };
      } else {
        const date = randomDate();
        state.lab = { y: date.y, m: date.m, d: date.d };
      }
      persist();
      render();
      return;
    }
    const choice = event.target.closest("[data-answer]");
    if (choice && state.mode !== "lab") answer(choice.dataset.answer);
  });

  document.getElementById("play").addEventListener("input", (event) => {
    if (!event.target.closest(".lab-row")) return;
    const y = Number(document.getElementById("lab-y").value);
    const m = Number(document.getElementById("lab-m").value);
    const d = Number(document.getElementById("lab-d").value);
    if (!y || !m || !d) return;
    const safeM = Math.min(12, Math.max(1, m));
    const safeD = Math.min(daysInMonth(y, safeM), Math.max(1, d));
    state.lab = { y, m: safeM, d: safeD };
    persist();
    refreshLabView();
  });

  window.addEventListener("keydown", (event) => {
    if (event.target.matches("input, select, textarea")) return;
    if (event.key >= "0" && event.key <= "6") {
      if (state.mode === "lab") return;
      answer(Number(event.key));
      return;
    }
    if (event.key === "h" || event.key === "H") hint();
    if (event.key === "r" || event.key === "R") {
      event.preventDefault();
      rollDate();
      return;
    }
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      if (state.mode !== "lab") nextQuestion();
    }
    if (event.key === "?") {
      state.sheet = state.sheet === "coach" ? "sheet" : state.sheet === "sheet" ? "off" : "coach";
      persist();
      render();
    }
  });
}

if (typeof document === "undefined") {
  const fails = verifyEngine();
  console.log(fails === 0 ? "calendar ok" : `calendar fail ${fails}`);
} else {
  bind();
  const fails = verifyEngine();
  if (fails) console.error(`Dayhooks: ${fails} calendar mismatches`);
  if (state.mode === "lab") render();
  else showQuestion(nextType());
}
