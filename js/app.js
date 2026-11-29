(function () {
  const SPOTS = window.SPOTS || [];
  const PHOTOS = window.PHOTOS || {};
  const CATS = window.CATEGORIES || {};

  const T = {
    zh: {
      title: "新加坡看点", subtitle: "20 个值得去的地方，照片、介绍、地图和导航都在这里。",
      list: "列表", map: "地图", credits: "图片来源与授权",
      footNote: "介绍和小贴士为本站原创；营业时间和票价以官方为准。",
      creditsNote: "所有照片来自 Wikimedia Commons，按各自的自由授权使用。",
      free: { yes: "免费", partly: "部分收费", no: "收费" },
      hours: (h) => `建议 ${h} 小时`, tip: "小贴士",
      nav: "导航", xhs: "小红书", google: "Google",
      photo: "照片", by: "作者", details: "查看详情", empty: "这个分类暂时没有地点。"
    },
    en: {
      title: "Singapore Views", subtitle: "20 places worth your time, with photos, tips, maps and directions.",
      list: "List", map: "Map", credits: "Photo credits",
      footNote: "Intros and tips are written for this site. Check official sites for hours and prices.",
      creditsNote: "All photos come from Wikimedia Commons and are used under their free licences.",
      free: { yes: "Free", partly: "Partly paid", no: "Paid" },
      hours: (h) => `About ${h} h`, tip: "Tip",
      nav: "Directions", xhs: "Xiaohongshu", google: "Google",
      photo: "Photo", by: "by", details: "Details", empty: "No places in this category yet."
    }
  };

  const state = {
    lang: localStorage.getItem("sgv-lang") || (navigator.language.startsWith("zh") ? "zh" : "en"),
    cat: "all",
    view: "list"
  };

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
    document.title = state.lang === "zh" ? "新加坡看点 · Singapore Views" : "Singapore Views";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t()[el.dataset.i18n]; });
    $("#langBtn").textContent = state.lang === "zh" ? "EN" : "中文";
    $("#chips").innerHTML = Object.entries(CATS).map(([k, v]) =>
      `<button type="button" role="tab" class="chip${k === state.cat ? " on" : ""}" data-cat="${k}" aria-selected="${k === state.cat}">${esc(v[state.lang])}</button>`
    ).join("");
  }

  const visible = () => SPOTS.filter((s) => state.cat === "all" || s.cat === state.cat);

  function renderList() {
    const L = state.lang, items = visible();
    $("#listView").innerHTML = items.length ? items.map((s) => {
      const p = PHOTOS[s.id];
      const other = L === "zh" ? s.name.en : s.name.zh;
      return `<button type="button" class="card" data-id="${s.id}" aria-label="${esc(s.name[L])}">
        <div class="ph">
          ${p ? `<img src="${p.path}" alt="${esc(s.name[L])}" loading="lazy" decoding="async">` : ""}
          <span class="badge ${s.free}">${t().free[s.free]}</span>
        </div>
        <div class="txt">
          <h3>${esc(s.name[L])}</h3><div class="en">${esc(other)}</div>
          <div class="meta"><span>📍 ${esc(s.area)}</span><span>⏱ ${t().hours(s.hours)}</span></div>
          <p>${esc(s.intro[L])}</p>
        </div>
      </button>`;
    }).join("") : `<p class="muted">${t().empty}</p>`;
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
      L.marker([s.lat, s.lng]).addTo(layer).bindPopup(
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

  // Detail sheet
  function openSpot(id, push = true) {
    const s = SPOTS.find((x) => x.id === id);
    if (!s) return;
    const L = state.lang, p = PHOTOS[s.id], k = links(s);
    const other = L === "zh" ? s.name.en : s.name.zh;
    $("#sheetBody").innerHTML = `
      <button type="button" class="close" data-close aria-label="Close">×</button>
      ${p ? `<img class="hero-img" src="${p.path}" alt="${esc(s.name[L])}">
        <div class="credit">${t().photo}: <a href="${p.page}" target="_blank" rel="noopener">${esc(p.author)}</a>, ${esc(p.license)}</div>` : ""}
      <div class="inner">
        <h2 id="sheetTitle">${esc(s.name[L])}</h2><div class="en">${esc(other)}</div>
        <div class="facts"><span>📍 ${esc(s.area)}</span><span>⏱ ${t().hours(s.hours)}</span><span>🎟 ${t().free[s.free]}</span></div>
        <p>${esc(s.intro[L])}</p>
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
    if (push) history.pushState({ spot: id }, "", `#${id}`);
  }

  function closeSheet() {
    const dlg = $("#sheet");
    if (dlg.open) dlg.close();
  }

  function renderCredits() {
    $("#creditsList").innerHTML = SPOTS.filter((s) => PHOTOS[s.id]).map((s) => {
      const p = PHOTOS[s.id];
      const lic = p.licenseUrl ? `<a href="${p.licenseUrl}" target="_blank" rel="noopener">${esc(p.license)}</a>` : esc(p.license);
      return `<li><b>${esc(s.name[state.lang])}</b>: <a href="${p.page}" target="_blank" rel="noopener">${esc(p.file.replace(/^File:/, ""))}</a>, ${t().by} ${esc(p.author)}, ${lic}</li>`;
    }).join("");
  }

  function renderAll() {
    renderStatic();
    state.view === "map" ? renderMap() : renderList();
  }

  // Events
  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-id]");
    if (card) return openSpot(card.dataset.id);
    const chip = e.target.closest("[data-cat]");
    if (chip) { state.cat = chip.dataset.cat; return renderAll(); }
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

  $("#creditsBtn").addEventListener("click", () => { renderCredits(); $("#creditsDlg").showModal(); });

  // Keep the URL in step with the sheet so a spot can be shared as a link (…/#sentosa)
  $("#sheet").addEventListener("close", () => {
    if (location.hash) history.pushState(null, "", location.pathname + location.search);
  });
  window.addEventListener("popstate", () => {
    const id = location.hash.slice(1);
    id ? openSpot(id, false) : closeSheet();
  });

  renderAll();
  if (location.hash) openSpot(location.hash.slice(1), false);
})();
