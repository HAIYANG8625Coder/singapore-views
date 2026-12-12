(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const T = {
    en: {
      guide: "Guide", windy: "Little Guide", menuTitle: "Lion City Story", menuSub: "Pick a chapter. Our little guide will tell you the story.",
      replay: "Replay the hello", soon: "Coming soon", skip: "Skip ›", quizTitle: "Quiz time!", qOf: (i, n) => `Question ${i} of ${n}`,
      right: ["Yes! You got it!", "Correct! Yay!", "Great job!"], wrong: (a) => `Not quite. The answer is "${a}".`,
      next: "Next", finish: "See my stamp", stampTitle: (s, n) => `You got ${s} of ${n}!`,
      stampNote: "Chapter stamp collected!", visit: "Visit the real place", openGuide: "Photos, map and tips",
      again: "Play again", chapters: "All chapters", sources: "Where these facts come from", startQuiz: "Start the quiz",
      culture: "Culture corner", cultureSub: "Languages, Singlish, festivals and more", back: "Back",
      soundOn: "Sound is on. Turn it off", soundOff: "Sound is off. Turn it on", hear: "Listen",
      voiceNote: "The voice is AI-generated from a child's recording, with a parent's permission."
    },
    zh: {
      guide: "看点", windy: "小导游", menuTitle: "狮城的故事", menuSub: "选一章，小导游讲故事给你听。",
      replay: "再听一次开场", soon: "即将推出", skip: "跳过 ›", quizTitle: "小测验！", qOf: (i, n) => `第 ${i} 题 / 共 ${n} 题`,
      right: ["答对啦！", "没错！耶！", "太棒了！"], wrong: (a) => `差一点！答案是"${a}"。`,
      next: "下一题", finish: "领取印章", stampTitle: (s, n) => `答对 ${s} / ${n} 题！`,
      stampNote: "获得本章印章！", visit: "去看看真实的地方", openGuide: "照片、地图和小贴士",
      again: "再玩一次", chapters: "全部章节", sources: "这些知识的出处", startQuiz: "开始小测验",
      culture: "文化小角落", cultureSub: "语言、新式英语、节日……", back: "返回",
      soundOn: "声音已开，点击关闭", soundOff: "声音已关，点击打开", hear: "听一听",
      voiceNote: "声音由 AI 根据一位小朋友的录音生成，已得到家长同意。"
    }
  };

  // Backup guide: Windy the lion (set in data/guide.js)
  if (GUIDE === "lion") {
    Object.assign(T.en, { windy: "Windy", menuSub: "Pick a chapter. Windy will tell you the story.", replay: "Replay Windy's hello", right: ["Yes! You got it!", "Correct! Rawr!", "Great job!"] });
    Object.assign(T.zh, { windy: "小小", menuSub: "选一章，小小讲故事给你听。", replay: "再听一次小小的开场", right: ["答对啦！", "没错！嗷呜～", "太棒了！"] });
    $("#hi").innerHTML = "Hi! I'm <b>Windy</b>!<br>你好！我是<b>小小</b>！";
    document.querySelectorAll("[data-guide]").forEach((n) => { n.removeAttribute("width"); n.removeAttribute("height"); n.src = guideImg(n.dataset.guide); });
    $(".sprite.wave").alt = "Windy the red lion waving";
  }

  const store = {
    get sound() { return localStorage.getItem("sgv-sound") !== "0"; },
    set sound(v) { localStorage.setItem("sgv-sound", v ? "1" : "0"); },
    get lang() { return localStorage.getItem("sgv-lang"); },
    set lang(v) { localStorage.setItem("sgv-lang", v); },
    get stamps() { try { return JSON.parse(localStorage.getItem("sgv-stamps") || "{}"); } catch { return {}; } },
    stamp(id, score) { const s = this.stamps; s[id] = Math.max(score, s[id] || 0); localStorage.setItem("sgv-stamps", JSON.stringify(s)); },
    get seenIntro() { return localStorage.getItem("sgv-intro") === "1"; },
    set seenIntro(v) { localStorage.setItem("sgv-intro", v ? "1" : "0"); }
  };

  const state = { lang: store.lang || (navigator.language.startsWith("zh") ? "zh" : "en"), screen: null, run: null };
  const t = () => T[state.lang];

  // ---------- voice: audio/<lang>/<chapter>-<line>.mp3, lines count from 1 ----------
  const voice = new Audio(); // one element for every clip, so phones keep allowing playback after the first tap
  let onSpoken = null, nextTimer = null, resume = false;
  const clip = (key) => `audio/${state.lang}/${key}.mp3`;
  function hush() { onSpoken = null; resume = false; clearTimeout(nextTimer); voice.pause(); document.querySelectorAll(".hear.on").forEach((b) => b.classList.remove("on")); }
  function speak(key, done) {
    hush();
    onSpoken = done || null;
    voice.src = clip(key);
    voice.play().catch(() => {}); // blocked before the first tap, or a missing clip: the text still works
  }
  voice.addEventListener("ended", () => { const f = onSpoken; onSpoken = null; if (f) f(); });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { resume = !voice.paused; voice.pause(); }
    else if (resume) { resume = false; voice.play().catch(() => {}); }
  });
  function paintSound() {
    const b = $("#soundBtn"), label = store.sound ? t().soundOn : t().soundOff;
    b.textContent = store.sound ? "🔊" : "🔇"; b.setAttribute("aria-label", label); b.title = label;
  }

  // ---------- background scenes ----------
  let bgName = null;
  function setBg(name) {
    if (name === bgName) return;
    bgName = name;
    const layer = document.createElement("div");
    layer.className = "layer";
    layer.style.backgroundImage = `url(img/scenes/${name}.webp)`;
    layer.style.setProperty("--fx", ((SCENES[name] && SCENES[name].fx) ?? 50) + "%");
    $("#bg").appendChild(layer);
    void layer.offsetWidth; // force a style flush so the fade-in transition runs
    layer.classList.add("on");
    const old = [...$("#bg").children].slice(0, -1);
    setTimeout(() => old.forEach((n) => n.remove()), 800);
  }
  // Warm the cache so scene changes don't flash.
  const preload = (names) => [...new Set(names)].forEach((n) => { const i = new Image(); i.src = `img/scenes/${n}.webp`; });
  ["happy", "thinking", "surprised", "sad", "proud", "laughing"].forEach((m) => { const i = new Image(); i.src = guideImg("face-" + m); });

  // ---------- screens ----------
  function show(id, { dim = false, title = "" } = {}) {
    hush();
    ["gate", "menu", "play", "quiz"].forEach((s) => ($("#" + s).hidden = s !== id));
    state.screen = id;
    state.redraw = null;
    $("#app").classList.toggle("dim", dim);
    $("#topTitle").textContent = title;
  }

  function applyLang() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = state.lang === "zh" ? "狮城的故事 · Lion City Story" : "Lion City Story · 狮城的故事";
    $("#langBtn").textContent = state.lang === "zh" ? "EN" : "中文";
    document.querySelectorAll("[data-t]").forEach((n) => (n.textContent = t()[n.dataset.t]));
    $("#who").textContent = t().windy;
    $("#skipBtn").textContent = t().skip;
    paintSound();
  }

  // ---------- typewriter (keeps **bold** and *italic*) ----------
  function tokens(s) {
    const out = [];
    s.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).forEach((part) => {
      if (!part) return;
      if (part.startsWith("**")) out.push({ tag: "b", s: part.slice(2, -2) });
      else if (part.startsWith("*")) out.push({ tag: "i", s: part.slice(1, -1) });
      else out.push({ tag: null, s: part });
    });
    return out;
  }
  function htmlUpTo(toks, n) {
    let left = n, html = "";
    for (const k of toks) {
      if (left <= 0) break;
      const piece = esc([...k.s].slice(0, left).join(""));
      left -= [...k.s].length;
      html += k.tag ? `<${k.tag}>${piece}</${k.tag}>` : piece;
    }
    return html;
  }
  let typing = null;
  function type(text, done) {
    clearInterval(typing);
    const toks = tokens(text), total = toks.reduce((a, k) => a + [...k.s].length, 0);
    const speed = state.lang === "zh" ? 45 : 22;
    let n = 0;
    $("#nextHint").classList.add("wait");
    const finish = () => { clearInterval(typing); typing = null; $("#text").innerHTML = htmlUpTo(toks, total); $("#nextHint").classList.remove("wait"); done && done(); };
    typing = setInterval(() => { n += 1; $("#text").innerHTML = htmlUpTo(toks, n); if (n >= total) finish(); }, speed);
    return finish;
  }

  // ---------- story player ----------
  function play(lines, { key, title, onEnd }) {
    state.run = { key, lines, i: 0, onEnd, title, finishTyping: null };
    show("play", { title });
    $("#dots").innerHTML = lines.map(() => "<i></i>").join("");
    renderLine();
  }
  function renderLine() {
    const r = state.run, line = r.lines[r.i];
    setBg(line.bg);
    const face = $("#face"), src = guideImg("face-" + line.mood);
    if (!face.src.endsWith(src)) { face.src = src; face.classList.remove("swap"); void face.offsetWidth; face.classList.add("swap"); }
    const stand = $("#stand"); stand.classList.remove("hop"); void stand.offsetWidth;
    if (["surprised", "laughing", "proud"].includes(line.mood)) stand.classList.add("hop");
    [...$("#dots").children].forEach((d, k) => { d.className = k === r.i ? "on" : k < r.i ? "done" : ""; });
    $("#backBtn").disabled = r.i === 0;
    r.finishTyping = type(line[state.lang], () => (r.finishTyping = null));
    sayLine();
  }
  // Read the line aloud, then move on by itself. The last line waits for a tap before the quiz.
  function sayLine() {
    const r = state.run, i = r.i;
    if (!store.sound) return hush();
    speak(`${r.key}-${i + 1}`, () => {
      if (i >= r.lines.length - 1) return;
      nextTimer = setTimeout(() => { if (state.run === r && r.i === i) { if (r.finishTyping) r.finishTyping(); advance(); } }, 900);
    });
    if (i < r.lines.length - 1) fetch(clip(`${r.key}-${i + 2}`)).catch(() => {}); // warm the cache for the next line
  }
  function advance() {
    const r = state.run;
    if (!r) return;
    if (r.finishTyping) { r.finishTyping(); return; }
    if (r.i < r.lines.length - 1) { r.i += 1; renderLine(); } else { const end = r.onEnd; state.run = null; end(); }
  }
  function back() { const r = state.run; if (r && r.i > 0) { r.i -= 1; renderLine(); } }

  // ---------- menu ----------
  function menu() {
    setBg("opening");
    show("menu", { dim: true });
    $("#menuTitle").textContent = t().menuTitle;
    $("#menuSub").textContent = t().menuSub;
    $("#replayIntro").textContent = t().replay;
    const stamps = store.stamps;
    $("#chapters").innerHTML = STORY.chapters.map((c) => {
      const open = !!c.lines, st = stamps[c.id] != null;
      return `<li><button type="button" class="chap${open ? "" : " locked"}" data-ch="${c.id}" ${open ? "" : 'aria-disabled="true"'}>
        <span class="num">${c.n}</span>
        <span class="meta"><span class="yr">${esc(typeof c.years === "object" ? c.years[state.lang] : c.years)}${open ? "" : " · " + t().soon}</span><span class="nm">${esc(c.title[state.lang])}</span></span>
        <span class="stamp" aria-hidden="true">${open ? (st ? '<img class="mini" src="' + guideImg("face-proud") + '" alt="">' : "▶") : "🔒"}</span></button></li>`;
    }).join("") + `<li><button type="button" class="chap culture" data-culture="1">
        <span class="num">★</span>
        <span class="meta"><span class="yr">${esc(t().cultureSub)}</span><span class="nm">${esc(t().culture)}</span></span>
        <span class="stamp" aria-hidden="true">▶</span></button></li>`;
    history.replaceState(null, "", location.pathname);
  }

  function startChapter(id) {
    const c = STORY.chapters.find((x) => x.id === id);
    if (!c || !c.lines) return;
    history.replaceState(null, "", "#" + id);
    preload(c.lines.map((l) => l.bg));
    play(c.lines, { key: c.id, title: `${c.n} · ${c.title[state.lang]}`, onEnd: () => quiz(c) });
  }

  // ---------- quiz ----------
  function quiz(c) {
    let i = 0, score = 0;
    show("quiz", { dim: true, title: `${c.n} · ${c.title[state.lang]}` });
    const ask = () => {
      state.redraw = () => { $("#topTitle").textContent = `${c.n} · ${c.title[state.lang]}`; ask(); };
      const item = c.quiz[i], L = state.lang;
      $("#quizCard").innerHTML = `
        <img class="face" src="${guideImg("face-thinking")}" alt="">
        <h2>${t().quizTitle}</h2>
        <div class="step">${t().qOf(i + 1, c.quiz.length)}</div>
        <div class="q">${esc(item.q[L])}</div>
        <div class="answers">${item.a.map((a, k) => `<button type="button" class="ans" data-k="${k}">${esc(a[L])}</button>`).join("")}</div>
        <div class="feedback" aria-live="polite"></div>
        <div class="actions" hidden><button type="button" class="big" id="qNext">${i < c.quiz.length - 1 ? t().next : t().finish}</button></div>`;
      $("#quizCard").querySelectorAll(".ans").forEach((b) => b.addEventListener("click", () => {
        const k = +b.dataset.k, ok = k === item.ok;
        if (ok) score += 1;
        $("#quizCard").querySelectorAll(".ans").forEach((x) => { x.disabled = true; if (+x.dataset.k === item.ok) x.classList.add("right"); });
        if (!ok) b.classList.add("wrong");
        $("#quizCard .face").src = guideImg("face-" + (ok ? "laughing" : "surprised"));
        $("#quizCard .feedback").textContent = ok ? t().right[i % t().right.length] : t().wrong(item.a[item.ok][L]);
        $("#quizCard .actions").hidden = false;
        $("#qNext").focus();
        $("#qNext").addEventListener("click", () => { i += 1; i < c.quiz.length ? ask() : done(); });
      }));
    };
    const done = (again) => {
      state.redraw = () => { $("#topTitle").textContent = `${c.n} · ${c.title[state.lang]}`; done(true); };
      if (!again) store.stamp(c.id, score);
      const L = state.lang, n = c.quiz.length, mood = score === n ? "proud" : score > 0 ? "happy" : "sad";
      const spots = (c.spots || []).map((id) => (window.SPOTS || []).find((s) => s.id === id)).filter(Boolean);
      $("#quizCard").innerHTML = `
        <img class="face" src="${guideImg("face-" + mood)}" alt="">
        <h2>${t().stampTitle(score, n)}</h2>
        <div class="bigstamp" aria-hidden="true"><img src="${guideImg("face-proud")}" alt=""><span>${c.n}</span></div>
        <p>${t().stampNote}</p>
        ${spots.length ? `<h3 style="margin:14px 0 4px">📍 ${t().visit}</h3>` : ""}
        ${spots.map((s) => `<a class="spot" href="../#${s.id}"><img src="../images/${s.id}.jpg" alt=""><div><b>${esc(s.name[L])}</b><span>${t().openGuide} ›</span></div></a>`).join("")}
        <div class="actions">
          <button type="button" class="big alt" id="again">${t().again}</button>
          <button type="button" class="big" id="toMenu">${t().chapters}</button>
        </div>
        ${c.sources ? `<details class="sources"><summary>${t().sources}</summary><ul>${c.sources.map((s) => `<li><a href="${s.u}" target="_blank" rel="noopener">${esc(s.t)}</a></li>`).join("")}</ul></details>` : ""}`;
      $("#again").addEventListener("click", () => startChapter(c.id));
      $("#toMenu").addEventListener("click", menu);
    };
    ask();
  }

  // ---------- culture corner ----------
  function culture() {
    const C = STORY.culture;
    setBg(C.bg);
    show("quiz", { dim: true, title: C.title[state.lang] });
    state.redraw = culture;
    const L = state.lang;
    $("#quizCard").innerHTML = `
      <img class="face" src="${guideImg("face-laughing")}" alt="">
      <h2>${esc(C.title[L])}</h2>
      <div class="facts">${C.cards.map((k, n) => `<div class="fact"><span class="ico" aria-hidden="true">${k.icon}</span><div><b>${esc(k.t[L])}</b><p>${esc(k[L])}</p></div><button type="button" class="hear" data-hear="culture-${n + 1}" aria-label="${t().hear}: ${esc(k.t[L])}">🔊</button></div>`).join("")}</div>
      <div class="actions"><button type="button" class="big" id="toMenu">${t().chapters}</button></div>`;
    $("#toMenu").addEventListener("click", menu);
    $("#quizCard").querySelectorAll(".hear").forEach((b) => b.addEventListener("click", () => {
      if (b.classList.contains("on")) return hush();
      speak(b.dataset.hear, hush);
      b.classList.add("on");
    }));
  }

  // ---------- opening ----------
  function gate() {
    setBg("opening");
    show("gate");
  }
  function intro() {
    play(STORY.opening.lines, { key: "opening", title: "", onEnd: () => { store.seenIntro = true; menu(); } });
  }

  // ---------- events ----------
  $("#gate").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (!b) return;
    state.lang = b.dataset.lang; store.lang = state.lang; applyLang();
    const h = location.hash.slice(1);
    if (STORY.chapters.some((c) => c.id === h && c.lines)) { store.seenIntro = true; startChapter(h); } else intro();
  });
  $("#langBtn").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh"; store.lang = state.lang; applyLang();
    if (state.screen === "menu") menu();
    else if (state.screen === "quiz" && state.redraw) state.redraw();
    else if (state.screen === "play" && state.run) { const r = state.run; if (r.title) $("#topTitle").textContent = r.title; renderLine(); }
  });
  $("#soundBtn").addEventListener("click", () => {
    store.sound = !store.sound; paintSound();
    if (!store.sound) hush(); else if (state.screen === "play" && state.run) sayLine();
  });
  $("#box").addEventListener("click", advance);
  $("#box").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); advance(); } });
  $("#backBtn").addEventListener("click", back);
  $("#skipBtn").addEventListener("click", () => { const r = state.run; if (r) { state.run = null; clearInterval(typing); r.onEnd(); } });
  document.addEventListener("keydown", (e) => {
    if (state.screen !== "play" || e.target.closest("button, a")) return;
    if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") { e.preventDefault(); advance(); }
    if (e.key === "ArrowLeft") back();
  });
  $("#chapters").addEventListener("click", (e) => {
    if (e.target.closest("[data-culture]")) return culture();
    const b = e.target.closest("[data-ch]"); if (b) startChapter(b.dataset.ch);
  });
  $("#replayIntro").addEventListener("click", intro);

  // ---------- start ----------
  applyLang();
  preload(["opening"]);
  const hash = location.hash.slice(1);
  if (store.lang && hash && STORY.chapters.some((c) => c.id === hash && c.lines)) startChapter(hash);
  else if (store.lang && store.seenIntro) menu();
  else gate();
})();
