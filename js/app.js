(function () {
  const SPOTS = window.SPOTS || [];
  const PHOTOS = window.PHOTOS || {};
  const CATS = window.CATEGORIES || {};

  const N = SPOTS.length;
  const T = {
    zh: {
      heroBubble: "你好！我是小导游，今天去哪儿玩？",
      listen: "听小导游讲", listenSub: "小朋友的声音", stop: "停一下", hasVoice: "有声音",
      guideTitle: "小导游和好朋友小小", guideText: "每个地方都有小导游的介绍。点开一张卡片，按“听小导游讲”就能听到。",
      guideNote: "声音由 AI 根据一位小朋友的录音生成，已得到家长同意。",
      storyCta: "跟小导游听新加坡的故事", storySub: "动画故事 · 7 章 · 小测验",
      title: "新加坡看点", subtitle: `${N} 个值得去的地方，照片、介绍、地图和导航都在这里。`,
      list: "列表", map: "地图", credits: "图片来源与授权",
      footNote: "介绍和小贴士为本站原创；营业时间和票价以官方为准。",
      creditsNote: "照片来自 Wikimedia Commons 和 Openverse（Flickr），按各自的自由授权使用，并注明作者。",
      free: { yes: "免费", partly: "部分收费", no: "收费" },
      hours: (h) => `建议 ${h} 小时`, tip: "小贴士",
      nav: "导航", xhs: "小红书", google: "Google",
      photo: "照片", by: "作者", details: "查看详情", empty: "这个分类暂时没有地点。",
      diff: { easy: "轻松", moderate: "适中", hard: "较难" },
      trail: "步道信息", dist: "距离", level: "难度", start: "出发",
      hikeTitle: "在新加坡徒步之前",
      hikeIntro: "新加坡不大，但留着不少原始雨林、红树林和海岸步道，大多坐地铁就能到，而且都免费。",
      hikeTips: [
        "☀️ 早上 7–9 点出发，避开中午的高温和下午的雷阵雨。",
        "💧 每小时大约喝 0.5–1 升水，带防晒、帽子和驱蚊液。",
        "⚡ 打雷就离开空旷的地方和山顶，别在大树下躲雨。",
        "🐒 不要给猴子喂食，食物和塑料袋收进包里；遇到蛇和巨蜥保持距离。",
        "🗺 出发前在 NParks 官网查看步道是否临时关闭，留在标记好的路线上。"
      ],
      playTitle: "带孩子去游乐场之前",
      playIntro: "新加坡的公园游乐场大多免费，好几个还有玩水区。下面几条能让一天玩得更顺。",
      playTips: [
        "☀️ 上午 10 点前或下午 4 点后去，中午的滑梯和地面会晒得很烫。",
        "👙 去玩水区要带泳衣、毛巾和一套替换衣服。",
        "🛠 玩水区和部分游乐场有固定的维护日，出发前查官网的开放时间。",
        "🌧 下过雨地面湿滑，打雷时游乐场会暂停开放，先找地方躲雨。",
        "💧 带水和防晒，很多公园里有饮水机和厕所。"
      ],
      art: "插画，非实景照片", artCredit: "本站原创 AI 插画", artFrom: "参考下方照片改绘", artFromThis: "插画由 AI 参考这张照片改绘", realPhoto: "真实照片",
      noPhoto: "暂无免费授权照片",
      noPhotoHint: "点下面的「小红书」看真实照片"
    },
    en: {
      heroBubble: "Hi! I'm your little guide. Where shall we go today?",
      listen: "Listen to our little guide", listenSub: "A kid's voice", stop: "Stop", hasVoice: "Has audio",
      guideTitle: "Our little guide and his friend Windy", guideText: "Our little guide introduces every place. Open a card and press “Listen to our little guide”.",
      guideNote: "The voice is AI-generated from a child's recording, with a parent's permission.",
      storyCta: "The story of Singapore with our little guide", storySub: "Anime story · 7 chapters · quizzes",
      title: "Singapore Views", subtitle: `${N} places worth your time, with photos, tips, maps and directions.`,
      list: "List", map: "Map", credits: "Photo credits",
      footNote: "Intros and tips are written for this site. Check official sites for hours and prices.",
      creditsNote: "Photos come from Wikimedia Commons and Openverse (Flickr) and are used under their free licences, with credit.",
      free: { yes: "Free", partly: "Partly paid", no: "Paid" },
      hours: (h) => `About ${h} h`, tip: "Tip",
      nav: "Directions", xhs: "Xiaohongshu", google: "Google",
      photo: "Photo", by: "by", details: "Details", empty: "No places in this category yet.",
      diff: { easy: "Easy", moderate: "Moderate", hard: "Challenging" },
      trail: "Trail", dist: "Distance", level: "Level", start: "Start",
      hikeTitle: "Before you hike in Singapore",
      hikeIntro: "Singapore is small, but it still has primary rainforest, mangroves and coastal trails. Most are a short MRT ride away, and all are free.",
      hikeTips: [
        "☀️ Start between 7 and 9 am to beat the midday heat and the afternoon storms.",
        "💧 Drink about 0.5–1 litre of water an hour. Bring sunscreen, a hat and insect repellent.",
        "⚡ If you hear thunder, leave open ground and summits, and don't shelter under tall trees.",
        "🐒 Don't feed the monkeys and keep food and plastic bags in your pack. Give snakes and monitor lizards space.",
        "🗺 Check the NParks website for trail closures before you go, and stay on marked paths."
      ],
      playTitle: "Before you take the kids to a playground",
      playIntro: "Most park playgrounds in Singapore are free, and several have water play. A few tips make the day easier.",
      playTips: [
        "☀️ Go before 10 am or after 4 pm. At midday the slides and the ground get very hot.",
        "👙 For water play, bring swimwear, a towel and a change of clothes.",
        "🛠 Water play areas and some playgrounds have maintenance days, so check opening hours first.",
        "🌧 Surfaces are slippery after rain, and playgrounds close during thunderstorms.",
        "💧 Bring water and sunscreen. Many parks have drinking fountains and toilets."
      ],
      art: "Illustration, not a photo", artCredit: "original AI-generated illustration made for this site", artFrom: "adapted from the photo below", artFromThis: "AI illustration adapted from this photo", realPhoto: "The real place",
      noPhoto: "No free-licence photo yet",
      noPhotoHint: "Tap Xiaohongshu below for real photos"
    }
  };

  // Every category has its own address (…/playgrounds/), made by scripts/make_pages.py.
  // ROOT is the site's top folder; <base> is fixed to it, so it stays the same on every page.
  const ROOT = document.baseURI;
  const pathOf = (cat) => ROOT + (CATS[cat]?.path ? CATS[cat].path + "/" : "");
  const catFromUrl = () => {
    const slug = (location.origin + location.pathname).slice(ROOT.length).split("/")[0];
    return Object.keys(CATS).find((k) => CATS[k].path && CATS[k].path === slug) || "all";
  };

  const state = {
    lang: localStorage.getItem("sgv-lang") || (navigator.language.startsWith("zh") ? "zh" : "en"),
    cat: catFromUrl(),
    view: "list"
  };

  // Backup guide: Windy the lion (set in data/guide.js)
  if (window.GUIDE === "lion") {
    Object.assign(T.zh, { heroBubble: "你好！我是小小，今天去哪儿玩？", guideTitle: "小小的好朋友：小导游", storyCta: "跟小狮子小小听新加坡的故事" });
    Object.assign(T.en, { heroBubble: "Hi! I'm Windy. Where shall we go today?", guideTitle: "Meet Windy's friend, our little guide", storyCta: "The story of Singapore with Windy" });
    document.querySelectorAll("[data-guide]").forEach((n) => { n.removeAttribute("width"); n.removeAttribute("height"); n.src = "story/" + guideImg(n.dataset.guide); });
  }

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const t = () => T[state.lang];

  // Outside links. XHS and Google are searches, so we link to them instead of copying their content.
  const links = (s) => {
    const place = `${s.name.en}, Singapore`;
    return {
      nav: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`,
      embed: `https://www.google.com/maps?q=${encodeURIComponent(place)}&hl=${state.lang === "zh" ? "zh-CN" : "en"}&z=15&output=embed`,
      xhs: `https://www.xiaohongshu.com/search_result?keyword=${encodeURIComponent("新加坡 " + s.name.zh)}`,
      google: `https://www.google.com/search?q=${encodeURIComponent(place)}`
    };
  };

  function renderStatic() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    const site = state.lang === "zh" ? "新加坡看点 · Singapore Views" : "Singapore Views";
    document.title = state.cat === "all" ? site : `${CATS[state.cat][state.lang]} · ${site}`;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t()[el.dataset.i18n]; });
    $("#langBtn").textContent = state.lang === "zh" ? "EN" : "中文";
    $("#chips").innerHTML = Object.entries(CATS).map(([k, v]) =>
      `<a class="chip${k === state.cat ? " on" : ""}" href="${pathOf(k)}" data-cat="${k}"${k === state.cat ? ' aria-current="page"' : ""}>${esc(v[state.lang])}</a>`
    ).join("");
    // Keep the selected chip visible on narrow screens, where the row scrolls sideways
    const chips = $("#chips"), on = chips.querySelector(".on");
    if (on) chips.scrollLeft = on.offsetLeft - chips.offsetLeft - (chips.clientWidth - on.offsetWidth) / 2;
  }

  const visible = () => SPOTS.filter((s) => state.cat === "all" || s.cat === state.cat);

  function renderList() {
    const L = state.lang, items = visible();
    const G = {
      hiking: { cls: "", icon: "🌿", title: t().hikeTitle, intro: t().hikeIntro, tips: t().hikeTips,
        link: "https://www.nparks.gov.sg/gardens-parks-and-nature/park-trails" },
      playground: { cls: "play", icon: "🛝", title: t().playTitle, intro: t().playIntro, tips: t().playTips,
        link: "https://www.nparks.gov.sg/gardens-parks-and-nature/parks-and-nature-reserves" }
    }[state.cat];
    const guide = G ? `<aside class="hike-guide ${G.cls}">
        <h2>${G.icon} ${G.title}</h2><p>${G.intro}</p>
        <ul>${G.tips.map((x) => `<li>${x}</li>`).join("")}</ul>
        <a href="${G.link}" target="_blank" rel="noopener">NParks ↗</a>
      </aside>` : "";
    $("#listView").innerHTML = guide + (items.length ? items.map((s) => {
      const p = PHOTOS[s.id];
      const other = L === "zh" ? s.name.en : s.name.zh;
      return `<button type="button" class="card" data-id="${s.id}" aria-label="${esc(s.name[L])}">
        <div class="ph">
          ${s.art ? `<img src="${s.art}" alt="${esc(s.name[L])}" loading="lazy" decoding="async"><span class="art-tag">${t().art}</span>`
              : p ? `<img src="${p.path}" alt="${esc(s.name[L])}" loading="lazy" decoding="async">`
              : `<div class="nophoto"><b>${s.cat === "playground" ? "🛝" : "📷"}</b><small>${t().noPhoto}</small></div>`}
          <span class="badge ${s.free}">${t().free[s.free]}</span>
          ${hasVoice(s.id) ? `<span class="ear" title="${t().hasVoice}" aria-label="${t().hasVoice}">🔊</span>` : ""}
        </div>
        <div class="txt">
          <h3>${esc(s.name[L])}</h3><div class="en">${esc(other)}</div>
          <div class="meta"><span>📍 ${esc(s.area)}</span><span>⏱ ${t().hours(s.hours)}</span></div>
          ${s.trail ? `<div class="meta trail-meta"><span>🥾 ${s.trail.km} km</span><span class="diff ${s.trail.diff}">${t().diff[s.trail.diff]}</span></div>` : ""}
          <p>${esc(s.intro[L])}</p>
        </div>
      </button>`;
    }).join("") : `<p class="muted">${t().empty}</p>`);
  }

  // Map view (Leaflet + OpenStreetMap, free and needs no key)
  let map, layer;
  function renderMap() {
    if (!window.L) return;
    if (!map) {
      map = L.map("map", { scrollWheelZoom: false }).setView([1.335, 103.84], 11);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(map);
      layer = L.layerGroup().addTo(map);
    }
    layer.clearLayers();
    const pts = visible().map((s) => {
      // Windy's colours: red for sights, green for trails, gold for playgrounds.
      const dot = s.trail ? "#2f7d32" : s.cat === "playground" ? "#f6a623" : "#e8392f";
      const mk = L.circleMarker([s.lat, s.lng], { radius: 10, color: "#fff", weight: 3, fillColor: dot, fillOpacity: 1 });
      mk.addTo(layer).bindPopup(
        `<div class="pop"><b>${esc(s.name[state.lang])}</b>${esc(s.area)}<br><button type="button" data-id="${s.id}">${t().details}</button></div>`
      );
      return [s.lat, s.lng];
    });
    if (pts.length) map.fitBounds(pts, { padding: [40, 40], maxZoom: 14 });
    setTimeout(() => map.invalidateSize(), 50);
  }

  function setView(v) {
    state.view = v;
    document.querySelectorAll(".view").forEach((b) => b.classList.toggle("on", b.dataset.view === v));
    $("#listView").hidden = v !== "list";
    $("#mapView").hidden = v !== "map";
    v === "map" ? renderMap() : renderList();
  }

  // Kid's voice intros (data/voice.js, audio/<lang>/<id>.mp3)
  const player = new Audio();
  const hasVoice = (id) => !!(window.VOICE_READY && VOICE_READY[state.lang]?.includes(id) && VOICE[id]);
  function stopVoice() {
    player.pause();
    document.querySelectorAll(".listen.on").forEach((b) => { b.classList.remove("on"); b.setAttribute("aria-pressed", "false"); });
  }
  function toggleVoice(btn) {
    if (btn.classList.contains("on")) return stopVoice();
    stopVoice();
    player.src = `audio/${state.lang}/${btn.dataset.listen}.mp3`;
    player.currentTime = 0;
    player.play().catch(stopVoice);
    btn.classList.add("on"); btn.setAttribute("aria-pressed", "true");
    const said = btn.parentElement.querySelector(".said");
    if (said) said.hidden = false;
  }
  player.addEventListener("ended", stopVoice);

  // Detail sheet
  function openSpot(id, push = true) {
    stopVoice();
    const s = SPOTS.find((x) => x.id === id);
    if (!s) return;
    const L = state.lang, p = PHOTOS[s.id], k = links(s);
    const other = L === "zh" ? s.name.en : s.name.zh;
    const photoCredit = p ? `<div class="credit">${t().photo}: <a href="${p.page}" target="_blank" rel="noopener">${esc(p.author)}</a>, ${esc(p.license)}</div>` : "";
    $("#sheetBody").innerHTML = `
      <button type="button" class="close" data-close aria-label="Close">×</button>
      ${s.art ? `<img class="hero-img" src="${s.art}" alt="${esc(s.name[L])}"><div class="credit">🎨 ${s.artFromPhoto ? `${t().art} · ${t().artFrom}` : p ? t().art : `${t().art} · ${t().noPhotoHint}`}</div>`
        : p ? `<img class="hero-img" src="${p.path}" alt="${esc(s.name[L])}">${photoCredit}`
        : `<div class="nophoto big"><b>${s.cat === "playground" ? "🛝" : "📷"}</b><small>${t().noPhoto} · ${t().noPhotoHint}</small></div>`}
      <div class="inner">
        <h2 id="sheetTitle">${esc(s.name[L])}</h2><div class="en">${esc(other)}</div>
        ${hasVoice(s.id) ? `<button type="button" class="listen" data-listen="${s.id}" aria-pressed="false">
          <img src="img/guide/face.webp" alt="" width="288" height="288">
          <span><b>${t().listen}</b><small>${t().listenSub}</small></span>
          <span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </button>
        <p class="said" hidden>${esc(VOICE[s.id][L])}</p>` : ""}
        <div class="facts"><span>📍 ${esc(s.area)}</span><span>⏱ ${t().hours(s.hours)}</span><span>🎟 ${t().free[s.free]}</span></div>
        <p>${esc(s.intro[L])}</p>
        ${s.art && p ? `<figure class="real"><figcaption>📷 ${t().realPhoto}</figcaption><img src="${p.path}" alt="${esc(s.name[L])}" loading="lazy">${photoCredit}</figure>` : ""}
        ${s.trail ? `<dl class="trail-box">
          <div><dt>${t().dist}</dt><dd>🥾 ${s.trail.km} km</dd></div>
          <div><dt>${t().level}</dt><dd><span class="diff ${s.trail.diff}">${t().diff[s.trail.diff]}</span></dd></div>
          <div class="wide"><dt>${t().start}</dt><dd>🚇 ${esc(s.trail.start[L])}</dd></div>
        </dl>` : ""}
        <div class="tip"><b>💡 ${t().tip}</b>${esc(s.tips[L])}</div>
        <div class="actions">
          <a class="act" href="${k.nav}" target="_blank" rel="noopener"><i>🧭</i>${t().nav}</a>
          <a class="act xhs" href="${k.xhs}" target="_blank" rel="noopener"><i>📕</i>${t().xhs}</a>
          <a class="act" href="${k.google}" target="_blank" rel="noopener"><i>🔎</i>${t().google}</a>
        </div>
        <iframe class="gmap" src="${k.embed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Google Maps"></iframe>
      </div>`;
    const dlg = $("#sheet");
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    if (push) history.pushState({ spot: id }, "", `${location.pathname}#${id}`);
  }

  function closeSheet() {
    stopVoice();
    const dlg = $("#sheet");
    if (dlg.open) dlg.close();
  }

  function renderCredits() {
    $("#creditsList").innerHTML = SPOTS.filter((s) => PHOTOS[s.id] || s.art).map((s) => {
      const p = PHOTOS[s.id];
      if (!p) return `<li><b>${esc(s.name[state.lang])}</b>: ${t().artCredit}</li>`;
      const lic = p.licenseUrl ? `<a href="${p.licenseUrl}" target="_blank" rel="noopener">${esc(p.license)}</a>` : esc(p.license);
      return `<li><b>${esc(s.name[state.lang])}</b>: <a href="${p.page}" target="_blank" rel="noopener">${esc(p.file.replace(/^File:/, ""))}</a>, ${t().by} ${esc(p.author)}, ${lic}${s.art ? ` · 🎨 ${s.artFromPhoto ? t().artFromThis : t().artCredit}` : ""}</li>`;
    }).join("");
  }

  function renderAll() {
    renderStatic();
    state.view === "map" ? renderMap() : renderList();
  }

  // Events
  document.addEventListener("click", (e) => {
    const listen = e.target.closest("[data-listen]");
    if (listen) return toggleVoice(listen);
    const card = e.target.closest("[data-id]");
    if (card) return openSpot(card.dataset.id);
    const chip = e.target.closest("[data-cat]");
    if (chip) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // let the browser open a new tab
      e.preventDefault();
      if (chip.dataset.cat === state.cat) return;
      state.cat = chip.dataset.cat;
      history.pushState(null, "", pathOf(state.cat));
      return renderAll();
    }
    const view = e.target.closest("[data-view]");
    if (view) return setView(view.dataset.view);
    if (e.target.closest("[data-close]")) return e.target.closest("dialog").close();
    if (e.target.tagName === "DIALOG") e.target.close(); // tap on the dark backdrop
  });

  $("#langBtn").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    localStorage.setItem("sgv-lang", state.lang);
    renderAll();
    if ($("#sheet").open) openSpot(location.hash.slice(1), false);
  });

  $("#sheet").addEventListener("close", stopVoice);

  $("#creditsBtn").addEventListener("click", () => { renderCredits(); $("#creditsDlg").showModal(); });

  // Keep the URL in step with the sheet so a spot can be shared as a link (…/#sentosa)
  $("#sheet").addEventListener("close", () => {
    if (location.hash) history.pushState(null, "", location.pathname + location.search);
  });
  window.addEventListener("popstate", () => {
    const id = location.hash.slice(1), cat = catFromUrl();
    if (cat !== state.cat) { state.cat = cat; renderAll(); }
    id ? openSpot(id, false) : closeSheet();
  });

  renderAll();
  if (location.hash) openSpot(location.hash.slice(1), false);
  // A shared category link starts at its places, not at the big picture on top
  else if (state.cat !== "all" && !window.scrollY) $("#bar").scrollIntoView();
})();
