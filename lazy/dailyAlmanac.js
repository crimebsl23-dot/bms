/* Lazy module: dailyAlmanac.js — Bandhumahal Samiti 2013 & DUPMP
 * দৈনিক পঞ্জিকা, আবহাওয়া, নামাজ ও কিবলা, বিশেষ দিবস, ইতিহাস ও শুভেচ্ছা স্টুডিও
 * শুধুমাত্র ক্লিকে লোড হয় + তারিখের সাথে অটো-জেনারেট ও লোকাল ক্যাশ (মূল সাইট ধীর হয় না)
 * ফন্ট: Noto Sans Bengali + Noto Sans (ক্লিয়ার বাংলা ও সংখ্যা/চিহ্নের জন্য)
 */
(function () {
  "use strict";

  var STYLE_ID = "bmAlmStyle";
  var FONT_ID = "bmAlmNotoFonts";
  var MODAL_ID = "bmAlmModal";
  var CACHE_PREFIX = "BM_ALMANAC_CACHE_V1_";
  var PREF_KEY = "BM_ALMANAC_PREFS_V1";
  var WEATHER_TTL_MS = 30 * 60 * 1000; // ৩০ মিনিট
  var MAX_CACHE_KEYS = 4;

  var FONT_STACK = "'Noto Sans Bengali', 'Noto Sans', system-ui, -apple-system, sans-serif";
  var CANVAS_FONT = '"Noto Sans Bengali", "Noto Sans", sans-serif';

  var WEEKDAYS = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
  var BN_MONTHS = ["বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন", "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র"];
  var EN_MONTHS_BN = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
  var HI_MONTHS = ["মুহাররম", "সফর", "রবিউল আউয়াল", "রবিউস সানি", "জমাদিউল আউয়াল", "জমাদিউস সানি", "রজব", "শাবান", "রমজান", "শাওয়াল", "জিলকদ", "জিলহজ"];
  var SEASONS = ["গ্রীষ্মকাল", "বর্ষাকাল", "শরৎকাল", "হেমন্তকাল", "শীতকাল", "বসন্তকাল"];
  var FIXED_DAYS = {
    "01-01": ["ইংরেজি নববর্ষ"],
    "02-21": ["শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস"],
    "03-08": ["আন্তর্জাতিক নারী দিবস"],
    "03-26": ["বাংলাদেশের মহান স্বাধীনতা ও জাতীয় দিবস"],
    "04-07": ["বিশ্ব স্বাস্থ্য দিবস"],
    "04-14": ["পহেলা বৈশাখ (বাংলা নববর্ষ)"],
    "05-01": ["আন্তর্জাতিক শ্রমিক দিবস (মে দিবস)"],
    "06-05": ["বিশ্ব পরিবেশ দিবস"],
    "08-05": ["জুলাই গণঅভ্যুত্থান দিবস"],
    "10-05": ["বিশ্ব শিক্ষক দিবস"],
    "12-14": ["শহীদ বুদ্ধিজীবী দিবস"],
    "12-16": ["বাংলাদেশের মহান বিজয় দিবস"],
    "12-25": ["শুভ বড়দিন"]
  };

  var DEFAULT_PREFS = {
    name: "মো: সুমন হাওলাদার",
    placeVal: "22.448255,90.37305",
    placeText: "পটুয়াখালী — দুমকি উপজেলা",
    hijriOffset: "0",
    style: "islamic",
    intro: "বিসমিল্লাহির রাহমানির রাহিম। আলহামদুলিল্লাহ, মহান আল্লাহর অশেষ রহমতে আরও একটি নতুন দিনের সূচনা।",
    wish: "সবার সুস্বাস্থ্য, শান্তি ও মঙ্গল কামনা করি।",
    incWeather: true,
    incPrayer: true,
    incHolidays: true,
    incHistory: true,
    incBirths: true,
    incDeaths: false
  };

  var state = {
    dateObj: new Date(),
    dateIso: "",
    bnDateStr: "",
    bnMonthIdx: 0,
    enDateStr: "",
    hijriStr: "—",
    hijriMonth: "—",
    hijriYear: "—",
    seasonStr: "",
    sunrise: "—",
    sunset: "—",
    daylen: "—",
    weatherStr: "—",
    weatherShort: "—",
    weatherTemp: "—",
    weatherLabel: "—",
    weatherCode: 0,
    weatherTs: 0,
    qibla: "—",
    prayers: [],
    holidays: [],
    history: [],
    births: [],
    deaths: [],
    activeTab: "day",
    msgView: "edit",
    loading: false,
    built: false,
    keyHandlerBound: false
  };

  function el(id) { return document.getElementById(id); }
  function bnDigits(s) { return String(s).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯"[+d]; }); }
  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function notify(msg) {
    try {
      if (typeof window.toast === "function") { window.toast(msg); return; }
    } catch (e) {}
    var st = el("bmAlmStatus");
    if (st) st.textContent = msg;
  }

  function ensureNotoFont() {
    if (!el(FONT_ID)) {
      var lnk = document.createElement("link");
      lnk.id = FONT_ID;
      lnk.rel = "stylesheet";
      lnk.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;600;700;800&family=Noto+Sans:wght@400;500;600;700&display=swap";
      document.head.appendChild(lnk);
    }
    if (document.fonts && document.fonts.load) {
      var loads = [
        document.fonts.load('500 28px "Noto Sans Bengali"'),
        document.fonts.load('600 32px "Noto Sans Bengali"'),
        document.fonts.load('700 44px "Noto Sans Bengali"'),
        document.fonts.load('800 68px "Noto Sans Bengali"'),
        document.fonts.load('600 28px "Noto Sans"')
      ];
      return Promise.race([
        Promise.allSettled(loads).then(function () { return document.fonts.ready; }),
        new Promise(function (resolve) { setTimeout(resolve, 2600); })
      ]).catch(function () {});
    }
    return Promise.resolve();
  }

  function localIsoDate(d) {
    var yyyy = d.getFullYear();
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    var dd = String(d.getDate()).padStart(2, "0");
    return yyyy + "-" + mm + "-" + dd;
  }

  function dateParts(d) {
    var dd = String(d.getDate()).padStart(2, "0");
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    var yyyy = d.getFullYear();
    return { dd: dd, mm: mm, yyyy: yyyy, iso: yyyy + "-" + mm + "-" + dd };
  }

  // ১. বাংলা একাডেমি সংশোধিত (২০১৯) বঙ্গাব্দ হিসাব
  function calcBanglaDate(d) {
    var y = d.getFullYear();
    var start = new Date(y, 3, 14);
    var curr = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    if (curr < start) { y--; start = new Date(y, 3, 14); }
    var n = Math.floor((curr - start) / 86400000);
    var leap = (y + 1) % 4 === 0 && ((y + 1) % 100 !== 0 || (y + 1) % 400 === 0);
    var lens = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap ? 30 : 29, 30];
    var m = 0;
    while (m < 11 && n >= lens[m]) { n -= lens[m]; m++; }
    return {
      text: bnDigits(n + 1) + " " + BN_MONTHS[m] + " " + bnDigits(y - 593) + " বঙ্গাব্দ",
      monthIdx: m
    };
  }

  function formatEnDateBn(d) {
    return bnDigits(d.getDate()) + " " + EN_MONTHS_BN[d.getMonth()] + " " + bnDigits(d.getFullYear());
  }

  function fmt24ToBn12(timeStr) {
    var clean = String(timeStr || "").split(" ")[0];
    var parts = clean.split(":");
    var h = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    if (isNaN(h) || isNaN(m)) return "—";
    var period = "রাত";
    if (h >= 4 && h < 6) period = "ভোর";
    else if (h >= 6 && h < 12) period = "সকাল";
    else if (h >= 12 && h < 15) period = "দুপুর";
    else if (h >= 15 && h < 17) period = "বিকাল";
    else if (h >= 17 && h < 19) period = "সন্ধ্যা";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return period + " " + bnDigits(h12) + ":" + bnDigits(String(m).padStart(2, "0"));
  }

  function fmtSunTime(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "—";
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Dhaka"
      }).format(d).split(":");
      return fmt24ToBn12(parts[0] + ":" + parts[1]);
    } catch (e) {
      return fmt24ToBn12(String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"));
    }
  }

  function weatherLabelClean(code) {
    if (code === 0) return "পরিষ্কার আকাশ";
    if (code <= 3) return "আংশিক মেঘলা";
    if (code === 45 || code === 48) return "কুয়াশাচ্ছন্ন";
    if (code >= 51 && code <= 67) return "বৃষ্টিপাত";
    if (code >= 80 && code <= 82) return "দমকা বৃষ্টি";
    if (code >= 95) return "বজ্রসহ বৃষ্টি";
    return "স্বাভাবিক আবহাওয়া";
  }

  function weatherDesc(code) {
    if (code === 0) return "পরিষ্কার আকাশ ☀️";
    if (code <= 3) return "আংশিক মেঘলা ⛅";
    if (code === 45 || code === 48) return "কুয়াশাচ্ছন্ন 🌫️";
    if (code >= 51 && code <= 67) return "বৃষ্টিপাত 🌧️";
    if (code >= 80 && code <= 82) return "দমকা বৃষ্টি 🌦️";
    if (code >= 95) return "বজ্রসহ বৃষ্টি ⛈️";
    return "স্বাভাবিক আবহাওয়া 🌤️";
  }

  function translateHijriHoliday(en) {
    var map = {
      "Ashura": "পবিত্র আশুরা",
      "Mawlid al-Nabi": "পবিত্র ঈদে মিলাদুন্নবী (সা.)",
      "Isra and Mi'raj": "পবিত্র শবে মেরাজ",
      "Lailat al-Bara'at": "পবিত্র শবে বরাত",
      "1st of Ramadan": "মাহে রমজানের প্রথম দিন",
      "Lailat al-Qadr": "পবিত্র শবে কদর",
      "Eid al-Fitr": "পবিত্র ঈদুল ফিতর",
      "Arafa": "পবিত্র আরাফাহ দিবস",
      "Eid al-Adha": "পবিত্র ঈদুল আজহা",
      "Islamic New Year": "হিজরি নববর্ষ"
    };
    var low = String(en || "").toLowerCase();
    var keys = Object.keys(map);
    for (var i = 0; i < keys.length; i++) {
      if (low.indexOf(keys[i].toLowerCase()) !== -1) return map[keys[i]];
    }
    return String(en || "");
  }

  function fetchWithTimeout(url, ms) {
    var timeoutMs = ms || 6500;
    var hasAbort = typeof AbortController !== "undefined";
    var ctrl = hasAbort ? new AbortController() : null;
    var timer = hasAbort ? setTimeout(function () { ctrl.abort(); }, timeoutMs) : null;
    return fetch(url, hasAbort ? { signal: ctrl.signal } : {})
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .finally(function () {
        if (timer) clearTimeout(timer);
      });
  }

  function translateBn(text) {
    if (!text) return Promise.resolve("");
    var url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=bn&dt=t&q=" + encodeURIComponent(text);
    return fetchWithTimeout(url, 4500)
      .then(function (data) {
        return ((data && data[0]) || []).map(function (x) { return (x && x[0]) || ""; }).join("") || text;
      })
      .catch(function () { return text; });
  }

  function cacheKeyFor(iso, placeVal, offset) {
    return CACHE_PREFIX + iso + "_" + placeVal + "_" + offset;
  }

  function readCache(key) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === "object") ? parsed : null;
    } catch (e) { return null; }
  }

  function pruneOldCaches(keepKey) {
    try {
      var entries = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(CACHE_PREFIX) === 0 && k !== keepKey) {
          var item = readCache(k);
          entries.push({ key: k, ts: (item && item.savedTs) || 0 });
        }
      }
      entries.sort(function (a, b) { return b.ts - a.ts; });
      for (var j = MAX_CACHE_KEYS - 1; j < entries.length; j++) {
        localStorage.removeItem(entries[j].key);
      }
    } catch (e) {}
  }

  function writeCache(key, data) {
    try {
      data.savedTs = Date.now();
      localStorage.setItem(key, JSON.stringify(data));
      pruneOldCaches(key);
    } catch (e) {}
  }

  function loadPrefs() {
    var out = {};
    Object.keys(DEFAULT_PREFS).forEach(function (k) { out[k] = DEFAULT_PREFS[k]; });
    try {
      var raw = localStorage.getItem(PREF_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === "object") {
          Object.keys(DEFAULT_PREFS).forEach(function (k) {
            if (p[k] !== undefined) out[k] = p[k];
          });
        }
      }
    } catch (e) {}
    return out;
  }

  function savePrefs() {
    try {
      var placeSel = el("bmAlmPlace");
      var data = {
        placeVal: placeSel ? placeSel.value : DEFAULT_PREFS.placeVal,
        placeText: (placeSel && placeSel.selectedOptions && placeSel.selectedOptions[0]) ? placeSel.selectedOptions[0].textContent : DEFAULT_PREFS.placeText,
        name: el("bmAlmName") ? el("bmAlmName").value : DEFAULT_PREFS.name,
        style: el("bmAlmStyleSel") ? el("bmAlmStyleSel").value : DEFAULT_PREFS.style,
        intro: el("bmAlmIntro") ? el("bmAlmIntro").value : DEFAULT_PREFS.intro,
        wish: el("bmAlmWish") ? el("bmAlmWish").value : DEFAULT_PREFS.wish,
        hijriOffset: el("bmAlmHijriOffset") ? el("bmAlmHijriOffset").value : DEFAULT_PREFS.hijriOffset,
        incWeather: el("bmAlmIncWeather") ? !!el("bmAlmIncWeather").checked : true,
        incPrayer: el("bmAlmIncPrayer") ? !!el("bmAlmIncPrayer").checked : true,
        incHolidays: el("bmAlmIncHolidays") ? !!el("bmAlmIncHolidays").checked : true,
        incHistory: el("bmAlmIncHistory") ? !!el("bmAlmIncHistory").checked : true,
        incBirths: el("bmAlmIncBirths") ? !!el("bmAlmIncBirths").checked : true,
        incDeaths: el("bmAlmIncDeaths") ? !!el("bmAlmIncDeaths").checked : false
      };
      localStorage.setItem(PREF_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function injectStyles() {
    if (el(STYLE_ID)) return;
    var css = ""
      + "#bmAlmModal{position:fixed;inset:0;z-index:10060;display:none;align-items:center;justify-content:center;padding:12px;"
      + "background:rgba(2,6,23,.78);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);"
      + "font-family:" + FONT_STACK + ";}"
      + "#bmAlmModal.open{display:flex;}"
      + "#bmAlmModal *{box-sizing:border-box;font-family:" + FONT_STACK + ";}"
      + "#bmAlmModal .bmalm-dialog{"
      + "--al-bg:#0a1324;--al-surface:#111d33;--al-soft:#182640;--al-line:rgba(148,163,184,.22);"
      + "--al-ink:#f8fafc;--al-muted:#94a3b8;--al-accent:#10b981;--al-gold:#fbbf24;"
      + "--al-wa-bg:#0b141a;--al-wa-bub:#005c4b;--al-wa-ink:#e9edef;"
      + "width:100%;max-width:860px;max-height:92vh;background:var(--al-bg);color:var(--al-ink);"
      + "border:1px solid rgba(251,191,36,.28);border-radius:20px;box-shadow:0 24px 68px rgba(0,0,0,.62);"
      + "display:flex;flex-direction:column;overflow:hidden;animation:bmAlmIn .22s ease-out;}"
      + "html[data-theme='light'] #bmAlmModal .bmalm-dialog{"
      + "--al-bg:#f4f7fb;--al-surface:#ffffff;--al-soft:#eef2f7;--al-line:#cbd5e1;"
      + "--al-ink:#0f172a;--al-muted:#475569;--al-accent:#047857;--al-gold:#b45309;"
      + "--al-wa-bg:#e5ddd5;--al-wa-bub:#d9fdd3;--al-wa-ink:#111b21;"
      + "border-color:#cbd5e1;box-shadow:0 22px 54px rgba(15,23,42,.22);}"
      + "@keyframes bmAlmIn{from{opacity:0;transform:translateY(14px) scale(.98);}to{opacity:1;transform:none;}}"
      + "#bmAlmModal .bmalm-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px 16px;"
      + "background:linear-gradient(125deg,#07232c,#0c4a3e 48%,#1e3a8a);color:#fff;flex-shrink:0;"
      + "border-bottom:2px solid rgba(251,191,36,.5);}"
      + "#bmAlmModal .bmalm-head h3{margin:0;font-size:17px;font-weight:700;display:flex;align-items:center;gap:8px;line-height:1.3;}"
      + "#bmAlmModal .bmalm-head p{margin:2px 0 0;font-size:11.5px;color:#d1fae5;}"
      + "#bmAlmModal .bmalm-x{width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.32);"
      + "background:rgba(255,255,255,.15);color:#fff;font-size:19px;font-weight:700;cursor:pointer;display:grid;place-items:center;flex-shrink:0;}"
      + "#bmAlmModal .bmalm-x:hover{background:#ef4444;border-color:transparent;}"
      + "#bmAlmModal .bmalm-tabs{display:flex;gap:6px;padding:9px 14px;background:var(--al-surface);border-bottom:1px solid var(--al-line);flex-shrink:0;flex-wrap:wrap;align-items:center;justify-content:space-between;}"
      + "#bmAlmModal .bmalm-tgrp{display:flex;gap:6px;flex-wrap:wrap;}"
      + "#bmAlmModal .bmalm-tab{border:1px solid var(--al-line);background:var(--al-soft);color:var(--al-ink);padding:6px 14px;border-radius:999px;font-size:13px;font-weight:600;cursor:pointer;transition:.16s;}"
      + "#bmAlmModal .bmalm-tab.on{background:linear-gradient(135deg,#059669,#0284c7);color:#fff;border-color:transparent;box-shadow:0 4px 12px rgba(5,150,105,.35);}"
      + "#bmAlmModal .bmalm-refresh{border:1px solid rgba(251,191,36,.45);background:rgba(251,191,36,.12);color:var(--al-gold);padding:5px 12px;border-radius:999px;font-size:12px;font-weight:700;cursor:pointer;}"
      + "#bmAlmModal .bmalm-refresh:hover{background:rgba(251,191,36,.22);}"
      + "#bmAlmModal .bmalm-body{padding:14px;overflow-y:auto;-webkit-overflow-scrolling:touch;flex:1;}"
      + "#bmAlmModal .bmalm-card{background:var(--al-surface);border:1px solid var(--al-line);border-radius:16px;padding:13px;margin-bottom:12px;position:relative;overflow:hidden;}"
      + "#bmAlmModal .bmalm-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#10b981,#fbbf24,#38bdf8,#a78bfa);opacity:.85;}"
      + "#bmAlmModal .bmalm-card h4{margin:2px 0 10px;font-size:14.5px;color:var(--al-gold);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}"
      + "#bmAlmModal .bmalm-badge{font-size:11px;font-weight:600;background:var(--al-soft);color:var(--al-muted);padding:2px 9px;border-radius:999px;border:1px solid var(--al-line);}"
      + "#bmAlmModal .bmalm-status{font-size:12px;color:var(--al-muted);margin:0 0 10px;padding:7px 11px;border-radius:10px;background:var(--al-soft);border:1px solid var(--al-line);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}"
      + "#bmAlmModal .bmalm-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;}"
      + "#bmAlmModal .bmalm-kpi{background:var(--al-soft);border:1px solid var(--al-line);border-left:3.5px solid #10b981;border-radius:11px;padding:9px 10px;min-width:0;}"
      + "#bmAlmModal .bmalm-kpi:nth-child(4n+2){border-left-color:#38bdf8;}"
      + "#bmAlmModal .bmalm-kpi:nth-child(4n+3){border-left-color:#fbbf24;}"
      + "#bmAlmModal .bmalm-kpi:nth-child(4n+4){border-left-color:#a78bfa;}"
      + "#bmAlmModal .bmalm-kpi:nth-child(5){border-left-color:#f59e0b;}"
      + "#bmAlmModal .bmalm-kpi:nth-child(6){border-left-color:#fb7185;}"
      + "#bmAlmModal .bmalm-kpi:nth-child(7){border-left-color:#2dd4bf;}"
      + "#bmAlmModal .bmalm-kpi:nth-child(8){border-left-color:#60a5fa;}"
      + "#bmAlmModal .bmalm-kpi small{display:block;font-size:11px;color:var(--al-muted);}"
      + "#bmAlmModal .bmalm-kpi strong{display:block;margin-top:3px;font-size:13.5px;color:var(--al-ink);overflow-wrap:anywhere;}"
      + "#bmAlmModal .bmalm-pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px;}"
      + "#bmAlmModal .bmalm-pcell{background:var(--al-soft);border:1px solid var(--al-line);border-left:4px solid #818cf8;border-radius:11px;padding:9px 10px;text-align:center;}"
      + "#bmAlmModal .bmalm-pcell:nth-child(2){border-left-color:#fbbf24;}"
      + "#bmAlmModal .bmalm-pcell:nth-child(3){border-left-color:#facc15;}"
      + "#bmAlmModal .bmalm-pcell:nth-child(4){border-left-color:#fb923c;}"
      + "#bmAlmModal .bmalm-pcell:nth-child(5){border-left-color:#fb7185;}"
      + "#bmAlmModal .bmalm-pcell:nth-child(6){border-left-color:#38bdf8;}"
      + "#bmAlmModal .bmalm-pcell b{display:block;font-size:12.5px;color:var(--al-gold);}"
      + "#bmAlmModal .bmalm-pcell span{display:block;font-size:13.5px;font-weight:700;margin-top:2px;color:var(--al-ink);}"
      + "#bmAlmModal .bmalm-grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px;}"
      + "#bmAlmModal .bmalm-items{display:grid;gap:7px;}"
      + "#bmAlmModal .bmalm-item{display:flex;align-items:flex-start;gap:8px;background:var(--al-soft);border:1px solid var(--al-line);border-radius:10px;padding:8px 10px;cursor:pointer;}"
      + "#bmAlmModal .bmalm-item input[type=checkbox]{width:16px;height:16px;margin-top:2px;accent-color:var(--al-accent);flex-shrink:0;cursor:pointer;}"
      + "#bmAlmModal .bmalm-item b{display:block;font-size:13px;line-height:1.48;font-weight:600;color:var(--al-ink);}"
      + "#bmAlmModal .bmalm-item small{display:block;font-size:11px;color:var(--al-muted);margin-top:1px;}"
      + "#bmAlmModal label.bmalm-lbl{display:block;font-size:12px;font-weight:700;margin:9px 0 4px;color:var(--al-ink);}"
      + "#bmAlmModal input[type=text],#bmAlmModal input[type=date],#bmAlmModal select,#bmAlmModal textarea{"
      + "width:100%;border:1px solid var(--al-line);border-radius:10px;padding:8px 10px;background:var(--al-soft);color:var(--al-ink);font-size:13px;outline:none;}"
      + "#bmAlmModal textarea{min-height:70px;resize:vertical;}"
      + "#bmAlmModal #bmAlmMsgEdit{min-height:240px;line-height:1.75;font-size:13.5px;}"
      + "#bmAlmModal .bmalm-row{display:flex;gap:7px;align-items:center;flex-wrap:wrap;}"
      + "#bmAlmModal .bmalm-search{display:flex;gap:6px;margin-top:4px;}"
      + "#bmAlmModal .bmalm-search input{flex:1;}"
      + "#bmAlmModal .bmalm-pills{display:flex;flex-wrap:wrap;gap:6px;margin-top:7px;}"
      + "#bmAlmModal .bmalm-pill{border:1px solid var(--al-accent);background:var(--al-soft);color:var(--al-ink);border-radius:999px;padding:4px 10px;font-size:11.5px;cursor:pointer;}"
      + "#bmAlmModal .bmalm-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;}"
      + "#bmAlmModal .bmalm-chip{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;background:var(--al-soft);border:1px solid var(--al-line);font-size:12px;font-weight:600;cursor:pointer;user-select:none;color:var(--al-ink);}"
      + "#bmAlmModal .bmalm-chip input{margin:0;accent-color:var(--al-accent);}"
      + "#bmAlmModal .bmalm-btn{border:0;border-radius:10px;padding:9px 13px;font-size:13px;font-weight:700;cursor:pointer;"
      + "display:inline-flex;align-items:center;justify-content:center;gap:6px;background:linear-gradient(135deg,#059669,#0d9488);color:#fff;text-decoration:none;transition:.15s;}"
      + "#bmAlmModal .bmalm-btn:hover{filter:brightness(1.07);}"
      + "#bmAlmModal .bmalm-btn.alt{background:var(--al-soft);color:var(--al-ink);border:1px solid var(--al-line);}"
      + "#bmAlmModal .bmalm-btn.gold{background:linear-gradient(135deg,#f59e0b,#d97706);color:#0f172a;}"
      + "#bmAlmModal .bmalm-btn.wa{background:linear-gradient(135deg,#128c7e,#16a34a);color:#fff;}"
      + "#bmAlmModal .bmalm-btn:disabled{opacity:.6;cursor:wait;}"
      + "#bmAlmModal .bmalm-wa-box{background:var(--al-wa-bg);border:1px solid var(--al-line);border-radius:12px;padding:12px;}"
      + "#bmAlmModal .bmalm-wa-bub{background:var(--al-wa-bub);color:var(--al-wa-ink);padding:12px 14px;border-radius:0 12px 12px 12px;line-height:1.74;font-size:13.5px;word-break:break-word;}"
      + "#bmAlmModal .bmalm-hint{font-size:11.5px;color:var(--al-muted);line-height:1.5;margin:6px 0 0;}"
      + "#bmAlmModal .bmalm-hide{display:none !important;}"
      + "#bmAlmModal details.bmalm-fold>summary{cursor:pointer;font-size:13px;font-weight:700;color:var(--al-gold);list-style:none;display:flex;align-items:center;justify-content:space-between;}"
      + "#bmAlmModal details.bmalm-fold>summary::-webkit-details-marker{display:none;}"
      + "@media(max-width:720px){"
      + "#bmAlmModal{padding:6px;align-items:flex-end;}"
      + "#bmAlmModal .bmalm-dialog{max-height:94vh;border-radius:18px 18px 12px 12px;}"
      + "#bmAlmModal .bmalm-kpis{grid-template-columns:1fr 1fr;}"
      + "#bmAlmModal .bmalm-pgrid{grid-template-columns:1fr 1fr;}"
      + "#bmAlmModal .bmalm-grid2{grid-template-columns:1fr;}"
      + "#bmAlmModal .bmalm-body{padding:10px;}"
      + "#bmAlmModal .bmalm-btn{flex:1 1 calc(50% - 4px);font-size:12.5px;padding:9px 10px;}"
      + "}";
    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = css;
    document.head.appendChild(st);
  }

  function buildModal() {
    if (el(MODAL_ID)) return;
    ensureNotoFont();
    injectStyles();
    var prefs = loadPrefs();
    var wrap = document.createElement("div");
    wrap.id = MODAL_ID;
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", "আজকের পঞ্জিকা ও শুভেচ্ছা স্টুডিও");
    wrap.innerHTML = ""
      + '<div class="bmalm-dialog">'
      + '  <div class="bmalm-head">'
      + '    <div>'
      + '      <h3>🌿 আজকের পঞ্জিকা ও শুভেচ্ছা</h3>'
      + '      <p>সংশোধিত বাংলা পঞ্জিকা • আবহাওয়া • নামাজ ও কিবলা • ইতিহাস • স্ট্যাটাস কার্ড</p>'
      + '    </div>'
      + '    <button type="button" class="bmalm-x" id="bmAlmCloseBtn" aria-label="বন্ধ করুন">×</button>'
      + '  </div>'
      + '  <div class="bmalm-tabs">'
      + '    <div class="bmalm-tgrp">'
      + '      <button type="button" class="bmalm-tab on" id="bmAlmTabDay">📅 আজকের দিন</button>'
      + '      <button type="button" class="bmalm-tab" id="bmAlmTabStudio">✍️ শুভেচ্ছা স্টুডিও</button>'
      + '    </div>'
      + '    <button type="button" class="bmalm-refresh" id="bmAlmRefreshBtn">↻ রিফ্রেশ</button>'
      + '  </div>'
      + '  <div class="bmalm-body">'
      + '    <div class="bmalm-status"><span id="bmAlmStatus">তথ্য প্রস্তুত হচ্ছে…</span><span id="bmAlmLocBadge">—</span></div>'
      + '    <div id="bmAlmPaneDay">'
      + '      <div class="bmalm-card">'
      + '        <h4>📅 পঞ্জিকা ও আবহাওয়া <span class="bmalm-badge" id="bmAlmCacheBadge">অটো-জেনারেট</span></h4>'
      + '        <div class="bmalm-kpis">'
      + '          <div class="bmalm-kpi"><small>বাংলা তারিখ (সংশোধিত)</small><strong id="bmAlmBnDate">—</strong></div>'
      + '          <div class="bmalm-kpi"><small>ইংরেজি তারিখ</small><strong id="bmAlmEnDate">—</strong></div>'
      + '          <div class="bmalm-kpi"><small>হিজরি তারিখ</small><strong id="bmAlmHijri">—</strong></div>'
      + '          <div class="bmalm-kpi"><small>বার ও ঋতু</small><strong id="bmAlmSeason">—</strong></div>'
      + '          <div class="bmalm-kpi"><small>সূর্যোদয়</small><strong id="bmAlmSunrise">—</strong></div>'
      + '          <div class="bmalm-kpi"><small>সূর্যাস্ত</small><strong id="bmAlmSunset">—</strong></div>'
      + '          <div class="bmalm-kpi"><small>দিনের দৈর্ঘ্য</small><strong id="bmAlmDaylen">—</strong></div>'
      + '          <div class="bmalm-kpi"><small>বর্তমান আবহাওয়া</small><strong id="bmAlmWeather">—</strong></div>'
      + '        </div>'
      + '      </div>'
      + '      <div class="bmalm-card">'
      + '        <h4>🕌 ইসলামিক পঞ্জিকা ও নামাজের সময় <span class="bmalm-badge">করাচি • হানাফি</span></h4>'
      + '        <div class="bmalm-kpis">'
      + '          <div class="bmalm-kpi"><small>হিজরি তারিখ</small><strong id="bmAlmIsDate">—</strong></div>'
      + '          <div class="bmalm-kpi"><small>হিজরি মাস</small><strong id="bmAlmIsMonth">—</strong></div>'
      + '          <div class="bmalm-kpi"><small>ইসলামিক বর্ষ</small><strong id="bmAlmIsYear">—</strong></div>'
      + '          <div class="bmalm-kpi"><small>কিবলার দিক</small><strong id="bmAlmQibla">—</strong></div>'
      + '        </div>'
      + '        <div class="bmalm-pgrid" id="bmAlmPrayers"></div>'
      + '        <p class="bmalm-hint">নামাজের সময় গণনাভিত্তিক; স্থানীয় মসজিদ ও ইসলামিক ফাউন্ডেশনের সময়সূচির সাথে মিলিয়ে নিন।</p>'
      + '      </div>'
      + '      <div class="bmalm-grid2">'
      + '        <div class="bmalm-card"><h4>🎉 আজকের বিশেষ দিবস</h4><div id="bmAlmHolidays" class="bmalm-items"><div class="bmalm-hint">লোড হচ্ছে…</div></div></div>'
      + '        <div class="bmalm-card"><h4>🕰️ ইতিহাসে আজকের দিন <span class="bmalm-badge">টিক দিয়ে বাছাই</span></h4><div id="bmAlmHistory" class="bmalm-items"><div class="bmalm-hint">লোড হচ্ছে…</div></div></div>'
      + '        <div class="bmalm-card"><h4>🎂 আজকের দিনে জন্ম <span class="bmalm-badge">টিক দিয়ে বাছাই</span></h4><div id="bmAlmBirths" class="bmalm-items"><div class="bmalm-hint">লোড হচ্ছে…</div></div></div>'
      + '        <div class="bmalm-card"><h4>🕯️ আজকের দিনে প্রয়াণ <span class="bmalm-badge">টিক দিয়ে বাছাই</span></h4><div id="bmAlmDeaths" class="bmalm-items"><div class="bmalm-hint">লোড হচ্ছে…</div></div></div>'
      + '      </div>'
      + '      <div class="bmalm-card">'
      + '        <details class="bmalm-fold">'
      + '          <summary><span>📍 স্থান, তারিখ ও হিজরি সমন্বয় পরিবর্তন করুন</span><span>▾</span></summary>'
      + '          <div class="bmalm-grid2" style="margin-top:8px;">'
      + '            <div>'
      + '              <label class="bmalm-lbl">স্থান নির্বাচন</label>'
      + '              <select id="bmAlmPlace">'
      + '                <optgroup label="পটুয়াখালী জেলা">'
      + '                  <option value="22.448255,90.37305">পটুয়াখালী — দুমকি উপজেলা</option>'
      + '                  <option value="22.3596,90.3298">পটুয়াখালী — পটুয়াখালী সদর</option>'
      + '                  <option value="21.9861,90.1225">পটুয়াখালী — কুয়াকাটা / কলাপাড়া</option>'
      + '                </optgroup>'
      + '                <optgroup label="৮ বিভাগের বিভাগীয় শহর">'
      + '                  <option value="23.8103,90.4125">ঢাকা বিভাগ — ঢাকা</option>'
      + '                  <option value="22.3569,91.7832">চট্টগ্রাম বিভাগ — চট্টগ্রাম</option>'
      + '                  <option value="22.7010,90.3535">বরিশাল বিভাগ — বরিশাল</option>'
      + '                  <option value="22.8456,89.5403">খুলনা বিভাগ — খুলনা</option>'
      + '                  <option value="24.3745,88.6042">রাজশাহী বিভাগ — রাজশাহী</option>'
      + '                  <option value="24.8949,91.8687">সিলেট বিভাগ — সিলেট</option>'
      + '                  <option value="25.7439,89.2752">রংপুর বিভাগ — রংপুর</option>'
      + '                  <option value="24.7471,90.4203">ময়মনসিংহ বিভাগ — ময়মনসিংহ</option>'
      + '                </optgroup>'
      + '              </select>'
      + '              <label class="bmalm-lbl">অন্য শহর/উপজেলা খুঁজুন (ইংরেজিতে)</label>'
      + '              <div class="bmalm-search">'
      + '                <input type="text" id="bmAlmCityQ" placeholder="যেমন: Bogura, Cox\'s Bazar">'
      + '                <button type="button" class="bmalm-btn alt" id="bmAlmSearchBtn" style="flex:0 0 auto;">🔍</button>'
      + '              </div>'
      + '              <div id="bmAlmCityRes" class="bmalm-pills"></div>'
      + '            </div>'
      + '            <div>'
      + '              <label class="bmalm-lbl">তারিখ নির্বাচন</label>'
      + '              <input type="date" id="bmAlmDate">'
      + '              <label class="bmalm-lbl">হিজরি চাঁদ দেখার সমন্বয়</label>'
      + '              <select id="bmAlmHijriOffset">'
      + '                <option value="-1">-১ দিন (বাংলাদেশ সমন্বয়)</option>'
      + '                <option value="0">০ দিন (স্বাভাবিক)</option>'
      + '                <option value="1">+১ দিন</option>'
      + '              </select>'
      + '              <div class="bmalm-row" style="margin-top:10px;">'
      + '                <button type="button" class="bmalm-btn alt" id="bmAlmGpsBtn">📍 GPS অবস্থান</button>'
      + '                <button type="button" class="bmalm-btn alt" id="bmAlmResetBtn">↺ ডিফল্ট রিসেট</button>'
      + '              </div>'
      + '            </div>'
      + '          </div>'
      + '        </details>'
      + '      </div>'
      + '    </div>'
      + '    <div id="bmAlmPaneStudio" class="bmalm-hide">'
      + '      <div class="bmalm-card">'
      + '        <h4>⚙️ বার্তা সেটিংস <span class="bmalm-badge">অটো-সেভ হয়</span></h4>'
      + '        <div class="bmalm-grid2">'
      + '          <div>'
      + '            <label class="bmalm-lbl">আপনার নাম / পরিচয়</label>'
      + '            <input type="text" id="bmAlmName" placeholder="মো: সুমন হাওলাদার">'
      + '            <label class="bmalm-lbl">শুভেচ্ছার ধরন</label>'
      + '            <select id="bmAlmStyleSel">'
      + '              <option value="islamic">ইসলামিক ভাবধারা</option>'
      + '              <option value="formal">মার্জিত ও আনুষ্ঠানিক</option>'
      + '              <option value="warm">আন্তরিক ও আবেগপূর্ণ</option>'
      + '              <option value="short">সংক্ষিপ্ত</option>'
      + '            </select>'
      + '          </div>'
      + '          <div>'
      + '            <label class="bmalm-lbl">শিরোনাম / পরিচিতি</label>'
      + '            <textarea id="bmAlmIntro"></textarea>'
      + '            <label class="bmalm-lbl">শেষের শুভেচ্ছা</label>'
      + '            <input type="text" id="bmAlmWish">'
      + '          </div>'
      + '        </div>'
      + '        <label class="bmalm-lbl">বার্তায় কোন কোন অংশ থাকবে:</label>'
      + '        <div class="bmalm-chips">'
      + '          <label class="bmalm-chip"><input type="checkbox" id="bmAlmIncWeather"> আবহাওয়া</label>'
      + '          <label class="bmalm-chip"><input type="checkbox" id="bmAlmIncPrayer"> নামাজ ও কিবলা</label>'
      + '          <label class="bmalm-chip"><input type="checkbox" id="bmAlmIncHolidays"> বিশেষ দিবস</label>'
      + '          <label class="bmalm-chip"><input type="checkbox" id="bmAlmIncHistory"> ইতিহাস</label>'
      + '          <label class="bmalm-chip"><input type="checkbox" id="bmAlmIncBirths"> জন্ম</label>'
      + '          <label class="bmalm-chip"><input type="checkbox" id="bmAlmIncDeaths"> প্রয়াণ</label>'
      + '        </div>'
      + '      </div>'
      + '      <div class="bmalm-card">'
      + '        <h4>✍️ তৈরি হওয়া শুভেচ্ছা বার্তা <span class="bmalm-badge" id="bmAlmCharCount">০ অক্ষর</span></h4>'
      + '        <div class="bmalm-row" style="justify-content:space-between;margin-bottom:9px;">'
      + '          <div class="bmalm-tgrp">'
      + '            <button type="button" class="bmalm-tab on" id="bmAlmMsgTabEdit">✏️ সম্পাদনা</button>'
      + '            <button type="button" class="bmalm-tab" id="bmAlmMsgTabWa">💬 WhatsApp প্রিভিউ</button>'
      + '          </div>'
      + '          <button type="button" class="bmalm-tab" id="bmAlmRebuildBtn">🔄 পুনর্গঠন</button>'
      + '        </div>'
      + '        <textarea id="bmAlmMsgEdit"></textarea>'
      + '        <div id="bmAlmMsgWa" class="bmalm-wa-box bmalm-hide"><div class="bmalm-wa-bub" id="bmAlmWaBub"></div></div>'
      + '        <div class="bmalm-row" style="margin-top:11px;">'
      + '          <button type="button" class="bmalm-btn" id="bmAlmCopyBtn">📋 কপি করুন</button>'
      + '          <button type="button" class="bmalm-btn wa" id="bmAlmWaBtn">🟢 WhatsApp শেয়ার</button>'
      + '          <button type="button" class="bmalm-btn gold" id="bmAlmPosterBtn">🖼️ স্ট্যাটাস কার্ড</button>'
      + '          <button type="button" class="bmalm-btn alt" id="bmAlmShareBtn">📤 শেয়ার</button>'
      + '        </div>'
      + '        <p class="bmalm-hint" id="bmAlmShareStatus"></p>'
      + '      </div>'
      + '    </div>'
      + '    <p class="bmalm-hint" style="text-align:center;">তথ্যসূত্র: Aladhan • Open-Meteo • Sunrise-Sunset • Wikipedia • বাংলা একাডেমি সংশোধিত (২০১৯) বঙ্গাব্দ।</p>'
      + '  </div>'
      + '</div>';
    document.body.appendChild(wrap);

    el("bmAlmName").value = prefs.name;
    el("bmAlmStyleSel").value = prefs.style;
    el("bmAlmIntro").value = prefs.intro;
    el("bmAlmWish").value = prefs.wish;
    el("bmAlmHijriOffset").value = String(prefs.hijriOffset);
    el("bmAlmIncWeather").checked = !!prefs.incWeather;
    el("bmAlmIncPrayer").checked = !!prefs.incPrayer;
    el("bmAlmIncHolidays").checked = !!prefs.incHolidays;
    el("bmAlmIncHistory").checked = !!prefs.incHistory;
    el("bmAlmIncBirths").checked = !!prefs.incBirths;
    el("bmAlmIncDeaths").checked = !!prefs.incDeaths;

    var placeSel = el("bmAlmPlace");
    if (prefs.placeVal) {
      var exists = false;
      for (var i = 0; i < placeSel.options.length; i++) {
        if (placeSel.options[i].value === prefs.placeVal) { exists = true; break; }
      }
      if (!exists && prefs.placeText) placeSel.add(new Option(prefs.placeText, prefs.placeVal));
      placeSel.value = prefs.placeVal;
    }
    el("bmAlmDate").value = localIsoDate(new Date());

    wrap.addEventListener("click", function (e) { if (e.target === wrap) closeModal(); });
    el("bmAlmCloseBtn").onclick = closeModal;
    el("bmAlmTabDay").onclick = function () { switchMainTab("day"); };
    el("bmAlmTabStudio").onclick = function () { switchMainTab("studio"); };
    el("bmAlmRefreshBtn").onclick = function () { loadAllData(true); };
    el("bmAlmMsgTabEdit").onclick = function () { switchMsgView("edit"); };
    el("bmAlmMsgTabWa").onclick = function () { switchMsgView("wa"); };
    el("bmAlmRebuildBtn").onclick = buildMessage;
    el("bmAlmMsgEdit").addEventListener("input", syncMsgEdit);
    el("bmAlmCopyBtn").onclick = copyMessage;
    el("bmAlmWaBtn").onclick = shareWhatsApp;
    el("bmAlmPosterBtn").onclick = downloadPoster;
    el("bmAlmShareBtn").onclick = shareNative;
    el("bmAlmSearchBtn").onclick = searchCity;
    el("bmAlmCityQ").addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); searchCity(); }
    });
    el("bmAlmGpsBtn").onclick = loadGPS;
    el("bmAlmResetBtn").onclick = function () {
      try { localStorage.removeItem(PREF_KEY); } catch (e) {}
      el("bmAlmName").value = DEFAULT_PREFS.name;
      el("bmAlmStyleSel").value = DEFAULT_PREFS.style;
      el("bmAlmIntro").value = DEFAULT_PREFS.intro;
      el("bmAlmWish").value = DEFAULT_PREFS.wish;
      el("bmAlmHijriOffset").value = DEFAULT_PREFS.hijriOffset;
      el("bmAlmPlace").value = DEFAULT_PREFS.placeVal;
      el("bmAlmDate").value = localIsoDate(new Date());
      el("bmAlmIncWeather").checked = DEFAULT_PREFS.incWeather;
      el("bmAlmIncPrayer").checked = DEFAULT_PREFS.incPrayer;
      el("bmAlmIncHolidays").checked = DEFAULT_PREFS.incHolidays;
      el("bmAlmIncHistory").checked = DEFAULT_PREFS.incHistory;
      el("bmAlmIncBirths").checked = DEFAULT_PREFS.incBirths;
      el("bmAlmIncDeaths").checked = DEFAULT_PREFS.incDeaths;
      savePrefs();
      loadAllData(true);
    };

    ["bmAlmName", "bmAlmStyleSel", "bmAlmIntro", "bmAlmWish", "bmAlmIncWeather", "bmAlmIncPrayer", "bmAlmIncHolidays", "bmAlmIncHistory", "bmAlmIncBirths", "bmAlmIncDeaths"].forEach(function (id) {
      var node = el(id);
      node.addEventListener("input", buildMessage);
      node.addEventListener("change", buildMessage);
    });
    ["bmAlmPlace", "bmAlmDate", "bmAlmHijriOffset"].forEach(function (id) {
      el(id).addEventListener("change", function () { savePrefs(); loadAllData(false); });
    });

    if (!state.keyHandlerBound) {
      state.keyHandlerBound = true;
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          var m = el(MODAL_ID);
          if (m && m.classList.contains("open")) closeModal();
        }
      });
    }
    state.built = true;
  }

  function closeModal() {
    var m = el(MODAL_ID);
    if (m) m.classList.remove("open");
    try { document.body.style.overflow = ""; } catch (e) {}
  }

  function switchMainTab(tab) {
    state.activeTab = tab;
    el("bmAlmTabDay").classList.toggle("on", tab === "day");
    el("bmAlmTabStudio").classList.toggle("on", tab === "studio");
    el("bmAlmPaneDay").classList.toggle("bmalm-hide", tab !== "day");
    el("bmAlmPaneStudio").classList.toggle("bmalm-hide", tab !== "studio");
  }

  function switchMsgView(mode) {
    state.msgView = mode;
    el("bmAlmMsgTabEdit").classList.toggle("on", mode === "edit");
    el("bmAlmMsgTabWa").classList.toggle("on", mode === "wa");
    el("bmAlmMsgEdit").classList.toggle("bmalm-hide", mode !== "edit");
    el("bmAlmMsgWa").classList.toggle("bmalm-hide", mode !== "wa");
    if (mode === "wa") syncMsgEdit();
  }

  function renderSelectableList(targetId, items) {
    var box = el(targetId);
    if (!box) return;
    box.innerHTML = "";
    if (!items || !items.length) {
      box.innerHTML = '<div class="bmalm-hint">এই তারিখে কোনো উল্লেখযোগ্য তথ্য পাওয়া যায়নি।</div>';
      return;
    }
    items.forEach(function (item) {
      var lbl = document.createElement("label");
      lbl.className = "bmalm-item";
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = !!item.selected;
      cb.onchange = function () { item.selected = cb.checked; buildMessage(); };
      var body = document.createElement("div");
      var b = document.createElement("b");
      b.textContent = item.text;
      var sm = document.createElement("small");
      sm.textContent = item.source;
      body.appendChild(b);
      body.appendChild(sm);
      lbl.appendChild(cb);
      lbl.appendChild(body);
      box.appendChild(lbl);
    });
  }

  function renderAllFromState() {
    el("bmAlmBnDate").textContent = state.bnDateStr || "—";
    el("bmAlmEnDate").textContent = state.enDateStr || "—";
    el("bmAlmHijri").textContent = state.hijriStr || "—";
    el("bmAlmSeason").textContent = state.seasonStr || "—";
    el("bmAlmSunrise").textContent = state.sunrise || "—";
    el("bmAlmSunset").textContent = state.sunset || "—";
    el("bmAlmDaylen").textContent = state.daylen || "—";
    el("bmAlmWeather").textContent = state.weatherShort || "—";
    el("bmAlmIsDate").textContent = state.hijriStr || "—";
    el("bmAlmIsMonth").textContent = state.hijriMonth || "—";
    el("bmAlmIsYear").textContent = state.hijriYear || "—";
    el("bmAlmQibla").textContent = state.qibla || "—";
    var locSel = el("bmAlmPlace");
    el("bmAlmLocBadge").textContent = (locSel && locSel.selectedOptions && locSel.selectedOptions[0])
      ? locSel.selectedOptions[0].textContent.replace(/.*—\s*/, "")
      : "—";

    var pBox = el("bmAlmPrayers");
    pBox.innerHTML = "";
    var list = (state.prayers && state.prayers.length)
      ? state.prayers
      : [{ name: "ফজর", time: "—" }, { name: "সূর্যোদয়", time: "—" }, { name: "যোহর", time: "—" }, { name: "আসর (হানাফি)", time: "—" }, { name: "মাগরিব", time: "—" }, { name: "ইশা", time: "—" }];
    list.forEach(function (p) {
      var cell = document.createElement("div");
      cell.className = "bmalm-pcell";
      var b = document.createElement("b"); b.textContent = p.name;
      var sp = document.createElement("span"); sp.textContent = p.time;
      cell.appendChild(b); cell.appendChild(sp);
      pBox.appendChild(cell);
    });

    renderSelectableList("bmAlmHolidays", state.holidays);
    renderSelectableList("bmAlmHistory", state.history);
    renderSelectableList("bmAlmBirths", state.births);
    renderSelectableList("bmAlmDeaths", state.deaths);
    buildMessage();
  }

  function refreshWeatherOnly(lat, lon, cacheKey) {
    return fetchWithTimeout("https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code&timezone=Asia%2FDhaka", 6500)
      .then(function (data) {
        if (data && data.current) {
          var c = data.current;
          var temp = bnDigits(Math.round(c.temperature_2m));
          var feels = bnDigits(Math.round(c.apparent_temperature));
          var hum = bnDigits(Math.round(c.relative_humidity_2m));
          var desc = weatherDesc(c.weather_code);
          state.weatherTemp = temp + "° সে.";
          state.weatherLabel = weatherLabelClean(c.weather_code);
          state.weatherCode = c.weather_code || 0;
          state.weatherShort = temp + "°সে. • " + desc;
          state.weatherStr = temp + "°সে. (অনুভূত " + feels + "°সে.), আর্দ্রতা " + hum + "% • " + desc;
          state.weatherTs = Date.now();
          el("bmAlmWeather").textContent = state.weatherShort;
          var cached = readCache(cacheKey);
          if (cached) {
            cached.weatherTemp = state.weatherTemp;
            cached.weatherLabel = state.weatherLabel;
            cached.weatherCode = state.weatherCode;
            cached.weatherShort = state.weatherShort;
            cached.weatherStr = state.weatherStr;
            cached.weatherTs = state.weatherTs;
            writeCache(cacheKey, cached);
          }
          buildMessage();
        }
      })
      .catch(function () {});
  }

  function loadAllData(forceRefresh) {
    if (state.loading) return;
    savePrefs();

    var dateVal = el("bmAlmDate").value || localIsoDate(new Date());
    var d = new Date(dateVal + "T12:00:00");
    if (isNaN(d.getTime())) d = new Date();
    var p = dateParts(d);
    var placeVal = el("bmAlmPlace").value || DEFAULT_PREFS.placeVal;
    var coords = placeVal.split(",").map(Number);
    var lat = coords[0], lon = coords[1];
    var offset = parseInt(el("bmAlmHijriOffset").value || "0", 10) || 0;
    var cKey = cacheKeyFor(p.iso, placeVal, offset);

    state.dateObj = d;
    state.dateIso = p.iso;
    var bn = calcBanglaDate(d);
    state.bnDateStr = bn.text;
    state.bnMonthIdx = bn.monthIdx;
    state.enDateStr = formatEnDateBn(d);
    state.seasonStr = WEEKDAYS[d.getDay()] + " • " + SEASONS[Math.floor(bn.monthIdx / 2)];
    el("bmAlmBnDate").textContent = state.bnDateStr;
    el("bmAlmEnDate").textContent = state.enDateStr;
    el("bmAlmSeason").textContent = state.seasonStr;

    if (!forceRefresh) {
      var cached = readCache(cKey);
      if (cached && cached.dateIso === p.iso) {
        ["hijriStr", "hijriMonth", "hijriYear", "sunrise", "sunset", "daylen", "weatherStr", "weatherShort", "weatherTemp", "weatherLabel", "weatherCode", "weatherTs", "qibla", "prayers", "holidays", "history", "births", "deaths"].forEach(function (k) {
          if (cached[k] !== undefined) state[k] = cached[k];
        });
        // পুরোনো ক্যাশে weatherTemp না থাকলে weatherShort থেকে বের করা
        if ((!state.weatherTemp || state.weatherTemp === "—") && state.weatherShort && state.weatherShort !== "—") {
          var wp = String(state.weatherShort).split("•");
          state.weatherTemp = (wp[0] || "—").trim();
          state.weatherLabel = (wp[1] || "").replace(/[^\u0980-\u09FF\s]/g, "").trim() || "—";
        }
        renderAllFromState();
        el("bmAlmCacheBadge").textContent = "ক্যাশ থেকে ইনস্ট্যান্ট";
        el("bmAlmStatus").textContent = "✅ আজকের তথ্য প্রস্তুত (লোকাল ক্যাশ থেকে লোড হয়েছে)।";
        if (!state.weatherTs || (Date.now() - state.weatherTs > WEATHER_TTL_MS)) {
          refreshWeatherOnly(lat, lon, cKey);
        }
        return;
      }
    }

    state.loading = true;
    var rBtn = el("bmAlmRefreshBtn");
    if (rBtn) { rBtn.disabled = true; rBtn.textContent = "লোড হচ্ছে…"; }
    el("bmAlmCacheBadge").textContent = "আপডেট হচ্ছে…";
    el("bmAlmStatus").textContent = "অনলাইন তথ্য ও আবহাওয়া সংগ্রহ করা হচ্ছে…";

    var hd = new Date(d.getTime() + offset * 86400000);
    var hp = dateParts(hd);

    Promise.allSettled([
      fetchWithTimeout("https://api.aladhan.com/v1/gToH/" + hp.dd + "-" + hp.mm + "-" + hp.yyyy),
      fetchWithTimeout("https://api.sunrise-sunset.org/json?lat=" + lat + "&lng=" + lon + "&date=" + p.iso + "&formatted=0"),
      fetchWithTimeout("https://api.aladhan.com/v1/timings/" + Math.floor(d.getTime() / 1000) + "?latitude=" + lat + "&longitude=" + lon + "&method=1&school=1"),
      fetchWithTimeout("https://api.aladhan.com/v1/qibla/" + lat + "/" + lon),
      fetchWithTimeout("https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code&timezone=Asia%2FDhaka"),
      fetchWithTimeout("https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/" + p.mm + "/" + p.dd),
      fetchWithTimeout("https://en.wikipedia.org/api/rest_v1/feed/onthisday/births/" + p.mm + "/" + p.dd),
      fetchWithTimeout("https://en.wikipedia.org/api/rest_v1/feed/onthisday/deaths/" + p.mm + "/" + p.dd)
    ]).then(function (jobs) {
      var hijriHolidays = [];
      if (jobs[0].status === "fulfilled" && jobs[0].value && jobs[0].value.data && jobs[0].value.data.hijri) {
        var h = jobs[0].value.data.hijri;
        var mName = HI_MONTHS[+h.month.number - 1] || h.month.en;
        state.hijriStr = bnDigits(h.day) + " " + mName + " " + bnDigits(h.year) + " হিজরি";
        state.hijriMonth = mName;
        state.hijriYear = bnDigits(h.year);
        hijriHolidays = (h.holidays || []).map(translateHijriHoliday);
      } else {
        state.hijriStr = "তথ্য পাওয়া যায়নি"; state.hijriMonth = "—"; state.hijriYear = "—";
      }

      if (jobs[1].status === "fulfilled" && jobs[1].value && jobs[1].value.results) {
        var s = jobs[1].value.results;
        state.sunrise = fmtSunTime(s.sunrise);
        state.sunset = fmtSunTime(s.sunset);
        var n = +s.day_length;
        state.daylen = n ? (bnDigits(Math.floor(n / 3600)) + " ঘণ্টা " + bnDigits(Math.floor((n % 3600) / 60)) + " মিনিট") : "—";
      } else {
        state.sunrise = "—"; state.sunset = "—"; state.daylen = "—";
      }

      if (jobs[2].status === "fulfilled" && jobs[2].value && jobs[2].value.data && jobs[2].value.data.timings) {
        var t = jobs[2].value.data.timings;
        var map = [["ফজর", "Fajr"], ["সূর্যোদয়", "Sunrise"], ["যোহর", "Dhuhr"], ["আসর (হানাফি)", "Asr"], ["মাগরিব", "Maghrib"], ["ইশা", "Isha"]];
        state.prayers = map.map(function (row) { return { name: row[0], time: fmt24ToBn12(t[row[1]]) }; });
      } else {
        state.prayers = [];
      }

      if (jobs[3].status === "fulfilled" && jobs[3].value && jobs[3].value.data && jobs[3].value.data.direction != null) {
        state.qibla = bnDigits(Math.round(jobs[3].value.data.direction)) + "° (পশ্চিম-উত্তর-পশ্চিম)";
      } else {
        state.qibla = "—";
      }

      if (jobs[4].status === "fulfilled" && jobs[4].value && jobs[4].value.current) {
        var c = jobs[4].value.current;
        var temp = bnDigits(Math.round(c.temperature_2m));
        var feels = bnDigits(Math.round(c.apparent_temperature));
        var hum = bnDigits(Math.round(c.relative_humidity_2m));
        var desc = weatherDesc(c.weather_code);
        state.weatherTemp = temp + "° সে.";
        state.weatherLabel = weatherLabelClean(c.weather_code);
        state.weatherCode = c.weather_code || 0;
        state.weatherShort = temp + "°সে. • " + desc;
        state.weatherStr = temp + "°সে. (অনুভূত " + feels + "°সে.), আর্দ্রতা " + hum + "% • " + desc;
        state.weatherTs = Date.now();
      } else {
        state.weatherStr = "—"; state.weatherShort = "—"; state.weatherTemp = "—"; state.weatherLabel = "—"; state.weatherTs = 0;
      }

      var fixed = FIXED_DAYS[p.mm + "-" + p.dd] || [];
      state.holidays = fixed.map(function (x) { return { text: x, source: "জাতীয় / আন্তর্জাতিক দিবস", selected: true }; })
        .concat(hijriHolidays.map(function (x) { return { text: x, source: "ইসলামিক দিবস (হিজরি)", selected: true }; }));

      renderAllFromState();
      el("bmAlmStatus").textContent = "ঐতিহাসিক তথ্য বাংলায় অনুবাদ করা হচ্ছে…";

      var evRaw = (jobs[5].status === "fulfilled" && jobs[5].value && jobs[5].value.events)
        ? jobs[5].value.events.slice().sort(function (a, b) { return (b.year || 0) - (a.year || 0); }).slice(0, 6)
        : [];
      var brRaw = (jobs[6].status === "fulfilled" && jobs[6].value && jobs[6].value.births)
        ? jobs[6].value.births.slice(0, 5) : [];
      var dtRaw = (jobs[7].status === "fulfilled" && jobs[7].value && jobs[7].value.deaths)
        ? jobs[7].value.deaths.slice(0, 5) : [];

      return Promise.all([
        Promise.all(evRaw.map(function (e) { return translateBn(e.text); })),
        Promise.all(brRaw.map(function (e) { return translateBn(e.text); })),
        Promise.all(dtRaw.map(function (e) { return translateBn(e.text); }))
      ]).then(function (tr) {
        state.history = evRaw.map(function (e, i) { return { text: bnDigits(e.year) + " — " + tr[0][i], source: "উইকিপিডিয়া ইতিহাস", selected: i < 3 }; });
        state.births = brRaw.map(function (e, i) { return { text: bnDigits(e.year) + " — " + tr[1][i], source: "উইকিপিডিয়া জন্ম", selected: i < 2 }; });
        state.deaths = dtRaw.map(function (e, i) { return { text: bnDigits(e.year) + " — " + tr[2][i], source: "উইকিপিডিয়া প্রয়াণ", selected: i < 2 }; });
        renderAllFromState();

        var failed = jobs.filter(function (j) { return j.status === "rejected"; }).length;
        if (failed < jobs.length) {
          writeCache(cKey, {
            dateIso: p.iso,
            hijriStr: state.hijriStr,
            hijriMonth: state.hijriMonth,
            hijriYear: state.hijriYear,
            sunrise: state.sunrise,
            sunset: state.sunset,
            daylen: state.daylen,
            weatherStr: state.weatherStr,
            weatherShort: state.weatherShort,
            weatherTemp: state.weatherTemp,
            weatherLabel: state.weatherLabel,
            weatherCode: state.weatherCode,
            weatherTs: state.weatherTs,
            qibla: state.qibla,
            prayers: state.prayers,
            holidays: state.holidays,
            history: state.history,
            births: state.births,
            deaths: state.deaths
          });
        }
        el("bmAlmCacheBadge").textContent = "আজকের জন্য সেভ হয়েছে";
        el("bmAlmStatus").textContent = failed
          ? "তথ্য প্রস্তুত (" + bnDigits(failed) + "টি অনলাইন উৎস পাওয়া যায়নি)।"
          : "✅ সব তথ্য সফলভাবে সংগ্রহ ও সেভ করা হয়েছে।";
      });
    }).catch(function () {
      el("bmAlmCacheBadge").textContent = "অফলাইন পঞ্জিকা";
      el("bmAlmStatus").textContent = "⚠️ ইন্টারনেট সংযোগ পাওয়া যায়নি — শুধু বাংলা/ইংরেজি তারিখ দেখানো হচ্ছে।";
    }).finally(function () {
      state.loading = false;
      if (rBtn) { rBtn.disabled = false; rBtn.textContent = "↻ রিফ্রেশ"; }
    });
  }

  function buildMessage() {
    savePrefs();
    var name = (el("bmAlmName").value || "").trim();
    var intro = (el("bmAlmIntro").value || "").trim();
    var wish = (el("bmAlmWish").value || "").trim();
    var style = el("bmAlmStyleSel").value;
    var locSel = el("bmAlmPlace");
    var locName = (locSel && locSel.selectedOptions && locSel.selectedOptions[0])
      ? locSel.selectedOptions[0].textContent.replace(/.*—\s*/, "") : "";

    var lead = style === "short" ? "শুভ সকাল।"
      : style === "islamic" ? "আসসালামু আলাইকুম। মহান আল্লাহর অশেষ রহমতে সবার দিনটি বরকতময় হোক।"
      : style === "warm" ? "🌸 নতুন দিনের আলো সবার জীবনে বয়ে আনুক আনন্দ, শান্তি ও আশার বার্তা।"
      : "সকলকে জানাই আন্তরিক শুভেচ্ছা ও অভিনন্দন।";

    var lines = [];
    if (name) lines.push("🌺 🦋 *" + name + "* 🦋 🌺");
    if (intro) lines.push(intro);
    lines.push("");
    lines.push("🇧🇩🌹🇧🇩🌹🇧🇩🌹🇧🇩");
    lines.push("🌷 *আজ " + WEEKDAYS[state.dateObj.getDay()] + "*" + (locName ? " (" + locName + ")" : ""));
    lines.push("👉 " + state.bnDateStr);
    lines.push("👉 " + state.enDateStr);
    lines.push("👉 " + state.hijriStr);
    lines.push("👉 🌿 *ঋতু:* " + SEASONS[Math.floor(state.bnMonthIdx / 2)]);
    lines.push("🌅 সূর্যোদয়: " + state.sunrise + " | 🌄 সূর্যাস্ত: " + state.sunset);
    lines.push("⏳ দিনের দৈর্ঘ্য: " + state.daylen);

    if (el("bmAlmIncWeather").checked && state.weatherStr !== "—") {
      lines.push("🌤️ *আবহাওয়া:* " + state.weatherStr);
    }
    if (el("bmAlmIncPrayer").checked && state.prayers.length) {
      lines.push("");
      lines.push("🕌 *আজকের নামাজের সময় (হানাফি)*");
      state.prayers.forEach(function (pr) { lines.push("• " + pr.name + ": " + pr.time); });
      lines.push("🕋 কিবলার দিক: " + state.qibla);
    }
    if (el("bmAlmIncHolidays").checked) {
      var selH = state.holidays.filter(function (x) { return x.selected; }).map(function (x) { return "• " + x.text; });
      if (selH.length) { lines.push(""); lines.push("🎉 *আজকের বিশেষ দিবস*"); Array.prototype.push.apply(lines, selH); }
    }
    if (el("bmAlmIncHistory").checked) {
      var selEv = state.history.filter(function (x) { return x.selected; }).map(function (x) { return "• " + x.text; });
      if (selEv.length) { lines.push(""); lines.push("🕰️ *ইতিহাসে আজকের দিন*"); Array.prototype.push.apply(lines, selEv); }
    }
    if (el("bmAlmIncBirths").checked) {
      var selBr = state.births.filter(function (x) { return x.selected; }).map(function (x) { return "• " + x.text; });
      if (selBr.length) { lines.push(""); lines.push("🎂 *আজকের দিনে জন্ম*"); Array.prototype.push.apply(lines, selBr); }
    }
    if (el("bmAlmIncDeaths").checked) {
      var selDt = state.deaths.filter(function (x) { return x.selected; }).map(function (x) { return "• " + x.text; });
      if (selDt.length) { lines.push(""); lines.push("🕯️ *আজকের দিনে প্রয়াণ*"); Array.prototype.push.apply(lines, selDt); }
    }
    lines.push("");
    lines.push(lead);
    if (wish) { lines.push(""); lines.push("🙏 *" + wish + "*"); }

    el("bmAlmMsgEdit").value = lines.join("\n");
    syncMsgEdit();
  }

  function syncMsgEdit() {
    var txt = el("bmAlmMsgEdit").value || "";
    el("bmAlmCharCount").textContent = bnDigits(txt.length) + " অক্ষর";
    var html = escHtml(txt)
      .replace(/\*([^\*\n]+)\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
    el("bmAlmWaBub").innerHTML = html;
  }

  function copyMessage() {
    var txt = el("bmAlmMsgEdit").value || "";
    var done = function () {
      el("bmAlmShareStatus").textContent = "✅ বার্তা কপি হয়েছে! এখন WhatsApp-এ পেস্ট করতে পারেন।";
      notify("✅ শুভেচ্ছা বার্তা কপি হয়েছে।");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
    function fallbackCopy() {
      try {
        var ta = document.createElement("textarea");
        ta.value = txt;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        done();
      } catch (e) {
        el("bmAlmShareStatus").textContent = "বার্তাটি নির্বাচন করে কপি করুন।";
      }
    }
  }

  function shareWhatsApp() {
    var txt = el("bmAlmMsgEdit").value || "";
    if (!txt) return;
    var url = "https://wa.me/?text=" + encodeURIComponent(txt);
    var a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    el("bmAlmShareStatus").textContent = "WhatsApp খোলা হচ্ছে… না খুললে 'কপি করুন' ব্যবহার করুন।";
  }

  function shareNative() {
    var txt = el("bmAlmMsgEdit").value || "";
    if (navigator.share) {
      navigator.share({ title: "দৈনিক পঞ্জিকা ও শুভেচ্ছা", text: txt }).catch(function () {});
    } else {
      copyMessage();
    }
  }

  // ── স্টুডিও-গ্রেড রঙিন PNG পোস্টার কার্ড জেনারেটর (Noto Sans Bengali + ভেক্টর আইকন) ──
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawSparkle(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.quadraticCurveTo(cx, cy, cx + r, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy + r);
    ctx.quadraticCurveTo(cx, cy, cx - r, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy - r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawDiamond(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r, cy);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPinIcon(ctx, cx, cy, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy - 3, 7, Math.PI, 0, false);
    ctx.lineTo(cx, cy + 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#0b2230";
    ctx.beginPath();
    ctx.arc(cx, cy - 3, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawLeafIcon(ctx, cx, cy, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy + 8);
    ctx.quadraticCurveTo(cx - 9, cy - 8, cx + 8, cy - 8);
    ctx.quadraticCurveTo(cx + 8, cy + 8, cx - 8, cy + 8);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#082420";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - 6, cy + 6);
    ctx.lineTo(cx + 4, cy - 4);
    ctx.stroke();
    ctx.restore();
  }

  function drawSunHorizonIcon(ctx, cx, cy, color, rising) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    // অর্ধেক সূর্য
    ctx.beginPath();
    ctx.arc(cx, cy + 5, 11, Math.PI, 0, false);
    ctx.fill();
    // দিগন্ত রেখা
    ctx.beginPath();
    ctx.moveTo(cx - 18, cy + 7);
    ctx.lineTo(cx + 18, cy + 7);
    ctx.stroke();
    // রশ্মি
    var angles = [-2.4, -1.57, -0.74];
    angles.forEach(function (a) {
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 15, cy + 5 + Math.sin(a) * 15);
      ctx.lineTo(cx + Math.cos(a) * 20, cy + 5 + Math.sin(a) * 20);
      ctx.stroke();
    });
    // ছোট তীর
    ctx.beginPath();
    if (rising) {
      ctx.moveTo(cx - 5, cy + 15); ctx.lineTo(cx, cy + 11); ctx.lineTo(cx + 5, cy + 15);
    } else {
      ctx.moveTo(cx - 5, cy + 12); ctx.lineTo(cx, cy + 16); ctx.lineTo(cx + 5, cy + 12);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawWeatherIcon(ctx, cx, cy, color) {
    ctx.save();
    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.arc(cx - 6, cy - 4, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx + 1, cy + 4, 9, 0, Math.PI * 2);
    ctx.arc(cx + 11, cy + 6, 7, 0, Math.PI * 2);
    ctx.arc(cx - 8, cy + 7, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx - 9, cy + 6, 20, 7.5);
    ctx.restore();
  }

  function drawCrescentIcon(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0b2430";
    ctx.beginPath();
    ctx.arc(cx + r * 0.38, cy - r * 0.22, r * 0.85, 0, Math.PI * 2);
    ctx.fill();
    drawSparkle(ctx, cx + r * 0.72, cy - r * 0.55, r * 0.32, color);
    ctx.restore();
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    var words = String(text || "").split(/\s+/).filter(Boolean);
    var lines = [];
    var line = "";
    for (var n = 0; n < words.length; n++) {
      var testLine = line ? (line + " " + words[n]) : words[n];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        lines.push(line);
        line = words[n];
        if (maxLines && lines.length >= maxLines - 1) break;
      } else {
        line = testLine;
      }
    }
    if (line) lines.push(line);
    var curY = y;
    lines.forEach(function (ln) {
      ctx.fillText(ln, x, curY);
      curY += lineHeight;
    });
    return curY;
  }

  function renderPosterCanvas() {
    var canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    var ctx = canvas.getContext("2d");
    var W = canvas.width, H = canvas.height;

    // ১. গভীর ও রঙিন ব্যাকগ্রাউন্ড গ্রেডিয়েন্ট (রয়েল এমারাল্ড + মিডনাইট টিল + স্যাফায়ার)
    var bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#051923");
    bg.addColorStop(0.36, "#0b3a36");
    bg.addColorStop(0.72, "#0d2b45");
    bg.addColorStop(1, "#071624");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // ২. সফট কালারফুল অ্যাটমসফিয়ারিক গ্লো অর্বস
    var g1 = ctx.createRadialGradient(W * 0.16, H * 0.12, 20, W * 0.16, H * 0.12, 460);
    g1.addColorStop(0, "rgba(16, 185, 129, 0.34)");
    g1.addColorStop(1, "rgba(16, 185, 129, 0)");
    ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);

    var g2 = ctx.createRadialGradient(W * 0.88, H * 0.18, 20, W * 0.88, H * 0.18, 430);
    g2.addColorStop(0, "rgba(251, 191, 36, 0.25)");
    g2.addColorStop(1, "rgba(251, 191, 36, 0)");
    ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);

    var g3 = ctx.createRadialGradient(W * 0.5, H * 0.78, 30, W * 0.5, H * 0.78, 520);
    g3.addColorStop(0, "rgba(56, 189, 248, 0.22)");
    g3.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = g3; ctx.fillRect(0, 0, W, H);

    var g4 = ctx.createRadialGradient(W * 0.15, H * 0.9, 10, W * 0.15, H * 0.9, 360);
    g4.addColorStop(0, "rgba(168, 85, 247, 0.18)");
    g4.addColorStop(1, "rgba(168, 85, 247, 0)");
    ctx.fillStyle = g4; ctx.fillRect(0, 0, W, H);

    // ৩. সূক্ষ্ম জ্যামিতিক ডায়মন্ড প্যাটার্ন (প্রিমিয়াম টেক্সচার)
    ctx.save();
    ctx.strokeStyle = "rgba(253, 230, 138, 0.045)";
    ctx.lineWidth = 1.2;
    var step = 90;
    for (var px = 36; px < W - 36; px += step) {
      for (var py = 36; py < H - 36; py += step) {
        ctx.beginPath();
        ctx.moveTo(px + step / 2, py);
        ctx.lineTo(px + step, py + step / 2);
        ctx.lineTo(px + step / 2, py + step);
        ctx.lineTo(px, py + step / 2);
        ctx.closePath();
        ctx.stroke();
      }
    }
    ctx.restore();

    // ৪. ডাবল গোল্ড-এমারাল্ড ফ্রেম + কর্নার ডায়মন্ড
    var frameGrad = ctx.createLinearGradient(0, 0, W, H);
    frameGrad.addColorStop(0, "#fbbf24");
    frameGrad.addColorStop(0.35, "#34d399");
    frameGrad.addColorStop(0.7, "#38bdf8");
    frameGrad.addColorStop(1, "#f59e0b");
    ctx.strokeStyle = frameGrad;
    ctx.lineWidth = 4.5;
    roundRect(ctx, 34, 34, W - 68, H - 68, 34);
    ctx.stroke();

    ctx.strokeStyle = "rgba(253, 230, 138, 0.28)";
    ctx.lineWidth = 1.6;
    roundRect(ctx, 50, 50, W - 100, H - 100, 24);
    ctx.stroke();

    [[50, 50], [W - 50, 50], [50, H - 50], [W - 50, H - 50]].forEach(function (pt) {
      drawDiamond(ctx, pt[0], pt[1], 8, "#fbbf24");
    });

    // ৫. হেডার ব্যাজ পিল
    var badgeW = 510, badgeH = 58, badgeX = (W - badgeW) / 2, badgeY = 88;
    var badgeGrad = ctx.createLinearGradient(badgeX, badgeY, badgeX + badgeW, badgeY);
    badgeGrad.addColorStop(0, "rgba(245, 158, 11, 0.22)");
    badgeGrad.addColorStop(0.5, "rgba(16, 185, 129, 0.28)");
    badgeGrad.addColorStop(1, "rgba(56, 189, 248, 0.22)");
    ctx.fillStyle = badgeGrad;
    roundRect(ctx, badgeX, badgeY, badgeW, badgeH, 29);
    ctx.fill();
    ctx.strokeStyle = "rgba(251, 191, 36, 0.65)";
    ctx.lineWidth = 2;
    roundRect(ctx, badgeX, badgeY, badgeW, badgeH, 29);
    ctx.stroke();

    drawSparkle(ctx, badgeX + 34, badgeY + 29, 9, "#fde047");
    drawSparkle(ctx, badgeX + badgeW - 34, badgeY + 29, 9, "#fde047");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fde68a";
    ctx.font = "700 28px " + CANVAS_FONT;
    ctx.fillText("দৈনিক পঞ্জিকা ও শুভেচ্ছা বার্তা", W / 2, badgeY + 30);

    // ৬. মূল শিরোনাম (আজ শনিবার)
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 72px " + CANVAS_FONT;
    ctx.fillText("আজ " + WEEKDAYS[state.dateObj.getDay()], W / 2, 212);
    ctx.restore();

    // গোল্ডেন আন্ডারলাইন অ্যাকসেন্ট
    var ulGrad = ctx.createLinearGradient(W / 2 - 140, 0, W / 2 + 140, 0);
    ulGrad.addColorStop(0, "rgba(251,191,36,0)");
    ulGrad.addColorStop(0.5, "#fbbf24");
    ulGrad.addColorStop(1, "rgba(251,191,36,0)");
    ctx.fillStyle = ulGrad;
    ctx.fillRect(W / 2 - 140, 260, 280, 4);

    // ৭. অবস্থান ও ঋতু চিপ (রঙিন ভেক্টর আইকন সহ)
    var locSel = el("bmAlmPlace");
    var loc = (locSel && locSel.selectedOptions && locSel.selectedOptions[0])
      ? locSel.selectedOptions[0].textContent.replace(/.*—\s*/, "") : "বাংলাদেশ";
    var seasonName = SEASONS[Math.floor(state.bnMonthIdx / 2)];
    ctx.font = "600 24px " + CANVAS_FONT;
    var locW = Math.min(430, ctx.measureText(loc).width + 66);
    var seaW = Math.min(270, ctx.measureText(seasonName).width + 66);
    var chipGap = 18;
    var totalChipW = locW + chipGap + seaW;
    var cStartX = (W - totalChipW) / 2;
    var chipY = 282, chipH = 48;

    ctx.fillStyle = "rgba(14, 165, 233, 0.22)";
    roundRect(ctx, cStartX, chipY, locW, chipH, 24); ctx.fill();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.58)"; ctx.lineWidth = 1.6;
    roundRect(ctx, cStartX, chipY, locW, chipH, 24); ctx.stroke();
    drawPinIcon(ctx, cStartX + 26, chipY + 24, "#38bdf8");
    ctx.fillStyle = "#e0f2fe";
    ctx.textAlign = "left";
    ctx.fillText(loc, cStartX + 46, chipY + 25, locW - 60);

    var sX = cStartX + locW + chipGap;
    ctx.fillStyle = "rgba(16, 185, 129, 0.22)";
    roundRect(ctx, sX, chipY, seaW, chipH, 24); ctx.fill();
    ctx.strokeStyle = "rgba(52, 211, 153, 0.58)"; ctx.lineWidth = 1.6;
    roundRect(ctx, sX, chipY, seaW, chipH, 24); ctx.stroke();
    drawLeafIcon(ctx, sX + 26, chipY + 24, "#34d399");
    ctx.fillStyle = "#d1fae5";
    ctx.fillText(seasonName, sX + 46, chipY + 25, seaW - 60);

    // ৮. তারিখ ট্রায়ো মেইন কার্ড
    var dCardX = 76, dCardY = 356, dCardW = W - 152, dCardH = 226;
    var dCardBg = ctx.createLinearGradient(dCardX, dCardY, dCardX + dCardW, dCardY + dCardH);
    dCardBg.addColorStop(0, "rgba(15, 36, 48, 0.86)");
    dCardBg.addColorStop(1, "rgba(15, 29, 54, 0.86)");
    ctx.fillStyle = dCardBg;
    roundRect(ctx, dCardX, dCardY, dCardW, dCardH, 26); ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)"; ctx.lineWidth = 1.8;
    roundRect(ctx, dCardX, dCardY, dCardW, dCardH, 26); ctx.stroke();

    // উপরের রঙিন অ্যাকসেন্ট বার
    ctx.save();
    roundRect(ctx, dCardX, dCardY, dCardW, dCardH, 26);
    ctx.clip();
    var topRibbon = ctx.createLinearGradient(dCardX, dCardY, dCardX + dCardW, dCardY);
    topRibbon.addColorStop(0, "#10b981");
    topRibbon.addColorStop(0.35, "#fbbf24");
    topRibbon.addColorStop(0.7, "#38bdf8");
    topRibbon.addColorStop(1, "#a78bfa");
    ctx.fillStyle = topRibbon;
    ctx.fillRect(dCardX, dCardY, dCardW, 7);
    ctx.restore();

    ctx.textAlign = "center";
    ctx.fillStyle = "#fef3c7";
    ctx.font = "800 46px " + CANVAS_FONT;
    ctx.fillText(state.bnDateStr, W / 2, dCardY + 68);

    // দুই পাশে ছোট তারিখ বক্স (ইংরেজি ও হিজরি)
    var subW = (dCardW - 76) / 2, subH = 86, subY = dCardY + 114;
    // ইংরেজি বক্স
    var enX = dCardX + 26;
    ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
    roundRect(ctx, enX, subY, subW, subH, 16); ctx.fill();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.42)"; ctx.lineWidth = 1.5;
    roundRect(ctx, enX, subY, subW, subH, 16); ctx.stroke();
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "600 18px " + CANVAS_FONT;
    ctx.fillText("ইংরেজি তারিখ", enX + subW / 2, subY + 27);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 29px " + CANVAS_FONT;
    ctx.fillText(state.enDateStr, enX + subW / 2, subY + 60, subW - 24);

    // হিজরি বক্স
    var hiX = enX + subW + 24;
    ctx.fillStyle = "rgba(251, 191, 36, 0.14)";
    roundRect(ctx, hiX, subY, subW, subH, 16); ctx.fill();
    ctx.strokeStyle = "rgba(251, 191, 36, 0.45)"; ctx.lineWidth = 1.5;
    roundRect(ctx, hiX, subY, subW, subH, 16); ctx.stroke();
    ctx.fillStyle = "#fcd34d";
    ctx.font = "600 18px " + CANVAS_FONT;
    ctx.fillText("হিজরি তারিখ", hiX + subW / 2, subY + 27);
    ctx.fillStyle = "#fef08a";
    ctx.font = "700 27px " + CANVAS_FONT;
    ctx.fillText(state.hijriStr, hiX + subW / 2, subY + 60, subW - 24);

    // ৯. সূর্যোদয়, সূর্যাস্ত ও আবহাওয়া (৩টি রঙিন কার্ড)
    var trioY = 606, trioH = 128, trioGap = 18;
    var trioW = (W - 152 - trioGap * 2) / 3;
    var wTemp = state.weatherTemp && state.weatherTemp !== "—" ? state.weatherTemp : "—";
    var wLbl = state.weatherLabel && state.weatherLabel !== "—" ? state.weatherLabel : "আবহাওয়া";

    // সূর্যোদয় কার্ড
    var t1X = 76;
    var t1Bg = ctx.createLinearGradient(t1X, trioY, t1X, trioY + trioH);
    t1Bg.addColorStop(0, "rgba(245, 158, 11, 0.24)");
    t1Bg.addColorStop(1, "rgba(180, 83, 9, 0.14)");
    ctx.fillStyle = t1Bg;
    roundRect(ctx, t1X, trioY, trioW, trioH, 20); ctx.fill();
    ctx.strokeStyle = "rgba(251, 191, 36, 0.5)"; ctx.lineWidth = 1.6;
    roundRect(ctx, t1X, trioY, trioW, trioH, 20); ctx.stroke();
    drawSunHorizonIcon(ctx, t1X + trioW / 2, trioY + 30, "#fbbf24", true);
    ctx.fillStyle = "#fde68a"; ctx.font = "600 19px " + CANVAS_FONT;
    ctx.fillText("সূর্যোদয়", t1X + trioW / 2, trioY + 69);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 27px " + CANVAS_FONT;
    ctx.fillText(state.sunrise, t1X + trioW / 2, trioY + 102);

    // সূর্যাস্ত কার্ড
    var t2X = t1X + trioW + trioGap;
    var t2Bg = ctx.createLinearGradient(t2X, trioY, t2X, trioY + trioH);
    t2Bg.addColorStop(0, "rgba(244, 63, 94, 0.24)");
    t2Bg.addColorStop(1, "rgba(190, 18, 60, 0.14)");
    ctx.fillStyle = t2Bg;
    roundRect(ctx, t2X, trioY, trioW, trioH, 20); ctx.fill();
    ctx.strokeStyle = "rgba(251, 113, 133, 0.52)"; ctx.lineWidth = 1.6;
    roundRect(ctx, t2X, trioY, trioW, trioH, 20); ctx.stroke();
    drawSunHorizonIcon(ctx, t2X + trioW / 2, trioY + 30, "#fb7185", false);
    ctx.fillStyle = "#fecdd3"; ctx.font = "600 19px " + CANVAS_FONT;
    ctx.fillText("সূর্যাস্ত", t2X + trioW / 2, trioY + 69);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 27px " + CANVAS_FONT;
    ctx.fillText(state.sunset, t2X + trioW / 2, trioY + 102);

    // আবহাওয়া কার্ড
    var t3X = t2X + trioW + trioGap;
    var t3Bg = ctx.createLinearGradient(t3X, trioY, t3X, trioY + trioH);
    t3Bg.addColorStop(0, "rgba(14, 165, 233, 0.26)");
    t3Bg.addColorStop(1, "rgba(2, 132, 199, 0.14)");
    ctx.fillStyle = t3Bg;
    roundRect(ctx, t3X, trioY, trioW, trioH, 20); ctx.fill();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.55)"; ctx.lineWidth = 1.6;
    roundRect(ctx, t3X, trioY, trioW, trioH, 20); ctx.stroke();
    drawWeatherIcon(ctx, t3X + trioW / 2, trioY + 30, "#e0f2fe");
    ctx.fillStyle = "#bae6fd"; ctx.font = "600 19px " + CANVAS_FONT;
    ctx.fillText(wLbl, t3X + trioW / 2, trioY + 69, trioW - 22);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 27px " + CANVAS_FONT;
    ctx.fillText(wTemp, t3X + trioW / 2, trioY + 102, trioW - 22);

    // ১০. নামাজের সময় সেকশন শিরোনাম
    var pHeadY = 774;
    var pTitle = "আজকের নামাজের সময় (হানাফি)";
    ctx.font = "700 30px " + CANVAS_FONT;
    var pTitleW = ctx.measureText(pTitle).width;
    var pBlockW = pTitleW + 46;
    var pLineEnd = Math.max(120, W / 2 - pBlockW / 2 - 22);
    ctx.strokeStyle = "rgba(251, 191, 36, 0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(76, pHeadY); ctx.lineTo(pLineEnd, pHeadY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W - pLineEnd, pHeadY); ctx.lineTo(W - 76, pHeadY); ctx.stroke();
    drawCrescentIcon(ctx, W / 2 - pBlockW / 2 + 14, pHeadY, 14, "#fbbf24");
    ctx.textAlign = "left";
    ctx.fillStyle = "#fde68a";
    ctx.fillText(pTitle, W / 2 - pBlockW / 2 + 42, pHeadY + 2);
    ctx.textAlign = "center";

    // ১১. ৬টি রঙিন নামাজের কার্ড (২×৩ গ্রিড)
    var pColors = [
      { accent: "#818cf8", bg: "rgba(99, 102, 241, 0.18)", bd: "rgba(129, 140, 248, 0.48)", lbl: "#c7d2fe" }, // ফজর
      { accent: "#fbbf24", bg: "rgba(245, 158, 11, 0.17)", bd: "rgba(251, 191, 36, 0.46)", lbl: "#fde68a" },  // সূর্যোদয়
      { accent: "#facc15", bg: "rgba(234, 179, 8, 0.16)",  bd: "rgba(250, 204, 21, 0.45)", lbl: "#fef08a" },  // যোহর
      { accent: "#fb923c", bg: "rgba(249, 115, 22, 0.17)", bd: "rgba(251, 146, 60, 0.46)", lbl: "#fed7aa" },  // আসর
      { accent: "#fb7185", bg: "rgba(244, 63, 94, 0.18)",  bd: "rgba(251, 113, 133, 0.48)", lbl: "#fecdd3" }, // মাগরিব
      { accent: "#38bdf8", bg: "rgba(14, 165, 233, 0.18)", bd: "rgba(56, 189, 248, 0.48)", lbl: "#bae6fd" }   // ইশা
    ];

    var cols = 2, cardW = 452, cardH = 78, startX = 76, startY = 816, gapX = 24, gapY = 18;
    var pList = (state.prayers && state.prayers.length)
      ? state.prayers.slice(0, 6)
      : [{ name: "ফজর", time: "—" }, { name: "সূর্যোদয়", time: "—" }, { name: "যোহর", time: "—" }, { name: "আসর (হানাফি)", time: "—" }, { name: "মাগরিব", time: "—" }, { name: "ইশা", time: "—" }];

    pList.forEach(function (pr, idx) {
      var col = idx % cols, row = Math.floor(idx / cols);
      var x = startX + col * (cardW + gapX);
      var y = startY + row * (cardH + gapY);
      var pal = pColors[idx % pColors.length];

      ctx.fillStyle = pal.bg;
      roundRect(ctx, x, y, cardW, cardH, 16); ctx.fill();
      ctx.strokeStyle = pal.bd; ctx.lineWidth = 1.6;
      roundRect(ctx, x, y, cardW, cardH, 16); ctx.stroke();

      // বামপাশের উজ্জ্বল রঙিন বার
      ctx.save();
      roundRect(ctx, x, y, cardW, cardH, 16); ctx.clip();
      ctx.fillStyle = pal.accent;
      ctx.fillRect(x, y, 8, cardH);
      ctx.restore();

      ctx.textAlign = "left";
      ctx.fillStyle = pal.lbl;
      ctx.font = "700 25px " + CANVAS_FONT;
      ctx.fillText(pr.name, x + 26, y + cardH / 2 + 1);

      ctx.textAlign = "right";
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 27px " + CANVAS_FONT;
      ctx.fillText(pr.time, x + cardW - 22, y + cardH / 2 + 1);
    });

    // ১২. কিবলা ও দিনের দৈর্ঘ্য স্লিম ব্যাজ
    var metaY = 1088;
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(15, 23, 42, 0.56)";
    roundRect(ctx, 106, metaY, W - 212, 44, 22); ctx.fill();
    ctx.strokeStyle = "rgba(52, 211, 153, 0.42)"; ctx.lineWidth = 1.4;
    roundRect(ctx, 106, metaY, W - 212, 44, 22); ctx.stroke();
    ctx.fillStyle = "#a7f3d0";
    ctx.font = "600 21px " + CANVAS_FONT;
    ctx.fillText("দিনের দৈর্ঘ্য: " + state.daylen + "   •   কিবলা: " + state.qibla, W / 2, metaY + 23, W - 250);

    // ১৩. শুভেচ্ছা বাণী ও প্রেরকের নাম (গোল্ড-বর্ডারড সিগনেচার কার্ড)
    var qBoxX = 76, qBoxY = 1148, qBoxW = W - 152, qBoxH = 140;
    var qBg = ctx.createLinearGradient(qBoxX, qBoxY, qBoxX + qBoxW, qBoxY + qBoxH);
    qBg.addColorStop(0, "rgba(251, 191, 36, 0.14)");
    qBg.addColorStop(0.5, "rgba(15, 23, 42, 0.72)");
    qBg.addColorStop(1, "rgba(16, 185, 129, 0.14)");
    ctx.fillStyle = qBg;
    roundRect(ctx, qBoxX, qBoxY, qBoxW, qBoxH, 22); ctx.fill();
    ctx.strokeStyle = "rgba(251, 191, 36, 0.52)"; ctx.lineWidth = 1.8;
    roundRect(ctx, qBoxX, qBoxY, qBoxW, qBoxH, 22); ctx.stroke();

    var wishTxt = (el("bmAlmWish").value || "").trim() || "সবার দিনটি শুভ ও বরকতময় হোক।";
    var authorTxt = (el("bmAlmName").value || "").trim();
    ctx.textAlign = "center";
    ctx.fillStyle = "#f1f5f9";
    ctx.font = "600 25px " + CANVAS_FONT;
    var wishBottomY = wrapCanvasText(ctx, "“ " + wishTxt + " ”", W / 2, authorTxt ? qBoxY + 38 : qBoxY + 56, qBoxW - 60, 34, 2);

    if (authorTxt) {
      var authStr = "— " + authorTxt;
      ctx.font = "700 29px " + CANVAS_FONT;
      var authW = Math.min(qBoxW - 110, ctx.measureText(authStr).width);
      var authY = Math.max(qBoxY + 102, Math.min(qBoxY + qBoxH - 28, wishBottomY + 10));
      drawDiamond(ctx, W / 2 - authW / 2 - 22, authY, 5, "#fbbf24");
      drawDiamond(ctx, W / 2 + authW / 2 + 22, authY, 5, "#fbbf24");
      ctx.fillStyle = "#fde047";
      ctx.fillText(authStr, W / 2, authY + 1, qBoxW - 110);
    }

    return canvas;
  }

  function downloadPoster() {
    var btn = el("bmAlmPosterBtn");
    var orig = btn ? btn.innerHTML : "";
    if (btn) { btn.disabled = true; btn.innerHTML = "কার্ড তৈরি হচ্ছে…"; }
    el("bmAlmShareStatus").textContent = "Noto Sans Bengali ফন্ট লোড করে কার্ড তৈরি করা হচ্ছে…";

    ensureNotoFont().then(function () {
      var canvas = renderPosterCanvas();
      var fileName = "daily-almanac-" + dateParts(state.dateObj).iso + ".png";
      if (canvas.toBlob) {
        canvas.toBlob(function (blob) {
          if (!blob) return;
          var file = (typeof File === "function") ? new File([blob], fileName, { type: "image/png" }) : null;
          if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator.share({ files: [file], title: "দৈনিক পঞ্জিকা ও শুভেচ্ছা" }).catch(function () {
              triggerBlobDownload(blob, fileName);
            });
            return;
          }
          triggerBlobDownload(blob, fileName);
        }, "image/png");
      } else {
        var a = document.createElement("a");
        a.download = fileName;
        a.href = canvas.toDataURL("image/png");
        a.click();
      }
      el("bmAlmShareStatus").textContent = "🖼️ নতুন রঙিন স্ট্যাটাস কার্ড (PNG) প্রস্তুত হয়েছে।";
      notify("🖼️ স্ট্যাটাস কার্ড তৈরি হয়েছে।");
    }).catch(function () {
      el("bmAlmShareStatus").textContent = "⚠️ কার্ড তৈরি করতে সমস্যা হয়েছে।";
    }).finally(function () {
      if (btn) { btn.disabled = false; btn.innerHTML = orig; }
    });
  }

  function triggerBlobDownload(blob, fileName) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 2000);
  }

  function searchCity() {
    var q = (el("bmAlmCityQ").value || "").trim();
    var box = el("bmAlmCityRes");
    if (!q) return;
    box.innerHTML = '<span class="bmalm-hint">খোঁজা হচ্ছে…</span>';
    fetchWithTimeout("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(q) + "&count=6&language=en&format=json", 6500)
      .then(function (data) {
        box.innerHTML = "";
        var list = (data && data.results) || [];
        if (!list.length) { box.innerHTML = '<span class="bmalm-hint">কোনো স্থান পাওয়া যায়নি।</span>'; return; }
        list.forEach(function (item) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "bmalm-pill";
          var label = item.name + (item.admin1 ? ", " + item.admin1 : "") + " (" + (item.country_code || "") + ")";
          btn.textContent = "📍 " + label;
          btn.onclick = function () {
            var val = Number(item.latitude).toFixed(5) + "," + Number(item.longitude).toFixed(5);
            el("bmAlmPlace").add(new Option(label, val));
            el("bmAlmPlace").value = val;
            box.innerHTML = "";
            el("bmAlmCityQ").value = "";
            savePrefs();
            loadAllData(false);
          };
          box.appendChild(btn);
        });
      })
      .catch(function () {
        box.innerHTML = '<span class="bmalm-hint">অনুসন্ধান ব্যর্থ হয়েছে।</span>';
      });
  }

  function loadGPS() {
    if (!navigator.geolocation) { notify("এই ব্রাউজারে GPS সুবিধা নেই।"); return; }
    el("bmAlmStatus").textContent = "GPS অবস্থান নেওয়া হচ্ছে…";
    navigator.geolocation.getCurrentPosition(function (pos) {
      var val = pos.coords.latitude.toFixed(5) + "," + pos.coords.longitude.toFixed(5);
      el("bmAlmPlace").add(new Option("বর্তমান GPS অবস্থান", val));
      el("bmAlmPlace").value = val;
      savePrefs();
      loadAllData(false);
    }, function () {
      el("bmAlmStatus").textContent = "⚠️ অবস্থান অনুমতি পাওয়া যায়নি।";
    }, { enableHighAccuracy: true, timeout: 10000 });
  }

  window.openDailyAlmanac = function () {
    buildModal();
    var m = el(MODAL_ID);
    m.classList.add("open");
    try { document.body.style.overflow = "hidden"; } catch (e) {}
    var todayIso = localIsoDate(new Date());
    if (!el("bmAlmDate").value) el("bmAlmDate").value = todayIso;
    switchMainTab(state.activeTab || "day");
    loadAllData(false);
  };
})();
