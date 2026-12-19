/* Lazy module: birthday.js (auto-generated for Bandhumahal Samiti 2013) */

if (window._bmInjectCss) window._bmInjectCss("bm-css-birthday", "\n  #moreMenuBtn.bm-bday-alert {\n    background:linear-gradient(135deg,#dc2626,#ef4444) !important;\n    border-color:#fecaca !important; color:#fff !important;\n    animation:bmBdayPulse 1.4s ease-in-out infinite; position:relative;\n  }\n  #moreMenuBtn.bm-bday-alert::after {\n    content:attr(data-bday); position:absolute; top:-7px; right:-7px;\n    min-width:18px; height:18px; padding:0 4px; border-radius:9px;\n    background:#fff; color:#dc2626; font:800 11px/18px 'Noto Serif Bengali',sans-serif; text-align:center;\n    box-shadow:0 1px 4px rgba(0,0,0,.4);\n  }\n  @keyframes bmBdayPulse {\n    0%,100% { box-shadow:0 0 0 0 rgba(239,68,68,.65); }\n    50%     { box-shadow:0 0 0 9px rgba(239,68,68,0); }\n  }\n\n  #bmBdayModal { position:fixed; inset:0; z-index:4000; background:rgba(0,0,0,.72);\n    display:flex; align-items:center; justify-content:center; padding:12px;\n    font-family:'Noto Serif Bengali',sans-serif; }\n  #bmBdayModal .bd-box { width:100%; max-width:460px; max-height:92vh; display:flex; flex-direction:column;\n    background:#0b141a; border-radius:16px; overflow:hidden; box-shadow:0 24px 70px rgba(0,0,0,.7); }\n  #bmBdayModal .bd-head { display:flex; align-items:center; gap:10px; padding:12px 14px;\n    background:#075e54; color:#fff; }\n  #bmBdayModal .bd-head b { flex:1; font-size:16px; }\n  #bmBdayModal .bd-x { background:rgba(255,255,255,.15); color:#fff; border:0; width:34px; height:34px;\n    border-radius:50%; font-size:16px; cursor:pointer; }\n  #bmBdayModal .bd-body { overflow:auto; padding:12px;\n    background:#0b141a linear-gradient(rgba(11,20,26,.9),rgba(11,20,26,.9)); }\n  #bmBdayModal .bd-card { margin-bottom:14px; }\n  #bmBdayModal .bd-who { color:#e9edef; font-weight:700; margin:0 0 6px; font-size:14px; }\n  #bmBdayModal .bd-who small { color:#8696a0; font-weight:400; }\n  #bmBdayModal textarea.bd-msg { width:100%; box-sizing:border-box; min-height:120px; resize:vertical;\n    background:#005c4b; color:#e9edef; border:0; border-radius:12px 12px 2px 12px; padding:10px 12px;\n    font:400 14px/1.55 'Noto Serif Bengali',sans-serif; }\n  #bmBdayModal .bd-row { display:flex; gap:8px; margin-top:8px; flex-wrap:wrap; }\n  #bmBdayModal .bd-btn { flex:1; min-width:120px; border:0; border-radius:10px; padding:9px 10px; cursor:pointer;\n    font:700 13px 'Noto Serif Bengali',sans-serif; color:#fff; background:#334155; }\n  #bmBdayModal .bd-btn.wa  { background:#25d366; color:#06281a; }\n  #bmBdayModal .bd-btn.grp { background:#128c7e; }\n  #bmBdayModal .bd-note { color:#8696a0; font-size:11px; margin-top:4px; }\n  #bmBdayModal .bd-sep { height:1px; background:#1f2c34; margin:6px 0 14px; }\n\n\n  #bmBdListModal { position:fixed; inset:0; z-index:4000; background:rgba(0,0,0,.72);\n    display:flex; align-items:center; justify-content:center; padding:12px; font-family:'Noto Serif Bengali',sans-serif; }\n  #bmBdListModal .bl-box { width:100%; max-width:480px; max-height:92vh; display:flex; flex-direction:column;\n    background:#0f1b2e; border:1px solid #1e3a5c; border-radius:16px; overflow:hidden; box-shadow:0 24px 70px rgba(0,0,0,.7); color:#e2e8f0; }\n  #bmBdListModal .bl-head { display:flex; align-items:center; gap:8px; padding:12px 14px; background:linear-gradient(135deg,#be123c,#f97316); color:#fff; }\n  #bmBdListModal .bl-head b { flex:1; font-size:16px; }\n  #bmBdListModal .bl-x, #bmBdListModal .bl-nav { background:rgba(255,255,255,.18); color:#fff; border:0; width:34px; height:34px; border-radius:50%; font-size:15px; cursor:pointer; }\n  #bmBdListModal .bl-title { text-align:center; padding:10px 0 2px; font-weight:700; font-size:15px; }\n  #bmBdListModal .bl-sum { text-align:center; color:#94a3b8; font-size:12px; padding-bottom:8px; }\n  #bmBdListModal .bl-body { overflow:auto; padding:0 12px 14px; }\n  #bmBdListModal .bl-row { display:flex; align-items:center; gap:10px; padding:10px; margin-bottom:8px;\n    background:#13243b; border:1px solid #1e3a5c; border-radius:12px; }\n  #bmBdListModal .bl-row.today { background:#4c0519; border-color:#ef4444; }\n  #bmBdListModal .bl-row.past { opacity:.6; }\n  #bmBdListModal .bl-day { flex:0 0 auto; width:44px; height:44px; border-radius:10px; display:grid; place-items:center;\n    background:#1e3a5c; font:800 17px 'Noto Serif Bengali',sans-serif; }\n  #bmBdListModal .bl-row.today .bl-day { background:#ef4444; }\n  #bmBdListModal .bl-info { flex:1; min-width:0; }\n  #bmBdListModal .bl-name { font-weight:700; font-size:14px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n  #bmBdListModal .bl-sub { font-size:12px; color:#94a3b8; }\n  #bmBdListModal .bl-tag { font-size:11px; font-weight:700; padding:3px 8px; border-radius:20px; background:#0369a1; color:#fff; white-space:nowrap; }\n  #bmBdListModal .bl-tag.t0 { background:#ef4444; }\n  #bmBdListModal .bl-tag.soon { background:#f59e0b; color:#1f1300; }\n  #bmBdListModal .bl-tag.p { background:#475569; }\n  #bmBdListModal .bl-wa { background:#25d366; border:0; border-radius:8px; width:32px; height:32px; cursor:pointer; font-size:15px; }\n  #bmBdListModal .bl-empty { text-align:center; color:#94a3b8; padding:30px 0; }\n");

