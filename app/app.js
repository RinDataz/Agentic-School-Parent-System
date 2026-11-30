/* Madrasati redesign · clickable prototype
   One shared state drives both the parent app and the school console, so a decision
   made in the console shows up on the parent's phone straight away (and across tabs). */
(() => {
  "use strict";
  const STR = window.STR, SEED = window.SEED;
  const KEY = "madrasati-proto-v4";
  const BASE = new Date(2026, 10, 29, 9, 40).getTime(); // demo "now": Sun 29 Nov 2026, 09:40
  const START = Date.now();
  const now = () => new Date(BASE + (Date.now() - START));

  /* ---------- state ---------- */
  const fresh = () => ({
    lang: "ar",
    view: window.innerWidth >= 1100 ? "both" : "parent",
    route: "home", thread: null,
    absence: { status: "unexcused" }, // unexcused | submitted | excused | rejected
    late: { status: "unexcused" }, // Faisal arrived late today
    exKind: "absence",
    form: { status: "pending" },
    meeting: { status: "open" }, // open | confirmed | declined
    pickup: null,
    myMsgs: [],
    decisions: {}, // seed item id -> { status, reason, at }
    log: [], // { kind, who, status, at }
    ctab: "excuses",
  });
  let st = load() || fresh();
  const ui = { ex: {}, pk: {}, meet: { mode: "call" }, sheet: null, decline: "", reject: null, rejectText: "", composer: "", toast: null, focus: null };

  function load() {
    try { const raw = localStorage.getItem(KEY); return raw ? Object.assign(fresh(), JSON.parse(raw)) : null; } catch { return null; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* storage unavailable: state lives in memory */ } }
  window.addEventListener("storage", (e) => { if (e.key === KEY) { const s = load(); if (s) { const keep = { lang: st.lang, view: st.view, route: st.route, thread: st.thread, ctab: st.ctab }; st = Object.assign(s, keep); render(); } } });

  /* ---------- helpers ---------- */
  const t = (k) => STR[st.lang][k];
  const AR = "٠١٢٣٤٥٦٧٨٩";
  const num = (s) => st.lang === "ar" ? String(s).replace(/\d/g, (d) => AR[d]) : String(s);
  const hm = (d = now()) => num(`${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = (o) => (o && typeof o === "object" ? o[st.lang] : o);
  const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const fromMin = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
  const CHECK = `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
  const raw = (d = now()) => `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
  const kb = (b) => b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`;

  function toast(text) {
    ui.toast = { text, id: Math.random() };
    const id = ui.toast.id;
    setTimeout(() => { if (ui.toast && ui.toast.id === id) { ui.toast = null; render(); } }, 2600);
  }
  function commit(fn) { fn(); save(); render(); }

  /* ---------- parent: home ---------- */
  function inboxItems() {
    const items = [];
    if (st.meeting.status === "open") items.push({ child: t("lama"), ...t("itemMeeting"), act: "open-thread", arg: "hessa" });
    if (st.absence.status === "unexcused") items.push({ child: t("lama"), ...t("itemExcuse"), act: "excuse", arg: "absence" });
    if (st.late.status === "unexcused") items.push({ child: t("faisal"), ...t("itemLate"), act: "excuse", arg: "late" });
    if (st.absence.status === "rejected") items.push({ child: t("lama"), title: t("itemRejected").title, due: st.absence.rejectReason, action: t("itemRejected").action, act: "open-thread", arg: "hessa" });
    if (st.form.status === "pending") items.push({ child: t("faisal"), ...t("itemForm"), act: "sheet", arg: "form" });
    return items;
  }

  function home() {
    const items = inboxItems();
    const todo = items.length
      ? `<div class="sec-head"><h2 class="section-title" id="todo-t">${esc(t("todo"))}</h2><span class="count">${num(items.length)}</span></div>
         <ul class="list inbox" aria-labelledby="todo-t">
           ${items.map((i) => `<li class="inbox-item">
               <div class="grow"><span class="who">${esc(i.child)}</span>
               <span class="title">${esc(i.title)}</span>
               ${i.due ? `<span class="due">${esc(i.due)}</span>` : ""}</div>
               <button class="btn sm" data-act="${i.act}" data-arg="${i.arg}">${esc(i.action)}</button>
             </li>`).join("")}
         </ul>`
      : `<div class="clear" data-testid="all-clear"><span class="clear-ico" aria-hidden="true">${CHECK.replace(/30/g, "18")}</span>
           <div><b>${esc(t("clearTitle"))}</b><span class="small">${esc(t("clearSub")(hm()))}</span></div></div>`;

    let pk = "";
    if (st.pickup && ["pending", "approved", "rejected"].includes(st.pickup.status)) {
      const c = t(st.pickup.child), tm = num(st.pickup.time);
      pk = `<button class="row-link" data-act="tab" data-arg="pickup">
              <span>${esc(t("pickupCard")[st.pickup.status](c, tm))}</span><span class="chev" aria-hidden="true">${st.lang === "ar" ? "‹" : "›"}</span></button>`;
    }

    const a = st.absence.status;
    const lamaPill = { unexcused: ["warn", "absent"], submitted: ["wait", "submitted"], excused: ["ok", "excused"], rejected: ["warn", "rejected"] }[a];
    const lamaNote = a !== "unexcused" && st.absence.sentAt ? `<p class="note">${esc(t("noteExcuse")(num(st.absence.sentAt)))}</p>` : "";
    const l = st.late.status;
    const faisalPill = { unexcused: ["wait", "late"], submitted: ["wait", "submitted"], excused: ["ok", "excused"], rejected: ["warn", "rejected"] }[l];
    const faisalNote = [l !== "unexcused" && st.late.sentAt ? t("noteExcuse")(num(st.late.sentAt)) : "", st.form.status === "done" ? t("noteForm")(num(st.form.at)) : ""]
      .filter(Boolean).map((n) => `<p class="note">${esc(n)}</p>`).join("");

    const child = (key, school, stats, pill, note) => `
      <article class="child" data-testid="child-${key}">
        <div class="row between"><div><div class="name">${esc(t(key))}</div><p class="meta">${esc(school)}</p></div>
        <span class="pill ${pill[0]}">${esc(t("pill")[pill[1]])}</span></div>
        <dl class="stats">
          <div><dt>${esc(t("stAttend"))}</dt><dd>${esc(stats[0])}</dd></div>
          <div><dt>${esc(t("stGrade"))}</dt><dd>${esc(stats[1])}</dd></div>
          <div><dt>${esc(t("stHw"))}</dt><dd>${esc(stats[2])}</dd></div>
        </dl>${note}
      </article>`;

    return `
      <header class="page-head"><h1 class="h-page">${esc(t("greeting"))}</h1><p class="meta">${esc(t("today"))}</p></header>
      ${todo}${pk}
      <h2 class="section-title">${esc(t("kids"))}</h2>
      ${child("lama", t("lamaSchool"), t("lamaStats"), lamaPill, lamaNote)}
      ${child("faisal", t("faisalSchool"), t("faisalStats"), faisalPill, faisalNote)}`;
  }

  /* ---------- parent: excuse ---------- */
  const nav = (title, back = "home") => `<nav class="nav"><button data-act="go" data-arg="${back}">${st.lang === "ar" ? "→" : "←"} ${esc(t("back"))}</button><span class="title">${esc(title)}</span><span style="width:60px"></span></nav>`;

  const exRec = () => st[st.exKind] || st.absence;
  const exText = (k) => st.exKind === "late" ? t("late")[k] : t(k);
  const exReasons = () => st.exKind === "late" ? t("lateReasons") : t("reasons");

  function excuse() {
    if (exRec().status !== "unexcused") return excuseStatus();
    const ex = ui.ex, other = ex.reason === "other", len = (ex.note || "").trim().length;
    const blocked = other && len < 20;
    return `${nav(t("excuseNav"))}
      <h1 class="h-page">${esc(exText("excuseQ"))}</h1>
      <p class="meta">${esc(exText("excuseMeta"))}</p>
      <span class="field-label" id="reason-l">${esc(t("reasonLabel"))}</span>
      <div class="chips" role="radiogroup" aria-labelledby="reason-l" id="reason-group" tabindex="-1">
        ${Object.entries(exReasons()).map(([k, v]) => `<button class="chip" role="radio" aria-checked="${ex.reason === k}" data-act="ex-reason" data-arg="${k}">${esc(v)}</button>`).join("")}
      </div>
      ${ex.err === "reason" ? `<p class="error" role="alert">${esc(t("chooseReason"))}</p>` : ""}
      <label class="field-label" for="ex-note">${other ? esc(t("noteLabelOther")) : `${esc(t("noteLabel"))} <span>${esc(t("optional"))}</span>`}</label>
      <textarea id="ex-note" rows="3" data-input="ex-note">${esc(ex.note || "")}</textarea>
      <p class="hint" id="ex-min" ${blocked ? "" : "hidden"}>${esc(num(t("noteMin")(20)))}</p>
      <input type="file" id="ex-file" class="sr-only" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" data-file="ex">
      ${ex.file
        ? `<div class="attach has"><span class="grow"><b>${esc(ex.file.name)}</b> <span class="small">${esc(num(kb(ex.file.size)))}</span></span><button class="link" data-act="ex-unfile">${esc(t("attachRemove"))}</button></div>`
        : `<label class="attach" for="ex-file"><span class="plus" aria-hidden="true">+</span><span class="grow"><b>${esc(t("attachTitle"))}</b> <span class="small">${esc(t("attachSub"))}</span></span></label>`}
      ${ex.fileErr ? `<p class="error" role="alert">${esc(t("fileError"))}</p>` : ""}
      <div class="footer-action"><button class="btn block" id="ex-send" data-act="ex-send" ${blocked ? "disabled" : ""}>${esc(t("send"))}</button></div>`;
  }

  function excuseSent() {
    return `<div class="done">
      <div class="done-mark" aria-hidden="true">${CHECK}</div>
      <h1 class="h-page">${esc(t("sentTitle"))}</h1>
      <div class="footer-action stack">
        <button class="btn block" data-act="go" data-arg="home">${esc(t("backHome"))}</button>
        ${st.view === "parent" ? `<button class="btn block quiet" data-act="view" data-arg="both">${esc(t("seeSchool"))}</button>` : ""}
        <button class="btn block text danger" data-act="ex-withdraw">${esc(t("withdraw"))}</button>
      </div></div>`;
  }

  function excuseStatus() {
    const a = exRec(), k = a.status;
    const pill = { submitted: "wait", excused: "ok", rejected: "warn" }[k];
    return `${nav(t("excuseNav"))}
      <h1 class="h-page">${esc(exText("excuseQ"))}</h1>
      <p class="meta">${esc(exText("excuseMeta"))}</p>
      <dl class="kv card">
        <div><dt>${esc(t("reasonLabel"))}</dt><dd>${esc(exReasons()[a.reason])}</dd></div>
        ${a.note ? `<div><dt>${esc(t("noteLabel"))}</dt><dd>${esc(a.note)}</dd></div>` : ""}
        ${a.file ? `<div><dt>${esc(t("attachTitle"))}</dt><dd>${esc(a.file.name)}</dd></div>` : ""}
        <div><dt>${esc(t("statusLabel"))}</dt><dd><span class="pill ${pill}">${esc(t("statusTitle")[k])}</span></dd></div>
        ${k === "rejected" ? `<div><dt>${esc(t("rejectReasonLabel"))}</dt><dd>${esc(a.rejectReason)}</dd></div>` : ""}
      </dl>
      <div class="footer-action stack">
        ${k === "rejected" ? `<button class="btn block" data-act="open-thread" data-arg="hessa">${esc(t("itemRejected").action)}</button>` : ""}
        ${k === "submitted" ? `<button class="btn block text danger" data-act="ex-withdraw">${esc(t("withdraw"))}</button>` : ""}
      </div>`;
  }

  /* ---------- parent: pickup ---------- */
  const TIMES = ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30"];

  function pickup() {
    const p = st.pickup;
    if (p && (p.status === "pending" || p.status === "approved")) return pickupStatus();
    const pk = ui.pk;
    pk.child = pk.child || "lama";
    const radio = (group, k, label, sub) => `<button class="chip" role="radio" aria-checked="${pk[group] === k}" data-act="pk" data-arg="${group}:${k}">${esc(label)}${sub ? ` <span class="chip-sub">${esc(sub)}</span>` : ""}</button>`;
    const group = (id, label, inner, cls = "") => `<span class="field-label" id="${id}">${esc(label)}</span><div class="chips ${cls}" role="radiogroup" aria-labelledby="${id}">${inner}</div>`;
    const rejected = p && p.status === "rejected"
      ? `<dl class="kv card warn-card"><div><dt>${esc(t("rejectedTitle"))}</dt><dd>${esc(p.rejectReason)}</dd></div></dl>` : "";
    return `<header class="page-head"><h1 class="h-page">${esc(t("pickupQ"))}</h1><p class="meta">${esc(t("today"))}</p></header>
      ${rejected}
      ${group("pk-child", t("pickupChild"), radio("child", "lama", t("lama")) + radio("child", "faisal", t("faisal")))}
      ${group("pk-time", t("pickupTime"), TIMES.map((x) => radio("time", x, num(x))).join(""), "times")}
      ${group("pk-who", t("pickupWho"), radio("collector", "me", t("me")) + radio("collector", "sara", t("sara"), t("saraSub")))}
      ${group("pk-why", t("pickupReason"), Object.entries(t("pReasons")).map(([k, v]) => radio("reason", k, v)).join(""))}
      ${pk.err ? `<p class="error" role="alert">${esc(t("pickupMissing"))}</p>` : ""}
      <div class="footer-action"><button class="btn block" data-act="pk-send">${esc(t("pickupSend"))}</button></div>`;
  }

  function pickupStatus() {
    const p = st.pickup, c = t(p.child), start = p.time, end = fromMin(toMin(p.time) + 60);
    const win = `${num(start)}–${num(end)}`;
    const collector = p.collector === "me" ? (st.lang === "ar" ? "نورة" : "Noura") : t("sara");
    const kv = `<dl class="kv">
        <div><dt>${esc(t("passChild"))}</dt><dd>${esc(c)}</dd></div>
        <div><dt>${esc(t("passWindow"))}</dt><dd>${esc(win)}</dd></div>
        <div><dt>${esc(t("passCollector"))}</dt><dd>${esc(collector)}</dd></div>
      </dl>`;
    const cancel = `<div class="footer-action"><button class="btn block text danger" data-act="pk-cancel">${esc(t("cancelPickup"))}</button></div>`;
    if (p.status === "pending") {
      return `<header class="page-head"><h1 class="h-page">${esc(t("pickupQ"))}</h1></header>
        <section class="card"><div class="row between"><b>${esc(c)}</b><span class="pill wait">${esc(t("pendingTitle"))}</span></div>
        ${p.child === "faisal" ? `<p class="small" style="margin:6px 0 0">${esc(t("pickupRouted")(t("routedSchool")))}</p>` : ""}
        ${kv}</section>${cancel}`;
    }
    const nowMin = now().getHours() * 60 + now().getMinutes();
    const valid = nowMin >= toMin(start);
    if (p.collector === "sara") {
      return `<header class="page-head"><h1 class="h-page">${esc(t("passTitle"))}</h1></header>
        <section class="card" data-testid="pass"><div class="row between"><b>${esc(t("passIssuedTo"))}</b><span class="pill line">${esc(t("passNotUsed"))}</span></div>${kv}</section>${cancel}`;
    }
    return `<header class="page-head"><h1 class="h-page">${esc(t("passTitle"))}</h1></header>
      <section class="card pass" data-testid="pass">
        <div class="row between"><b>${esc(c)} · ${esc(num("5/2"))}</b><span class="pill ${valid ? "ok" : "wait"}">${esc(valid ? t("passValid") : t("passFrom")(num(start)))}</span></div>
        <div class="qr-wrap" id="qr" role="img" aria-label="QR">${qr(slotSeed())}</div>
        <div class="ring" id="ring">${ring()}</div>
        ${kv}</section>${cancel}`;
  }

  // a rotating, single-use looking code. In production the code is signed server-side (REQ-012).
  const slotSeed = () => Math.floor(Date.now() / 30000);
  function qr(seed) {
    const n = 25; let s = seed * 2654435761 % 4294967296;
    const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
    const finder = (x, y) => { for (const [fx, fy] of [[0, 0], [n - 7, 0], [0, n - 7]]) { const dx = x - fx, dy = y - fy; if (dx >= 0 && dx < 7 && dy >= 0 && dy < 7) return (dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4)) ? 1 : 0; if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) return 0; } return -1; };
    let r = "";
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const f = finder(x, y); const on = f === -1 ? rnd() > 0.52 : f; if (on) r += `M${x} ${y}h1v1h-1z`; }
    return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" data-seed="${seed}"><path d="${r}" fill="#0E0E0E"/></svg>`;
  }
  function ring() {
    const left = 30 - (Math.floor(Date.now() / 1000) % 30), C = 2 * Math.PI * 9;
    return `<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" fill="none" stroke="#E5E7E4" stroke-width="3"/><circle cx="11" cy="11" r="9" fill="none" stroke="var(--accent)" stroke-width="3" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - left / 30)}"/></svg><span>${esc(num(t("passRing")(left)))}</span>`;
  }
  setInterval(() => {
    const q = document.getElementById("qr"), rg = document.getElementById("ring");
    if (rg) rg.innerHTML = ring();
    if (q && q.firstElementChild && Number(q.firstElementChild.dataset.seed) !== slotSeed()) q.innerHTML = qr(slotSeed());
  }, 1000);

  /* ---------- parent: messages ---------- */
  function messages() {
    const rows = ["hessa", "maha", "fajr"].map((k) => {
      const th = t("threads")[k], unread = k === "hessa" && st.meeting.status === "open";
      return `<li><button class="thread-row" data-act="open-thread" data-arg="${k}">
          <span class="avatar" aria-hidden="true">${esc(t("teacherName")[k])}</span>
          <span class="grow"><span class="row between"><b>${esc(th.title)}</b><span class="small">${esc(t("msgTimes")[k])}</span></span>
          <span class="small" style="display:block">${esc(th.who)}</span></span>
          ${unread ? `<span class="unread-dot" aria-label="new"></span>` : ""}</button></li>`;
    }).join("");
    return `<header class="page-head"><h1 class="h-page">${esc(t("msgTitle"))}</h1></header><ul class="list">${rows}</ul>`;
  }

  function meetingCard() {
    const m = st.meeting;
    if (m.status === "confirmed") {
      return `<div class="card" data-testid="meeting-confirmed"><div class="row between"><b>${esc(t("meetDone"))}</b><span class="pill ok">${CHECK.replace(/30/g, "12")}</span></div>
        <p class="small" style="margin:4px 0 0">${esc(t("meetDoneSub")(t("slots")[m.slot], t("modes")[m.mode]))}</p></div>`;
    }
    if (m.status === "declined") {
      return `<div class="card"><b>${esc(t("declined"))}</b><p class="small" style="margin:4px 0 0">${esc(m.reason)}</p></div>`;
    }
    const mt = ui.meet;
    return `<section class="card meeting" aria-labelledby="meet-t">
      <div class="row between"><b id="meet-t">${esc(t("meetTitle"))}</b><span class="small">${esc(t("meetSub"))}</span></div>
      <span class="field-label" id="slot-l">${esc(t("meetPick"))}</span>
      <div class="list slots" role="radiogroup" aria-labelledby="slot-l">
        ${t("slots").map((s, i) => `<button class="slot" role="radio" aria-checked="${mt.slot === i}" data-act="slot" data-arg="${i}"><span>${esc(s)}</span><span class="tick" aria-hidden="true"></span></button>`).join("")}
      </div>
      <span class="field-label" id="mode-l">${esc(t("meetMode"))}</span>
      <div class="chips" role="radiogroup" aria-labelledby="mode-l">
        ${Object.entries(t("modes")).map(([k, v]) => `<button class="chip" role="radio" aria-checked="${mt.mode === k}" data-act="mode" data-arg="${k}">${esc(v)}</button>`).join("")}
      </div>
      <div class="row" style="margin-top:16px;gap:8px">
        <button class="btn grow" data-act="meet-confirm" ${mt.slot == null ? "disabled" : ""}>${esc(t("meetConfirm"))}</button>
        <button class="btn quiet" data-act="sheet" data-arg="decline">${esc(t("meetDecline"))}</button></div>
    </section>`;
  }

  function thread() {
    const k = st.thread || "hessa", th = t("threads")[k];
    const mine = st.myMsgs.filter((m) => m.thread === k).map((m) => `<div class="bubble me">${esc(m.text)}<span class="time">${esc(num(m.at))} · ${esc(t("delivered"))}</span></div>`).join("");
    return `${nav(th.title, "messages")}
      <div class="row between thread-meta"><span class="small">${esc(th.who)}</span><span class="pill line">${esc(th.audience)}</span></div>
      <div class="msgs">
        <div class="bubble">${esc(t("msgs")[k])}<span class="time">${esc(t("msgTimes")[k])}</span></div>
        ${k === "hessa" ? meetingCard() : ""}
        ${mine}
      </div>
      <div class="composer"><label class="sr-only" for="composer">${esc(t("composerPh"))}</label>
        <textarea id="composer" rows="1" data-input="composer" placeholder="${esc(t("composerPh"))}">${esc(ui.composer)}</textarea>
        <button class="btn" data-act="msg-send">${esc(t("sendMsg"))}</button></div>
      ${k === "hessa" ? `<p class="hint">${esc(t("hours"))}</p>` : ""}`;
  }

  /* ---------- sheets ---------- */
  function sheet() {
    if (ui.sheet === "form") {
      return `<div class="sheet-backdrop" data-act="sheet-close"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-t" data-stop>
        <div class="grab"></div>
        <h2 id="sheet-t" class="h-sheet">${esc(t("formTitle"))}</h2><p class="meta">${esc(t("formMeta"))}</p>
        <p class="field-label">${esc(t("formQ"))}</p>
        <div class="row" style="gap:8px"><button class="btn grow" data-act="form" data-arg="yes">${esc(t("formYes"))}</button>
        <button class="btn quiet grow" data-act="form" data-arg="no">${esc(t("formNo"))}</button></div></div></div>`;
    }
    if (ui.sheet === "decline") {
      return `<div class="sheet-backdrop" data-act="sheet-close"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-t" data-stop>
        <div class="grab"></div><label id="sheet-t" class="h-sheet" for="decline">${esc(t("declineTitle"))}</label>
        <textarea id="decline" rows="3" style="margin-top:12px" data-input="decline">${esc(ui.decline)}</textarea>
        ${ui.declineErr ? `<p class="error" role="alert">${esc(t("declineReq"))}</p>` : ""}
        <button class="btn block" style="margin-top:14px" data-act="decline-send">${esc(t("declineSend"))}</button></div></div>`;
    }
    return "";
  }

  /* ---------- parent shell ---------- */
  function parent() {
    const r = st.route;
    const body = r === "excuse" ? excuse() : r === "excuse-sent" ? excuseSent() : r === "pickup" ? pickup() : r === "messages" ? messages() : r === "thread" ? thread() : home();
    const tab = r === "thread" ? "messages" : ["home", "pickup", "messages"].includes(r) ? r : null;
    const unread = st.meeting.status === "open" ? 1 : 0;
    const tabs = ["home", "pickup", "messages"].map((k) => `<button data-act="tab" data-arg="${k}" ${tab === k ? 'aria-current="page"' : ""}><span class="lbl">${esc(t("tabs")[k])}${k === "messages" && unread ? `<span class="badge" aria-label="${num(unread)}">${num(unread)}</span>` : ""}</span></button>`).join("");
    return `<div class="phone" data-testid="parent-app">
      <div class="status" aria-hidden="true"><span>${hm()}</span><span>5G ▮▮▮</span></div>
      <main class="screen" id="screen" data-route="${r}">${body}</main>
      ${tab ? `<nav class="tabbar" aria-label="tabs">${tabs}</nav>` : ""}
      ${sheet()}
      ${ui.toast ? `<div class="toast" role="status">${esc(ui.toast.text)}</div>` : ""}
    </div>`;
  }

  /* ---------- school console ---------- */
  function excuseQueue() {
    const q = [];
    if (st.absence.status === "submitted") {
      const a = st.absence;
      q.push({ id: "x-lama", name: L(SEED.people.lama), cls: SEED.people.lama.cls, date: st.lang === "ar" ? "الأحد ٢٩ نوفمبر" : "Sun 29 Nov", periods: t("p13"), reason: t("reasons")[a.reason], note: a.note, file: a.file && a.file.name, by: t("mother"), at: num(a.sentAt), isNew: true });
    }
    for (const x of SEED.excuses) if (!st.decisions[x.id]) q.push({ id: x.id, name: L(SEED.people[x.who]), cls: SEED.people[x.who].cls, date: L(x.date), periods: t(x.periods), reason: t("reasons")[x.reason], note: L(x.note), file: x.file, by: L(x.by), at: L(x.at), late: x.late });
    return q;
  }
  function pickupQueue() {
    const q = [];
    const p = st.pickup;
    if (p && p.child === "lama" && p.status === "pending") q.push({ id: "p-lama", name: L(SEED.people.lama), cls: SEED.people.lama.cls, time: p.time, reason: t("pReasons")[p.reason], collector: p.collector === "me" ? t("mother") : `${t("sara")} (${t("caregiver")})`, by: t("mother"), at: num(p.at), isNew: true });
    for (const x of SEED.pickups) if (!st.decisions[x.id]) q.push({ id: x.id, name: L(SEED.people[x.who]), cls: SEED.people[x.who].cls, time: x.time, reason: t("pReasons")[x.reason], collector: L(x.collector), by: L(x.by), at: L(x.at) });
    return q;
  }

  function rejectBox(id) {
    if (ui.reject !== id) return "";
    return `<div class="reject-box"><label class="field-label" for="rj-${id}">${esc(t("rejectLabel"))}</label>
      <textarea id="rj-${id}" rows="2" data-input="reject">${esc(ui.rejectText)}</textarea>
      ${ui.rejectErr ? `<p class="error" role="alert">${esc(t("reasonReq"))}</p>` : ""}
      <div class="row end"><button class="btn quiet sm" data-act="c-undo">${esc(t("undo"))}</button><button class="btn sm danger-fill" data-act="c-reject-confirm" data-arg="${id}">${esc(t("confirmReject"))}</button></div></div>`;
  }

  function consoleView() {
    const ex = excuseQueue(), pk = pickupQueue();
    const late = ex.filter((x) => x.late).length;
    const tab = st.ctab;
    const tabBtn = (k, n) => `<button data-act="ctab" data-arg="${k}" ${tab === k ? 'aria-current="page"' : ""}><span>${esc(t("cTabs")[k])}</span>${n == null ? "" : `<span class="count ${n ? "" : "zero"}">${num(n)}</span>`}</button>`;
    const tags = (x) => `${x.isNew ? `<span class="pill accent">${esc(t("newTag"))}</span>` : ""}${x.late ? `<span class="pill warn">${esc(t("lateTag"))}</span>` : ""}`;
    const empty = (txt) => `<div class="empty">${esc(txt)}</div>`;

    let list = "";
    if (tab === "excuses") {
      list = ex.length ? `<div class="q-list">${ex.map((x) => `<article class="q-item ${x.isNew ? "new" : ""}" data-testid="q-${x.id}">
          <div class="grow">
            <div class="row wrap"><b>${esc(x.name)}</b><span class="small">${esc(num(x.cls))}</span>${tags(x)}</div>
            <div class="facts"><span>${esc(x.date)} · ${esc(x.periods)}</span><span>${esc(x.reason)}</span><span>${esc(t("sentBy")(x.by, x.at))}</span></div>
            ${x.note ? `<p class="q-note">${esc(x.note)}</p>` : ""}
            ${x.file ? `<span class="file-chip">${esc(x.file)}</span>` : ""}
          </div>
          <div class="actions"><button class="btn sm" data-act="c-accept" data-arg="${x.id}">${esc(t("accept"))}</button><button class="btn sm quiet" data-act="c-reject" data-arg="${x.id}">${esc(t("reject"))}</button></div>
          ${rejectBox(x.id)}
        </article>`).join("")}</div>` : empty(t("allDone"));
    } else if (tab === "pickups") {
      list = pk.length ? `<div class="q-list">${pk.map((x) => `<article class="q-item ${x.isNew ? "new" : ""}" data-testid="q-${x.id}">
          <div class="grow">
            <div class="row wrap"><b>${esc(x.name)}</b><span class="small">${esc(num(x.cls))}</span>${tags(x)}</div>
            <div class="facts"><span><b>${esc(num(x.time))}</b></span><span>${esc(x.reason)}</span><span>${esc(t("collector")(x.collector))}</span><span>${esc(t("reqBy")(x.by, x.at))}</span></div>
          </div>
          <div class="actions"><button class="btn sm" data-act="c-approve" data-arg="${x.id}">${esc(t("approve"))}</button><button class="btn sm quiet" data-act="c-reject" data-arg="${x.id}">${esc(t("reject"))}</button></div>
          ${rejectBox(x.id)}
        </article>`).join("")}</div>` : empty(t("allDone"));
    } else {
      list = st.log.length ? `<div class="q-list">${st.log.slice().reverse().map((d) => `<div class="done-row"><span><b>${esc(L(SEED.people[d.who]))}</b> · ${esc(t("kind")[d.kind])}</span><span class="pill ${d.status === "rejected" ? "warn" : "ok"}">${esc(t("decided")[d.status])}</span><span class="small">${esc(num(d.at))}</span></div>`).join("")}</div>`
        : empty(t("noDecisions"));
    }

    return `<div class="console" data-testid="console">
      <aside class="side"><div class="who"><b>${esc(t("cName"))}</b><span>${esc(t("cRole"))}</span></div>
        ${tabBtn("excuses", ex.length)}${tabBtn("pickups", pk.length)}${tabBtn("done", null)}</aside>
      <section class="main"><h1 class="h-page">${esc(t("cHello"))}</h1><p class="meta">${esc(t("cSub"))}</p>
        <div class="kpis"><div class="kpi"><span>${esc(t("kExc"))}</span><b>${num(ex.length)}</b></div>
          <div class="kpi"><span>${esc(t("kPick"))}</span><b>${num(pk.length)}</b></div>
          <div class="kpi ${late ? "hot" : ""}"><span>${esc(t("kLate"))}</span><b>${num(late)}</b></div></div>
        ${list}</section></div>`;
  }

  /* ---------- render ---------- */
  const root = document.getElementById("app");
  function render() {
    const scr = document.getElementById("screen");
    const keep = scr && scr.dataset.route === st.route ? scr.scrollTop : 0;
    const focusId = document.activeElement && document.activeElement.id;
    document.documentElement.lang = st.lang;
    document.documentElement.dir = t("dir");
    document.title = st.lang === "ar" ? "مدرستي · إعادة تصميم (تصوّر مستقل)" : "Madrasati redesign (independent concept)";
    const seg = (k, label) => `<button data-act="view" data-arg="${k}" aria-pressed="${st.view === k}">${esc(label)}</button>`;
    let html = `
      <header class="shell-bar"><div class="brand"><b>${esc(t("brand"))}</b><span>${esc(t("brandSub"))}</span></div>
        <div class="seg" role="group" aria-label="view">${seg("parent", t("viewParent"))}${seg("school", t("viewSchool"))}${seg("both", t("viewBoth"))}</div>
        <button class="btn sm lang" data-act="lang" lang="${st.lang === "ar" ? "en" : "ar"}">${esc(t("langName"))}</button>
        <button class="shell-link" data-act="reset">${esc(t("reset"))}</button></header>
      <div class="stage" data-view="${st.view}">
        <div id="parent-wrap"><p class="stage-label">${esc(t("labelParent"))}</p>${parent()}</div>
        <div id="console-root"><p class="stage-label">${esc(t("labelSchool"))}</p>${consoleView()}</div>
      </div>
      <p class="disclaimer">${esc(t("disclaimer"))}</p>`;
    // In Arabic the middle dot reads like the Arabic-Indic zero (٠), so use a bullet as the separator.
    if (st.lang === "ar") html = html.split(" · ").join(" • ");
    root.innerHTML = html;
    const ns = document.getElementById("screen");
    if (ns) ns.scrollTop = keep;
    const explicit = ui.focus, f = explicit || focusId;
    ui.focus = null;
    if (f) { const el = document.getElementById(f); if (el) { el.focus({ preventScroll: true }); if (explicit) el.scrollIntoView({ block: "center" }); } }
  }

  /* ---------- events ---------- */
  const go = (r) => { st.route = r; ui.sheet = null; const s = document.getElementById("screen"); if (s) s.scrollTop = 0; };

  root.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    if (el.dataset.act === "sheet-close" && e.target.closest("[data-stop]")) return;
    const a = el.dataset.act, arg = el.dataset.arg;
    switch (a) {
      case "lang": commit(() => { st.lang = st.lang === "ar" ? "en" : "ar"; }); break;
      case "view": commit(() => { st.view = arg; }); break;
      case "reset": try { localStorage.removeItem(KEY); } catch {} st = fresh(); Object.assign(ui, { ex: {}, pk: {}, meet: { mode: "call" }, sheet: null, reject: null, rejectText: "", composer: "", decline: "", toast: null }); save(); render(); break;
      case "go": commit(() => go(arg)); break;
      case "tab": commit(() => go(arg)); break;
      case "open-thread": commit(() => { go("thread"); st.thread = arg; }); break;
      case "sheet": ui.sheet = arg; ui.declineErr = false; render(); if (arg === "decline") document.getElementById("decline")?.focus(); break;
      case "sheet-close": ui.sheet = null; render(); break;

      case "ex-reason": ui.ex.reason = arg; ui.ex.err = null; render(); break;
      case "ex-unfile": ui.ex.file = null; render(); break;
      case "ex-send": {
        if (!ui.ex.reason) { ui.ex.err = "reason"; ui.focus = "reason-group"; render(); break; }
        if (ui.ex.reason === "other" && (ui.ex.note || "").trim().length < 20) break;
        commit(() => { st[st.exKind] = { status: "submitted", reason: ui.ex.reason, note: (ui.ex.note || "").trim(), file: ui.ex.file || null, sentAt: raw() }; ui.ex = {}; go("excuse-sent"); });
        break;
      }
      case "ex-withdraw": commit(() => { st[st.exKind] = { status: "unexcused" }; go("home"); toast(t("withdrawn")); }); break;
      case "excuse": commit(() => { if (st.exKind !== arg) ui.ex = {}; st.exKind = arg; go("excuse"); }); break;

      case "pk": { const i = arg.indexOf(":"), g = arg.slice(0, i), v = arg.slice(i + 1); ui.pk[g] = v; ui.pk.err = false; render(); break; }
      case "pk-send": {
        const p = ui.pk;
        if (!p.time || !p.collector || !p.reason) { p.err = true; render(); break; }
        commit(() => { st.pickup = { child: p.child || "lama", time: p.time, collector: p.collector, reason: p.reason, status: "pending", at: raw() }; ui.pk = {}; });
        break;
      }
      case "pk-cancel": commit(() => { st.pickup = Object.assign(st.pickup, { status: "cancelled" }); toast(t("cancelled")); }); break;

      case "slot": ui.meet.slot = Number(arg); render(); break;
      case "mode": ui.meet.mode = arg; render(); break;
      case "meet-confirm": if (ui.meet.slot == null) break; commit(() => { st.meeting = { status: "confirmed", slot: ui.meet.slot, mode: ui.meet.mode }; }); break;
      case "decline-send": {
        const r = ui.decline.trim();
        if (!r) { ui.declineErr = true; ui.focus = "decline"; render(); break; }
        commit(() => { st.meeting = { status: "declined", reason: r }; ui.sheet = null; ui.decline = ""; });
        break;
      }
      case "msg-send": {
        const txt = ui.composer.trim(); if (!txt) break;
        commit(() => { st.myMsgs.push({ thread: st.thread || "hessa", text: txt, at: raw() }); ui.composer = ""; });
        break;
      }
      case "form": commit(() => { st.form = { status: "done", answer: arg, at: raw() }; ui.sheet = null; toast(t("formSent")); }); break;

      // console
      case "ctab": commit(() => { st.ctab = arg; ui.reject = null; }); break;
      case "c-accept": commit(() => decide(arg, "excused")); break;
      case "c-approve": commit(() => decide(arg, "approved")); break;
      case "c-reject": ui.reject = arg; ui.rejectText = ""; ui.rejectErr = false; ui.focus = `rj-${arg}`; render(); break;
      case "c-undo": ui.reject = null; render(); break;
      case "c-reject-confirm": {
        const r = ui.rejectText.trim();
        if (!r) { ui.rejectErr = true; ui.focus = `rj-${arg}`; render(); break; }
        commit(() => { decide(arg, "rejected", r); ui.reject = null; });
        break;
      }
    }
  });

  function decide(id, status, reason) {
    const at = raw();
    const kind = id.startsWith("x-") ? "excuse" : "pickup";
    const who = id.slice(2);
    if (id === "x-lama") {
      st.absence = Object.assign(st.absence, { status, rejectReason: reason, decidedAt: at });
      toast(status === "excused" ? t("toastExcused") : t("toastRejected"));
    } else if (id === "p-lama") {
      st.pickup = Object.assign(st.pickup, { status, rejectReason: reason, decidedAt: at });
      toast(status === "approved" ? t("toastPickup") : t("toastPickupRej"));
    } else {
      st.decisions[id] = { status, reason, at };
    }
    st.log.push({ kind, who, status: status === "rejected" ? "rejected" : status, at });
  }

  root.addEventListener("input", (e) => {
    const el = e.target, k = el.dataset.input;
    if (!k) return;
    if (k === "ex-note") {
      ui.ex.note = el.value;
      const other = ui.ex.reason === "other", len = el.value.trim().length, blocked = other && len < 20;
      const btn = document.getElementById("ex-send"), hint = document.getElementById("ex-min");
      if (btn) btn.disabled = blocked;
      if (hint) { hint.hidden = !blocked; hint.textContent = num(t("noteMin")(20)); }
    }
    if (k === "composer") ui.composer = el.value;
    if (k === "decline") ui.decline = el.value;
    if (k === "reject") ui.rejectText = el.value;
  });

  root.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.file !== "ex") return;
    const f = el.files && el.files[0];
    if (!f) return;
    const okType = /\.(pdf|jpe?g|png)$/i.test(f.name) && (!f.type || /^(application\/pdf|image\/(jpeg|png))$/.test(f.type));
    if (!okType || f.size > 5 * 1024 * 1024) { ui.ex.fileErr = true; } // keep reason and note (AC-U2)
    else { ui.ex.file = { name: f.name, size: f.size }; ui.ex.fileErr = false; }
    render();
  });

  render();
})();
