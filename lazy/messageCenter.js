/* Lazy module: messageCenter.js (auto-generated for Bandhumahal Samiti 2013) */

if (window._bmInjectCss) window._bmInjectCss("bm-css-mc", "\n  #bmMcModal { position:fixed; inset:0; z-index:4100; background:rgba(0,0,0,.72); display:flex; align-items:center; justify-content:center; padding:10px; font-family:'Noto Serif Bengali',sans-serif; }\n  #bmMcModal .mc-box { width:100%; max-width:760px; height:min(94vh,820px); display:flex; flex-direction:column; background:#0f1b2e; border:1px solid #1e3a5c; border-radius:16px; overflow:hidden; color:#e2e8f0; box-shadow:0 24px 70px rgba(0,0,0,.7); }\n  #bmMcModal .mc-head { display:flex; align-items:center; gap:10px; padding:12px 16px; background:linear-gradient(135deg,#0f766e,#0369a1); color:#fff; }\n  #bmMcModal .mc-head b { flex:1; font-size:17px; }\n  #bmMcModal .mc-x, #bmMcModal .mc-back { background:rgba(255,255,255,.18); border:0; color:#fff; width:34px; height:34px; border-radius:50%; font-size:15px; cursor:pointer; }\n  #bmMcModal .mc-tabs { display:flex; gap:8px; padding:10px 12px 0; overflow-x:auto; }\n  #bmMcModal .mc-tab { flex:0 0 auto; border:1px solid #1e3a5c; background:#13243b; color:#cbd5e1; padding:7px 12px; border-radius:10px; cursor:pointer; font:600 13px 'Noto Serif Bengali',sans-serif; }\n  #bmMcModal .mc-tab.on { background:#0f766e; border-color:#14b8a6; color:#fff; }\n  #bmMcModal .mc-body { flex:1; overflow:auto; padding:10px 12px; }\n  #bmMcModal .mc-empty { text-align:center; color:#94a3b8; padding:40px 10px; }\n  #bmMcModal .mc-item { background:#13243b; border:1px solid #1e3a5c; border-radius:12px; padding:10px 12px; margin-bottom:9px; cursor:pointer; }\n  #bmMcModal .mc-item:hover { border-color:#14b8a6; }\n  #bmMcModal .mc-item.new { border-color:#ef4444; box-shadow:0 0 0 1px rgba(239,68,68,.4); }\n  #bmMcModal .mc-top { display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px; color:#94a3b8; }\n  #bmMcModal .mc-top b { color:#e2e8f0; font-size:13px; }\n  #bmMcModal .mc-txt { white-space:pre-wrap; word-break:break-word; font-size:14px; margin-top:5px; line-height:1.55; }\n  #bmMcModal .mc-tag { font-size:10.5px; padding:1px 7px; border-radius:999px; font-weight:700; }\n  #bmMcModal .t-staff { background:#065f46; color:#a7f3d0; } #bmMcModal .t-priv { background:#78350f; color:#fde68a; }\n  #bmMcModal .t-pay { background:#1e3a8a; color:#bfdbfe; } #bmMcModal .t-new { background:#dc2626; color:#fff; }\n  #bmMcModal .t-done { background:#14532d; color:#bbf7d0; } #bmMcModal .t-sys { background:#4c1d95; color:#ddd6fe; }\n  #bmMcModal .mc-meta { font-size:12px; color:#7dd3fc; margin-top:4px; }\n  #bmMcModal .mc-msg { border-radius:12px; padding:9px 12px; margin-bottom:9px; background:#13243b; border:1px solid #1e3a5c; }\n  #bmMcModal .mc-msg.me { background:#0b3b36; border-color:#0f766e; }\n  #bmMcModal .mc-msg.staff { border-color:#14b8a6; } #bmMcModal .mc-msg.system { background:#2e1f5a; border-color:#6d28d9; }\n  #bmMcModal .mc-img { margin-top:7px; } #bmMcModal .mc-img img { max-width:100%; max-height:340px; border-radius:8px; border:1px solid #334155; cursor:zoom-in; }\n  #bmMcModal .mc-imgbtn { background:#0b1c33; border:1px dashed #475569; color:#93c5fd; border-radius:8px; padding:8px 12px; cursor:pointer; font:600 13px 'Noto Serif Bengali',sans-serif; }\n  #bmMcModal .mc-foot { border-top:1px solid #1e3a5c; padding:10px 12px; background:#0b1628; }\n  #bmMcModal textarea, #bmMcModal select, #bmMcModal input[type=number], #bmMcModal input[type=date] { width:100%; box-sizing:border-box; background:#07101d; color:#fff; border:1px solid #334155; border-radius:9px; padding:8px 10px; font:14px 'Noto Serif Bengali',sans-serif; }\n  #bmMcModal textarea { min-height:64px; resize:vertical; }\n  #bmMcModal .mc-row { display:flex; gap:8px; margin-top:8px; flex-wrap:wrap; align-items:center; }\n  #bmMcModal .mc-btn { border:0; border-radius:10px; padding:9px 14px; cursor:pointer; color:#fff; font:700 14px 'Noto Serif Bengali',sans-serif; background:linear-gradient(135deg,#047857,#059669); }\n  #bmMcModal .mc-btn.blue { background:linear-gradient(135deg,#1d4ed8,#2563eb); } #bmMcModal .mc-btn.gray { background:#475569; } #bmMcModal .mc-btn.red { background:#b91c1c; }\n  #bmMcModal .mc-btn:disabled { opacity:.5; cursor:not-allowed; }\n  #bmMcModal .mc-kisti { background:#0b2a22; border:1px solid #14b8a6; border-radius:10px; padding:10px; margin-bottom:9px; }\n  #bmMcModal .mc-kisti label { font-size:12px; color:#a7f3d0; display:block; margin:6px 0 2px; }\n  #bmMcModal .mc-warn { font-size:12px; color:#fbbf24; margin-top:6px; }\n  #bmMcZoom { position:fixed; inset:0; z-index:4200; background:rgba(0,0,0,.92); display:flex; align-items:center; justify-content:center; cursor:zoom-out; } #bmMcZoom img { max-width:96vw; max-height:94vh; }\n  #bmMcFab { position:fixed; left:0; top:0; z-index:3900; width:56px; height:56px; border-radius:50%; border:2px solid rgba(255,255,255,.9); cursor:grab; display:none; flex-direction:column; align-items:center; justify-content:center; gap:1px;\n    background:linear-gradient(135deg,#ef4444,#b91c1c); color:#fff; box-shadow:0 8px 24px rgba(0,0,0,.55); touch-action:none; user-select:none; -webkit-user-select:none; padding:0; will-change:transform; transition:scale .18s ease, box-shadow .2s ease; }\n  #bmMcFab .fab-ic { font-size:20px; line-height:1; pointer-events:none; }\n  #bmMcFab .fab-lbl { font-size:9px; font-weight:700; line-height:1; letter-spacing:.2px; opacity:.95; pointer-events:none; }\n  #bmMcFab.hit { scale:1.13; box-shadow:0 10px 28px rgba(239,68,68,.7), 0 0 0 6px rgba(255,255,255,.35); }\n  #bmMcFab.drag { cursor:grabbing; scale:1.08; transition:none; }\n  #bmMcFab .fab-b { position:absolute; top:-5px; right:-5px; min-width:22px; height:22px; line-height:22px; padding:0 5px; border-radius:999px; background:#fff; color:#b91c1c; font:700 12px 'Noto Serif Bengali',sans-serif; border:2px solid #b91c1c; box-sizing:border-box; display:none; }\n  #bmMcFab.has .fab-b { display:block; } #bmMcFab.has { animation:bmFabPulse 1.8s infinite; }\n  @keyframes bmFabPulse { 0%,100% { box-shadow:0 8px 24px rgba(0,0,0,.55),0 0 0 0 rgba(255,255,255,.7); } 50% { box-shadow:0 8px 24px rgba(0,0,0,.55),0 0 0 12px rgba(255,255,255,0); } }\n  .bm-msg-badge { display:inline-block; min-width:18px; height:18px; line-height:18px; padding:0 5px; margin-left:5px; border-radius:999px; background:#ef4444; color:#fff; font:700 11px 'Noto Serif Bengali',sans-serif; text-align:center; vertical-align:middle; }\n\n\n  #bmMcModal .rv { background:#13243b; border:1px solid #f59e0b; border-radius:12px; padding:10px; margin-bottom:10px; display:flex; gap:10px; align-items:flex-start; }\n  #bmMcModal .rv .ck { flex:0 0 auto; width:22px; height:22px; margin-top:2px; }\n  #bmMcModal .rv .info { flex:1; min-width:0; } #bmMcModal .rv .nm { font-weight:700; font-size:15px; color:#fff; }\n  #bmMcModal .rv .sum { display:flex; flex-wrap:wrap; gap:6px; margin:6px 0; } #bmMcModal .rv .sum span { background:#0b2a22; border:1px solid #14b8a6; border-radius:8px; padding:2px 8px; font-size:13px; color:#a7f3d0; }\n  #bmMcModal .rv .sum .amt { background:#14532d; color:#fff; font-weight:700; }\n  #bmMcModal .rv .thumb { flex:0 0 auto; width:104px; min-height:70px; background:#07101d; border:1px solid #334155; border-radius:8px; text-align:center; overflow:hidden; }\n  #bmMcModal .rv .thumb img { width:100%; max-height:150px; object-fit:cover; cursor:zoom-in; display:block; }\n  #bmMcModal .rv .acts { display:flex; gap:6px; flex-wrap:wrap; margin-top:6px; } #bmMcModal .rv .acts .mc-btn { padding:6px 10px; font-size:13px; }\n  #bmMcModal .rvbar { position:sticky; top:-10px; z-index:2; background:#0f1b2e; padding:6px 0 8px; display:flex; gap:10px; align-items:center; flex-wrap:wrap; border-bottom:1px solid #1e3a5c; margin-bottom:8px; }\n\n\n  #bmMcModal .mc-item { cursor:pointer; border-radius:12px; padding:10px 12px; margin-bottom:8px; background:#13243b; border:1px solid #1e3a5c; }\n  #bmMcModal .mc-item:active { background:#183050; }\n  #bmMcModal .mc-item .r1 { display:flex; gap:6px; align-items:center; flex-wrap:wrap; font-size:13px; }\n  #bmMcModal .mc-item .tx { margin-top:4px; color:#cbd5e1; font-size:14px; overflow:hidden; text-overflow:ellipsis; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; white-space:pre-wrap; }\n  #bmMcModal .mc-pend { border-color:#f59e0b; background:#2a2108; }\n  #bmMcModal .t-rej { background:#7f1d1d; color:#fecaca; } #bmMcModal .t-wait { background:#78350f; color:#fde68a; }\n  #bmMcModal .mc-cta { width:100%; margin-bottom:10px; padding:12px; font-size:15px; }\n  #bmMcModal .mc-msg.sending { opacity:.6; }\n  #bmMcModal .mc-split { display:flex; flex-direction:column; gap:10px; }\n  #bmMcModal .mc-shot { background:#07101d; border:1px solid #334155; border-radius:10px; padding:6px; text-align:center; min-height:120px; }\n  #bmMcModal .mc-shot img { max-width:100%; max-height:46vh; border-radius:8px; cursor:zoom-in; }\n  #bmMcModal .mc-form { background:#0b2a22; border:1px solid #14b8a6; border-radius:12px; padding:12px; }\n  #bmMcModal .mc-form label { font-size:12.5px; color:#a7f3d0; display:block; margin:8px 0 3px; }\n  #bmMcModal .mc-who { font-size:16px; font-weight:700; color:#fff; }\n  @media (min-width:700px) { #bmMcModal .mc-split { flex-direction:row; align-items:flex-start; } #bmMcModal .mc-split > div { flex:1; min-width:0; } }\n  #bmMcModal .pl { background:#13243b; border:1px solid #1e3a5c; border-radius:12px; padding:12px; margin-bottom:10px; }\n  #bmMcModal .pl h4 { margin:0 0 4px; font-size:15.5px; color:#fff; } #bmMcModal .pl .d { color:#94a3b8; font-size:13px; margin-bottom:6px; white-space:pre-wrap; }\n  #bmMcModal .po { display:block; position:relative; margin:6px 0; border:1px solid #334155; border-radius:9px; padding:9px 10px; cursor:pointer; overflow:hidden; background:#0b1628; }\n  #bmMcModal .po .bar { position:absolute; left:0; top:0; bottom:0; background:rgba(20,184,166,.28); z-index:0; }\n  #bmMcModal .po > * { position:relative; z-index:1; } #bmMcModal .po.sel { border-color:#14b8a6; }\n  #bmMcModal .po.mine { border-color:#facc15; }\n  #bmMcModal .po input { margin-right:8px; } #bmMcModal .po .n { float:right; color:#a7f3d0; font-weight:700; }\n  #bmMcModal .pmeta { font-size:12px; color:#7dd3fc; margin-top:6px; }\n  #bmMcModal input[type=text], #bmMcModal input[type=datetime-local] { width:100%; box-sizing:border-box; background:#07101d; color:#fff; border:1px solid #334155; border-radius:9px; padding:8px 10px; font:14px 'Noto Serif Bengali',sans-serif; margin-top:4px; }\n  #bmMcModal .chk { display:flex; gap:6px; align-items:center; margin-top:8px; font-size:13.5px; color:#cbd5e1; }\n");