(function () {
  "use strict";
  var state = { list: [], groupUrl: "", loadedFor: null, loading: false, lastFetch: 0 };

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function toBn(n) { return String(n).replace(/[0-9]/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }); }

  function admin() {
    try {
      return (typeof isAdminLoggedIn !== "undefined" && isAdminLoggedIn) &&
             (typeof currentAdminId !== "undefined" && currentAdminId) &&
             (typeof currentSessionToken !== "undefined" && currentSessionToken) &&
             (typeof userPermissions !== "undefined" && userPermissions && userPermissions.indexOf("ALL") !== -1)
        ? { id: currentAdminId, token: currentSessionToken } : null;
    } catch (e) { return null; }
  }

  /* ── লাল বাটন ── */
  function paint() {
    var btn = $("moreMenuBtn"); if (!btn) return;
    var on = !!admin() && state.list.length > 0;
    btn.classList.toggle("bm-bday-alert", on);
    if (on) btn.setAttribute("data-bday", toBn(state.list.length)); else btn.removeAttribute("data-bday");
  }

  /* ── সার্ভার থেকে আজকের জন্মদিন আনা ── */
  function refresh(force) {
    var a = admin();
    if (!a) { state.list = []; state.loadedFor = null; paint(); return; }
    var key = a.id + "|" + a.token;
    if (state.loading) return;
    if (!force && state.loadedFor === key && Date.now() - state.lastFetch < 30 * 60 * 1000) return;
    if (!(window.google && google.script && google.script.run)) return;
    state.loading = true;
    google.script.run
      .withSuccessHandler(function (res) {
        state.loading = false;
        if (!admin()) { state.list = []; paint(); return; }   /* ইতিমধ্যে লগআউট */
        if (res && res.success) {
          state.list = res.list || []; state.groupUrl = res.groupUrl || "";
          state.loadedFor = key; state.lastFetch = Date.now();
        }
        paint();
      })
      .withFailureHandler(function () { state.loading = false; })
      .getTodayBirthdays(a.id, a.token);
  }

  /* ── বার্তা ── */
  function msgFor(p) {
    return "শুভ জন্মদিন, " + p.name + "।\n\n" +
           "আপনার " + (p.ageText || "") + " জন্মদিন উপলক্ষে বন্ধুমহল সমিতি ২০১৩-এর পক্ষ থেকে আন্তরিক শুভেচ্ছা ও অভিনন্দন। " +
           "মহান আল্লাহ আপনাকে সুস্থ, সুন্দর ও দীর্ঘ জীবন দান করুন এবং আপনার প্রতিটি দিন সফলতা ও আনন্দে ভরে উঠুক।\n\n" +
           "শুভেচ্ছান্তে,\nবন্ধুমহল সমিতি ২০১৩";
  }
  function groupMsg() {
    var names = state.list.map(function (p) { return p.name + " (" + (p.ageText || "") + " জন্মদিন)"; }).join(", ");
    return "আজ আমাদের সমিতির সদস্য " + names + "-এর জন্মদিন।\n\n" +
           "আসুন, আমরা সবাই তাঁদের প্রতি আন্তরিক শুভেচ্ছা জানাই। মহান আল্লাহ তাঁদের সুস্থ, সুন্দর ও দীর্ঘ জীবন দান করুন।\n\n" +
           "শুভেচ্ছান্তে,\nবন্ধুমহল সমিতি ২০১৩";
  }

  function copyText(t, done) {
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta); done && done();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { done && done(); }, fallback);
    else fallback();
  }
  function flash(btn, txt) { var o = btn.getAttribute("data-t") || btn.textContent; btn.setAttribute("data-t", o); btn.textContent = txt; setTimeout(function () { btn.textContent = o; }, 1600); }

  /* ── মডাল ── */
  function close() { var m = $("bmBdayModal"); if (m && m.parentNode) m.parentNode.removeChild(m); }

  function open() {
    if (!admin()) return;
    close();
    var m = document.createElement("div"); m.id = "bmBdayModal";
    var cards = state.list.map(function (p, i) {
      return '<div class="bd-card" data-i="' + i + '">' +
        '<p class="bd-who">🎂 ' + esc(p.name) + ' <small>· ' + esc(p.ageText || "") + ' জন্মদিন · ID ' + esc(p.id) + '</small></p>' +
        '<textarea class="bd-msg" data-i="' + i + '">' + esc(msgFor(p)) + '</textarea>' +
        '<div class="bd-row">' +
          '<button type="button" class="bd-btn" data-act="copy" data-i="' + i + '">📋 কপি</button>' +
          '<button type="button" class="bd-btn wa" data-act="wa" data-i="' + i + '">💬 WhatsApp-এ পাঠান</button>' +
        '</div>' +
        (p.phone ? "" : '<div class="bd-note">⚠ এই সদস্যের বৈধ মোবাইল নম্বর নেই — WhatsApp খুললে নম্বর নিজে বেছে নিতে হবে।</div>') +
      '</div>';
    }).join("");
    var grp = state.list.length ? (
      '<div class="bd-sep"></div><div class="bd-card">' +
      '<p class="bd-who">👥 সমিতির গ্রুপে শুভেচ্ছা</p>' +
      '<textarea class="bd-msg" id="bdGroupMsg">' + esc(groupMsg()) + '</textarea>' +
      '<div class="bd-row"><button type="button" class="bd-btn" data-act="gcopy">📋 কপি</button>' +
      '<button type="button" class="bd-btn grp" data-act="gsend">👥 গ্রুপে পাঠান</button></div></div>'
    ) : '<p class="bd-who">আজ কারো জন্মদিন নেই।</p>';

    m.innerHTML = '<div class="bd-box" role="dialog" aria-modal="true">' +
      '<div class="bd-head"><span style="font-size:22px">🎉</span><b>আজকের জন্মদিন (' + toBn(state.list.length) + ')</b>' +
      '<button type="button" class="bd-x" id="bdClose" aria-label="বন্ধ করুন">✕</button></div>' +
      '<div class="bd-body">' + cards + grp + '</div></div>';
    document.body.appendChild(m);

    $("bdClose").addEventListener("click", close);
    m.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-act]") : null; if (!b) return;
      var act = b.getAttribute("data-act"), i = Number(b.getAttribute("data-i"));
      var ta = act.charAt(0) === "g" ? $("bdGroupMsg") : m.querySelector('textarea[data-i="' + i + '"]');
      var text = ta ? ta.value : "";
      if (act === "copy" || act === "gcopy") { copyText(text, function () { flash(b, "✓ কপি হয়েছে"); }); return; }
      if (act === "wa") {
        var p = state.list[i] || {};
        window.open("https://wa.me/" + (p.phone || "") + "?text=" + encodeURIComponent(text), "_blank");
        return;
      }
      if (act === "gsend") {
        copyText(text, function () {
          flash(b, "✓ কপি হয়েছে — গ্রুপে পেস্ট করুন");
          if (state.groupUrl) window.open(state.groupUrl, "_blank");
          else window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
        });
      }
    });
  }

  window.openBirthdayWish = open;
  window.closeBirthdayWish = close;

  /* ── মেনুতে আইটেম (শুধু এডমিন + আজ জন্মদিন থাকলে দেখাবে) ── */
  function register() {
    if (!window.bmRegisterMoreItem) return false;
    window.bmRegisterMoreItem({
      id: "bday", icon: "fa-cake-candles", label: "🎂 জন্মদিনের শুভেচ্ছা", sub: "আজকের জন্মদিন — WhatsApp বার্তা",
      bg: "linear-gradient(135deg,#dc2626,#f97316)",
      visible: function () { return !!admin() && state.list.length > 0; },
      action: open
    });
    return true;
  }

  function boot() {
    if (!register()) { setTimeout(boot, 300); return; }
    var lastState = null;
    function tick() {
      var s = !!admin();
      if (s !== lastState) { lastState = s; if (!s) { state.list = []; state.loadedFor = null; close(); } }
      refresh(false); paint();
    }
    var panel = $("adminPanel");
    if (panel && window.MutationObserver) new MutationObserver(function () { setTimeout(tick, 400); })
      .observe(panel, { attributes: true, attributeFilter: ["style", "class"] });
    setInterval(tick, 3000);                 /* লগইন/লগআউট ধরার নিরাপদ বিকল্প */
    setTimeout(tick, 800);
    var b = $("moreMenuBtn");                /* মেনু খোলার সময়ও টাটকা তথ্য */
    if (b) b.addEventListener("click", function () { refresh(false); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

(function () {
  "use strict";
  var MONTHS = ["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
  var cur = { y: 0, m: 0 }, busy = false;

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function bn(n) { return String(n).replace(/[0-9]/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }); }

  function admin() {
    try {
      return (typeof isAdminLoggedIn !== "undefined" && isAdminLoggedIn) &&
             (typeof currentAdminId !== "undefined" && currentAdminId) &&
             (typeof currentSessionToken !== "undefined" && currentSessionToken) &&
             (typeof userPermissions !== "undefined" && userPermissions && userPermissions.indexOf("ALL") !== -1)
        ? { id: currentAdminId, token: currentSessionToken } : null;
    } catch (e) { return null; }
  }

  function close() { var m = $("bmBdListModal"); if (m && m.parentNode) m.parentNode.removeChild(m); }

  function tagFor(p) {
    if (p.daysLeft === 0) return '<span class="bl-tag t0">🎉 আজ</span>';
    if (p.daysLeft === 1) return '<span class="bl-tag soon">আগামীকাল</span>';
    if (p.daysLeft > 0)   return '<span class="bl-tag' + (p.daysLeft <= 7 ? ' soon' : '') + '">আর ' + bn(p.daysLeft) + ' দিন বাকি</span>';
    if (p.daysLeft === -1) return '<span class="bl-tag p">গতকাল হয়েছে</span>';
    return '<span class="bl-tag p">' + bn(-p.daysLeft) + ' দিন আগে</span>';
  }

  function wishText(p) {
    return "শুভ জন্মদিন, " + p.name + "।\n\n" +
           "আপনার " + p.ageText + " জন্মদিন উপলক্ষে বন্ধুমহল সমিতি ২০১৩-এর পক্ষ থেকে আন্তরিক শুভেচ্ছা ও অভিনন্দন। " +
           "মহান আল্লাহ আপনাকে সুস্থ, সুন্দর ও দীর্ঘ জীবন দান করুন এবং আপনার প্রতিটি দিন সফলতা ও আনন্দে ভরে উঠুক।\n\n" +
           "শুভেচ্ছান্তে,\nবন্ধুমহল সমিতি ২০১৩";
  }

  function render(res) {
    var body = $("blBody"); if (!body) return;
    $("blTitle").textContent = MONTHS[res.month - 1] + " " + bn(res.year);
    var list = res.list || [];
    var up = list.filter(function (p) { return p.daysLeft >= 0; }).length;
    $("blSum").textContent = "মোট " + bn(list.length) + " জন" + (up ? " · বাকি/আজ " + bn(up) + " জন" : "");
    if (!list.length) { body.innerHTML = '<div class="bl-empty">এই মাসে কারো জন্মদিন নেই।</div>'; return; }
    body.innerHTML = list.map(function (p, i) {
      return '<div class="bl-row' + (p.daysLeft === 0 ? " today" : p.daysLeft < 0 ? " past" : "") + '">' +
        '<div class="bl-day">' + bn(p.day) + '</div>' +
        '<div class="bl-info"><div class="bl-name">' + esc(p.name) + '</div>' +
        '<div class="bl-sub">ID ' + esc(p.id) + ' · ' + esc(p.ageText) + ' জন্মদিন</div></div>' +
        tagFor(p) +
        (p.daysLeft >= 0 && p.phone ? '<button type="button" class="bl-wa" data-i="' + i + '" title="WhatsApp-এ শুভেচ্ছা">💬</button>' : "") +
      '</div>';
    }).join("");
    body._list = list;
  }

  function load(y, m) {
    var a = admin();
    if (!a) { close(); return; }
    if (busy) return;
    busy = true;
    var body = $("blBody"); if (body) body.innerHTML = '<div class="bl-empty">লোড হচ্ছে…</div>';
    google.script.run
      .withSuccessHandler(function (res) {
        busy = false;
        if (!$("bmBdListModal")) return;
        if (!res || !res.success) { $("blBody").innerHTML = '<div class="bl-empty">' + esc((res && res.message) || "লোড করা যায়নি") + '</div>'; return; }
        cur.y = res.year; cur.m = res.month; render(res);
      })
      .withFailureHandler(function () { busy = false; if ($("blBody")) $("blBody").innerHTML = '<div class="bl-empty">সার্ভারে সমস্যা, আবার চেষ্টা করুন।</div>'; })
      .getMonthBirthdays(a.id, a.token, y || 0, m || 0);
  }

  function step(delta) {
    if (!cur.m) return;
    var m = cur.m + delta, y = cur.y;
    if (m < 1) { m = 12; y--; } else if (m > 12) { m = 1; y++; }
    load(y, m);
  }

  function open() {
    if (!admin()) return;
    close(); cur = { y: 0, m: 0 };
    var m = document.createElement("div"); m.id = "bmBdListModal";
    m.innerHTML = '<div class="bl-box" role="dialog" aria-modal="true">' +
      '<div class="bl-head"><span style="font-size:22px">🎂</span><b>জন্মদিনের তালিকা</b>' +
      '<button type="button" class="bl-nav" id="blPrev" aria-label="আগের মাস">‹</button>' +
      '<button type="button" class="bl-nav" id="blNext" aria-label="পরের মাস">›</button>' +
      '<button type="button" class="bl-x" id="blClose" aria-label="বন্ধ করুন">✕</button></div>' +
      '<div class="bl-title" id="blTitle">…</div><div class="bl-sum" id="blSum"></div>' +
      '<div class="bl-body" id="blBody"></div></div>';
    document.body.appendChild(m);
    $("blClose").addEventListener("click", close);
    $("blPrev").addEventListener("click", function () { step(-1); });
    $("blNext").addEventListener("click", function () { step(1); });
    m.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".bl-wa") : null; if (!b) return;
      var p = ($("blBody")._list || [])[Number(b.getAttribute("data-i"))]; if (!p) return;
      window.open("https://wa.me/" + p.phone + "?text=" + encodeURIComponent(wishText(p)), "_blank");
    });
    load(0, 0);
  }

  window.openBirthdayList = open;
  window.closeBirthdayList = close;

  function boot() {
    if (!window.bmRegisterMoreItem) { setTimeout(boot, 300); return; }
    window.bmRegisterMoreItem({
      id: "bdlist", icon: "fa-calendar-days", label: "🎂 জন্মদিনের তালিকা", sub: "চলতি মাস — কতদিন বাকি",
      bg: "linear-gradient(135deg,#be123c,#f97316)",
      visible: function () { return !!admin(); },
      action: open
    });
    setInterval(function () { if (!admin() && $("bmBdListModal")) close(); }, 3000);   /* লগআউটে বন্ধ */
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