(function () {
  "use strict";
  /* st: data = সর্বশেষ msgSync ফল (তাৎক্ষণিক দেখাতে), imgs = ছবির ক্যাশ (মেমরিতে) */
  var st = { tab: "pub", data: null, ver: "", view: "list", tid: "", pid: "", imgs: {}, rcp: null, to: { ids: {}, groups: {} }, unread: 0, timer: null, busy: false, img: null, kf: null };
  var MONTHS_EN = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var MONTHS_BN = ["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function bn(v) { return String(v).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }); }
  function say(m) { if (typeof toast === "function") toast(m); else alert(m); }
  function when(t) {
    var d = new Date(t), p = function (n) { return ("0" + n).slice(-2); }, h = d.getHours(), ap = h >= 12 ? "PM" : "AM";
    return bn(p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear() + " " + p(h % 12 || 12) + ":" + p(d.getMinutes()) + " " + ap);
  }
  function auth() {
    try {
      return (typeof isAdminLoggedIn !== "undefined" && isAdminLoggedIn && typeof currentAdminId !== "undefined" && currentAdminId &&
              typeof currentSessionToken !== "undefined" && currentSessionToken) ? { id: currentAdminId, token: currentSessionToken } : null;
    } catch (e) { return null; }
  }
  function run(fn, args, ok, fail) {
    var a = auth(); if (!a) { say("আগে লগইন করুন।"); return; }
    var r = google.script.run.withSuccessHandler(ok || function () {}).withFailureHandler(function (e) {
      if (fail) fail(e); else say("সার্ভারে সমস্যা, আবার চেষ্টা করুন।");
    });
    r[fn].apply(r, [a.id, a.token].concat(args || []));
  }
  function me() { return (st.data && st.data.me) || {}; }

  /* ── লাল ব্যাজ ── */
  function setBadge(n) {
    st.unread = n; syncFab();
    var b = $("moreMenuBtn");
    if (b) {
      var s = b.querySelector(".bm-msg-badge");
      if (n > 0) { if (!s) { s = document.createElement("span"); s.className = "bm-msg-badge"; b.appendChild(s); } s.textContent = bn(n > 99 ? "99+" : n); }
      else if (s) s.parentNode.removeChild(s);
    }
    register();
  }
  /* ── ভাসমান লাল বাটন: স্ক্রিনের কিনারায় টাক খেয়ে গেমের মতো বাউন্স করে, ছোঁয়ালে/হোভার করলে থামে ── */
  var FAB_KEY = "bm_msg_fab_pos", FAB = 56;
  var fabMotion = { x: 0, y: 0, vx: 56, vy: 42, raf: 0, lastTs: 0, hover: false, dragging: false, resumeTimer: 0, hitTimer: 0 };
  function lsGet() { try { return JSON.parse(localStorage.getItem(FAB_KEY) || "null"); } catch (e) { return null; } }
  function lsSet(v) { try { localStorage.setItem(FAB_KEY, JSON.stringify(v)); } catch (e) {} }
  function fabBounds() {
    var w = window.innerWidth || 360, h = window.innerHeight || 640;
    return { minX: 8, maxX: Math.max(8, w - FAB - 8), minY: 64, maxY: Math.max(64, h - FAB - 16), w: w, h: h };
  }
  function clampPos(x, y) {
    var b = fabBounds();
    return { x: Math.max(b.minX, Math.min(x, b.maxX)), y: Math.max(b.minY, Math.min(y, b.maxY)) };
  }
  function placeFab(x, y) {
    var f = $("bmMcFab"); if (!f) return;
    var p = clampPos(x, y);
    fabMotion.x = p.x; fabMotion.y = p.y;
    f.style.transform = "translate3d(" + Math.round(p.x) + "px," + Math.round(p.y) + "px,0)";
    return p;
  }
  function triggerWallBounce(f) {
    if (!f) return;
    f.classList.add("hit");
    clearTimeout(fabMotion.hitTimer);
    fabMotion.hitTimer = setTimeout(function () { if (f) f.classList.remove("hit"); }, 180);
  }
  var _fabOvTs = 0, _fabOvOpen = false;
  function shouldPauseFab() {
    if (!auth() || $("bmMcModal") || document.hidden || fabMotion.hover || fabMotion.dragging) return true;
    var now = Date.now ? Date.now() : (+new Date());
    if (now - _fabOvTs > 350) {
      _fabOvTs = now;
      _fabOvOpen = false;
      try {
        var overlays = document.querySelectorAll(".modal-overlay");
        for (var i = 0; i < overlays.length; i++) {
          var sd = overlays[i].style.display;
          if (sd === "flex" || sd === "block" || sd === "grid") { _fabOvOpen = true; break; }
        }
      } catch (e) {}
    }
    return _fabOvOpen;
  }
  function fabTick(ts) {
    fabMotion.raf = 0;
    var f = $("bmMcFab");
    if (!f || f.style.display === "none") return;
    if (document.hidden) return;
    if (shouldPauseFab()) {
      fabMotion.lastTs = ts;
      fabMotion.raf = requestAnimationFrame(fabTick);
      return;
    }
    if (!fabMotion.lastTs) fabMotion.lastTs = ts;
    var dt = Math.min(0.05, Math.max(0.001, (ts - fabMotion.lastTs) / 1000));
    fabMotion.lastTs = ts;

    var mult = st.unread > 0 ? 1.35 : 1;
    var nx = fabMotion.x + fabMotion.vx * mult * dt;
    var ny = fabMotion.y + fabMotion.vy * mult * dt;
    var b = fabBounds(), hit = false;

    if (nx <= b.minX) { nx = b.minX; fabMotion.vx = Math.abs(fabMotion.vx); hit = true; }
    else if (nx >= b.maxX) { nx = b.maxX; fabMotion.vx = -Math.abs(fabMotion.vx); hit = true; }
    if (ny <= b.minY) { ny = b.minY; fabMotion.vy = Math.abs(fabMotion.vy); hit = true; }
    else if (ny >= b.maxY) { ny = b.maxY; fabMotion.vy = -Math.abs(fabMotion.vy); hit = true; }

    if (hit) triggerWallBounce(f);
    fabMotion.x = nx; fabMotion.y = ny;
    f.style.transform = "translate3d(" + Math.round(nx) + "px," + Math.round(ny) + "px,0)";
    fabMotion.raf = requestAnimationFrame(fabTick);
  }
  function startFabMotion() {
    if (fabMotion.raf || document.hidden) return;
    fabMotion.lastTs = 0;
    fabMotion.raf = requestAnimationFrame(fabTick);
  }
  document.addEventListener("visibilitychange", function () {
    var f = $("bmMcFab");
    if (!document.hidden && f && f.style.display !== "none") startFabMotion();
  });
  function makeFab() {
    if ($("bmMcFab")) return;
    var f = document.createElement("button");
    f.id = "bmMcFab"; f.type = "button"; f.setAttribute("aria-label", "বার্তা কেন্দ্র খুলুন"); f.title = "সমিতির বার্তা কেন্দ্র (চাপলেই খুলবে, টেনে সরানো যায়)";
    f.innerHTML = '<span class="fab-ic">💬</span><span class="fab-lbl">বার্তা</span><span class="fab-b" id="bmMcFabB">0</span>';
    document.body.appendChild(f);
    var pos = lsGet(), b = fabBounds();
    if (pos && typeof pos.x === "number") placeFab(Math.min(pos.x, 1) * b.w, Math.min(pos.y, 1) * b.h);
    else placeFab(b.w - FAB - 16, b.h - FAB - 90);
    var sx, sy, ox, oy, moved, down = false, lastX = 0, lastY = 0, vxDrag = 0, vyDrag = 0;
    f.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "mouse") {
        clearTimeout(fabMotion.resumeTimer);
        fabMotion.hover = true;
      }
    });
    f.addEventListener("pointerleave", function (e) {
      if (e.pointerType === "mouse") {
        clearTimeout(fabMotion.resumeTimer);
        fabMotion.resumeTimer = setTimeout(function () { fabMotion.hover = false; }, 160);
      }
    });
    f.addEventListener("pointerdown", function (e) {
      clearTimeout(fabMotion.resumeTimer);
      down = true; moved = false; fabMotion.dragging = true;
      sx = e.clientX; sy = e.clientY; lastX = e.clientX; lastY = e.clientY; vxDrag = 0; vyDrag = 0;
      var r = f.getBoundingClientRect(); ox = r.left; oy = r.top;
      try { f.setPointerCapture(e.pointerId); } catch (x) {}
    });
    f.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 6) return;
      vxDrag = e.clientX - lastX; vyDrag = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      moved = true; f.classList.add("drag"); placeFab(ox + dx, oy + dy); e.preventDefault();
    });
    function up(e) {
      if (!down) return; down = false; fabMotion.dragging = false; fabMotion.hover = false; f.classList.remove("drag");
      clearTimeout(fabMotion.resumeTimer);
      try { f.releasePointerCapture(e.pointerId); } catch (x) {}
      if (moved) {
        var r = f.getBoundingClientRect(), bb = fabBounds();
        var p = placeFab(r.left, r.top);
        if (Math.abs(vxDrag) > 1 || Math.abs(vyDrag) > 1) {
          fabMotion.vx = (vxDrag >= 0 ? 1 : -1) * 56;
          fabMotion.vy = (vyDrag >= 0 ? 1 : -1) * 42;
        }
        lsSet({ x: p.x / bb.w, y: p.y / bb.h });
      } else {
        open();
      }
    }
    f.addEventListener("pointerup", up);
    f.addEventListener("pointercancel", function (e) { down = false; fabMotion.dragging = false; fabMotion.hover = false; f.classList.remove("drag"); });
    f.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    document.addEventListener("pointerdown", function (e) {
      if (!f.contains(e.target)) {
        clearTimeout(fabMotion.resumeTimer);
        fabMotion.hover = false;
        fabMotion.dragging = false;
      }
    }, true);
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType === "mouse" && fabMotion.hover && !down && !f.contains(e.target)) {
        clearTimeout(fabMotion.resumeTimer);
        fabMotion.hover = false;
      }
    }, true);
    window.addEventListener("scroll", function () {
      if (!down && fabMotion.hover) { fabMotion.hover = false; }
    }, { passive: true });
    window.addEventListener("resize", function () {
      placeFab(fabMotion.x, fabMotion.y);
    });
  }
  function syncFab() {
    var f = $("bmMcFab"), on = !!auth() && !$("bmMcModal");
    if (on && !f) { makeFab(); f = $("bmMcFab"); }
    if (!f) return;
    f.style.display = on ? "flex" : "none";
    f.classList.toggle("has", st.unread > 0);
    var b = $("bmMcFabB"); if (b) b.textContent = bn(st.unread > 99 ? "99+" : st.unread);
    if (on) { fabMotion.hover = false; fabMotion.dragging = false; startFabMotion(); }
  }


  function register() {
    if (!window.bmRegisterMoreItem) return;
    window.bmRegisterMoreItem({
      id: "msgcenter", icon: "fa-comments", label: "বার্তা কেন্দ্র" + (st.unread > 0 ? " (" + bn(st.unread) + " নতুন)" : ""),
      sub: "বার্তা, কিস্তি জমা, ভোট",
      bg: "linear-gradient(135deg,#ef4444,#b91c1c)",
      visible: function () { return !!auth(); }, action: open
    });
  }

  /* ── সিঙ্ক: এক কলে সব; আগে ক্যাশ দেখিয়ে পরে নতুন তথ্য বসায় ── */
  function sync(done, quiet) {
    if (st.busy) return; st.busy = true;
    run("msgSync", [], function (r) {
      st.busy = false;
      if (!r || !r.success) { if (!quiet) say((r && r.message) || "লোড হয়নি"); return; }
      st.data = r; st.ver = r.ver; setBadge(r.unread || 0);
      if ($("bmMcModal")) render();
      if (done) done(r);
    }, function () { st.busy = false; if (!quiet) say("সংযোগে সমস্যা — আবার চেষ্টা করুন।"); });
  }
  function ping() {
    if (!auth()) { if (st.unread) setBadge(0); return; }
    if (document.hidden) return;
    run("msgPing", [st.ver], function (r) {
      if (!r || !r.success) return;
      if ($("bmMcModal")) { if (r.changed && !typing()) sync(null, true); }
      else { setBadge(r.unread || 0); }
    }, function () {});
  }
  function typing() { var t = $("mcText"); return !!(t && t.value) || !!document.querySelector("#mcBody [data-ck]:checked") || st.view === "approve" || st.view === "kform" || st.view === "pform"; }

  function close() {
    var m = $("bmMcModal"); if (m && m.parentNode) m.parentNode.removeChild(m);
    clearInterval(st.timer); st.view = "list"; st.tid = ""; st.img = null;
    run("msgSeen", [], function () { setBadge(0); });
    syncFab();
  }
  function open() {
    if (!auth()) { say("আগে লগইন করুন।"); return; }
    if ($("bmMcModal")) return;
    var d = document.createElement("div"); d.id = "bmMcModal";
    d.innerHTML = '<div class="mc-box"><div class="mc-head"><button class="mc-back" id="mcBack" style="display:none" aria-label="পিছনে">◀</button><b id="mcTitle">💬 বার্তা কেন্দ্র</b><button class="mc-x" id="mcRef" aria-label="রিফ্রেশ" title="রিফ্রেশ" style="margin-right:6px">↻</button><button class="mc-x" id="mcClose" aria-label="বন্ধ">✕</button></div>' +
      '<div class="mc-tabs" id="mcTabs"></div><div class="mc-body" id="mcBody"></div><div class="mc-foot" id="mcFoot" style="display:none"></div></div>';
    document.body.appendChild(d);
    $("mcClose").onclick = close;
    if ($("mcRef")) $("mcRef").onclick = function () { sync(); };
    $("mcBack").onclick = function () { st.view = "list"; st.tid = ""; st.pid = ""; render(); };
    d.addEventListener("click", function (e) { if (e.target === d) close(); });
    st.view = "list"; syncFab();
    if (st.data) render(); else $("mcBody").innerHTML = '<div class="mc-empty">⏳ লোড হচ্ছে…</div>';   /* আগের তথ্য থাকলে তাৎক্ষণিক দেখায় */
    sync();
    clearInterval(st.timer); st.timer = setInterval(ping, 60000);
  }

  /* ── রেন্ডার ── */
  function tabsDef() {
    var d = st.data, t = [["pub", "💬 সাধারণ"], ["priv", "🔒 গোপন"]];
    var pp = d ? (d.pollPending || 0) : 0;
    t.push(["poll", "🗳 ভোট" + (pp ? ' <span class="mc-tag t-new">' + bn(pp) + '</span>' : "")]);
    if (d && d.me.isSuper) t.unshift(["kisti", "💰 কিস্তি আবেদন" + (d.pendingKisti ? ' <span class="mc-tag t-new">' + bn(d.pendingKisti) + '</span>' : "")]);
    else if (d) t.unshift(["kisti", "💰 " + (d.me.isMember ? "আমার কিস্তি" : "কিস্তি আবেদন")]);
    return t;
  }
  function render() {
    if (!$("bmMcModal") || !st.data) return;
    var v = st.view;
    $("mcBack").style.display = (v === "list") ? "none" : "";
    $("mcTabs").style.display = (v === "list") ? "" : "none";
    if (v === "list") { showList(); }
    else if (v === "thread") { showThread(); }
    else if (v === "approve") { /* ফরম খোলা — রিফ্রেশে বাধা নয় */ }
    else if (v === "kform" || v === "pform" || v === "parch") { }
  }
  function threadsFor(tab) {
    var d = st.data, me0 = d.me;
    return d.threads.filter(function (t) {
      var r = t.root;
      if (tab === "kisti") return r.payment;
      if (tab === "priv") return r.kind === "private" && !r.payment;
      return r.kind !== "private";
    });
  }
  function tagsHtml(m) {
    var s = "";
    if (m.role === "staff") s += '<span class="mc-tag t-staff">দায়িত্বপ্রাপ্ত</span>';
    if (m.position) s += '<span class="mc-tag t-staff">' + esc(m.position) + '</span>';
    if (m.to && m.to.mode === "dir") s += '<span class="mc-tag t-priv">📨 → ' + esc(m.to.label) + '</span>' + (m.to.ids.indexOf(me().id) !== -1 ? '<span class="mc-tag t-new">আপনার জন্য</span>' : "");
    else if (m.to && m.to.mode === "men") s += '<span class="mc-tag t-pay">📣 ' + esc(m.to.label) + '</span>' + (m.to.ids.indexOf(me().id) !== -1 ? '<span class="mc-tag t-new">আপনাকে মেনশন</span>' : "");
    else if (m.kind === "private" && !m.payment) s += '<span class="mc-tag t-priv">🔒 গোপন</span>';
    if (m.payment) {
      if (m.req && m.req.submittedById && String(m.req.submittedById) !== String(m.senderId)) {
        s += '<span class="mc-tag t-staff">🤝 আবেদনকারী: ' + esc(m.req.submittedByName || ("নং " + m.req.submittedById)) + '</span>';
      }
      if (m.status === "done") s += '<span class="mc-tag t-done">✔ এন্ট্রি হয়েছে</span>';
      else if (m.status === "rejected") s += '<span class="mc-tag t-rej">✖ বাতিল</span>';
      else s += '<span class="mc-tag t-wait">⏳ অপেক্ষায়</span>';
    }
    return s;
  }
  function showList() {
    var d = st.data, tabs = tabsDef();
    if (!tabs.some(function (t) { return t[0] === st.tab; })) st.tab = "pub";
    $("mcTitle").textContent = "💬 বার্তা কেন্দ্র";
    $("mcTabs").innerHTML = tabs.map(function (t) { return '<button type="button" class="mc-tab' + (t[0] === st.tab ? " on" : "") + '" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join("");
    $("mcTabs").onclick = function (e) { var b = e.target.closest ? e.target.closest(".mc-tab") : null; if (b) { st.tab = b.getAttribute("data-t"); showList(); } };
    var body = $("mcBody"), foot = $("mcFoot"), h = "";
    if (st.tab === "poll") return showPolls();
    if (d.me.isMember && (st.tab === "kisti" || st.tab === "pub" || st.tab === "priv")) h += '<button class="mc-btn mc-cta" id="mcPay">' + (d.me.canProxyKisti ? "💰 কিস্তি জমা / অন্যের আবেদন" : "💰 কিস্তি জমা দিন") + '</button><button class="mc-btn blue mc-cta" id="mcStmt">📄 আমার হিসাব বিবরণী</button>';
    var list = threadsFor(st.tab);
    if (st.tab === "kisti" && d.me.isSuper) return showReview(list);
    if (!list.length) h += '<div class="mc-empty">' + (st.tab === "kisti" ? "কোনো কিস্তি জমার আবেদন নেই।" : "এখনো কোনো বার্তা নেই। নিচে লিখে শুরু করুন।") + '</div>';
    h += list.map(function (t) {
      var r = t.root, pend = r.payment && r.status === "pending";
      return '<div class="mc-item' + (pend && d.me.isSuper ? " mc-pend" : "") + '" data-id="' + esc(r.id) + '"><div class="r1"><b>' + esc(r.sender) + '</b>' + tagsHtml(r) +
        (t.isNew ? '<span class="mc-tag t-new">নতুন</span>' : "") + '<span style="margin-left:auto;color:#94a3b8;font-size:12px">' + when(t.last) + '</span></div><div class="tx">' + esc(r.deleted ? "(মুছে ফেলা)" : r.text) + (r.hasImage ? " 📷" : "") + '</div>' +
        (t.replies ? '<div class="mc-meta">💬 ' + bn(t.replies) + 'টি জবাব</div>' : "") + '</div>';
    }).join("");
    body.innerHTML = h;
    [].forEach.call(body.querySelectorAll(".mc-item"), function (el) { el.onclick = function () { openThread(el.getAttribute("data-id")); }; });
    if ($("mcPay")) $("mcPay").onclick = function () { memberKistiForm(); };
    if ($("mcStmt")) $("mcStmt").onclick = function () { memberStatementView(); };
    if (st.tab === "kisti") { foot.style.display = "none"; return; }
    composer(null);
  }
  /* ── সুপার এডমিনের পর্যালোচনা তালিকা: সামারি + স্ক্রিনশট, একসাথে অনুমোদন ── */
  function showReview(list) {
    var body = $("mcBody"), foot = $("mcFoot");
    var pend = list.filter(function (t) { return t.root.payment && t.root.status === "pending"; });
    var rest = list.filter(function (t) { return !(t.root.payment && t.root.status === "pending"); });
    var tot = 0; pend.forEach(function (t) { var q = t.root.req || {}; tot += (Number(q.amount) || 0) + (Number(q.fee) || 0); });
    var h = '';
    if (!pend.length) h += '<div class="mc-empty">✅ কোনো অপেক্ষমাণ আবেদন নেই।</div>';
    else {
      h += '<div class="rvbar"><label class="chk" style="margin:0"><input type="checkbox" id="rvAll"> সব বাছুন</label><b style="color:#fde68a">⏳ ' + bn(pend.length) + 'টি অপেক্ষায় • মোট ৳' + bn(tot) + '</b></div>';
      h += pend.map(function (t) {
        var r = t.root, q = r.req || {}, note = (r.text.split("\nমন্তব্য: ")[1] || "");
        var proxyTag = (q.submittedById && String(q.submittedById) !== String(r.senderId))
          ? ' <span class="mc-tag t-staff">🤝 ' + esc(q.submittedByName || ("নং " + q.submittedById)) + (q.via === "collection_form" ? " (ফর্ম)" : "") + '</span>'
          : "";
        return '<div class="rv" data-rid="' + esc(r.id) + '"><input type="checkbox" class="ck" data-ck="' + esc(r.id) + '" data-amt="' + ((Number(q.amount) || 0) + (Number(q.fee) || 0)) + '">' +
          '<div class="info"><div class="nm">' + esc(r.sender) + ' <span class="mc-meta">(নং ' + esc(r.senderId) + ')</span>' + proxyTag + '</div>' +
          '<div class="sum"><span>' + (q.special ? "⭐ " : "📅 ") + esc(q.label || "") + '</span><span class="amt">৳' + bn(q.amount || 0) + '</span>' + (q.fee > 0 ? '<span>জরিমানা ৳' + bn(q.fee) + '</span>' : "") + '<span>🗓 ' + esc(String(q.date || "").split("-").reverse().join("/")) + '</span></div>' +
          (note ? '<div class="mc-meta">💬 ' + esc(note) + '</div>' : "") + '<div class="mc-meta">পাঠানো: ' + when(r.t) + '</div>' +
          '<div class="acts"><button class="mc-btn" data-ok="' + esc(r.id) + '">✅ অনুমোদন</button><button class="mc-btn blue" data-ed="' + esc(r.id) + '">✏ খুলুন/সংশোধন</button><button class="mc-btn red" data-no="' + esc(r.id) + '">❌ বাতিল</button></div></div>' +
          '<div class="thumb"' + (r.hasImage ? ' data-mid="' + esc(r.id) + '"' : "") + '>' + (!r.hasImage ? '<span class="mc-meta" style="display:block;padding:18px 6px;text-align:center">💵 নগদ /<br>ছবি নেই</span>' : (st.imgs[r.id] ? '<img src="' + st.imgs[r.id] + '" alt="">' : '<span class="mc-meta" style="display:block;padding:24px 4px">📷 লোড হচ্ছে…</span>')) + '</div></div>';
      }).join("");
    }
    if (rest.length) h += '<div class="mc-meta" style="margin:10px 0 6px">আগের আবেদন</div>' + rest.slice(0, 20).map(function (t) {
      var r = t.root, q = r.req || {};
      return '<div class="mc-item" data-id="' + esc(r.id) + '"><div class="r1"><b>' + esc(r.sender) + '</b>' + tagsHtml(r) + '<span style="margin-left:auto;color:#94a3b8;font-size:12px">' + when(t.last) + '</span></div><div class="tx">' + esc(q.label || "") + ' — ৳' + bn(q.amount || 0) + (r.ref ? " • " + esc(r.ref) : "") + '</div></div>';
    }).join("");
    body.innerHTML = h;
    loadImages(pend.map(function (t) { return t.root; }));
    [].forEach.call(body.querySelectorAll(".thumb"), function (el) { var id = el.getAttribute("data-mid"); if (st.imgs[id]) { var i = el.querySelector("img"); if (i) i.onclick = function () { zoom(st.imgs[id]); }; } });
    [].forEach.call(body.querySelectorAll(".mc-item"), function (el) { el.onclick = function () { openThread(el.getAttribute("data-id")); }; });
    function sel() { return [].slice.call(body.querySelectorAll("[data-ck]:checked")); }
    function upd() {
      var c = sel(), sum = 0; c.forEach(function (x) { sum += Number(x.getAttribute("data-amt")) || 0; });
      if (!pend.length) { foot.style.display = "none"; return; }
      foot.style.display = ""; foot.innerHTML = '<button class="mc-btn" id="rvGo" style="width:100%;padding:12px"' + (c.length ? "" : " disabled") + '>✅ বাছাইগুলো একসাথে অনুমোদন' + (c.length ? " (" + bn(c.length) + "টি • ৳" + bn(sum) + ")" : "") + '</button>';
      $("rvGo").onclick = function () { bulkApprove(sel().map(function (x) { return x.getAttribute("data-ck"); }), sum); };
    }
    [].forEach.call(body.querySelectorAll("[data-ck]"), function (x) { x.onchange = upd; });
    if ($("rvAll")) $("rvAll").onchange = function () { var v = this.checked; [].forEach.call(body.querySelectorAll("[data-ck]"), function (x) { x.checked = v; }); upd(); };
    [].forEach.call(body.querySelectorAll("[data-ed]"), function (b) { b.onclick = function () { approveView(b.getAttribute("data-ed")); }; });
    [].forEach.call(body.querySelectorAll("[data-ok]"), function (b) { b.onclick = function () { bulkApprove([b.getAttribute("data-ok")], 0); }; });
    [].forEach.call(body.querySelectorAll("[data-no]"), function (b) { b.onclick = function () {
      var w = prompt("বাতিলের কারণ লিখুন (সদস্য দেখবেন):"); if (w === null) return; w = w.trim(); if (!w) { say("কারণ লিখুন।"); return; }
      b.disabled = true;
      run("msgRejectKisti", [b.getAttribute("data-no"), w], function (x) { say((x && x.message) || ""); sync(); }, function () { b.disabled = false; say("সমস্যা হয়েছে।"); });
    }; });
    upd();
  }
  function bulkApprove(ids, sum) {
    if (!ids.length) return;
    if (!confirm(bn(ids.length) + "টি আবেদনের কিস্তি এন্ট্রি হবে" + (sum ? " (মোট ৳" + bn(sum) + ")" : "") + "। সদস্যদের দেওয়া মাস ও টাকাই বসবে। নিশ্চিত?")) return;
    st.view = "approve"; $("mcBack").style.display = "none"; $("mcTabs").style.display = "none"; $("mcFoot").style.display = "none";
    var all = [], done = 0;
    function paint() { $("mcBody").innerHTML = '<div class="mc-empty">⏳ এন্ট্রি হচ্ছে… ' + bn(done) + '/' + bn(ids.length) + '<br><span class="mc-meta">ব্রাউজার বন্ধ করবেন না</span></div>'; }
    paint();
    function next() {
      if (!ids.length) return finish();
      var chunk = ids.splice(0, 10), n = chunk.length;
      run("msgApproveBatch", [chunk], function (r) {
        if (r && r.success) all = all.concat(r.results); else chunk.forEach(function (id) { all.push({ id: id, ok: false, name: id, message: (r && r.message) || "ব্যর্থ" }); });
        done += n; paint(); next();
      }, function () { chunk.forEach(function (id) { all.push({ id: id, ok: false, name: id, message: "সংযোগ ব্যর্থ — কিস্তি শিটে এন্ট্রি হয়েছে কি না দেখে নিন" }); }); done += n; paint(); next(); });
    }
    function finish() {
      var ok = all.filter(function (x) { return x.ok; }), bad = all.filter(function (x) { return !x.ok; });
      ok.forEach(function (x, i) { setTimeout(function () { try { google.script.run.withSuccessHandler(function () {}).withFailureHandler(function () {}).sendSingleKistiReceipt(x.receipt); } catch (e) {} }, i * 800); });   /* ইমেইল রশিদ পিছনে */
      try { if (typeof fetchDashboardData === "function") fetchDashboardData(true); } catch (e) {}
      var h = '<div class="mc-form"><div style="text-align:center;font-size:38px">' + (bad.length ? "⚠️" : "✅") + '</div><div class="mc-who" style="text-align:center">' + bn(ok.length) + 'টি এন্ট্রি সম্পন্ন' + (bad.length ? ", " + bn(bad.length) + "টি হয়নি" : "") + '</div><div class="mc-meta" style="text-align:center">✔ সদস্যদের ওয়েবে জবাব গেছে &nbsp; ✔ ইমেইল রশিদ পাঠানো হচ্ছে</div>';
      if (ok.length) h += '<div class="mc-meta" style="margin:10px 0 4px">হোয়াটসঅ্যাপে জানান:</div>' + ok.map(function (x) {
        return '<div class="mc-row" style="margin:4px 0;justify-content:space-between"><span>' + esc(x.name) + ' — ' + esc(x.label) + ' ৳' + bn(x.amount) + ' (রশিদ ' + esc(x.receipt) + ')</span>' + (x.waUrl ? '<a class="mc-btn blue" style="text-decoration:none;padding:5px 10px;font-size:13px" target="_blank" rel="noopener" href="' + esc(x.waUrl) + '">📲 হোয়াটসঅ্যাপ</a>' : '<span class="mc-meta">নম্বর নেই</span>') + '</div>';
      }).join("");
      if (bad.length) h += '<div class="mc-warn" style="margin-top:10px">যেগুলো হয়নি:</div>' + bad.map(function (x) { return '<div class="mc-meta" style="color:#fecaca">• ' + esc(x.name) + ': ' + esc(x.message) + '</div>'; }).join("");
      h += '<div class="mc-row" style="justify-content:center"><button class="mc-btn gray" id="rvBack">আবেদন তালিকায় ফিরুন</button></div></div>';
      $("mcBody").innerHTML = h;
      $("rvBack").onclick = function () { st.view = "list"; st.tab = "kisti"; sync(); render(); };
      sync(null, true);
    }
    next();
  }
  function openThread(id) {
    st.tid = id; st.view = "thread"; st.img = null; render();
  }
  function findThread(id) { var a = st.data.threads; for (var i = 0; i < a.length; i++) if (a[i].root.id === id) return a[i]; return null; }
  function msgHtml(m, sending) {
    var mine = m.senderId === me().id, cls = "mc-msg" + (m.role === "system" ? " system" : (m.role === "staff" ? " staff" : "")) + (mine ? " me" : "") + (sending ? " sending" : "");
    var del = (!sending && !m.deleted && (me().staff || mine) && m.role !== "system") ? ' <button class="mc-btn gray" style="padding:2px 9px;font-size:12px" data-del="' + esc(m.id) + '">🗑</button>' : "";
    return '<div class="' + cls + '"><div class="r1" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><b>' + esc(m.sender) + '</b>' + (m.role === "system" ? '<span class="mc-tag t-sys">স্বয়ংক্রিয়</span>' : tagsHtml(m)) +
      '<span style="margin-left:auto;color:#94a3b8;font-size:12px">' + (sending ? "পাঠানো হচ্ছে…" : when(m.t)) + '</span>' + del + '</div>' +
      '<div style="margin-top:5px;white-space:pre-wrap;word-break:break-word">' + esc(m.deleted ? "(মুছে ফেলা হয়েছে)" : m.text) + '</div>' +
      (m.hasImage ? '<div class="mc-img" data-mid="' + esc(m.id) + '">' + (st.imgs[m.id] ? '<img src="' + st.imgs[m.id] + '" alt="ছবি">' : '<span class="mc-meta">📷 ছবি লোড হচ্ছে…</span>') + '</div>' : "") + '</div>';
  }
  function showThread() {
    var t = findThread(st.tid), d = st.data;
    if (!t) { st.view = "list"; return render(); }
    var r = t.root;
    $("mcTitle").textContent = r.payment ? "💰 কিস্তি জমার আবেদন" : (r.kind === "private" ? "🔒 গোপন বার্তা" : "💬 বার্তা");
    var body = $("mcBody"), keep = body.scrollTop, items = (t.items || []).concat(t.local || []);
    var act = "";
    if (r.payment && d.me.isSuper && r.status === "pending") act = '<div class="mc-row" style="margin:0 0 10px"><button class="mc-btn" id="mcOpenAp" style="flex:1;padding:12px">✅ দেখে কিস্তি এন্ট্রি দিন</button></div>';
    body.innerHTML = act + msgHtml(r) + (items.length ? '<div class="mc-meta" style="margin:4px 0 8px">জবাব</div>' : "") + items.map(function (m) { return msgHtml(m, m._sending); }).join("");
    if ($("mcOpenAp")) $("mcOpenAp").onclick = function () { approveView(r.id); };
    [].forEach.call(body.querySelectorAll("[data-del]"), function (el) { el.onclick = function () { delMsg(el.getAttribute("data-del")); }; });
    body.scrollTop = keep || body.scrollHeight;
    loadImages([r].concat(items));
    var canReply = !(r.payment && !d.me.isSuper && r.status === "done" && false);
    composer(t);
  }
  /* ছবি স্বয়ংক্রিয়ভাবে লোড হয় ও মেমরি + IndexedDB-তে জমা থাকে — রিলোডের পরও পুনরায় Drive কল লাগে না */
  var IMG_DB_NAME = "bm_mc_img_cache_v1", IMG_STORE = "imgs", IMG_MAX = 80, imgDbP = null;
  function imgDb() {
    if (imgDbP) return imgDbP;
    imgDbP = new Promise(function (resolve) {
      try {
        if (!window.indexedDB) { resolve(null); return; }
        var req = indexedDB.open(IMG_DB_NAME, 1);
        req.onupgradeneeded = function () {
          try { req.result.createObjectStore(IMG_STORE, { keyPath: "id" }); } catch (e) {}
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { resolve(null); };
      } catch (e) { resolve(null); }
    });
    return imgDbP;
  }
  function imgCacheGet(id, cb) {
    imgDb().then(function (db) {
      if (!db) { cb(null); return; }
      try {
        var req = db.transaction(IMG_STORE, "readonly").objectStore(IMG_STORE).get(String(id));
        req.onsuccess = function () { cb(req.result && req.result.dataUrl ? req.result.dataUrl : null); };
        req.onerror = function () { cb(null); };
      } catch (e) { cb(null); }
    });
  }
  function imgCachePut(id, dataUrl) {
    if (!id || !dataUrl) return;
    imgDb().then(function (db) {
      if (!db) return;
      try {
        var tx = db.transaction(IMG_STORE, "readwrite"), store = tx.objectStore(IMG_STORE);
        store.put({ id: String(id), dataUrl: dataUrl, ts: Date.now() });
        var allReq = store.getAll();
        allReq.onsuccess = function () {
          var rows = allReq.result || [];
          if (rows.length <= IMG_MAX) return;
          rows.sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
          for (var i = 0; i < rows.length - IMG_MAX; i++) {
            try { store.delete(rows[i].id); } catch (e) {}
          }
        };
      } catch (e) {}
    });
  }
  st.iq = []; st.ia = 0;
  function loadImages(ms) {
    ms.forEach(function (m) {
      if (!m.hasImage || st.imgs[m.id] || st["ld_" + m.id]) return;
      st["ld_" + m.id] = 1;
      imgCacheGet(m.id, function (cached) {
        if (cached) {
          st["ld_" + m.id] = 0;
          st.imgs[m.id] = cached;
          paintImg(m.id);
        } else {
          st.iq.push(m.id);
          pumpImg();
        }
      });
    });
  }
  function pumpImg() {
    while (st.ia < 2 && st.iq.length) {
      (function (id) {
        st.ia++;
        run("msgGetImage", [id], function (r) {
          st.ia--; st["ld_" + id] = 0;
          if (r && r.success) { st.imgs[id] = r.dataUrl; imgCachePut(id, r.dataUrl); paintImg(id); } else paintImg(id, "ছবি লোড হয়নি");
          pumpImg();
        }, function () { st.ia--; st["ld_" + id] = 0; paintImg(id, "ছবি লোড হয়নি"); pumpImg(); });
      })(st.iq.shift());
    }
  }
  function paintImg(id, err) {
    var els = document.querySelectorAll('#bmMcModal [data-mid="' + id + '"]');
    [].forEach.call(els, function (el) {
      if (st.imgs[id]) { el.innerHTML = '<img src="' + st.imgs[id] + '" alt="ছবি">'; el.querySelector("img").onclick = function () { zoom(st.imgs[id]); }; }
      else el.innerHTML = '<span class="mc-meta">' + esc(err || "") + '</span>';
    });
  }
  function zoom(src) { var z = document.createElement("div"); z.id = "bmMcZoom"; z.innerHTML = '<img alt="">'; z.firstChild.src = src; z.onclick = function () { z.parentNode.removeChild(z); }; document.body.appendChild(z); }
  function delMsg(id) {
    if (!confirm("বার্তাটি মুছে ফেলবেন?")) return;
    run("msgDelete", [id], function (r) { say((r && r.message) || ""); if (r && r.success) { if (st.tid === id) { st.view = "list"; st.tid = ""; } sync(); } });
  }

  /* ── লেখার বক্স ── */
  function composer(thread) {
    var f = $("mcFoot"), d = st.data; f.style.display = "";
    var modeSel = thread ? "" : '<select id="mcMode"><option value="pub">💬 সবাইকে (সাধারণ)</option><option value="priv">🔒 শুধু দায়িত্বপ্রাপ্তদের (গোপন)</option><option value="dir">📨 নির্দিষ্ট ব্যক্তি/কমিটিকে — শুধু তারা দেখবে</option><option value="men">📣 সবার সামনে, মেনশনসহ</option></select><div id="mcTo" style="display:none"></div>';
    f.innerHTML = modeSel + '<textarea id="mcText" maxlength="1500" placeholder="' + (thread ? "জবাব লিখুন…" : "আপনার প্রশ্ন বা মতামত লিখুন…") + '"></textarea>' +
      '<div class="mc-row"><button type="button" class="mc-btn gray" id="mcPick">📷 ছবি</button><input type="file" id="mcFile" accept="image/*" style="display:none"><span id="mcImgName" class="mc-meta"></span>' +
      (thread && d.me.staff && !thread.root.payment ? '<button type="button" class="mc-btn gray" id="mcDone">' + (thread.root.status === "done" ? "↩ আবার খুলুন" : "✔ নিষ্পত্তি") + '</button>' : "") +
      '<button type="button" class="mc-btn" id="mcSend" style="margin-left:auto">পাঠান ➤</button></div>';
    if ($("mcMode")) { $("mcMode").value = st.tab === "priv" ? "priv" : "pub"; $("mcMode").onchange = function () { toPanel(); }; }
    $("mcPick").onclick = function () { if (window.bmSafeTriggerFileInput) window.bmSafeTriggerFileInput("mcFile", "image/*"); else $("mcFile").click(); };
    $("mcFile").onchange = function () { var f = window.bmGetPickedFile ? window.bmGetPickedFile(this) : (this.files && this.files[0]); pickImage(f, "mcImgName"); };
    $("mcSend").onclick = function () { send(thread); };
    if ($("mcDone")) $("mcDone").onclick = function () { run("msgSetStatus", [thread.root.id, thread.root.status !== "done"], function (r) { if (r && r.success) sync(); }); };
  }
  /* ── প্রাপক বাছাই (নির্দিষ্ট ব্যক্তি/কমিটি) ── */
  function toPanel() {
    var m = $("mcMode").value, box = $("mcTo");
    if (m !== "dir" && m !== "men") { box.style.display = "none"; return; }
    box.style.display = "";
    if (!st.rcp) { box.innerHTML = '<div class="mc-meta">⏳ তালিকা লোড হচ্ছে…</div>'; run("msgRecipients", [], function (r) { if (r && r.success) { st.rcp = r; toPanel(); } else say("তালিকা লোড হয়নি"); }); return; }
    box.innerHTML = '<div class="mc-meta" style="margin:6px 0 4px">' + (m === "dir" ? "শুধু যাদের বাছবেন তারা (ও দায়িত্বপ্রাপ্তরা) এই বার্তা দেখবে।" : "বার্তা সবাই দেখবে, বাছাই করা ব্যক্তিরা আলাদা নোটিফিকেশন পাবে।") + '</div><div id="toChips" class="mc-row" style="margin:0 0 6px"></div>' +
      '<div class="mc-row" style="margin:0 0 6px"><button type="button" class="mc-btn gray" data-g="committee" style="padding:5px 10px;font-size:13px">👥 সব কমিটি</button>' + st.rcp.groups.map(function (g) { return '<button type="button" class="mc-btn gray" data-g="' + esc(g.pos) + '" style="padding:5px 10px;font-size:13px">' + esc(g.pos) + '</button>'; }).join("") + '</div>' +
      '<input type="text" id="toQ" placeholder="🔎 নাম বা নম্বর দিয়ে খুঁজুন" style="margin:0 0 6px"><div id="toList" style="max-height:130px;overflow:auto;border:1px solid #334155;border-radius:8px;padding:4px"></div>';
    [].forEach.call(box.querySelectorAll("[data-g]"), function (b) { b.onclick = function () { var g = b.getAttribute("data-g"); if (st.to.groups[g]) delete st.to.groups[g]; else st.to.groups[g] = 1; toChips(); }; });
    $("toQ").oninput = toList; toList(); toChips();
  }
  function toChips() {
    var h = "", n = 0;
    Object.keys(st.to.groups).forEach(function (g) { n++; h += '<span class="mc-tag t-staff" style="cursor:pointer" data-rg="' + esc(g) + '">' + esc(g === "committee" ? "সব কমিটি" : g) + ' ✕</span>'; });
    Object.keys(st.to.ids).forEach(function (id) { n++; h += '<span class="mc-tag t-pay" style="cursor:pointer" data-ri="' + esc(id) + '">' + esc(st.to.ids[id]) + ' ✕</span>'; });
    var c = $("toChips"); if (!c) return;
    c.innerHTML = h || '<span class="mc-meta">কাউকে বাছা হয়নি</span>';
    [].forEach.call(c.querySelectorAll("[data-rg]"), function (e) { e.onclick = function () { delete st.to.groups[e.getAttribute("data-rg")]; toChips(); }; });
    [].forEach.call(c.querySelectorAll("[data-ri]"), function (e) { e.onclick = function () { delete st.to.ids[e.getAttribute("data-ri")]; toChips(); toList(); }; });
  }
  function toList() {
    var q = ($("toQ").value || "").trim().toLowerCase(), l = $("toList"); if (!l || !st.rcp) return;
    var a = st.rcp.members.filter(function (m) { return !q || m.name.toLowerCase().indexOf(q) !== -1 || m.id === q; }).slice(0, 60);
    l.innerHTML = a.map(function (m) { return '<label class="chk" style="margin:2px 0"><input type="checkbox" data-id="' + esc(m.id) + '" data-nm="' + esc(m.name) + '"' + (st.to.ids[m.id] ? " checked" : "") + '> ' + esc(m.name) + ' <span class="mc-meta">(' + bn(m.id) + ')</span></label>'; }).join("") || '<div class="mc-meta">কেউ পাওয়া যায়নি</div>';
    [].forEach.call(l.querySelectorAll("input"), function (i) { i.onchange = function () { var id = i.getAttribute("data-id"); if (i.checked) st.to.ids[id] = i.getAttribute("data-nm"); else delete st.to.ids[id]; toChips(); }; });
  }
  function pickImage(file, nameId, cb) {
    if (!file) return;
    if (!/^image\//.test(file.type)) { say("শুধু ছবি দেওয়া যাবে।"); return; }
    var rd = new FileReader();
    rd.onload = function () {
      var im = new Image();
      im.onload = function () {
        var max = 1400, w = im.width, h = im.height, k = Math.min(1, max / Math.max(w, h));
        var c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        var url = c.toDataURL("image/jpeg", 0.75);
        if (url.length * 0.75 > 1500000) url = c.toDataURL("image/jpeg", 0.5);
        if (url.length * 0.75 > 1500000) { say("ছবিটি অনেক বড় — ছোট ছবি দিন।"); return; }
        st.img = url; var n = $(nameId); if (n) n.textContent = "✔ ছবি যোগ হয়েছে (" + bn(Math.round(url.length * 0.75 / 1024)) + " KB)";
        if (cb) cb(url);
      };
      im.onerror = function () { say("ছবিটি পড়া যায়নি।"); };
      im.src = rd.result;
    };
    rd.readAsDataURL(file);
  }

  /* ── পাঠানো: সঙ্গে সঙ্গে স্ক্রিনে দেখায় (optimistic), পিছনে সার্ভারে যায় ── */
  function send(thread) {
    var text = ($("mcText").value || "").trim(), img = st.img;
    if (!text && !img) { say("বার্তা বা ছবি দিন।"); return; }
    var mode = $("mcMode") ? $("mcMode").value : "";
    var kind = (mode === "priv" || mode === "dir") ? "private" : "general";
    var data = { mode: mode, kind: kind, text: text, parentId: thread ? thread.root.id : "" };
    var tmpTo = null;
    if (!thread && (mode === "dir" || mode === "men")) {
      data.toIds = Object.keys(st.to.ids); data.toGroups = Object.keys(st.to.groups);
      if (!data.toIds.length && !data.toGroups.length) { say("প্রাপক বাছুন (সদস্য বা কমিটি)।"); return; }
      tmpTo = { mode: mode, ids: data.toIds, label: data.toIds.map(function (i) { return st.to.ids[i]; }).concat(data.toGroups.map(function (g) { return g === "committee" ? "সমিতির কমিটি" : g; })).join("، ") };
    }
    if (img) { data.imageB64 = img.split(",")[1]; data.imageMime = "image/jpeg"; }
    var tmp = { id: "tmp" + Date.now(), t: Date.now(), senderId: me().id, sender: me().name, kind: kind, text: text, hasImage: false, role: me().staff ? "staff" : "", position: "", to: tmpTo, _sending: true, payment: false, status: "" };
    st.img = null;
    if (thread) { thread.local = (thread.local || []).concat([tmp]); showThread(); }
    else { st.data.threads.unshift({ root: tmp, items: [], last: tmp.t, replies: 0, isNew: false }); showList(); }
    run("msgPost", [data], function (r) {
      if (r && r.success) { if (thread) thread.local = []; else { st.to = { ids: {}, groups: {} }; } sync(); }
      else { say((r && r.message) || "পাঠানো যায়নি।"); if (thread) { thread.local = []; showThread(); } sync(); }
    }, function () { say("পাঠানো যায়নি — সংযোগ দেখে আবার চেষ্টা করুন।"); if (thread) { thread.local = []; showThread(); } sync(null, true); });
  }

  /* ── কিস্তি ফরম (সদস্য ও সুপার এডমিন একই ধরনের) ── */
  var KISTI_START_YM_IDX = 2026 * 12 + 3; // এপ্রিল ২০২৬ থেকে সমিতি শুরু
  function parseKistiM(mStr) {
    var s = String(mStr || "").trim();
    var m = s.match(/^(january|february|march|april|may|june|july|august|september|october|november|december)(?:[\s\/\-]+(20\d{2}))?$/i);
    if (!m) return null;
    var i = MONTHS_EN.map(function (x) { return x.toLowerCase(); }).indexOf(m[1].toLowerCase());
    return { idx: i, enCap: MONTHS_EN[i], explicitYear: m[2] ? Number(m[2]) : null };
  }
  function buildKistiMonthItems(fd) {
    if (fd && Array.isArray(fd.months) && fd.months.length) return fd.months;
    var td = String((fd && fd.today) || "");
    var cy = /^\d{4}/.test(td) ? Number(td.slice(0, 4)) : Number((fd && fd.year) || new Date().getFullYear());
    var cm = /^\d{4}-\d{2}/.test(td) ? (Number(td.slice(5, 7)) - 1) : Math.max(0, MONTHS_EN.indexOf(String((fd && fd.month) || "")));
    var curIdx = cy * 12 + cm;
    var startIdx = Math.max(KISTI_START_YM_IDX, (cy - 1) * 12);
    var endIdx = Math.max(cy * 12 + 11, curIdx + 6);
    var paidArr = (fd && fd.paid) || [], items = [];
    for (var t = startIdx; t <= endIdx; t++) {
      var yy = Math.floor(t / 12), mi = t % 12, enCap = MONTHS_EN[mi];
      var val = (yy === cy) ? enCap : (enCap + " " + yy);
      var isPaid = paidArr.indexOf(val) !== -1 || (yy === cy && paidArr.indexOf(enCap) !== -1) || paidArr.indexOf(enCap + " " + yy) !== -1;
      items.push({ value: val, month: enCap, year: yy, idx: t, paid: isPaid, advance: t > curIdx });
    }
    return items;
  }
  function kistiFields(fd, init, lockName) {
    var sp = fd.specials || [], isSp = !!init.special;
    var items = buildKistiMonthItems(fd).slice();
    var wantVal = String(init.month || fd.month || "");
    var td = String((fd && fd.today) || "");
    var cy = /^\d{4}/.test(td) ? Number(td.slice(0, 4)) : Number((fd && fd.year) || new Date().getFullYear());
    var cm = /^\d{4}-\d{2}/.test(td) ? (Number(td.slice(5, 7)) - 1) : Math.max(0, MONTHS_EN.indexOf(String((fd && fd.month) || "")));
    var curIdx = (typeof fd.curIdx === "number") ? fd.curIdx : (cy * 12 + cm);
    if (wantVal && !items.some(function (o) { return o.value === wantVal; })) {
      var wp = parseKistiM(wantVal);
      if (wp) {
        var wy = wp.explicitYear || Number(fd.year || new Date().getFullYear());
        if (wy * 12 + wp.idx >= KISTI_START_YM_IDX) {
          items.push({ value: wantVal, month: wp.enCap, year: wy, idx: wy * 12 + wp.idx, paid: false, advance: (wy * 12 + wp.idx) > curIdx });
        }
      }
    }
    var isTargetMatch = function (o) { return o.value === wantVal || (wantVal === o.month && o.year === Number(fd.year)); };
    var paidPast = items.filter(function (o) { return o.paid && o.idx <= curIdx && (lockName || !isTargetMatch(o)); });
    var unpaidPast = items.filter(function (o) { return !o.paid && o.idx < curIdx; });
    var paidAdv = items.filter(function (o) { return o.paid && o.idx > curIdx && (lockName || !isTargetMatch(o)); });
    var selectable = items.filter(function (o) { return !o.paid || (!lockName && isTargetMatch(o)); });
    var mOpts = "";
    if (paidPast.length) {
      var fp = paidPast[0], lp = paidPast[paidPast.length - 1];
      var fLbl = (MONTHS_BN[MONTHS_EN.indexOf(fp.month)] || fp.month) + " " + bn(String(fp.year).slice(2));
      var lLbl = (MONTHS_BN[MONTHS_EN.indexOf(lp.month)] || lp.month) + " " + bn(String(lp.year).slice(2));
      var rangeTxt = paidPast.length === 1 ? fLbl : (fLbl + "–" + lLbl + " • " + bn(paidPast.length) + " মাস");
      var sumTxt = unpaidPast.length === 0
        ? ("✔ বিগত সব মাস পরিশোধ (" + rangeTxt + ")")
        : ("✔ পরিশোধিত: " + bn(paidPast.length) + " মাস (" + fLbl + "–" + lLbl + ")");
      mOpts += '<option value="" disabled style="color:#6ee7b7;font-weight:bold">' + sumTxt + '</option>';
    }
    if (paidAdv.length) {
      var advNames = paidAdv.map(function (o) { return (MONTHS_BN[MONTHS_EN.indexOf(o.month)] || o.month) + " " + bn(String(o.year).slice(2)); }).join(", ");
      mOpts += '<option value="" disabled style="color:#6ee7b7">✔ অগ্রিম পরিশোধ: ' + advNames + '</option>';
    }
    var selInitItem = selectable.filter(isTargetMatch)[0] || unpaidPast[0] || selectable[0] || items[0];
    var selInitMonth = selInitItem ? selInitItem.value : wantVal;
    mOpts += selectable.map(function (o) {
      var mi = MONTHS_EN.indexOf(o.month);
      var isSel = !!(selInitItem && o.value === selInitItem.value);
      var advTag = o.advance ? (" — অগ্রিম (৳" + bn(kAmtFor(fd, o.value, fd.today)) + ")") : "";
      var labelTxt = (MONTHS_BN[mi] || o.month) + " (" + o.month + ") " + bn(o.year) + advTag;
      return '<option value="' + esc(o.value) + '"' + (isSel ? " selected" : "") + '>' + labelTxt + '</option>';
    }).join("");
    var sOpts = sp.map(function (s) { return '<option value="' + esc(s.name) + '" data-t="' + s.target + '"' + (s.name === init.special ? " selected" : "") + '>⭐ ' + esc(s.name) + (s.target ? " (৳" + bn(s.target) + ")" : "") + '</option>'; }).join("");
    return '<label>কিস্তির ধরন</label><select id="kfType"><option value="month"' + (isSp ? "" : " selected") + '>মাসিক কিস্তি</option>' + (sp.length ? '<option value="special"' + (isSp ? " selected" : "") + '>⭐ বিশেষ কিস্তি</option>' : "") + '</select>' +
      '<div id="kfMonthBox" style="' + (isSp ? "display:none" : "") + '"><label>মাস</label><select id="kfMonth">' + mOpts + '</select></div>' +
      '<div id="kfSpBox" style="' + (isSp ? "" : "display:none") + '"><label>বিশেষ কিস্তি</label><select id="kfSp">' + sOpts + '</select></div>' +
      (lockName
        ? '<label>জমার তারিখ (স্বয়ংক্রিয় — পরিবর্তনযোগ্য নয়)</label><input type="date" id="kfDate" value="' + esc(fd.today) + '" readonly style="opacity:.75;cursor:not-allowed;pointer-events:none" tabindex="-1">'
        : '<label>জমার তারিখ</label><input type="date" id="kfDate" value="' + esc(init.date || fd.today) + '">') +
      '<label>টাকার পরিমাণ (৳)</label><input type="number" id="kfAmt" min="1" value="' + esc(init.amount || kAmtFor(fd, selInitMonth, lockName ? fd.today : (init.date || fd.today))) + '">' +
      (lockName
        ? '<label id="kfFeeLbl">জরিমানা (৳) — স্বয়ংক্রিয় (শুধু ১৫ তারিখের পর দেরিতে জমা দিলে ' + bn((fd.lateFee || 100)) + ' টাকা)</label><input type="number" id="kfFee" value="0" readonly style="opacity:.75;cursor:not-allowed;pointer-events:none" tabindex="-1">'
        : '<label id="kfFeeLbl">জরিমানা (৳) — না থাকলে ০</label><input type="number" id="kfFee" min="0" value="' + esc(init.fee || 0) + '">') +
      '<div id="kfWarn"></div>';
  }
  /* কিস্তির হার (সার্ভারের KISTI_RATES) — মাসের ক্রমিক সংখ্যা ধরে; না পেলে ১০০০ */
  function kIdx(month, ds) {
    var p = parseKistiM(month);
    if (!p) return -1;
    if (p.explicitYear) return p.explicitYear * 12 + p.idx;
    var m = String(ds || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return -1;
    var y = +m[1], dm = +m[2] - 1, ky = (p.idx - dm > 6) ? y - 1 : y;
    if (ky * 12 + p.idx < KISTI_START_YM_IDX && (ky + 1) * 12 + p.idx >= KISTI_START_YM_IDX) ky = ky + 1;
    return ky * 12 + p.idx;
  }
  var DEFAULT_KISTI_RATES = [{ from: "2013-01", amount: 1000 }, { from: "2027-01", amount: 2000 }];
  function kAmtFor(fd, month, ds) {
    var idx = kIdx(month, ds), amt = 1000;
    var list = (fd && fd.rates && fd.rates.length) ? fd.rates : DEFAULT_KISTI_RATES;
    if (idx < 0) return amt;
    list.slice().sort(function (a, b) { return a.from < b.from ? -1 : 1; }).forEach(function (r) {
      var p = String(r.from).match(/^(\d{4})-(\d{2})$/);
      if (p && idx >= (+p[1]) * 12 + (+p[2] - 1)) amt = r.amount;
    });
    return amt;
  }
  function wireKisti(fd, isMember, getTargetId) {
    var feeAmt = (fd && fd.lateFee) || 100, lastDay = (fd && fd.lastDay) || 15, seq = 0, autoFeeApplied = false;
    function syncSp() { if ($("kfAmt")) $("kfAmt").min = "1"; var o = $("kfSp").options[$("kfSp").selectedIndex]; if (o && Number(o.getAttribute("data-t")) > 0) $("kfAmt").value = o.getAttribute("data-t"); }
    function getDateStr() {
      var el = $("kfDate");
      if (isMember && fd && fd.today) {
        if (el && el.value !== fd.today) el.value = fd.today;
        return fd.today;
      }
      return el ? el.value : ((fd && fd.today) || "");
    }
    function paintFeeStyle() {
      var el = $("kfFee"), lbl = $("kfFeeLbl");
      if (!el) return;
      var hasFee = (Number(el.value) || 0) > 0;
      if (hasFee) {
        el.style.color = "#ff5252";
        el.style.fontSize = "22px";
        el.style.fontWeight = "800";
        el.style.background = "rgba(239,68,68,.18)";
        el.style.border = "2px solid #ef4444";
        el.style.opacity = "1";
        el.style.letterSpacing = "0.5px";
        if (lbl) { lbl.style.color = "#fca5a5"; lbl.style.fontWeight = "700"; }
      } else {
        el.style.color = "";
        el.style.fontSize = "";
        el.style.fontWeight = "";
        el.style.background = "";
        el.style.border = "";
        el.style.opacity = isMember ? ".75" : "1";
        el.style.letterSpacing = "";
        if (lbl) { lbl.style.color = ""; lbl.style.fontWeight = ""; }
      }
    }
    function isLate() {
      var ds = getDateStr();
      var targetIdx = kIdx($("kfMonth").value, ds);
      var m = String(ds || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (targetIdx < 0 || !m) return false;
      var y = +m[1], dm = +m[2] - 1, d = +m[3], diff = (y * 12 + dm) - targetIdx;
      return diff > 0 || (diff === 0 && d > lastDay);
    }
    function lateSync() {
      var cur = Number($("kfFee").value) || 0;
      if ($("kfType").value === "special") {
        if (isMember || autoFeeApplied || cur === feeAmt) { $("kfFee").value = 0; autoFeeApplied = false; }
        paintFeeStyle();
        return;
      }
      var late = isLate();
      if (isMember) {
        var want = late ? feeAmt : 0;
        if (cur !== want) { $("kfFee").value = want; autoFeeApplied = (want > 0); if (late) say("⏰ ১৫ তারিখ রাত ১২টার পর কিস্তি — " + bn(feeAmt) + " টাকা জরিমানা যোগ হয়েছে।"); }
      } else if (late && cur < feeAmt) {
        $("kfFee").value = feeAmt;
        autoFeeApplied = true;
        say("⏰ ১৫ তারিখ রাত ১২টার পর কিস্তি — " + bn(feeAmt) + " টাকা জরিমানা যোগ হয়েছে।");
      } else if (!late && autoFeeApplied) {
        $("kfFee").value = 0;
        autoFeeApplied = false;
      }
      paintFeeStyle();
    }
    function amtSync() {
      if ($("kfType").value === "special") { if ($("kfAmt")) $("kfAmt").min = "1"; return; }
      var reqAmt = kAmtFor(fd, $("kfMonth").value, getDateStr());
      if ($("kfAmt")) $("kfAmt").min = String(reqAmt);
      if (isMember) $("kfAmt").value = reqAmt;
    }
    function prevCheck() {
      if (!isMember || !$("kfWarn")) return;
      var ok = $("kfOk");
      if ($("kfType").value === "special") { $("kfWarn").innerHTML = ""; if (ok) ok.disabled = false; return; }
      var ds = getDateStr(), targetIdx = kIdx($("kfMonth").value, ds);
      if (fd && Array.isArray(fd.months) && fd.months.length && targetIdx >= 0) {
        var missing = fd.months.filter(function (o) { return o.idx < targetIdx && !o.paid; });
        if (!missing.length) { $("kfWarn").innerHTML = ""; if (ok) ok.disabled = false; return; }
      }
      var my = ++seq;
      var tid = typeof getTargetId === "function" ? getTargetId() : ((fd && fd.targetId) || "");
      run("msgKistiPrevCheck", [$("kfMonth").value, ds, tid], function (r) {
        if (my !== seq || !$("kfWarn")) return;
        if (r && r.blocked) { $("kfWarn").innerHTML = '<div class="mc-warn" style="background:rgba(239,68,68,.15);border:1px solid #ef4444;color:#fecaca;padding:9px;border-radius:9px;font-size:13px">⛔ ' + esc(r.message) + '</div>'; if (ok) ok.disabled = true; }
        else { $("kfWarn").innerHTML = ""; if (ok) ok.disabled = false; }
      }, function () { if ($("kfWarn")) $("kfWarn").innerHTML = ""; if (ok) ok.disabled = false; });
    }
    function onMD() { amtSync(); lateSync(); prevCheck(); }
    $("kfType").onchange = function () { var sp = this.value === "special"; $("kfMonthBox").style.display = sp ? "none" : ""; $("kfSpBox").style.display = sp ? "" : "none"; if (sp) { syncSp(); lateSync(); prevCheck(); } else onMD(); };
    if ($("kfSp")) $("kfSp").onchange = syncSp;
    $("kfMonth").onchange = onMD;
    $("kfDate").onchange = onMD;
    if ($("kfFee")) { $("kfFee").oninput = function () { autoFeeApplied = false; paintFeeStyle(); }; $("kfFee").onchange = paintFeeStyle; }
    if (isMember) onMD(); else { amtSync(); lateSync(); }
  }
  function kistiVals() {
    var sp = $("kfType").value === "special";
    return { month: sp ? "" : $("kfMonth").value, special: sp ? $("kfSp").value : "", amount: Number($("kfAmt").value), fee: Number($("kfFee").value) || 0, date: $("kfDate").value };
  }

  /* সদস্য: নিজের কিস্তি জমা (স্ক্রিনশট বাধ্যতামূলক); KistiProxy/Collection পারমিশনধারী: অন্যের পক্ষেও জমা (সুপার এডমিন অনুমোদন সাপেক্ষ) */
  function memberKistiForm() {
    $("mcBody").innerHTML = '<div class="mc-empty">⏳ ফরম লোড হচ্ছে…</div>'; st.view = "kform"; $("mcBack").style.display = ""; $("mcTabs").style.display = "none"; $("mcFoot").style.display = "none"; $("mcTitle").textContent = "💰 কিস্তি জমা দিন";
    run("msgKistiFormData", [], function (fd) {
      if (!fd || !fd.success) { say((fd && fd.message) || "ফরম লোড হয়নি"); st.view = "list"; render(); return; }
      st.img = null;
      var allMembers = (fd.members || []).filter(function (m) { return String(m.id) !== String(me().id); });
      var canProxy = !!(fd.canProxy && allMembers.length);
      var targetId = me().id, targetName = me().name, isProxyMode = false;
      var paidCache = {}; paidCache[me().id] = { paid: fd.paid || [], months: fd.months || null };

      var proxyPickerHtml = canProxy ? (
        '<label>কার কিস্তি জমা দিচ্ছেন?</label>' +
        '<div class="mc-row" style="margin:2px 0 8px">' +
          '<button type="button" class="mc-btn" id="kfModeSelf" style="flex:1">👤 নিজের কিস্তি</button>' +
          '<button type="button" class="mc-btn gray" id="kfModeOther" style="flex:1">🤝 অন্য সদস্যের কিস্তি</button>' +
        '</div>' +
        '<div id="kfOtherWrap" style="display:none;margin-bottom:8px;padding:10px;background:#0f172a;border:1px solid #334155;border-radius:10px">' +
          '<input type="text" id="kfMemSearch" placeholder="🔎 নাম, সদস্য নং বা মোবাইল দিয়ে খুঁজুন" style="margin:0 0 6px">' +
          '<select id="kfMemSel"></select>' +
        '</div>'
      ) : "";

      $("mcBody").innerHTML = '<div class="mc-form">' + proxyPickerHtml +
        '<div class="mc-who" id="kfWho">' + esc(me().name) + ' <span class="mc-meta">(সদস্য নং ' + esc(me().id) + ')</span></div>' +
        '<div id="kfFieldsBox">' + kistiFields(fd, {}, true) + '</div>' +
        '<label id="kfImgLbl">টাকা পাঠানোর স্ক্রিনশট <b style="color:#fca5a5">*</b> (বাধ্যতামূলক)</label><div class="mc-row" style="margin-top:2px"><button type="button" class="mc-btn blue" id="kfPick">📷 স্ক্রিনশট বাছুন</button><input type="file" id="kfFile" accept="image/*" style="display:none"><span id="kfImgName" class="mc-meta"></span></div><div id="kfPrev" style="margin-top:8px"></div>' +
        '<label id="kfNoteLbl">মন্তব্য (ঐচ্ছিক)</label><input type="text" id="kfNote" maxlength="300" placeholder="যেমন: বিকাশ/নগদ নম্বর, ট্রানজেকশন আইডি">' +
        '<div class="mc-row"><button class="mc-btn" id="kfOk" style="flex:1;padding:12px">📤 আবেদন পাঠান</button></div><div class="mc-warn" id="kfFooterWarn">সুপার এডমিন স্ক্রিনশট দেখে যাচাই করে এন্ট্রি দিলে আপনি এখানে ও ইমেইলে জানতে পারবেন।</div></div>';

      function updateWhoAndLabels() {
        if ($("kfWho")) {
          $("kfWho").innerHTML = esc(targetName) + ' <span class="mc-meta">(সদস্য নং ' + esc(targetId) + ')</span>' +
            (isProxyMode ? ' <span class="mc-tag t-staff">🤝 আপনার মাধ্যমে জমা</span>' : "");
        }
        if ($("kfImgLbl")) {
          $("kfImgLbl").innerHTML = isProxyMode
            ? 'টাকা পাঠানোর স্ক্রিনশট <span class="mc-meta">(থাকলে দিন; নগদ হলে নিচে মন্তব্যে লিখুন)</span>'
            : 'টাকা পাঠানোর স্ক্রিনশট <b style="color:#fca5a5">*</b> (বাধ্যতামূলক)';
        }
        if ($("kfNoteLbl")) {
          $("kfNoteLbl").textContent = isProxyMode ? "মন্তব্য / লেনদেনের বিবরণ (ছবি না থাকলে আবশ্যিক)" : "মন্তব্য (ঐচ্ছিক)";
        }
        if ($("kfNote")) {
          $("kfNote").placeholder = isProxyMode ? "যেমন: হাতে নগদ নিয়েছেন / বিকাশ নম্বর ও তারিখ" : "যেমন: বিকাশ/নগদ নম্বর, ট্রানজেকশন আইডি";
        }
        if ($("kfFooterWarn")) {
          $("kfFooterWarn").textContent = isProxyMode
            ? "আপনি অন্য সদস্যের পক্ষে আবেদন পাঠাচ্ছেন — সুপার এডমিন যাচাই করে অনুমোদন না দেওয়া পর্যন্ত কিস্তি এন্ট্রি হবে না।"
            : "সুপার এডমিন স্ক্রিনশট দেখে যাচাই করে এন্ট্রি দিলে আপনি এখানে ও ইমেইলে জানতে পারবেন।";
        }
      }

      function rebuildFieldsFor(tid, entry) {
        var keepDate = fd.today;
        var keepType = $("kfType") ? $("kfType").value : "month";
        var keepSp = $("kfSp") ? $("kfSp").value : "";
        fd.paid = (entry && entry.paid) || [];
        if (entry && entry.months) fd.months = entry.months;
        $("kfFieldsBox").innerHTML = kistiFields(fd, { date: keepDate, special: keepType === "special" ? keepSp : "" }, true);
        if ($("kfOk")) $("kfOk").disabled = false;
        wireKisti(fd, true, function () { return targetId; });
      }

      function loadTargetPaid(tid) {
        updateWhoAndLabels();
        if (paidCache[tid]) { rebuildFieldsFor(tid, paidCache[tid]); return; }
        if ($("kfMonth")) { $("kfMonth").innerHTML = '<option value="">⏳ লোড হচ্ছে…</option>'; $("kfMonth").disabled = true; }
        if ($("kfWarn")) $("kfWarn").innerHTML = '<div class="mc-meta">⏳ সদস্যের বকেয়া ও পূর্বের কিস্তি যাচাই হচ্ছে…</div>';
        if ($("kfOk")) $("kfOk").disabled = true;
        run("msgKistiFormData", [tid], function (fd2) {
          if (st.view !== "kform" || tid !== targetId) return;
          paidCache[tid] = {
            paid: (fd2 && fd2.success && fd2.paid) ? fd2.paid : [],
            months: (fd2 && fd2.success && fd2.months) ? fd2.months : null
          };
          rebuildFieldsFor(tid, paidCache[tid]);
        }, function () {
          if (st.view !== "kform" || tid !== targetId) return;
          rebuildFieldsFor(tid, { paid: [], months: null });
        });
      }

      if (canProxy) {
        function fillMemList() {
          var q = ($("kfMemSearch").value || "").trim().toLowerCase();
          var list = allMembers.filter(function (m) {
            return !q || (m.name + " " + m.id + " " + (m.phone || "")).toLowerCase().indexOf(q) !== -1;
          });
          var sel = $("kfMemSel");
          if (!list.length) {
            sel.innerHTML = '<option value="">কোনো সদস্য পাওয়া যায়নি</option>';
            return;
          }
          sel.innerHTML = list.map(function (m) {
            return '<option value="' + esc(m.id) + '">' + esc(m.name) + ' (নং ' + bn(m.id) + (m.phone ? " — " + esc(m.phone) : "") + ')</option>';
          }).join("");
          var found = list.filter(function (m) { return String(m.id) === String(targetId); })[0] || list[0];
          sel.value = found.id;
          if (isProxyMode) {
            targetId = found.id;
            targetName = found.name;
            loadTargetPaid(targetId);
          }
        }
        $("kfMemSearch").oninput = fillMemList;
        $("kfMemSel").onchange = function () {
          var v = this.value;
          var m = allMembers.filter(function (x) { return String(x.id) === String(v); })[0];
          if (!m) return;
          targetId = m.id; targetName = m.name;
          loadTargetPaid(targetId);
        };
        $("kfModeSelf").onclick = function () {
          isProxyMode = false;
          $("kfModeSelf").className = "mc-btn";
          $("kfModeOther").className = "mc-btn gray";
          $("kfOtherWrap").style.display = "none";
          targetId = me().id; targetName = me().name;
          loadTargetPaid(targetId);
        };
        $("kfModeOther").onclick = function () {
          isProxyMode = true;
          $("kfModeSelf").className = "mc-btn gray";
          $("kfModeOther").className = "mc-btn";
          $("kfOtherWrap").style.display = "";
          fillMemList();
          if ($("kfMemSearch")) $("kfMemSearch").focus();
        };
        fillMemList();
      }

      wireKisti(fd, true, function () { return targetId; });
      $("kfPick").onclick = function () { if (window.bmSafeTriggerFileInput) window.bmSafeTriggerFileInput("kfFile", "image/*"); else $("kfFile").click(); };
      $("kfFile").onchange = function () { var f = window.bmGetPickedFile ? window.bmGetPickedFile(this) : (this.files && this.files[0]); pickImage(f, "kfImgName", function (u) { $("kfPrev").innerHTML = '<img src="' + u + '" style="max-width:100%;max-height:220px;border-radius:8px">'; }); };
      $("kfOk").onclick = function () {
        var v = kistiVals();
        if (isProxyMode && (!$("kfMemSel") || !$("kfMemSel").value || !targetId || targetId === me().id)) { say("কোন সদস্যের কিস্তি দেবেন তা নির্বাচন করুন।"); return; }
        if (!isProxyMode && !st.img) { say("টাকা পাঠানোর স্ক্রিনশট দিন।"); return; }
        if (isProxyMode && !st.img && !($("kfNote").value || "").trim()) { say("স্ক্রিনশট দিন অথবা নগদ/লেনদেনের বিবরণ মন্তব্যে লিখুন।"); return; }
        if (!(v.amount > 0)) { say("টাকার পরিমাণ দিন।"); return; }
        if (!v.special) {
          var reqAmt = kAmtFor(fd, v.month, v.date);
          if (!(v.amount >= reqAmt)) { $("kfAmt").value = reqAmt; say("⛔ " + v.month + " মাসের নির্ধারিত মাসিক কিস্তি কমপক্ষে ৳" + bn(reqAmt) + " — এর কম আবেদন করা যাবে না।"); return; }
        }
        v.targetMemberId = isProxyMode ? targetId : "";
        v.note = $("kfNote").value;
        if (st.img) { v.imageB64 = st.img.split(",")[1]; v.imageMime = "image/jpeg"; }
        var b = $("kfOk"); b.disabled = true; b.textContent = "পাঠানো হচ্ছে…";
        run("msgSubmitKisti", [v], function (r) {
          b.disabled = false; b.textContent = "📤 আবেদন পাঠান"; say((r && r.message) || "");
          if (r && r.success) { st.img = null; st.view = "list"; st.tab = "kisti"; sync(); render(); }
        }, function () { b.disabled = false; b.textContent = "📤 আবেদন পাঠান"; say("পাঠানো যায়নি — আবার চেষ্টা করুন।"); });
      };
    });
  }

  /* সদস্য: নিজের হিসাব বিবরণী (সার্ভার সেশন থেকে আইডি নেয়, অন্যের হিসাব দেখা যায় না) */
  function memberStatementView() {
    st.view = "stmt"; $("mcBack").style.display = ""; $("mcTabs").style.display = "none"; $("mcFoot").style.display = "none"; $("mcTitle").textContent = "📄 আমার হিসাব বিবরণী";
    $("mcBody").innerHTML = '<div class="mc-empty">⏳ হিসাব আনা হচ্ছে…</div>';
    run("msgMyStatement", [], function (r) {
      if (st.view !== "stmt") return;
      if (!r || !r.success) { say((r && r.message) || "হিসাব আনা যায়নি।"); st.view = "list"; render(); return; }
      var rows = (r.entries || []).map(function (e, i) {
        return '<tr><td>' + bn(i + 1) + '</td><td>' + bn(esc(e.date)) + '</td><td>' + esc(e.month) + '</td><td>' + esc(e.receipt) + '</td><td style="text-align:right">' + bn(e.amount) + '</td><td style="text-align:right">' + bn(e.fee) + '</td></tr>';
      }).join("") || '<tr><td colspan="6" style="text-align:center;padding:14px">কোনো এন্ট্রি নেই</td></tr>';
      $("mcBody").innerHTML = '<div class="mc-form"><div class="mc-who">' + esc(r.member.name) + ' <span class="mc-meta">(সদস্য নং ' + esc(r.member.id) + ')</span></div>' +
        '<div class="mc-meta" style="margin:6px 0">মোট জমা <b style="color:#6ee7b7">৳' + bn(r.totalAmount) + '</b> • জরিমানা ৳' + bn(r.totalFee) + ' • হালনাগাদ ' + bn(esc(r.asOf)) + '</div>' +
        '<div style="margin:6px 0;font-size:14px">বকেয়া: <b style="color:' + ((r.dues || []).length ? "#fca5a5" : "#6ee7b7") + '">' + ((r.dues || []).length ? esc(r.dues.join(", ")) : "নেই") + '</b></div>' +
        '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px" class="bm-mcst"><thead><tr style="background:#0f766e"><th>#</th><th>তারিখ</th><th>মাস</th><th>রসিদ</th><th>টাকা</th><th>জরিমানা</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '<div class="mc-row" style="justify-content:center"><button class="mc-btn blue" id="stPdf">⬇ PDF ডাউনলোড</button></div>' +
        '<div class="mc-warn">বকেয়া ভর্তির মাস থেকে হিসাব করা। কোনো ভুল মনে হলে কোষাধ্যক্ষকে জানান।</div></div>' +
        '<style>.bm-mcst th,.bm-mcst td{padding:6px;border-bottom:1px solid #1e3a5c}</style>';
      $("stPdf").onclick = function () {
        var b = this; b.disabled = true; b.textContent = "তৈরি হচ্ছে…";
        run("msgMyStatementPDF", [], function (p) {
          b.disabled = false; b.textContent = "⬇ PDF ডাউনলোড";
          if (!p || !p.success) { say((p && p.message) || "PDF হয়নি।"); return; }
          try {
            var bin = atob(p.pdfBlobBase64), n = bin.length, u8 = new Uint8Array(n); for (var i = 0; i < n; i++) u8[i] = bin.charCodeAt(i);
            var url = URL.createObjectURL(new Blob([u8], { type: "application/pdf" })), a = document.createElement("a");
            a.href = url; a.download = p.filename || "Statement.pdf"; document.body.appendChild(a); a.click();
            setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
          } catch (e) { say("PDF ডাউনলোড করা যায়নি।"); }
        }, function () { b.disabled = false; b.textContent = "⬇ PDF ডাউনলোড"; say("সার্ভারে সমস্যা, আবার চেষ্টা করুন।"); });
      };
    }, function () { say("সার্ভারে সমস্যা, আবার চেষ্টা করুন।"); st.view = "list"; render(); });
  }

  /* সুপার এডমিন: সরাসরি ভিউ — স্ক্রিনশট + ফরম পাশাপাশি/উপর-নিচে */
  function approveView(rid) {
    var t = findThread(rid); if (!t) return; var r = t.root, rq = r.req || {};
    st.view = "approve"; $("mcBack").style.display = ""; $("mcTabs").style.display = "none"; $("mcFoot").style.display = "none"; $("mcTitle").textContent = "💰 কিস্তি এন্ট্রি";
    $("mcBody").innerHTML = '<div class="mc-empty">⏳ লোড হচ্ছে…</div>';
    run("msgKistiFormData", [r.senderId], function (fd) {
      if (!fd || !fd.success) { say("ফরম লোড হয়নি"); st.view = "thread"; render(); return; }
      var shotBox = r.hasImage
        ? '<div class="mc-meta" style="margin-bottom:4px">📷 সদস্যের পাঠানো স্ক্রিনশট (বড় করতে ক্লিক)</div><div class="mc-shot" data-mid="' + esc(r.id) + '">' + (st.imgs[r.id] ? '<img src="' + st.imgs[r.id] + '" alt="">' : '<span class="mc-meta">লোড হচ্ছে…</span>') + '</div>'
        : '<div class="mc-meta" style="margin-bottom:4px">💵 পেমেন্ট বিবরণ (স্ক্রিনশট সংযুক্ত নয়)</div><div class="mc-shot" style="min-height:90px;display:flex;align-items:center;justify-content:center;padding:16px"><span class="mc-meta">নগদ / ফর্ম থেকে জমা — স্ক্রিনশট নেই</span></div>';
      var proxyWho = (rq.submittedById && String(rq.submittedById) !== String(r.senderId))
        ? '<div class="mc-meta" style="margin-top:3px;color:#93c5fd">🤝 জমাদানকারী: ' + esc(rq.submittedByName || ("নং " + rq.submittedById)) + ' (নং ' + esc(rq.submittedById) + ')' + (rq.via === "collection_form" ? " — কিস্তি ফর্ম" : "") + '</div>'
        : "";
      $("mcBody").innerHTML = '<div class="mc-split"><div>' + shotBox +
        '<div class="mc-meta" style="margin-top:6px;white-space:pre-wrap">' + esc(r.text) + '</div></div>' +
        '<div><div class="mc-form"><div class="mc-who">' + esc(r.sender) + ' <span class="mc-meta">(সদস্য নং ' + esc(r.senderId) + ')</span>' + proxyWho + '</div>' + kistiFields(fd, { month: rq.month, special: rq.special, amount: rq.amount, fee: rq.fee, date: rq.date }) +
        '<div class="mc-meta" style="margin-top:8px">রশিদ নম্বর স্বয়ংক্রিয়ভাবে হবে।</div><div class="mc-row"><button class="mc-btn" id="apOk" style="flex:2;padding:12px">✅ অনুমোদন ও এন্ট্রি</button><button class="mc-btn red" id="apNo" style="flex:1;padding:12px">❌ বাতিল</button></div><div id="apRej"></div></div></div></div>';
      wireKisti(fd, false); loadImages([r]);
      $("apOk").onclick = function () { doApprove(r, false, fd); };
      $("apNo").onclick = function () {
        $("apRej").innerHTML = '<label style="color:#fecaca">বাতিলের কারণ (সদস্য দেখবেন)</label><input type="text" id="apWhy" maxlength="300" placeholder="যেমন: স্ক্রিনশটে টাকার অঙ্ক অস্পষ্ট"><div class="mc-row"><button class="mc-btn red" id="apNo2">বাতিল নিশ্চিত করুন</button></div>';
        $("apNo2").onclick = function () {
          var w = $("apWhy").value.trim(); if (!w) { say("কারণ লিখুন।"); return; }
          var b = this; b.disabled = true;
          run("msgRejectKisti", [r.id, w], function (x) { say((x && x.message) || ""); if (x && x.success) { st.view = "thread"; sync(); showThread(); } else b.disabled = false; }, function () { b.disabled = false; say("সমস্যা হয়েছে।"); });
        };
      };
    });
  }
  function doApprove(r, force, fd) {
    var v = kistiVals(); if (!(v.amount > 0)) { say("টাকার পরিমাণ দিন।"); return; }
    if (!v.special) {
      var reqAmt = kAmtFor(fd, v.month, v.date);
      if (!(v.amount >= reqAmt)) { $("kfAmt").value = reqAmt; say("⛔ " + v.month + " মাসের নির্ধারিত মাসিক কিস্তি কমপক্ষে ৳" + bn(reqAmt) + " — এর কম এন্ট্রি দেওয়া যাবে না।"); return; }
    }
    v.force = !!force;
    var b = $("apOk"); b.disabled = true; b.textContent = "এন্ট্রি হচ্ছে…";
    run("msgApproveKisti", [r.id, v], function (x) {
      if (x && x.already && confirm(x.message)) { b.disabled = false; return doApprove(r, true, fd); }
      b.disabled = false; b.textContent = "✅ অনুমোদন ও এন্ট্রি";
      if (!x || !x.success) { say((x && x.message) || "এন্ট্রি হয়নি"); return; }
      say(x.message);
      try { google.script.run.withSuccessHandler(function () {}).withFailureHandler(function () {}).sendSingleKistiReceipt(x.receipt); } catch (e) {}   /* ইমেইল রশিদ — পিছনে চলে */
      try { if (typeof fetchDashboardData === "function") fetchDashboardData(true); } catch (e) {}
      var wa = x.waUrl ? '<a class="mc-btn blue" style="display:block;text-align:center;text-decoration:none;margin-top:8px" target="_blank" rel="noopener" href="' + esc(x.waUrl) + '">📲 হোয়াটসঅ্যাপে জানান</a>' : '<div class="mc-warn">সদস্যের ফোন নম্বর পাওয়া যায়নি — হোয়াটসঅ্যাপ লিংক তৈরি হয়নি।</div>';
      $("mcBody").innerHTML = '<div class="mc-form" style="text-align:center"><div style="font-size:42px">✅</div><div class="mc-who">কিস্তি এন্ট্রি সম্পন্ন</div><div class="mc-meta">রশিদ নং ' + esc(x.receipt) + '</div><div class="mc-meta">✔ ওয়েবসাইটে সদস্যকে জবাব গেছে &nbsp; ✔ ইমেইল রশিদ পাঠানো হচ্ছে</div>' + wa +
        '<div class="mc-row" style="justify-content:center"><button class="mc-btn gray" id="apBack">বার্তায় ফিরুন</button></div></div>';
      $("apBack").onclick = function () { st.view = "list"; st.tab = "kisti"; sync(); render(); };
      sync(null, true);
    }, function () { b.disabled = false; b.textContent = "✅ অনুমোদন ও এন্ট্রি"; say("সার্ভারে সমস্যা। কিস্তি শিটে এন্ট্রি হয়েছে কি না দেখে নিন, তারপর আবার চেষ্টা করুন।"); });
  }

  /* ── ভোট ── */
  function showPolls() {
    var d = st.data, body = $("mcBody"), h = "", staff = d.me.staff;
    $("mcFoot").style.display = "none";
    if (staff) h += '<div class="mc-row" style="margin:0 0 10px"><button class="mc-btn blue" id="plNew" style="flex:2;padding:12px">➕ নতুন ভোট</button><button class="mc-btn gray" id="plArch" style="flex:1;padding:12px">📚 আর্কাইভ</button></div>';
    if (!d.polls.length) h += '<div class="mc-empty">এখন কোনো ভোট নেই।</div>';
    h += d.polls.map(pollHtml).join("");
    body.innerHTML = h; wirePolls();
    if ($("plNew")) $("plNew").onclick = pollForm;
    if ($("plArch")) $("plArch").onclick = pollArchive;
  }
  function pollHtml(p) {
    var canVote = !p.closed && d0().me.isMember && (!p.voted || p.change), mx = 1;
    if (p.counts) p.counts.forEach(function (c) { if (c > mx) mx = c; });
    var tot = p.total || 0;
    var opts = p.opts.map(function (o, i) {
      var mine = p.mine.indexOf(i) !== -1, c = p.counts ? p.counts[i] : null, pct = (p.counts && tot) ? Math.round(c * 100 / tot) : 0;
      var inp = canVote ? '<input type="' + (p.multi ? "checkbox" : "radio") + '" name="po_' + esc(p.id) + '" value="' + i + '"' + (mine ? " checked" : "") + '>' : "";
      return '<label class="po' + (mine ? " mine" : "") + '">' + (p.counts ? '<span class="bar" style="width:' + pct + '%"></span>' : "") + inp + esc(o) + (mine ? " ✔" : "") + (p.counts ? '<span class="n">' + bn(c) + ' (' + bn(pct) + '%)</span>' : "") + '</label>' +
        (p.voters && p.voters[i] && p.voters[i].length ? '<div class="pmeta" style="margin:-2px 0 4px 6px">' + esc(p.voters[i].join("، ")) + '</div>' : "");
    }).join("");
    var meta = [];
    meta.push(p.closed ? "🔒 বন্ধ" : "🟢 চলছে");
    if (p.ends && !p.closed) meta.push("শেষ: " + when(p.ends));
    meta.push(p.anon ? "গোপন ভোট" : "নামসহ ভোট (শুধু দায়িত্বপ্রাপ্তরা দেখেন)");
    meta.push(p.multi ? "একাধিক বাছাই (সর্বোচ্চ " + bn(p.max) + ")" : "একটি বাছাই");
    meta.push("অংশগ্রহণ: " + bn(tot) + "/" + bn(p.eligible));
    if (p.proxyN) meta.push("📞 ফোনে নেওয়া: " + bn(p.proxyN));
    if (p.mineProxy) meta.push("📞 আপনার ভোট সুপার এডমিন ফোনে নিয়েছেন");
    if (!p.results && !p.closed) meta.push(p.show === "after" ? "ফলাফল ভোট শেষে" : "ভোট দিলে ফলাফল দেখা যাবে");
    var btns = "";
    if (canVote) btns += '<button class="mc-btn" data-vote="' + esc(p.id) + '">' + (p.voted ? "ভোট পরিবর্তন করুন" : "🗳 ভোট দিন") + '</button>';
    if (d0().me.isSuper && !p.closed) btns += ' <button class="mc-btn" data-pproxy="' + esc(p.id) + '">📞 সদস্যের পক্ষে ভোট</button>';
    if (d0().me.staff) { if (!p.closed) btns += ' <button class="mc-btn gray" data-pclose="' + esc(p.id) + '">⏹ বন্ধ করুন</button>'; btns += ' <button class="mc-btn red" data-pdel="' + esc(p.id) + '">🗑</button>'; btns += ' <button class="mc-btn blue" data-prep="' + esc(p.id) + '">📄 PDF রিপোর্ট</button>'; }
    return '<div class="pl" data-pid="' + esc(p.id) + '"><h4>' + esc(p.q) + '</h4>' + (p.desc ? '<div class="d">' + esc(p.desc) + '</div>' : "") + opts + '<div class="pmeta">' + meta.join(" • ") + '</div>' + (btns ? '<div class="mc-row">' + btns + '</div>' : "") + '</div>';
  }
  function d0() { return st.data; }
  function wirePolls() {
    var body = $("mcBody");
    [].forEach.call(body.querySelectorAll("[data-vote]"), function (b) { b.onclick = function () {
      var id = b.getAttribute("data-vote"), ch = [].map.call(body.querySelectorAll('input[name="po_' + id + '"]:checked'), function (i) { return Number(i.value); });
      if (!ch.length) { say("একটি অপশন বাছুন।"); return; }
      b.disabled = true; b.textContent = "পাঠানো হচ্ছে…";
      run("msgPollVote", [id, ch], function (r) {
        say((r && r.message) || "");
        if (r && r.success) { var a = st.data.polls; for (var i = 0; i < a.length; i++) if (a[i].id === id) a[i] = r.poll; if (st.data.pollPending > 0) st.data.pollPending--; showPolls(); sync(null, true); }
        else { b.disabled = false; b.textContent = "🗳 ভোট দিন"; }
      }, function () { b.disabled = false; b.textContent = "🗳 ভোট দিন"; say("ভোট যায়নি — আবার চেষ্টা করুন।"); });
    }; });
    [].forEach.call(body.querySelectorAll("[data-pproxy]"), function (b) { b.onclick = function () { proxyList(b.getAttribute("data-pproxy")); }; });
    [].forEach.call(body.querySelectorAll("[data-pclose]"), function (b) { b.onclick = function () { if (!confirm("ভোট বন্ধ করবেন? ফলাফল সবাই দেখতে পাবেন।")) return; run("msgPollClose", [b.getAttribute("data-pclose")], function (r) { say((r && r.message) || ""); sync(); }); }; });
    [].forEach.call(body.querySelectorAll("[data-prep]"), function (b) { b.onclick = function () { dlReport(b, b.getAttribute("data-prep")); }; });
    [].forEach.call(body.querySelectorAll("[data-pdel]"), function (b) { b.onclick = function () { if (!confirm("ভোটটি মুছে ফেলবেন?")) return; run("msgPollDelete", [b.getAttribute("data-pdel")], function (r) { say((r && r.message) || ""); sync(); }); }; });
  }
  /* ── সুপার এডমিন: ফোনে মত শুনে সদস্যের পক্ষে ভোট + WhatsApp বার্তা ── */
  var BN_L = ["ক", "খ", "গ", "ঘ", "ঙ", "চ", "ছ", "জ", "ঝ", "ঞ"];
  function waPhone(p) { var d = String(p || "").replace(/\D/g, ""); if (d.length === 11 && d.indexOf("01") === 0) d = "88" + d; else if (d.length === 10 && d.indexOf("1") === 0) d = "880" + d; return d; }
  function waLink(phone, text) { return "https://wa.me/" + waPhone(phone) + "?text=" + encodeURIComponent(text); }
  function pIntro(r) { return "📋 *ভোটের প্রশ্ন:* " + r.q + (r.desc ? "\n📝 *বিবরণ:* " + r.desc : "") + (r.ends ? "\n⏰ *ভোটের শেষ সময়:* " + when(r.ends) : ""); }
  function pOpts(r) { return r.opts.map(function (o, i) { return "অপশন " + BN_L[i] + ": " + o; }).join("\n"); }
  function pChosen(r, ch) { return ch.map(function (i) { return "• অপশন " + BN_L[i] + ": " + r.opts[i]; }).join("\n"); }
  function msgInvite(r, m) {
    return "আসসালামু আলাইকুম, " + m.name + " (সদস্য নং " + m.id + ")।\nবন্ধুমহল সমিতি ২০১৩-এর একটি গুরুত্বপূর্ণ ভোটে আপনার মতামত প্রয়োজন — আপনি এখনো ভোট দেননি।\n\n" + pIntro(r) + "\n\n*অপশনসমূহ:*\n" + pOpts(r) +
      "\n\n👉 *আপনি ওয়েবসাইটে ঢুকে ভোটে অংশগ্রহণ করুন*" + (r.site ? ":\n" + r.site : "।") +
      "\n\nঅন্যথায়, আপনি কোন অপশন বেছে নিতে চান তা এই নম্বরে আমাদের জানান — আপনার জানানো মত অনুযায়ী সুপার এডমিন আপনার পক্ষে ভোট দিয়ে দেবেন।\n\nআপনার মূল্যবান মতামতের অপেক্ষায় রইলাম। ধন্যবাদ — বন্ধুমহল সমিতি ২০১৩";
  }
  function msgSingle(r, m, ch, proxy) {
    return "আসসালামু আলাইকুম, " + m.name + " (সদস্য নং " + m.id + ")।\nবন্ধুমহল সমিতি ২০১৩-এর ভোট সম্পর্কে আপনার সিদ্ধান্ত জানানো হচ্ছে।\n\n" + pIntro(r) + "\n\n*অপশনসমূহ:*\n" + pOpts(r) + "\n\n✅ *আপনি নির্বাচন করেছেন:*\n" + pChosen(r, ch) +
      (proxy ? "\n\n(ফোনে আপনার মত শুনে সমিতির পক্ষ থেকে আপনার ভোট দেওয়া হয়েছে।)" : "") +
      "\n\n🙏 *ধন্যবাদ, " + m.name + "।* আপনি অপশন বেছে নিয়ে সমিতি পরিচালনার একটি গুরুত্বপূর্ণ সিদ্ধান্তে অংশ নিয়েছেন — আপনার এই অংশগ্রহণের জন্য আন্তরিক ধন্যবাদ। আপনাদের মতামতেই আমাদের সমিতি এগিয়ে চলে।\n\nকোনো ভুল থাকলে জানাবেন। আল্লাহ হাফেজ।\n— বন্ধুমহল সমিতি ২০১৩";
  }
  /* একাধিক সদস্য: অপশন ধরে ধরে — কোন সদস্যরা কোন অপশন বেছেছেন */
  function msgGroup(r, ms) {
    var t = "আসসালামু আলাইকুম।\nবন্ধুমহল সমিতি ২০১৩ — ভোটের সিদ্ধান্ত\n\n" + pIntro(r) + "\n\n*অপশনসমূহ:*\n" + pOpts(r) + "\n";
    r.opts.forEach(function (o, i) {
      var who = ms.filter(function (m) { return m.choices.indexOf(i) !== -1; });
      if (!who.length) return;
      t += "\n✅ *অপশন " + BN_L[i] + ": " + o + "* — " + bn(who.length) + " জন\n" + who.map(function (m, k) { return bn(k + 1) + ". " + m.name + " (সদস্য নং " + m.id + ")"; }).join("\n") + "\n";
    });
    return t + "\n🙏 *সকল সদস্যকে ধন্যবাদ।* আপনারা অপশন বেছে নিয়ে সমিতি পরিচালনার একটি গুরুত্বপূর্ণ সিদ্ধান্তে অংশ নিয়েছেন — আপনাদের এই অংশগ্রহণের জন্য আন্তরিক ধন্যবাদ। আপনাদের মতামতেই আমাদের সমিতি এগিয়ে চলে।\n\n— বন্ধুমহল সমিতি ২০১৩";
  }
  function proxyHead() { st.view = "pprox"; $("mcBack").style.display = ""; $("mcTabs").style.display = "none"; $("mcFoot").style.display = "none"; $("mcTitle").textContent = "📞 সদস্যের পক্ষে ভোট"; }
  function proxyList(pid, tab) {
    proxyHead(); $("mcBody").innerHTML = '<div class="mc-empty">⏳ লোড হচ্ছে…</div>';
    run("msgPollProxyList", [pid], function (r) {
      if (!r || !r.success) { say((r && r.message) || "লোড হয়নি"); st.view = "list"; render(); return; }
      proxyRender(pid, r, tab || "non");
    }, function () { say("লোড হয়নি"); st.view = "list"; render(); });
  }
  function proxyRender(pid, r, tab) {
    var isV = tab === "voted";
    $("mcBody").innerHTML = '<div class="pl"><h4>' + esc(r.q) + '</h4><div class="pmeta">ভোট দেননি: ' + bn(r.list.length) + ' জন • ভোট দিয়েছেন: ' + bn(r.voters.length) + ' জন</div></div>' +
      '<div class="mc-row" style="margin-bottom:8px"><button class="mc-btn' + (isV ? " gray" : "") + '" id="ppT1">⏳ ভোট দেননি</button><button class="mc-btn' + (isV ? "" : " gray") + '" id="ppT2">✅ ভোট দিয়েছেন</button></div>' +
      '<input type="text" id="ppSearch" placeholder="নাম / সদস্য নং / মোবাইল দিয়ে খুঁজুন" style="width:100%;margin-bottom:8px;box-sizing:border-box">' +
      (isV ? '<div class="mc-row" style="margin-bottom:8px"><button class="mc-btn gray" id="ppAll">☑ সব বাছুন/ছাড়ুন</button><button class="mc-btn" id="ppComb" style="flex:2">📤 বাছাইকৃতদের একসাথে বার্তা</button></div><div id="ppPrev"></div>' : "") +
      '<div id="ppList"></div>';
    $("ppT1").onclick = function () { proxyRender(pid, r, "non"); };
    $("ppT2").onclick = function () { proxyRender(pid, r, "voted"); };
    var checked = {};
    function who(m) { return '<b>' + esc(m.name) + '</b> <span class="mc-meta">(সদস্য নং ' + esc(m.id) + ')</span>'; }
    function draw() {
      var q = String($("ppSearch").value || "").toLowerCase(), src = isV ? r.voters : r.list;
      var a = src.filter(function (m) { return (m.name + " " + m.id + " " + m.phone).toLowerCase().indexOf(q) !== -1; });
      $("ppList").innerHTML = a.map(function (m) {
        if (!isV) return '<div class="pl" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><div>' + who(m) + (m.phone ? '<div class="pmeta">📞 ' + esc(bmFixPhone(m.phone)) + '</div>' : "") + '</div><div class="mc-row"><button class="mc-btn blue" data-wi="' + esc(m.id) + '">📤 WhatsApp</button><button class="mc-btn" data-pm="' + esc(m.id) + '">🗳 ভোট দিন</button></div></div>';
        return '<div class="pl" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><label style="display:flex;gap:8px;align-items:flex-start;margin:0"><input type="checkbox" data-ck="' + esc(m.id) + '"' + (checked[m.id] ? " checked" : "") + '><span>' + who(m) + (m.proxy ? " 📞" : "") +
          '<div class="pmeta">নির্বাচন: ' + m.choices.map(function (i) { return "অপশন " + BN_L[i]; }).join("، ") + '</div></span></label><button class="mc-btn blue" data-ws="' + esc(m.id) + '">📤 WhatsApp</button></div>';
      }).join("") || '<div class="mc-empty">কেউ নেই।</div>';
      var L = $("ppList");
      [].forEach.call(L.querySelectorAll("[data-pm]"), function (b) { b.onclick = function () { var m = r.list.filter(function (x) { return x.id === b.getAttribute("data-pm"); })[0]; if (m) proxyForm(pid, r, m); }; });
      [].forEach.call(L.querySelectorAll("[data-wi]"), function (b) { b.onclick = function () { var m = r.list.filter(function (x) { return x.id === b.getAttribute("data-wi"); })[0]; if (m) window.open(waLink(m.phone, msgInvite(r, m)), "_blank"); }; });
      [].forEach.call(L.querySelectorAll("[data-ws]"), function (b) { b.onclick = function () { var m = r.voters.filter(function (x) { return x.id === b.getAttribute("data-ws"); })[0]; if (m) window.open(waLink(m.phone, msgSingle(r, m, m.choices, m.proxy)), "_blank"); }; });
      [].forEach.call(L.querySelectorAll("[data-ck]"), function (c) { c.onchange = function () { checked[c.getAttribute("data-ck")] = c.checked; }; });
    }
    $("ppSearch").oninput = draw; draw();
    if (isV) {
      $("ppAll").onclick = function () { var all = r.voters.every(function (m) { return checked[m.id]; }); r.voters.forEach(function (m) { checked[m.id] = !all; }); draw(); };
      $("ppComb").onclick = function () {
        var ms = r.voters.filter(function (m) { return checked[m.id]; });
        if (!ms.length) { say("আগে সদস্যদের টিক দিন।"); return; }
        var txt = msgGroup(r, ms);
        $("ppPrev").innerHTML = '<div class="mc-form" style="margin-bottom:8px"><label>বার্তা (চাইলে বদলাতে পারেন) — ' + bn(ms.length) + ' জন</label><textarea id="ppTxt" rows="10" style="width:100%;box-sizing:border-box">' + esc(txt) + '</textarea>' +
          '<div class="mc-row" style="margin-top:6px"><button class="mc-btn" id="ppSend" style="flex:2">📤 WhatsApp-এ পাঠান (গ্রুপ/চ্যাট বাছুন)</button><button class="mc-btn gray" id="ppCopy" style="flex:1">📋 কপি</button></div></div>';
        $("ppSend").onclick = function () { window.open("https://wa.me/?text=" + encodeURIComponent($("ppTxt").value), "_blank"); };
        $("ppCopy").onclick = function () { var t = $("ppTxt"); t.select(); try { document.execCommand("copy"); say("কপি হয়েছে।"); } catch (e) { say("কপি হয়নি — নিজে সিলেক্ট করে কপি করুন।"); } };
        $("ppTxt").scrollIntoView({ behavior: "smooth", block: "center" });
      };
    }
  }
  function proxyForm(pid, r, m) {
    proxyHead();
    var opts = r.opts.map(function (o, i) { return '<label class="po"><input type="' + (r.multi ? "checkbox" : "radio") + '" name="ppo" value="' + i + '"> অপশন ' + BN_L[i] + ': ' + esc(o) + '</label>'; }).join("");
    $("mcBody").innerHTML = '<div class="mc-form"><div class="mc-who">' + esc(m.name) + ' <span class="mc-meta">(সদস্য নং ' + esc(m.id) + ')</span></div>' +
      '<div class="pmeta" style="margin:4px 0 8px">' + esc(r.q) + (r.multi ? " — সর্বোচ্চ " + bn(r.max) + "টি বাছা যাবে" : "") + '</div>' + opts +
      '<label>মন্তব্য (ঐচ্ছিক — যেমন: ফোনে কথা হয়েছে রাত ৮টায়)</label><input type="text" id="ppNote" maxlength="100">' +
      '<div class="mc-row" style="margin-top:10px"><button class="mc-btn" id="ppOk" style="flex:2">✅ ভোট নিশ্চিত করুন</button><button class="mc-btn gray" id="ppBack" style="flex:1">← তালিকা</button></div></div>';
    $("ppBack").onclick = function () { proxyList(pid, "non"); };
    $("ppOk").onclick = function () {
      var ch = [].map.call(document.querySelectorAll('input[name="ppo"]:checked'), function (i) { return Number(i.value); });
      if (!ch.length) { say("একটি অপশন বাছুন।"); return; }
      if (r.multi && ch.length > r.max) { say("সর্বোচ্চ " + bn(r.max) + "টি বাছা যাবে।"); return; }
      if (!confirm(m.name + "-এর পক্ষে এই ভোট দেবেন?\n\n" + ch.map(function (i) { return "• অপশন " + BN_L[i] + ": " + r.opts[i]; }).join("\n") + "\n\nতিনি ফোনে নিজে এই মত জানিয়েছেন তো?")) return;
      var b = $("ppOk"); b.disabled = true; b.textContent = "পাঠানো হচ্ছে…";
      run("msgPollProxyVote", [pid, m.id, ch, $("ppNote").value], function (x) {
        say((x && x.message) || "");
        if (x && x.success) { var a = st.data.polls; for (var i = 0; i < a.length; i++) if (a[i].id === pid) a[i] = x.poll; sync(null, true); proxyDone(pid, r, m, ch); }
        else { b.disabled = false; b.textContent = "✅ ভোট নিশ্চিত করুন"; }
      }, function () { b.disabled = false; b.textContent = "✅ ভোট নিশ্চিত করুন"; say("ভোট যায়নি — আবার চেষ্টা করুন।"); });
    };
  }
  /* ভোট নেওয়ার পর: ওই সদস্যকে সিদ্ধান্ত জানানোর WhatsApp বার্তা */
  function proxyDone(pid, r, m, ch) {
    proxyHead();
    $("mcBody").innerHTML = '<div class="mc-form"><div class="mc-who">✅ ' + esc(m.name) + '-এর পক্ষে ভোট গৃহীত হয়েছে</div><div class="pmeta" style="margin:6px 0">' + esc(pChosen(r, ch)).replace(/\n/g, "<br>") + '</div>' +
      '<div class="mc-row" style="margin-top:8px"><button class="mc-btn" id="ppWa" style="flex:2">📤 সদস্যকে WhatsApp-এ জানান</button><button class="mc-btn gray" id="ppNext" style="flex:1">পরের সদস্য →</button></div>' +
      '<div class="mc-row" style="margin-top:8px"><button class="mc-btn blue" id="ppVd">✅ ভোটদাতাদের তালিকা / একসাথে বার্তা</button></div></div>';
    $("ppWa").onclick = function () { window.open(waLink(m.phone, msgSingle(r, m, ch, true)), "_blank"); };
    $("ppNext").onclick = function () { proxyList(pid, "non"); };
    $("ppVd").onclick = function () { proxyList(pid, "voted"); };
  }
  function dlReport(b, id) {
    b.disabled = true; var t0 = b.textContent; b.textContent = "তৈরি হচ্ছে…";
    run("msgPollReport", [id], function (r) {
      b.disabled = false; b.textContent = t0;
      if (!r || !r.success) { say((r && r.message) || "রিপোর্ট তৈরি হয়নি"); return; }
      var bin = atob(r.pdfBlobBase64), arr = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      var url = window.URL.createObjectURL(new Blob([arr], { type: "application/pdf" })), a = document.createElement("a"); a.href = url; a.download = r.filename; document.body.appendChild(a); a.click(); a.parentNode.removeChild(a);
      say(r.saved ? "সংরক্ষিত রিপোর্ট ডাউনলোড হচ্ছে।" : "রিপোর্ট ডাউনলোড হচ্ছে।");
    }, function () { b.disabled = false; b.textContent = t0; say("রিপোর্ট তৈরি হয়নি — আবার চেষ্টা করুন।"); });
  }
  /* ভোট আর্কাইভ: বন্ধ, মেয়াদোত্তীর্ণ ও সরানো সব ভোট — রিপোর্ট সবসময় পাওয়া যায় */
  function pollArchive() {
    st.view = "parch"; $("mcBack").style.display = ""; $("mcTabs").style.display = "none"; $("mcFoot").style.display = "none"; $("mcTitle").textContent = "📚 ভোট আর্কাইভ";
    $("mcBody").innerHTML = '<div class="mc-empty">⏳ লোড হচ্ছে…</div>';
    run("msgPollArchive", [], function (r) {
      if (!r || !r.success) { say((r && r.message) || "লোড হয়নি"); st.view = "list"; render(); return; }
      var h = '<div class="mc-meta" style="margin-bottom:8px">বন্ধ বা মেয়াদ শেষ হওয়া এবং তালিকা থেকে সরানো সব ভোটের রিপোর্ট এখানে পাওয়া যাবে।</div>';
      if (!r.list.length) h += '<div class="mc-empty">কোনো ভোট নেই।</div>';
      h += r.list.map(function (p) {
        return '<div class="pl"><h4>' + esc(p.q) + '</h4><div class="pmeta">তৈরি: ' + when(p.t) + ' • ' + esc(p.byName) + ' • ভোট দিয়েছেন ' + bn(p.total) + '/' + bn(r.eligible) + '</div>' +
          '<div class="r1" style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">' + (p.closed ? '<span class="mc-tag t-done">🔒 বন্ধ/মেয়াদ শেষ</span>' : '<span class="mc-tag t-wait">🟢 চলছে</span>') + (p.deleted ? '<span class="mc-tag t-rej">সরানো</span>' : "") + (p.saved ? '<span class="mc-tag t-staff">📁 সংরক্ষিত কপি</span>' : "") + '</div>' +
          '<div class="mc-row"><button class="mc-btn blue" data-arep="' + esc(p.id) + '">📄 PDF রিপোর্ট</button></div></div>';
      }).join("");
      $("mcBody").innerHTML = h;
      [].forEach.call($("mcBody").querySelectorAll("[data-arep]"), function (b) { b.onclick = function () { dlReport(b, b.getAttribute("data-arep")); }; });
    }, function () { say("লোড হয়নি"); st.view = "list"; render(); });
  }
  function pollForm() {
    st.view = "pform"; $("mcBack").style.display = ""; $("mcTabs").style.display = "none"; $("mcFoot").style.display = "none"; $("mcTitle").textContent = "🗳 নতুন ভোট";
    $("mcBody").innerHTML = '<div class="mc-form"><label>প্রশ্ন *</label><input type="text" id="pfQ" maxlength="250" placeholder="যেমন: এবারের সভা কোন দিন হবে?"><label>বিবরণ (ঐচ্ছিক)</label><textarea id="pfD" maxlength="600"></textarea>' +
      '<label>অপশন (২–১০টি)</label><div id="pfOpts"></div><button type="button" class="mc-btn gray" id="pfAdd" style="margin-top:6px">➕ অপশন যোগ</button>' +
      '<label>শেষ সময় (ঐচ্ছিক)</label><input type="datetime-local" id="pfEnd">' +
      '<div class="chk"><input type="checkbox" id="pfMulti"> একাধিক অপশন বাছাই করা যাবে <input type="number" id="pfMax" min="2" value="2" style="width:70px;margin-left:6px" title="সর্বোচ্চ কয়টি"></div>' +
      '<div class="chk"><input type="checkbox" id="pfAnon" checked> গোপন ভোট (কে কী দিল কেউ দেখবে না)</div>' +
      '<div class="chk"><input type="checkbox" id="pfChg" checked> ভোট বদলানো যাবে</div>' +
      '<div class="chk"><input type="checkbox" id="pfAfter"> ভোট শেষ না হওয়া পর্যন্ত ফলাফল লুকানো থাকবে</div>' +
      '<div class="mc-row"><button class="mc-btn" id="pfOk" style="flex:1;padding:12px">✅ ভোট চালু করুন</button></div><div class="mc-warn">দ্রষ্টব্য: ভোটের শিট যার কাছে আছে (শিটের মালিক), প্রযুক্তিগতভাবে তিনি কাঁচা তথ্য দেখতে পারেন।</div></div>';
    function addOpt(v) { var i = document.createElement("input"); i.type = "text"; i.maxLength = 120; i.className = "pfo"; i.placeholder = "অপশন " + bn(document.querySelectorAll(".pfo").length + 1); i.value = v || ""; $("pfOpts").appendChild(i); }
    addOpt(); addOpt();
    $("pfAdd").onclick = function () { if (document.querySelectorAll(".pfo").length < 10) addOpt(); else say("সর্বোচ্চ ১০টি অপশন।"); };
    $("pfOk").onclick = function () {
      var opts = [].map.call(document.querySelectorAll(".pfo"), function (i) { return i.value.trim(); }).filter(Boolean);
      var end = $("pfEnd").value ? new Date($("pfEnd").value).getTime() : 0;
      var p = { q: $("pfQ").value, desc: $("pfD").value, opts: opts, multi: $("pfMulti").checked, max: Number($("pfMax").value) || 2, anon: $("pfAnon").checked, change: $("pfChg").checked, endsAt: end, show: $("pfAfter").checked ? "after" : "live" };
      if (!p.q.trim()) { say("প্রশ্ন লিখুন।"); return; } if (opts.length < 2) { say("কমপক্ষে ২টি অপশন দিন।"); return; }
      var b = $("pfOk"); b.disabled = true;
      run("msgPollCreate", [p], function (r) { say((r && r.message) || ""); b.disabled = false; if (r && r.success) { st.view = "list"; st.tab = "poll"; sync(); render(); } }, function () { b.disabled = false; say("তৈরি হয়নি — আবার চেষ্টা করুন।"); });
    };
  }

  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && $("bmMcModal") && !$("bmMcZoom")) close(); });

  window.bmOpenMessageCenter = open;
  function boot() {
    if (!window.bmRegisterMoreItem) { setTimeout(boot, 300); return; }
    register(); syncFab();
    setTimeout(ping, 1500);
    setInterval(function () { if (!document.hidden && !$("bmMcModal")) ping(); }, 180000);
    setInterval(function () { syncFab(); if (!auth() && $("bmMcModal")) close(); if (!auth()) { st.data = null; st.imgs = {}; } }, 4000);
  }
  boot();
})();
