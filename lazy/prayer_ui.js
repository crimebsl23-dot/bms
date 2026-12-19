/* Lazy module: prayer_ui.js (auto-generated for Bandhumahal Samiti 2013) */

if (window._bmInjectCss) window._bmInjectCss("bm-css-prayer-ui", "\n  /* ══ FLOATING STOP / ARM BARS (আযান ও সাহারী অ্যালার্ম) ════════════ */\n  #bmAzanStopFloat {\n    position:fixed; top:16px; left:50%; transform:translateX(-50%); z-index:10060;\n    display:none; align-items:center; gap:10px;\n    background:linear-gradient(135deg,#b45309,#f59e0b);\n    color:#1c0a00; font-weight:800; font-size:14px;\n    border-radius:14px; padding:12px 20px; border:none;\n    box-shadow:0 8px 28px rgba(0,0,0,.55), 0 0 0 2px rgba(245,158,11,.45);\n    cursor:pointer; font-family:'Hind Siliguri',sans-serif;\n    animation:bmPfadeIn .25s ease;\n  }\n  #bmAzanStopFloat:hover { filter:brightness(1.08); }\n\n  #bmPrayerModal {\n    position:fixed; inset:0; z-index:9999;\n    background:rgba(3,8,18,.82); backdrop-filter:blur(10px);\n    display:flex; align-items:center; justify-content:center; padding:6px;\n    font-family:'Hind Siliguri',sans-serif;\n    animation:bmPfadeIn .2s ease;\n  }\n  @keyframes bmPfadeIn{ from{opacity:0} to{opacity:1} }\n\n  #bmPrayerModal .bm-num-ui,\n  #bmIftarQuranScreen .bm-num-ui {\n    font-family:'Roboto','Segoe UI',system-ui,-apple-system,sans-serif;\n    font-variant-numeric:tabular-nums;\n  }\n\n  #bmPrayerModal .bm-p-box {\n    width:min(100%, 760px); max-height:94vh; overflow-y:auto;\n    background:#07101e; color:#e2e8f0;\n    border:1px solid rgba(56,189,248,.16); border-radius:20px;\n    box-shadow:0 24px 70px rgba(0,0,0,.78);\n    display:flex; flex-direction:column;\n    animation:bmPslide .22s cubic-bezier(.16,1,.3,1);\n    scrollbar-width:thin; scrollbar-color:#1e3a5c transparent;\n  }\n  #bmPrayerModal .bm-p-box::-webkit-scrollbar{ width:4px; }\n  #bmPrayerModal .bm-p-box::-webkit-scrollbar-thumb{ background:#1e3a5c; border-radius:3px; }\n  @keyframes bmPslide{ from{transform:translateY(14px);opacity:0} to{transform:none;opacity:1} }\n\n  /* ── Sleek Single-Row Header ── */\n  #bmPrayerModal .bm-p-head {\n    position:relative; overflow:hidden; flex-shrink:0;\n    padding:11px 14px;\n    background:linear-gradient(135deg,#042422 0%,#064e3b 62%,#0a3d3a 100%);\n    border-bottom:1px solid rgba(52,211,153,.18);\n  }\n  #bmPrayerModal .bm-p-head-row {\n    display:flex; align-items:center; justify-content:space-between; gap:10px;\n  }\n  #bmPrayerModal .bm-p-head-l { display:flex; align-items:center; gap:10px; min-width:0; flex:1; }\n  #bmPrayerModal .bm-p-head-icon {\n    width:36px; height:36px; border-radius:10px; flex-shrink:0;\n    background:rgba(255,255,255,.12); border:1px solid rgba(255,255,255,.16);\n    display:grid; place-items:center; font-size:16px; color:#a7f3d0;\n  }\n  #bmPrayerModal .bm-p-head-text { min-width:0; flex:1; }\n  #bmPrayerModal .bm-p-head-text h3 {\n    margin:0; font-size:15.5px; font-weight:800; color:#f0fdf4; line-height:1.2;\n    white-space:nowrap; overflow:hidden; text-overflow:ellipsis;\n  }\n  #bmPrayerModal .bm-p-head-meta {\n    font-size:11px; color:#a7f3d0; margin-top:2px;\n    white-space:nowrap; overflow:hidden; text-overflow:ellipsis;\n  }\n  #bmPrayerModal .bm-p-head-r { display:flex; align-items:center; gap:7px; flex-shrink:0; }\n  #bmPrayerModal .bm-p-clock {\n    font-size:12.5px; font-weight:700; color:#ecfdf5;\n    background:rgba(0,0,0,.25); padding:5px 9px; border-radius:8px;\n    border:1px solid rgba(255,255,255,.12);\n  }\n  #bmPrayerModal .bm-p-close {\n    width:36px; height:36px; border-radius:10px;\n    background:rgba(255,255,255,.12); border:1px solid rgba(255,255,255,.16);\n    color:#ecfdf5; font-size:16px; cursor:pointer;\n    display:grid; place-items:center; transition:background .15s;\n  }\n  #bmPrayerModal .bm-p-close:hover { background:rgba(239,68,68,.55); }\n\n  /* ── Single-Row 4-Column Segmented Tabs (Always 4 Cols) ── */\n  #bmPrayerModal .bm-p-tabs {\n    display:grid; grid-template-columns:repeat(4,1fr); gap:4px;\n    padding:4px; margin:10px 12px 0;\n    background:#0c1729; border:1px solid #182b46; border-radius:12px;\n  }\n  #bmPrayerModal .bm-p-tab {\n    min-height:42px; padding:5px 4px; border-radius:9px;\n    border:1px solid transparent; background:transparent; color:#94a3b8;\n    font:700 11.5px 'Hind Siliguri',sans-serif; cursor:pointer;\n    display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2px;\n    white-space:nowrap; transition:all .16s ease;\n  }\n  #bmPrayerModal .bm-p-tab i { font-size:13px; }\n  #bmPrayerModal .bm-p-tab:hover { color:#e2e8f0; }\n  #bmPrayerModal .bm-p-tab.on {\n    background:#065f46; border-color:rgba(16,185,129,.5); color:#ecfdf5;\n    box-shadow:0 2px 10px rgba(16,185,129,.22);\n  }\n\n  #bmPrayerModal .bm-p-body { padding:10px 12px 14px; flex:1; }\n\n  /* ── Compact Location & Method Bar ── */\n  #bmPrayerModal .bm-p-locbar {\n    background:#0c1729; border:1px solid #182b46;\n    padding:8px 10px; border-radius:12px; margin-bottom:10px;\n  }\n  #bmPrayerModal .bm-p-locinfo {\n    display:flex; align-items:center; justify-content:space-between; gap:8px;\n    margin-bottom:6px; min-width:0;\n  }\n  #bmPrayerModal .bm-p-locname {\n    font-size:12px; font-weight:700; color:#e2e8f0;\n    white-space:nowrap; overflow:hidden; text-overflow:ellipsis;\n  }\n  #bmPrayerModal .bm-p-locname i { color:#34d399; margin-right:4px; }\n  #bmPrayerModal .bm-p-locsub {\n    font-size:10.5px; color:#64748b; white-space:nowrap; flex-shrink:0;\n  }\n  #bmPrayerModal .bm-p-locsel-row {\n    display:grid; grid-template-columns:1.35fr 0.85fr; gap:6px;\n  }\n  #bmPrayerModal .bm-p-sel {\n    width:100%; height:38px; min-height:38px; padding:5px 9px; border-radius:9px;\n    background:#07101e; border:1px solid #223857; color:#e2e8f0;\n    font:600 12px 'Hind Siliguri',sans-serif; outline:none; cursor:pointer;\n    box-sizing:border-box;\n  }\n\n  /* ── Next Prayer Hero ── */\n  #bmPrayerModal .bm-p-hero {\n    padding:13px 14px; border-radius:14px; margin-bottom:10px;\n    background:linear-gradient(135deg,#0c3658 0%,#075985 55%,#0369a1 100%);\n    border:1px solid rgba(56,189,248,.26);\n  }\n  #bmPrayerModal .bm-p-hero-top {\n    display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;\n  }\n  #bmPrayerModal .bm-p-next-label { font-size:11px; color:#bae6fd; font-weight:600; }\n  #bmPrayerModal .bm-p-next-name { font-size:19px; font-weight:800; color:#f0f9ff; line-height:1.2; }\n  #bmPrayerModal .bm-p-hero-cur {\n    font-size:11.5px; color:#a7f3d0; font-weight:700; margin-top:4px; line-height:1.35;\n  }\n  #bmPrayerModal .bm-p-next-cd {\n    font-size:28px; font-weight:800; color:#e0f2fe; letter-spacing:1px; line-height:1;\n  }\n  #bmPrayerModal .bm-p-progress {\n    height:4px; background:rgba(8,28,48,.55); border-radius:3px;\n    margin-top:10px; overflow:hidden;\n  }\n  #bmPrayerModal .bm-p-progress-fill {\n    height:100%; background:linear-gradient(90deg,#34d399,#38bdf8);\n    border-radius:3px; transition:width .5s ease;\n  }\n  #bmPrayerModal .bm-p-makruh {\n    display:none; margin-bottom:10px; padding:9px 12px; border-radius:10px;\n    background:rgba(180,83,9,.22); border:1px solid #f59e0b;\n    color:#fde68a; font-size:12px; font-weight:700; line-height:1.4;\n  }\n  #bmPrayerModal .bm-p-makruh.show { display:block; }\n\n  #bmPrayerModal .bm-p-iftar-bar {\n    display:none; padding:10px 12px; border-radius:11px; margin-bottom:10px;\n    background:linear-gradient(135deg,#451a03,#78350f);\n    border:1px solid rgba(245,158,11,.6);\n    align-items:center; justify-content:space-between; gap:8px;\n  }\n  #bmPrayerModal .bm-p-iftar-bar.show { display:flex; }\n  #bmPrayerModal .bm-p-iftar-label { font-size:12px; color:#fde68a; font-weight:700; }\n  #bmPrayerModal .bm-p-iftar-cd {\n    font-size:19px; font-weight:800; color:#fbbf24; letter-spacing:1px;\n  }\n\n  /* ── 5 Waqt Cards Grid ── */\n  #bmPrayerModal .bm-p-grid {\n    display:grid; grid-template-columns:repeat(5,1fr); gap:6px; margin-bottom:10px;\n  }\n  #bmPrayerModal .bm-p-card {\n    text-align:center; background:#0c1729;\n    border:1px solid #182b46; border-radius:12px;\n    padding:9px 4px 8px; transition:border-color .2s, background .2s;\n  }\n  #bmPrayerModal .bm-p-card.past { opacity:.52; }\n  #bmPrayerModal .bm-p-card.current {\n    opacity:1;\n    border-color:#10b981;\n    background:linear-gradient(165deg,#063b2d,#0a2220);\n    box-shadow:0 0 14px rgba(16,185,129,.16);\n  }\n  #bmPrayerModal .bm-p-card.next {\n    border-color:#22d3ee;\n    background:linear-gradient(165deg,#0d3249,#0a2136);\n    box-shadow:0 0 14px rgba(34,211,238,.14);\n  }\n  #bmPrayerModal .bm-p-card.maghrib-card.next {\n    border-color:#f59e0b;\n    background:linear-gradient(165deg,#451a03,#2d1103);\n  }\n  #bmPrayerModal .bm-p-arabic { font-size:14px; color:#34d399; line-height:1.1; margin-bottom:2px; }\n  #bmPrayerModal .bm-p-card.next .bm-p-arabic { color:#67e8f9; }\n  #bmPrayerModal .bm-p-name { font-size:11.5px; color:#94a3b8; font-weight:700; margin-bottom:4px; }\n  #bmPrayerModal .bm-p-card.current .bm-p-name { color:#6ee7b7; }\n  #bmPrayerModal .bm-p-time {\n    font-size:13.5px; font-weight:800; color:#f1f5f9; white-space:nowrap; line-height:1.25;\n  }\n  #bmPrayerModal .bm-p-range {\n    font-size:11px; font-weight:600; color:#94a3b8; white-space:nowrap; margin-top:2px; line-height:1.25;\n  }\n  #bmPrayerModal .bm-p-lbl-s { font-size:10px; font-weight:600; color:#64748b; }\n  #bmPrayerModal .bm-p-card.current .bm-p-lbl-s { color:#34d399; }\n  #bmPrayerModal .bm-p-card.current .bm-p-range { color:#a7f3d0; }\n  #bmPrayerModal .bm-p-card-cd { font-size:10px; color:#64748b; margin-top:4px; font-weight:600; }\n  #bmPrayerModal .bm-p-card.current .bm-p-card-cd { color:#34d399; font-weight:800; }\n  #bmPrayerModal .bm-p-card.next .bm-p-card-cd { color:#38bdf8; font-weight:700; }\n\n  /* ── 3 Daily Forbidden / Makruh Prayer Windows ── */\n  #bmPrayerModal .bm-p-forbid-box {\n    background:#17120c; border:1px solid rgba(245,158,11,.34);\n    border-radius:12px; padding:9px 10px; margin-bottom:10px;\n  }\n  #bmPrayerModal .bm-p-forbid-head {\n    display:flex; align-items:center; justify-content:space-between; gap:6px;\n    font-size:11.5px; font-weight:800; color:#fbbf24; margin-bottom:7px;\n  }\n  #bmPrayerModal .bm-p-forbid-sub { font-size:10.5px; font-weight:600; color:#d97706; }\n  #bmPrayerModal .bm-p-forbid-grid {\n    display:grid; grid-template-columns:repeat(3,1fr); gap:6px;\n  }\n  #bmPrayerModal .bm-p-forbid-item {\n    background:rgba(15,23,42,.55); border:1px solid rgba(245,158,11,.2);\n    border-radius:9px; padding:6px 8px; text-align:center; transition:all .2s;\n  }\n  #bmPrayerModal .bm-p-forbid-item.active {\n    background:rgba(180,83,9,.36); border-color:#f59e0b;\n    box-shadow:0 0 12px rgba(245,158,11,.22);\n  }\n  #bmPrayerModal .bm-p-forbid-lbl {\n    font-size:11px; font-weight:700; color:#fde68a; display:block;\n  }\n  #bmPrayerModal .bm-p-forbid-time {\n    font-size:12px; font-weight:800; color:#fef3c7; display:block; margin-top:2px; white-space:nowrap;\n  }\n  #bmPrayerModal .bm-p-forbid-note {\n    font-size:10px; color:#94a3b8; display:block; margin-top:1px;\n  }\n  #bmPrayerModal .bm-p-forbid-item.active .bm-p-forbid-note { color:#fbbf24; font-weight:700; }\n\n  /* ── Sunnah & Solar Times Strip ── */\n  #bmPrayerModal .bm-p-extras {\n    display:grid; grid-template-columns:repeat(4,1fr); gap:6px; margin-bottom:10px;\n  }\n  #bmPrayerModal .bm-p-extra-item {\n    background:#0c1729; border:1px solid #182b46; border-radius:10px;\n    padding:7px 8px; text-align:center;\n  }\n  #bmPrayerModal .bm-p-extra-item label { display:block; font-size:10px; color:#64748b; }\n  #bmPrayerModal .bm-p-extra-item b { display:block; font-size:13px; color:#cbd5e1; margin-top:2px; }\n\n  /* ── Adhan Studio Panel ── */\n  #bmPrayerModal .bm-p-azan-panel {\n    background:#0c1729; border:1px solid #182b46;\n    border-radius:13px; margin-bottom:10px; overflow:hidden;\n  }\n  #bmPrayerModal .bm-p-azan-header {\n    display:flex; align-items:center; justify-content:space-between; gap:8px;\n    padding:10px 12px; border-bottom:1px solid #182b46; flex-wrap:wrap;\n  }\n  #bmPrayerModal .bm-p-azan-title { font-size:13px; font-weight:800; color:#6ee7b7; display:flex; align-items:center; gap:6px; }\n  #bmPrayerModal .bm-p-azan-head-btns { display:flex; align-items:center; gap:5px; flex-wrap:wrap; }\n  #bmPrayerModal .bm-p-test-btn {\n    min-height:36px; padding:6px 12px; border-radius:8px; border:none;\n    background:linear-gradient(135deg,#d97706,#f59e0b); color:#1c0a00;\n    font:800 11.5px 'Hind Siliguri',sans-serif; cursor:pointer;\n    display:inline-flex; align-items:center; gap:5px;\n  }\n  #bmPrayerModal .bm-p-test-btn.playing { background:linear-gradient(135deg,#b91c1c,#ef4444); color:#fff; }\n  #bmPrayerModal .bm-p-mini-btn {\n    min-height:34px; padding:5px 10px; border-radius:8px;\n    background:#07101e; border:1px solid #223857; color:#cbd5e1;\n    font:600 11.5px 'Hind Siliguri',sans-serif; cursor:pointer;\n    display:inline-flex; align-items:center; justify-content:center; gap:5px; white-space:nowrap;\n  }\n  #bmPrayerModal .bm-p-mini-btn.on {\n    background:#065f46; border-color:#10b981; color:#ecfdf5;\n  }\n  #bmPrayerModal .bm-p-azan-body { padding:10px 12px; }\n  #bmPrayerModal .bm-p-azan-controls {\n    display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px; margin-bottom:10px;\n  }\n  #bmPrayerModal .bm-p-ctrl { display:flex; flex-direction:column; gap:3px; }\n  #bmPrayerModal .bm-p-ctrl label { font-size:11px; color:#94a3b8; }\n  #bmPrayerModal .bm-p-ctrl input[type=\"range\"] { width:100%; accent-color:#10b981; cursor:pointer; }\n\n  #bmPrayerModal .bm-p-azan-toggles { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }\n  #bmPrayerModal .bm-p-azan-toggle-btn {\n    display:flex; align-items:center; justify-content:center; gap:6px; min-height:38px;\n    background:#07101e; border:1px solid #223857;\n    border-radius:9px; padding:5px 8px; cursor:pointer;\n    font:600 12px 'Hind Siliguri',sans-serif; color:#94a3b8; transition:all .15s;\n  }\n  #bmPrayerModal .bm-p-azan-toggle-btn.on {\n    background:#052e16; border-color:#10b981; color:#6ee7b7;\n  }\n  #bmPrayerModal .bm-p-azan-toggle-dot {\n    width:7px; height:7px; border-radius:50%; background:#334155; flex-shrink:0;\n  }\n  #bmPrayerModal .bm-p-azan-toggle-btn.on .bm-p-azan-toggle-dot { background:#34d399; }\n  #bmPrayerModal .bm-p-azan-foot {\n    display:flex; align-items:center; justify-content:space-between; gap:8px;\n    margin-top:10px; flex-wrap:wrap;\n  }\n  #bmPrayerModal .bm-p-notif-btn {\n    min-height:36px; background:#07101e; border:1px solid #223857; color:#cbd5e1;\n    border-radius:8px; padding:5px 10px; cursor:pointer; font:600 11.5px 'Hind Siliguri',sans-serif;\n    display:inline-flex; align-items:center; gap:5px;\n  }\n  #bmPrayerModal .bm-p-cache-status { font-size:10.5px; color:#64748b; }\n\n  #bmPrayerModal .bm-p-ramadan {\n    display:none; margin-bottom:10px; padding:10px 12px;\n    background:linear-gradient(135deg,#451a03,#78350f);\n    border:1px solid #d97706; border-radius:12px;\n  }\n  #bmPrayerModal .bm-p-ramadan.show { display:block; }\n  #bmPrayerModal .bm-p-ramadan-head { font-size:13px; font-weight:800; color:#fcd34d; margin-bottom:6px; }\n  #bmPrayerModal .bm-p-ramadan-row { display:flex; justify-content:space-around; gap:10px; text-align:center; }\n  #bmPrayerModal .bm-p-ramadan-row label { font-size:11px; color:#fde68a; }\n  #bmPrayerModal .bm-p-ramadan-row b { display:block; font-size:18px; color:#fbbf24; }\n\n  /* ── MODERN RAMADAN HERO (Sleek Digital Digits) ── */\n  #bmPrayerModal .bm-rm-hero {\n    padding:12px 14px; border-radius:14px; margin-bottom:10px;\n    background:linear-gradient(145deg,#0f172a 0%,#172554 55%,#064e3b 100%);\n    border:1px solid rgba(251,191,36,.24);\n  }\n  #bmPrayerModal .bm-rm-top {\n    display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:10px;\n  }\n  #bmPrayerModal .bm-rm-mode-btns {\n    display:inline-flex; gap:3px; padding:3px; border-radius:9px;\n    background:rgba(0,0,0,.32); border:1px solid rgba(255,255,255,.1);\n  }\n  #bmPrayerModal .bm-rm-mode-btn {\n    min-height:32px; padding:4px 9px; border-radius:6px;\n    background:transparent; border:none;\n    color:#cbd5e1; font:700 11.5px 'Hind Siliguri',sans-serif; cursor:pointer;\n    white-space:nowrap;\n  }\n  #bmPrayerModal .bm-rm-mode-btn.on { background:#d97706; color:#1c0a00; }\n  #bmPrayerModal .bm-rm-fs-btn {\n    min-height:36px; padding:5px 11px; border-radius:9px; border:none;\n    background:linear-gradient(135deg,#059669,#10b981); color:#022c22;\n    font:800 11.5px 'Hind Siliguri',sans-serif; cursor:pointer;\n    display:inline-flex; align-items:center; gap:5px; white-space:nowrap; flex-shrink:0;\n  }\n  #bmPrayerModal .bm-rm-cd-wrap { text-align:center; padding:4px 0 8px; }\n  #bmPrayerModal .bm-rm-cd-lbl { font-size:11.5px; font-weight:700; color:#fde68a; letter-spacing:.03em; margin-bottom:2px; }\n  #bmPrayerModal .bm-rm-cd-main {\n    font-size:36px; font-weight:800; color:#fbbf24; line-height:1.1; letter-spacing:1.5px;\n  }\n  #bmPrayerModal .bm-rm-times {\n    display:grid; grid-template-columns:1fr 1fr; gap:8px;\n    border-top:1px solid rgba(255,255,255,.1); padding-top:8px; margin-top:2px;\n    text-align:center; font-size:12px; color:#cbd5e1;\n  }\n  #bmPrayerModal .bm-rm-times b { color:#fef3c7; font-weight:800; }\n\n  /* ── MODERN QURAN PLAYER CARD ── */\n  #bmPrayerModal .bm-q-card {\n    background:#0c1729; border:1px solid #182b46;\n    border-radius:14px; padding:12px; margin-bottom:10px;\n  }\n  #bmPrayerModal .bm-q-head {\n    display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;\n  }\n  #bmPrayerModal .bm-q-title {\n    font-size:13.5px; font-weight:800; color:#6ee7b7;\n    display:flex; align-items:center; gap:6px; white-space:nowrap; min-width:0;\n  }\n  #bmPrayerModal .bm-q-head-tools { display:flex; gap:5px; align-items:center; flex-shrink:0; }\n  #bmPrayerModal .bm-q-quick {\n    display:flex; gap:5px; overflow-x:auto; padding-bottom:6px; margin-bottom:8px;\n    scrollbar-width:none;\n  }\n  #bmPrayerModal .bm-q-quick::-webkit-scrollbar { display:none; }\n  #bmPrayerModal .bm-q-chip {\n    flex-shrink:0; min-height:32px; padding:4px 10px; border-radius:8px;\n    background:#07101e; border:1px solid #223857; color:#cbd5e1;\n    font:700 11.5px 'Hind Siliguri',sans-serif; cursor:pointer; white-space:nowrap;\n  }\n  #bmPrayerModal .bm-q-chip.on { background:#065f46; border-color:#10b981; color:#ecfdf5; }\n  #bmPrayerModal .bm-q-selectors {\n    display:grid; grid-template-columns:1.25fr 1fr 1fr; gap:6px; margin-bottom:9px;\n  }\n  #bmPrayerModal .bm-q-stage {\n    background:#07101e; border:1px solid #192e4b; border-radius:12px;\n    padding:14px 12px; text-align:center; margin-bottom:10px;\n  }\n  #bmPrayerModal .bm-q-meta {\n    font-size:11.5px; color:#94a3b8; margin-bottom:8px;\n  }\n  #bmPrayerModal .bm-q-ar {\n    font-size:23px; line-height:1.95; color:#f8fafc; direction:rtl;\n    font-family:'Amiri','Scheherazade New',serif; margin-bottom:8px;\n  }\n  #bmPrayerModal .bm-q-bn {\n    font-size:15.5px; line-height:1.65; color:#fde68a; font-weight:600;\n  }\n  #bmPrayerModal .bm-q-phase {\n    font-size:11px; color:#38bdf8; margin-top:7px; min-height:15px;\n  }\n  #bmPrayerModal .bm-q-dock { display:flex; flex-direction:column; gap:7px; align-items:center; }\n  #bmPrayerModal .bm-q-dock-main {\n    display:flex; align-items:center; justify-content:center; gap:7px; width:100%; max-width:340px;\n  }\n  #bmPrayerModal .bm-q-dock-sub {\n    display:grid; grid-template-columns:1fr 1fr; gap:6px; width:100%; max-width:260px;\n  }\n  #bmPrayerModal .bm-q-btn {\n    min-width:42px; min-height:42px; padding:7px 10px; border-radius:10px;\n    background:#07101e; border:1px solid #223857; color:#e2e8f0;\n    font:700 12.5px 'Hind Siliguri',sans-serif; cursor:pointer;\n    display:inline-flex; align-items:center; justify-content:center; gap:6px; white-space:nowrap;\n  }\n  #bmPrayerModal .bm-q-btn.sub { min-height:34px; font-size:11.5px; border-radius:8px; }\n  #bmPrayerModal .bm-q-btn.primary {\n    flex:1; min-height:44px; background:linear-gradient(135deg,#047857,#059669);\n    border-color:#10b981; color:#fff; font-size:13.5px;\n  }\n  #bmPrayerModal .bm-q-btn.on { background:#075985; border-color:#38bdf8; color:#e0f2fe; }\n\n  /* ── SEHRI ALARM CARD & COLLAPSIBLE DRAWERS ── */\n  #bmPrayerModal .bm-rm-box {\n    background:#0c1729; border:1px solid #182b46; border-radius:13px; padding:12px; margin-bottom:10px;\n  }\n  #bmPrayerModal .bm-rm-box h4 {\n    margin:0 0 9px; font-size:13.5px; font-weight:800; color:#fbbf24;\n    display:flex; align-items:center; justify-content:space-between; gap:8px;\n  }\n  #bmPrayerModal .bm-rm-box h4 span { display:inline-flex; align-items:center; gap:6px; }\n  #bmPrayerModal .bm-rm-row {\n    display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px; font-size:12px;\n  }\n  #bmPrayerModal .bm-rm-presets {\n    display:grid; grid-template-columns:repeat(5,1fr); gap:5px; margin-bottom:8px;\n  }\n  #bmPrayerModal .bm-rm-presets.cols-3 { grid-template-columns:repeat(3,1fr); }\n  #bmPrayerModal .bm-rm-pre {\n    min-height:34px; padding:4px 4px; border-radius:8px;\n    background:#07101e; border:1px solid #223857; color:#cbd5e1;\n    font:700 11px 'Hind Siliguri',sans-serif; cursor:pointer; text-align:center; white-space:nowrap;\n  }\n  #bmPrayerModal .bm-rm-pre.on { background:#b45309; border-color:#f59e0b; color:#fffbeb; }\n  #bmPrayerModal .bm-rm-step { display:inline-flex; align-items:center; gap:6px; }\n  #bmPrayerModal .bm-rm-step button {\n    width:36px; height:36px; border-radius:8px;\n    background:#07101e; border:1px solid #223857; color:#e2e8f0;\n    font-size:12px; cursor:pointer; display:grid; place-items:center;\n  }\n  #bmPrayerModal .bm-rm-step span {\n    min-width:54px; text-align:center; font-weight:800; font-size:13px;\n  }\n  #bmPrayerModal .bm-rm-info-line {\n    font-size:11.5px; color:#94a3b8; border-top:1px solid #182b46;\n    padding-top:8px; margin-top:8px; line-height:1.45;\n  }\n  #bmPrayerModal .bm-rm-info-line b { color:#6ee7b7; }\n\n  #bmPrayerModal .bm-rm-drawer {\n    background:#0c1729; border:1px solid #182b46; border-radius:13px; margin-bottom:10px; overflow:hidden;\n  }\n  #bmPrayerModal .bm-rm-drawer-btn {\n    width:100%; background:transparent; border:none; color:#e2e8f0;\n    padding:11px 12px; display:flex; align-items:center; justify-content:space-between; gap:8px;\n    cursor:pointer; font:700 12.5px 'Hind Siliguri',sans-serif; text-align:left;\n  }\n  #bmPrayerModal .bm-rm-drawer-l { display:flex; align-items:center; gap:7px; min-width:0; }\n  #bmPrayerModal .bm-rm-drawer-l i { color:#34d399; flex-shrink:0; }\n  #bmPrayerModal .bm-rm-drawer-r {\n    display:flex; align-items:center; gap:6px; font-size:11px; color:#94a3b8; flex-shrink:0;\n  }\n  #bmPrayerModal .bm-rm-drawer-body { padding:0 12px 12px; border-top:1px solid #182b46; padding-top:10px; }\n\n  /* ── FULLSCREEN IFTAR & QURAN OVERLAY ── */\n  #bmIftarQuranScreen {\n    position:fixed; inset:0; width:100%; height:100vh; height:100dvh; z-index:10025;\n    background:radial-gradient(circle at top,#0a2038 0%,#040a14 75%);\n    color:#f8fafc; font-family:'Hind Siliguri',sans-serif;\n    display:flex; flex-direction:column;\n    padding:12px 16px; box-sizing:border-box; overflow:hidden;\n  }\n  #bmIftarQuranScreen .bm-fs-top,\n  #bmIftarQuranScreen .bm-fs-center,\n  #bmIftarQuranScreen .bm-fs-dock { position:relative; z-index:2; }\n  #bmIftarQuranScreen .bm-fs-bg-anim {\n    position:absolute; inset:0; z-index:0; pointer-events:none; overflow:hidden;\n    opacity:.30; transition:opacity .65s ease;\n  }\n  #bmIftarQuranScreen.is-playing .bm-fs-bg-anim { opacity:.95; }\n  #bmIftarQuranScreen.anim-off .bm-fs-bg-anim { display:none; }\n  #bmIftarQuranScreen .bm-fs-aura-l,\n  #bmIftarQuranScreen .bm-fs-aura-r,\n  #bmIftarQuranScreen .bm-fs-halo {\n    position:absolute; border-radius:50%; pointer-events:none;\n    will-change:transform,opacity;\n    animation:bmFsAuraPulse var(--fs-dur,16s) ease-in-out infinite;\n    animation-play-state:paused;\n  }\n  #bmIftarQuranScreen .bm-fs-aura-l {\n    width:clamp(220px,38vw,480px); height:clamp(220px,38vw,480px);\n    left:-10%; top:18%;\n    background:radial-gradient(circle, var(--fs-c1,rgba(16,185,129,.22)) 0%, transparent 70%);\n  }\n  #bmIftarQuranScreen .bm-fs-aura-r {\n    width:clamp(220px,38vw,480px); height:clamp(220px,38vw,480px);\n    right:-10%; bottom:14%; animation-delay:-5s;\n    background:radial-gradient(circle, var(--fs-c2,rgba(251,191,36,.18)) 0%, transparent 70%);\n  }\n  #bmIftarQuranScreen .bm-fs-halo {\n    width:clamp(280px,54vw,640px); height:clamp(280px,54vw,640px);\n    left:50%; top:50%; transform:translate(-50%,-50%);\n    background:radial-gradient(circle, var(--fs-glow,rgba(56,189,248,.11)) 0%, transparent 68%);\n    animation:bmFsHaloPulse var(--fs-dur,18s) ease-in-out infinite;\n    animation-play-state:paused;\n  }\n  #bmIftarQuranScreen .bm-fs-orn-l,\n  #bmIftarQuranScreen .bm-fs-orn-r {\n    position:absolute; top:50%; width:clamp(115px,18vw,240px); height:clamp(180px,36vh,360px);\n    display:flex; align-items:center; justify-content:center;\n    opacity:.72; will-change:transform,opacity;\n  }\n  #bmIftarQuranScreen .bm-fs-orn-l { left:clamp(-18px,1.5vw,26px); transform:translateY(-50%); }\n  #bmIftarQuranScreen .bm-fs-orn-r { right:clamp(-18px,1.5vw,26px); transform:translateY(-50%); }\n  #bmIftarQuranScreen .bm-fs-orn-l svg,\n  #bmIftarQuranScreen .bm-fs-orn-r svg { width:100%; height:100%; overflow:visible; }\n  #bmIftarQuranScreen .bm-fs-spin {\n    transform-box:fill-box; transform-origin:center;\n    animation:bmFsSpin var(--fs-rot-dur,28s) linear infinite var(--fs-rot-dir,normal);\n    animation-play-state:paused;\n  }\n  #bmIftarQuranScreen .bm-fs-spin-rev {\n    transform-box:fill-box; transform-origin:center;\n    animation:bmFsSpin var(--fs-rot-dur2,36s) linear infinite reverse;\n    animation-play-state:paused;\n  }\n  #bmIftarQuranScreen .bm-fs-sway {\n    transform-box:fill-box; transform-origin:50% 0%;\n    animation:bmFsSway 5.6s ease-in-out infinite;\n    animation-play-state:paused;\n  }\n  #bmIftarQuranScreen .bm-fs-float {\n    transform-box:fill-box; transform-origin:center;\n    animation:bmFsFloat 7s ease-in-out infinite;\n    animation-play-state:paused;\n  }\n  #bmIftarQuranScreen .bm-fs-ripple {\n    transform-box:fill-box; transform-origin:center;\n    animation:bmFsRipple 6.4s ease-out infinite;\n    animation-play-state:paused;\n  }\n  #bmIftarQuranScreen .bm-fs-ripple-2 {\n    transform-box:fill-box; transform-origin:center;\n    animation:bmFsRipple 6.4s ease-out 3.2s infinite;\n    animation-play-state:paused;\n  }\n  #bmIftarQuranScreen .bm-fs-beam {\n    transform-box:fill-box; transform-origin:50% 0%;\n    animation:bmFsBeam 6.5s ease-in-out infinite;\n    animation-play-state:paused;\n  }\n  #bmIftarQuranScreen .bm-fs-motes { position:absolute; inset:0; }\n  #bmIftarQuranScreen .bm-fs-mote {\n    position:absolute; color:var(--fs-star,#fde68a); opacity:0;\n    will-change:transform,opacity;\n    animation:bmFsMote var(--m-dur,9s) ease-in-out var(--m-del,0s) infinite;\n    animation-play-state:paused;\n  }\n  #bmIftarQuranScreen.is-playing .bm-fs-aura-l,\n  #bmIftarQuranScreen.is-playing .bm-fs-aura-r,\n  #bmIftarQuranScreen.is-playing .bm-fs-halo,\n  #bmIftarQuranScreen.is-playing .bm-fs-spin,\n  #bmIftarQuranScreen.is-playing .bm-fs-spin-rev,\n  #bmIftarQuranScreen.is-playing .bm-fs-sway,\n  #bmIftarQuranScreen.is-playing .bm-fs-float,\n  #bmIftarQuranScreen.is-playing .bm-fs-ripple,\n  #bmIftarQuranScreen.is-playing .bm-fs-ripple-2,\n  #bmIftarQuranScreen.is-playing .bm-fs-beam,\n  #bmIftarQuranScreen.is-playing .bm-fs-mote {\n    animation-play-state:running;\n  }\n  @keyframes bmFsAuraPulse {\n    0%,100%{ transform:scale(1) translateY(0); opacity:.65; }\n    50%{ transform:scale(1.16) translateY(-10px); opacity:1; }\n  }\n  @keyframes bmFsHaloPulse {\n    0%,100%{ transform:translate(-50%,-50%) scale(.96); opacity:.55; }\n    50%{ transform:translate(-50%,-50%) scale(1.12); opacity:1; }\n  }\n  @keyframes bmFsSpin { to{ transform:rotate(360deg); } }\n  @keyframes bmFsSway {\n    0%,100%{ transform:rotate(-4.5deg); }\n    50%{ transform:rotate(4.5deg); }\n  }\n  @keyframes bmFsFloat {\n    0%,100%{ transform:translateY(0); }\n    50%{ transform:translateY(-12px); }\n  }\n  @keyframes bmFsRipple {\n    0%{ transform:scale(.62); opacity:.85; }\n    100%{ transform:scale(1.38); opacity:0; }\n  }\n  @keyframes bmFsBeam {\n    0%,100%{ opacity:.22; transform:scaleY(.95); }\n    50%{ opacity:.72; transform:scaleY(1.06); }\n  }\n  @keyframes bmFsMote {\n    0%{ transform:translateY(14px) scale(.7) rotate(0deg); opacity:0; }\n    25%{ opacity:.85; }\n    75%{ opacity:.75; }\n    100%{ transform:translateY(-28px) scale(1.15) rotate(90deg); opacity:0; }\n  }\n  @media (prefers-reduced-motion:reduce) {\n    #bmIftarQuranScreen .bm-fs-aura-l,\n    #bmIftarQuranScreen .bm-fs-aura-r,\n    #bmIftarQuranScreen .bm-fs-halo,\n    #bmIftarQuranScreen .bm-fs-spin,\n    #bmIftarQuranScreen .bm-fs-spin-rev,\n    #bmIftarQuranScreen .bm-fs-sway,\n    #bmIftarQuranScreen .bm-fs-float,\n    #bmIftarQuranScreen .bm-fs-ripple,\n    #bmIftarQuranScreen .bm-fs-ripple-2,\n    #bmIftarQuranScreen .bm-fs-beam,\n    #bmIftarQuranScreen .bm-fs-mote { animation:none !important; }\n  }\n  #bmIftarQuranScreen .bm-fs-top {\n    flex-shrink:0; display:flex; flex-direction:column; gap:8px;\n    border-bottom:1px solid rgba(148,163,184,.16); padding-bottom:10px;\n  }\n  #bmIftarQuranScreen .bm-fs-bar {\n    display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;\n  }\n  #bmIftarQuranScreen .bm-fs-mode-btns {\n    display:inline-flex; gap:3px; padding:3px; border-radius:9px;\n    background:rgba(0,0,0,.35); border:1px solid rgba(255,255,255,.12);\n  }\n  #bmIftarQuranScreen .bm-fs-mode-btn {\n    min-height:32px; padding:4px 10px; border-radius:6px;\n    background:transparent; border:none;\n    color:#cbd5e1; font:700 11.5px 'Hind Siliguri',sans-serif; cursor:pointer;\n    white-space:nowrap;\n  }\n  #bmIftarQuranScreen .bm-fs-mode-btn.on { background:#d97706; color:#1c0a00; }\n  #bmIftarQuranScreen .bm-fs-cd-wrap {\n    text-align:center; display:flex; flex-direction:column; align-items:center; gap:2px;\n  }\n  #bmIftarQuranScreen .bm-fs-cd-lbl {\n    font-size:12.5px; font-weight:700; color:#fde68a; letter-spacing:.03em;\n  }\n  #bmIftarQuranScreen .bm-fs-cd-big {\n    font-size:clamp(38px,8.5vw,66px); font-weight:800; color:#fbbf24;\n    line-height:1.05; letter-spacing:2px;\n  }\n  #bmIftarQuranScreen .bm-fs-times {\n    display:flex; align-items:center; justify-content:center; gap:14px; flex-wrap:wrap;\n    font-size:12px; color:#cbd5e1; margin-top:2px;\n  }\n  #bmIftarQuranScreen .bm-fs-times b { color:#fef3c7; font-weight:800; }\n  #bmIftarQuranScreen .bm-fs-top-btns { display:flex; gap:6px; align-items:center; flex-shrink:0; }\n  #bmIftarQuranScreen .bm-fs-btn {\n    min-height:38px; padding:6px 11px; border-radius:10px;\n    background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.16);\n    color:#f8fafc; font:700 12px 'Hind Siliguri',sans-serif; cursor:pointer;\n    display:inline-flex; align-items:center; justify-content:center; gap:5px; white-space:nowrap;\n  }\n  #bmIftarQuranScreen .bm-fs-btn.icon { width:38px; min-width:38px; height:38px; min-height:38px; padding:0; }\n  #bmIftarQuranScreen .bm-fs-btn.on { background:#065f46; border-color:#10b981; }\n  #bmIftarQuranScreen .bm-fs-center {\n    flex:1; min-height:0; overflow-y:auto; width:100%;\n    display:flex; flex-direction:column; align-items:center;\n    padding:10px 4px; scrollbar-width:thin; scrollbar-color:#1e3a5c transparent;\n  }\n  #bmIftarQuranScreen .bm-fs-stage {\n    margin:auto 0; width:100%; max-width:860px; text-align:center;\n  }\n  #bmIftarQuranScreen .bm-fs-meta { font-size:13px; color:#94a3b8; margin-bottom:12px; }\n  #bmIftarQuranScreen .bm-fs-ar {\n    font-size:clamp(25px,4.2vw,42px); line-height:1.95; color:#ffffff; direction:rtl;\n    font-family:'Amiri','Scheherazade New',serif; margin-bottom:14px;\n    overflow-wrap:break-word;\n  }\n  #bmIftarQuranScreen .bm-fs-bn {\n    font-size:clamp(17px,2.5vw,24px); line-height:1.75; color:#fde68a; font-weight:600;\n    max-width:760px; margin:0 auto; overflow-wrap:break-word;\n  }\n  #bmIftarQuranScreen .bm-fs-phase { font-size:12.5px; color:#38bdf8; margin-top:10px; min-height:18px; }\n  #bmIftarQuranScreen .bm-fs-dock {\n    flex-shrink:0; display:flex; flex-direction:column; align-items:center; gap:8px;\n    border-top:1px solid rgba(148,163,184,.16); padding-top:10px;\n  }\n  #bmIftarQuranScreen .bm-fs-sel-row {\n    display:grid; grid-template-columns:1.25fr 1fr 1.1fr; gap:6px; width:100%; max-width:760px;\n  }\n  #bmIftarQuranScreen .bm-fs-ctrl-row {\n    display:flex; align-items:center; justify-content:center; gap:7px; flex-wrap:wrap; width:100%;\n  }\n  #bmIftarQuranScreen .bm-fs-sel {\n    width:100%; height:40px; min-height:40px; padding:6px 10px; border-radius:10px;\n    background:#0c1729; border:1px solid #223857; color:#f1f5f9;\n    font:600 12.5px 'Hind Siliguri',sans-serif; box-sizing:border-box;\n  }\n\n  /* ── Qibla & Tasbih Tab ── */\n  #bmPrayerModal .bm-p-qt-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }\n  #bmPrayerModal .bm-p-panel {\n    background:#0c1729; border:1px solid #182b46; border-radius:14px; padding:12px;\n  }\n  #bmPrayerModal .bm-p-panel h4 {\n    margin:0 0 10px; font-size:13.5px; font-weight:800; color:#e2e8f0;\n    display:flex; align-items:center; justify-content:space-between; gap:8px;\n  }\n  #bmPrayerModal .bm-qibla-wrap { display:flex; flex-direction:column; align-items:center; text-align:center; }\n  #bmPrayerModal .bm-qibla-dial { position:relative; width:170px; height:170px; margin:4px 0 8px; }\n  #bmPrayerModal .bm-qibla-dial svg { width:100%; height:100%; display:block; }\n  #bmPrayerModal .bm-qibla-deg { font-size:22px; font-weight:800; color:#34d399; }\n  #bmPrayerModal .bm-qibla-sub { font-size:11.5px; color:#94a3b8; margin-top:2px; line-height:1.45; }\n\n  #bmPrayerModal .bm-tasbih-wrap { display:flex; flex-direction:column; align-items:center; text-align:center; }\n  #bmPrayerModal .bm-tasbih-row {\n    display:grid; grid-template-columns:1.3fr .7fr; gap:6px; width:100%; margin-bottom:10px;\n  }\n  #bmPrayerModal .bm-tasbih-tap {\n    width:132px; height:132px; border-radius:50%; border:none; cursor:pointer;\n    background:radial-gradient(circle at 30% 30%,#059669,#064e3b);\n    color:#ecfdf5; position:relative; display:grid; place-items:center;\n    box-shadow:0 10px 24px rgba(4,120,87,.38), inset 0 0 0 3px rgba(52,211,153,.35);\n    transition:transform .08s ease; user-select:none; -webkit-tap-highlight-color:transparent;\n    margin:6px 0 10px;\n  }\n  #bmPrayerModal .bm-tasbih-tap:active { transform:scale(.95); }\n  #bmPrayerModal .bm-tasbih-cnt { font-size:34px; font-weight:900; line-height:1; }\n  #bmPrayerModal .bm-tasbih-tgt { font-size:11px; color:#a7f3d0; margin-top:2px; }\n  #bmPrayerModal .bm-tasbih-foot {\n    display:flex; align-items:center; justify-content:space-between; width:100%; gap:8px;\n    font-size:11.5px; color:#94a3b8;\n  }\n\n  /* ── Monthly Table Tab ── */\n  #bmPrayerModal .bm-p-month-controls {\n    display:flex; align-items:center; justify-content:space-between;\n    margin-bottom:10px; gap:8px; flex-wrap:wrap;\n  }\n  #bmPrayerModal .bm-p-month-nav { display:flex; align-items:center; gap:6px; }\n  #bmPrayerModal .bm-p-nav-btn {\n    min-width:36px; min-height:36px; background:#0c1729; border:1px solid #223857; color:#cbd5e1;\n    border-radius:9px; padding:5px 10px; cursor:pointer; font-size:12px; display:grid; place-items:center;\n  }\n  #bmPrayerModal .bm-p-month-label { font-size:13.5px; font-weight:800; color:#e2e8f0; min-width:110px; text-align:center; }\n  #bmPrayerModal .bm-p-table-wrap { overflow-x:auto; border-radius:11px; border:1px solid #182b46; }\n  #bmPrayerModal .bm-p-table { width:100%; border-collapse:collapse; font-size:11.5px; font-variant-numeric:tabular-nums; }\n  #bmPrayerModal .bm-p-table th { background:#0c1729; border-bottom:1px solid #182b46; padding:8px 5px; color:#7dd3fc; font-weight:700; white-space:nowrap; }\n  #bmPrayerModal .bm-p-table td { border-bottom:1px solid #13233a; padding:6px 5px; text-align:center; color:#cbd5e1; white-space:nowrap; }\n  #bmPrayerModal .bm-p-table tr.today td { background:#0c3253; color:#e0f2fe; font-weight:800; }\n  #bmPrayerModal .bm-p-table tr.ramadan-row td { background:rgba(120,53,15,.22); color:#fde68a; }\n\n  #bmPrayerModal .bm-p-error { color:#94a3b8; text-align:center; padding:24px 12px; font-size:13px; }\n  #bmPrayerModal .bm-p-spin { animation:bmPspin 1s linear infinite; display:inline-block; }\n  @keyframes bmPspin{ to{transform:rotate(360deg)} }\n\n  @media(max-width:640px) {\n    #bmPrayerModal .bm-p-grid { grid-template-columns:repeat(2,1fr); }\n    #bmPrayerModal .bm-p-grid .bm-p-card:last-child { grid-column:span 2; }\n    #bmPrayerModal .bm-p-forbid-grid { grid-template-columns:1fr; }\n    #bmPrayerModal .bm-p-forbid-item {\n      display:flex; align-items:center; justify-content:space-between; gap:8px; text-align:left;\n    }\n    #bmPrayerModal .bm-p-forbid-item .bm-p-forbid-note { display:none; }\n    #bmPrayerModal .bm-p-extras { grid-template-columns:repeat(2,1fr); }\n    #bmPrayerModal .bm-p-azan-controls { grid-template-columns:1fr; }\n    #bmPrayerModal .bm-p-qt-grid { grid-template-columns:1fr; }\n    #bmPrayerModal .bm-q-selectors { grid-template-columns:1.15fr 1fr; }\n    #bmPrayerModal #bmQReciterSel { grid-column:span 2; }\n    #bmPrayerModal .bm-p-next-cd { font-size:24px; }\n    #bmPrayerModal .bm-p-clock { display:none; }\n    #bmIftarQuranScreen { padding:10px 10px; }\n    #bmIftarQuranScreen .bm-fs-orn-l,\n    #bmIftarQuranScreen .bm-fs-orn-r { width:84px; height:150px; opacity:.52; }\n    #bmIftarQuranScreen .bm-fs-orn-l { left:-20px; }\n    #bmIftarQuranScreen .bm-fs-orn-r { right:-20px; }\n    #bmIftarQuranScreen .bm-fs-bar { justify-content:space-between; gap:5px; }\n    #bmIftarQuranScreen .bm-fs-mode-btn { padding:4px 7px; font-size:11px; }\n    #bmIftarQuranScreen .bm-fs-btn { min-height:34px; padding:5px 8px; font-size:11.5px; }\n    #bmIftarQuranScreen .bm-fs-btn.icon { width:34px; min-width:34px; height:34px; min-height:34px; }\n    #bmIftarQuranScreen .bm-fs-sel-row { grid-template-columns:1.15fr 1fr; }\n    #bmIftarQuranScreen #bmFsReciterSel { grid-column:span 2; }\n  }\n");

(function() {
  "use strict";

  var AZAN_TRACKS = {
    makkah: {
      name: "মক্কা হারামাইন আযান",
      urls: [
        "https://cdn.aladhan.com/audio/adhans/a1.mp3",
        "https://www.islamcan.com/audio/adhan/azan1.mp3"
      ]
    },
    madinah: {
      name: "মদীনা মুনাওয়ারা আযান",
      urls: [
        "https://cdn.aladhan.com/audio/adhans/a4.mp3",
        "https://www.islamcan.com/audio/adhan/azan2.mp3"
      ]
    },
    mishary: {
      name: "মিশারি আল-আফাসি",
      urls: [
        "https://cdn.aladhan.com/audio/adhans/a9.mp3",
        "https://cdn.aladhan.com/audio/adhans/a1.mp3"
      ]
    },
    chime: {
      name: "সংক্ষিপ্ত আযান টোন (অফলাইন)",
      urls: []
    }
  };

  var BD_CITIES = [
    { id:"gps",        label:"📍 আমার বর্তমান GPS", lat:null,    lon:null },
    { id:"dhaka",      label:"ঢাকা",               lat:23.8103, lon:90.4125 },
    { id:"chattogram", label:"চট্টগ্রাম",           lat:22.3569, lon:91.7832 },
    { id:"sylhet",     label:"সিলেট",              lat:24.8949, lon:91.8687 },
    { id:"rajshahi",   label:"রাজশাহী",            lat:24.3745, lon:88.6042 },
    { id:"khulna",     label:"খুলনা",              lat:22.8456, lon:89.5403 },
    { id:"barishal",   label:"বরিশাল",             lat:22.7010, lon:90.3535 },
    { id:"rangpur",    label:"রংপুর",              lat:25.7439, lon:89.2752 },
    { id:"mymensingh", label:"ময়মনসিংহ",           lat:24.7471, lon:90.4203 },
    { id:"cumilla",    label:"কুমিল্লা",            lat:23.4607, lon:91.1809 }
  ];

  var DHIKR_LIST = [
    { id:"subhanallah", bn:"সুবহানাল্লাহ", ar:"سُبْحَانَ ٱللَّٰهِ" },
    { id:"alhamdulillah", bn:"আলহামদুলিল্লাহ", ar:"ٱلْحَمْدُ لِلَّٰهِ" },
    { id:"allahuakbar", bn:"আল্লাহু আকবার", ar:"ٱللَّٰهُ أَكْبَرُ" },
    { id:"astaghfirullah", bn:"আস্তাগফিরুল্লাহ", ar:"أَسْتَغْفِرُ ٱللَّٰهَ" },
    { id:"tahlil", bn:"লা ইলাহা ইল্লাল্লাহ", ar:"لَا إِلَٰهَ إِلَّا ٱللَّٰهُ" },
    { id:"durood", bn:"দুরূদ শরীফ", ar:"ﷺ" }
  ];

  var ARABIC      = { fajr:"الفجر", dhuhr:"الظهر", asr:"العصر", maghrib:"المغرب", isha:"العشاء" };
  var BN_NAMES    = { fajr:"ফজর", dhuhr:"যোহর", asr:"আসর", maghrib:"মাগরিব", isha:"এশা" };
  var BN_LABEL    = { fajr:"ফজর", dhuhr:"যোহর", asr:"আসর", maghrib:"মাগরিব", isha:"এশা", iftar:"ইফতার" };
  var PRAYER_KEYS = ["fajr","dhuhr","asr","maghrib","isha"];
  var AZAN_KEYS   = PRAYER_KEYS.concat(["iftar"]);
  var DEFAULT_LOC = { id:"dhaka", lat:23.8103, lon:90.4125, label:"ঢাকা (বাংলাদেশ)" };
  var BN_MONTHS   = ["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
  var HIJRI_BN    = ["মহররম","সফর","রবিউল আউয়াল","রবিউস সানি","জমাদিউল আউয়াল","জমাদিউস সানি","রজব","শাবান","রমজান","শাওয়াল","জিলকদ","জিলহজ"];

  var LS_SETTINGS     = "BM_AZAN_SETTINGS_V3";
  var LS_SETTINGS_OLD = "BM_AZAN_SETTINGS_V2";
  var LS_FIRED_PFX    = "BM_AZAN_FIRED_";
  var LS_DATA_PFX     = "BM_PD2_";
  var LS_MONTH_PFX    = "BM_PM2_";
  var LS_LOC          = "BM_AZAN_LOC_V2";
  var LS_TASBIH       = "BM_TASBIH_V1";
  var LS_SEHRI_ALARM  = "BM_SEHRI_ALARM_V1";
  var LS_RAMADAN_CAL  = "BM_RAMADAN_CAL_V1";
  var LS_QURAN_PREF   = "BM_QURAN_PREF_V1";
  var LS_QURAN_CACHE  = "BM_QURAN_SURAH_V1_";
  var AZAN_GRACE_SEC  = 240;

  var bmPS = {
    timer:null, azanTimer:null, worker:null, data:null, dataDate:"",
    lat:null, lon:null, label:"", cityId:"dhaka", tz:"Asia/Dhaka",
    school:1, method:1, /* 1 = Hanafi, Method 1 = Karachi/Bangladesh */
    tab:"today", rmMode:"auto", rmShowTable:false, calOpen:false, rmRows:null,
    azanSettings:{
      fajr:true, dhuhr:true, asr:true, maghrib:true, isha:true, iftar:null,
      track:"makkah", volume:0.9, preMin:0
    },
    sehriAlarm:{ enabled:false, preMin:45, warn5:true, warnEnd:true },
    ramadanCal:{ preset:"ifb", sehriAdj:-6, iftarAdj:1 },
    azanFiredToday:{}, firedDay:"", bgLoading:0, pendingAzan:false,
    isPlaying:false, playingKind:"", chimeTimers:[], sehriLoopTimer:null, audioCtx:null,
    wakeLock:null,
    schedYear:null, schedMonth:null,
    qiblaDeg:277.5, qiblaDist:5190, compassHeading:null, compassActive:false,
    tasbih:{ count:0, target:33, total:0, dhikr:"subhanallah", vib:true }
  };

  function $id_(id) { return document.getElementById(id); }
  function bn_(v) { return String(v).replace(/\d/g, function(d){ return "০১২৩৪৫৬৭৮৯".charAt(d); }); }
  function pad2_(n) { return (n < 10 ? "0" : "") + n; }
  function tz_() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Dhaka"; }
    catch(e) { return "Asia/Dhaka"; }
  }
  function fmtCD_(secs) {
    if (secs < 0) secs = 0;
    return bn_(pad2_(Math.floor(secs / 3600)) + ":" + pad2_(Math.floor((secs % 3600) / 60)) + ":" + pad2_(secs % 60));
  }
  function fmt12_(hhmm) {
    var p = String(hhmm || "").split(":");
    if (p.length < 2) return "--:--";
    var h = parseInt(p[0], 10), m = parseInt(p[1], 10);
    if (!isFinite(h) || !isFinite(m)) return "--:--";
    var ap = h >= 12 ? "PM" : "AM";
    var h12 = h % 12 || 12;
    return bn_(h12 + ":" + pad2_(m)) + " " + ap;
  }
  function todayKey_() {
    var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  function todayDateStr_() {
    var d = new Date();
    return d.getFullYear() + pad2_(d.getMonth() + 1) + pad2_(d.getDate());
  }
  function cleanHHMM_(raw) {
    var m = String(raw || "").match(/(\d{1,2}):(\d{2})/);
    if (!m) return "";
    return pad2_(parseInt(m[1], 10) % 24) + ":" + m[2];
  }
  function timeToDate_(hhmm, nextDay) {
    var p = String(hhmm || "").split(":");
    if (p.length < 2) return null;
    var d = new Date(); d.setHours(+p[0], +p[1], 0, 0);
    if (nextDay) d.setDate(d.getDate() + 1);
    return d;
  }
  function addMinsHHMM_(hhmm, mins) {
    var p = String(hhmm || "").split(":");
    if (p.length < 2) return "";
    var total = ((+p[0]) * 60 + (+p[1]) + mins + 1440) % 1440;
    return pad2_(Math.floor(total / 60)) + ":" + pad2_(total % 60);
  }
  function fmtSavedTime_(ts) {
    if (!ts) return "";
    var d = new Date(ts);
    return bn_(d.getDate() + "/" + (d.getMonth() + 1) + " " + pad2_(d.getHours()) + ":" + pad2_(d.getMinutes()));
  }

  function lsGet_(key) {
    try {
      var s = localStorage.getItem(key);
      if (!s) return null;
      var d = JSON.parse(s);
      return { value: d.v, ts: d.ts };
    } catch(e) {}
    return null;
  }
  function lsSet_(key, value) {
    try { localStorage.setItem(key, JSON.stringify({ v: value, ts: Date.now() })); } catch(e) {}
  }

  /* ══ BUILT-IN ASTRONOMICAL PRAYER CALCULATOR (OFFLINE-PROOF) ═══════ */
  function d2r_(d) { return d * Math.PI / 180; }
  function r2d_(r) { return r * 180 / Math.PI; }
  function fixAngle_(a) { a = a - 360 * Math.floor(a / 360); return a < 0 ? a + 360 : a; }
  function fixHour_(h) { h = h - 24 * Math.floor(h / 24); return h < 0 ? h + 24 : h; }
  function hrsToHHMM_(hours) {
    if (!isFinite(hours)) return "00:00";
    hours = fixHour_(hours + 0.5 / 60);
    var h = Math.floor(hours), m = Math.floor((hours - h) * 60);
    return pad2_(h) + ":" + pad2_(m);
  }
  function julianDate_(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100);
    var B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }
  function sunPos_(jd) {
    var D = jd - 2451545.0;
    var g = fixAngle_(357.529 + 0.98560028 * D);
    var q = fixAngle_(280.459 + 0.98564736 * D);
    var L = fixAngle_(q + 1.915 * Math.sin(d2r_(g)) + 0.020 * Math.sin(d2r_(2 * g)));
    var e = 23.439 - 0.00000036 * D;
    var RA = r2d_(Math.atan2(Math.cos(d2r_(e)) * Math.sin(d2r_(L)), Math.cos(d2r_(L)))) / 15;
    var eqt = q / 15 - fixHour_(RA);
    var decl = r2d_(Math.asin(Math.sin(d2r_(e)) * Math.sin(d2r_(L))));
    return { decl: decl, eqt: eqt };
  }
  function computeLocalTimes_(dateObj, lat, lon, school, method) {
    var y = dateObj.getFullYear(), m = dateObj.getMonth() + 1, d = dateObj.getDate();
    var tzOffset = -dateObj.getTimezoneOffset() / 60;
    var jd = julianDate_(y, m, d) - lon / (15 * 24);

    /* Method parameters: Fajr angle, Isha angle */
    var mCfg = {
      1: { fajr: 18,   isha: 18 },   /* Karachi / Bangladesh */
      2: { fajr: 15,   isha: 15 },   /* ISNA */
      3: { fajr: 18,   isha: 17 },   /* MWL */
      4: { fajr: 18.5, isha: 18.5 }  /* Makkah */
    }[method] || { fajr: 18, isha: 18 };

    function midDay(t) {
      var sp = sunPos_(jd + t / 24);
      return fixHour_(12 - sp.eqt);
    }
    function sunAngleTime(angle, t, ccw) {
      var sp = sunPos_(jd + t / 24);
      var noon = midDay(t);
      var num = -Math.sin(d2r_(angle)) - Math.sin(d2r_(sp.decl)) * Math.sin(d2r_(lat));
      var den = Math.cos(d2r_(sp.decl)) * Math.cos(d2r_(lat));
      var cosH = Math.max(-1, Math.min(1, num / den));
      var H = r2d_(Math.acos(cosH)) / 15;
      return noon + (ccw ? -H : H);
    }
    function asrTime(factor, t) {
      var sp = sunPos_(jd + t / 24);
      var noon = midDay(t);
      var alt = Math.atan(1 / (factor + Math.tan(d2r_(Math.abs(lat - sp.decl)))));
      var num = Math.sin(alt) - Math.sin(d2r_(sp.decl)) * Math.sin(d2r_(lat));
      var den = Math.cos(d2r_(sp.decl)) * Math.cos(d2r_(lat));
      var cosH = Math.max(-1, Math.min(1, num / den));
      return noon + r2d_(Math.acos(cosH)) / 15;
    }

    var adj = tzOffset - lon / 15;
    var tFajr    = sunAngleTime(mCfg.fajr, 5, true) + adj;
    var tSunrise = sunAngleTime(0.833, 6, true) + adj;
    var tDhuhr   = midDay(12) + adj + 1 / 60;
    var tAsr     = asrTime(school === 0 ? 1 : 2, 13) + adj;
    var tSunset  = sunAngleTime(0.833, 18, false) + adj;
    var tMaghrib = tSunset + 1 / 60;
    var tIsha    = sunAngleTime(mCfg.isha, 18, false) + adj;

    var hijri = getHijriApprox_(dateObj);
    var fajrStr = hrsToHHMM_(tFajr), magStr = hrsToHHMM_(tMaghrib);
    var nightMins = ((tFajr + 24) - tSunset) * 60;
    var tahajjudStr = addMinsHHMM_(magStr, Math.round((nightMins * 2) / 3));

    return {
      fajr: fajrStr,
      imsak: addMinsHHMM_(fajrStr, -6),
      sunrise: hrsToHHMM_(tSunrise),
      ishraq: addMinsHHMM_(hrsToHHMM_(tSunrise), 15),
      dhuhr: hrsToHHMM_(tDhuhr),
      asr: hrsToHHMM_(tAsr),
      sunset: hrsToHHMM_(tSunset),
      maghrib: magStr,
      isha: hrsToHHMM_(tIsha),
      tahajjud: tahajjudStr,
      hijriDate: hijri.day,
      hijriMonth: hijri.month,
      hijriMonthName: hijri.monthName,
      hijriYear: hijri.year,
      gregorianDate: pad2_(d) + "-" + pad2_(m) + "-" + y,
      source: "offline"
    };
  }
  function getHijriApprox_(dateObj) {
    try {
      var fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day:"numeric", month:"numeric", year:"numeric" });
      var parts = fmt.formatToParts(dateObj);
      var out = {};
      parts.forEach(function(p){ out[p.type] = p.value; });
      var mNum = parseInt(out.month, 10) || 1;
      return {
        day: out.day || "",
        month: String(mNum),
        monthName: HIJRI_BN[mNum - 1] || "",
        year: (out.year || "").replace(/\D/g, "")
      };
    } catch(e) {
      return { day:"", month:"", monthName:"", year:"" };
    }
  }

  /* ══ QIBLA MATH ═════════════════════════════════════════════ */
  function calcQibla_(lat, lon) {
    var kLat = d2r_(21.422487), kLon = d2r_(39.826206);
    var uLat = d2r_(lat), uLon = d2r_(lon);
    var dLon = kLon - uLon;
    var y = Math.sin(dLon) * Math.cos(kLat);
    var x = Math.cos(uLat) * Math.sin(kLat) - Math.sin(uLat) * Math.cos(kLat) * Math.cos(dLon);
    var brng = (r2d_(Math.atan2(y, x)) + 360) % 360;
    var R = 6371;
    var dLat = kLat - uLat;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(uLat) * Math.cos(kLat) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    var dist = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return { deg: brng, distKm: Math.round(dist) };
  }

  /* ══ SETTINGS & STORAGE ═════════════════════════════════════ */
  function bmLoadSettings_() {
    try {
      var raw = localStorage.getItem(LS_SETTINGS);
      if (raw) {
        var p = JSON.parse(raw);
        PRAYER_KEYS.forEach(function(k){ if (typeof p[k] === "boolean") bmPS.azanSettings[k] = p[k]; });
        if (typeof p.iftar === "boolean" || p.iftar === null) bmPS.azanSettings.iftar = p.iftar;
        if (p.track && AZAN_TRACKS[p.track]) bmPS.azanSettings.track = p.track;
        if (typeof p.volume === "number") bmPS.azanSettings.volume = Math.max(0.1, Math.min(1, p.volume));
        if (typeof p.preMin === "number") bmPS.azanSettings.preMin = p.preMin;
        if (p.school === 0 || p.school === 1) bmPS.school = p.school;
        if (p.method >= 1 && p.method <= 4) bmPS.method = p.method;
      } else {
        /* V2 থেকে কোনো কিছু চালু থাকলে মাইগ্রেট, না থাকলে V3 ডিফল্ট (সব ওয়াক্ত চালু) */
        var oldRaw = localStorage.getItem(LS_SETTINGS_OLD);
        if (oldRaw) {
          var op = JSON.parse(oldRaw);
          var anyOld = PRAYER_KEYS.some(function(k){ return !!op[k]; });
          if (anyOld) PRAYER_KEYS.forEach(function(k){ bmPS.azanSettings[k] = !!op[k]; });
        }
      }
    } catch(e) {}
    try {
      var tRaw = localStorage.getItem(LS_TASBIH);
      if (tRaw) {
        var tp = JSON.parse(tRaw);
        if (typeof tp.count === "number") bmPS.tasbih.count = tp.count;
        if (typeof tp.target === "number") bmPS.tasbih.target = tp.target;
        if (typeof tp.total === "number") bmPS.tasbih.total = tp.total;
        if (tp.dhikr) bmPS.tasbih.dhikr = tp.dhikr;
        if (typeof tp.vib === "boolean") bmPS.tasbih.vib = tp.vib;
      }
    } catch(e) {}
    try {
      var saRaw = localStorage.getItem(LS_SEHRI_ALARM);
      if (saRaw) {
        var sa = JSON.parse(saRaw);
        if (typeof sa.enabled === "boolean") bmPS.sehriAlarm.enabled = sa.enabled;
        if (typeof sa.preMin === "number") bmPS.sehriAlarm.preMin = Math.max(5, Math.min(120, Math.round(sa.preMin)));
        if (typeof sa.warn5 === "boolean") bmPS.sehriAlarm.warn5 = sa.warn5;
        if (typeof sa.warnEnd === "boolean") bmPS.sehriAlarm.warnEnd = sa.warnEnd;
      }
    } catch(e) {}
    try {
      var rcRaw = localStorage.getItem(LS_RAMADAN_CAL);
      if (rcRaw) {
        var rc = JSON.parse(rcRaw);
        if (rc.preset) bmPS.ramadanCal.preset = rc.preset;
        if (typeof rc.sehriAdj === "number") bmPS.ramadanCal.sehriAdj = Math.max(-15, Math.min(15, Math.round(rc.sehriAdj)));
        if (typeof rc.iftarAdj === "number") bmPS.ramadanCal.iftarAdj = Math.max(-15, Math.min(15, Math.round(rc.iftarAdj)));
      }
    } catch(e) {}
  }
  function bmSaveSettings_() {
    try {
      var obj = Object.assign({}, bmPS.azanSettings, { school: bmPS.school, method: bmPS.method });
      localStorage.setItem(LS_SETTINGS, JSON.stringify(obj));
    } catch(e) {}
    bmSyncNativeAlarms_();
  }
  function bmSaveSehriAlarm_() {
    try { localStorage.setItem(LS_SEHRI_ALARM, JSON.stringify(bmPS.sehriAlarm)); } catch(e) {}
    bmSyncNativeAlarms_();
  }
  function bmSaveRamadanCal_() {
    try { localStorage.setItem(LS_RAMADAN_CAL, JSON.stringify(bmPS.ramadanCal)); } catch(e) {}
    bmSyncNativeAlarms_();
  }
  function bmSyncNativeAlarms_() {
    try {
      if (!window.BmAndroid || typeof window.BmAndroid.syncPrayerAlarms !== "function") return;
      var lat = bmPS.lat || DEFAULT_LOC.lat, lon = bmPS.lon || DEFAULT_LOC.lon;
      var todayD = bmPS.data || computeLocalTimes_(new Date(), lat, lon, bmPS.school, bmPS.method);
      var tomDate = new Date(); tomDate.setDate(tomDate.getDate() + 1);
      var tomD = computeLocalTimes_(tomDate, lat, lon, bmPS.school, bmPS.method);
      var tr = AZAN_TRACKS[bmPS.azanSettings.track] || AZAN_TRACKS.makkah;
      var streamUrl = (tr.urls && tr.urls[0]) ? tr.urls[0] : "";
      var vol = bmPS.azanSettings.volume || 0.9;
      var preMin = bmPS.azanSettings.preMin || 0;
      var alarms = [], slot = 0, nowMs = Date.now();

      function pushAlarm(dayOffset, hhmm, minAdj, title, body, kind) {
        if (!hhmm) return;
        var p = String(hhmm).split(":");
        if (p.length < 2) return;
        var dt = new Date();
        dt.setHours(+p[0], +p[1], 0, 0);
        if (dayOffset) dt.setDate(dt.getDate() + dayOffset);
        var ts = dt.getTime() + (minAdj || 0) * 60000;
        if (ts <= nowMs + 2000) return;
        alarms.push({ slot: slot++, triggerAtMs: ts, title: title, body: body, kind: kind, streamUrl: streamUrl, volume: vol });
      }

      [{ off: 0, d: todayD }, { off: 1, d: tomD }].forEach(function(item){
        var d = item.d, off = item.off;
        var isRam = String(d.hijriMonth) === "9";
        var calIftar = bmGetCalIftar_(d) || d.maghrib;
        var calSehri = bmGetCalSehri_(d) || d.imsak;

        PRAYER_KEYS.forEach(function(key){
          var tStr = key === "maghrib" ? calIftar : d[key];
          var isIftar = (key === "maghrib" && bmIftarOn_(isRam));
          var enabled = key === "maghrib" ? (isIftar || bmPS.azanSettings.maghrib) : !!bmPS.azanSettings[key];
          if (!enabled || !tStr) return;

          if (preMin > 0) {
            pushAlarm(off, tStr, -preMin,
              "⏰ " + bn_(preMin) + " মিনিট পর " + (BN_NAMES[key] || key),
              (BN_NAMES[key] || key) + " ওয়াক্ত শুরু হতে " + bn_(preMin) + " মিনিট বাকি।",
              "pre");
          }
          pushAlarm(off, tStr, 0,
            isIftar ? "🌙 ইফতারের সময় হয়েছে" : "🕌 " + (BN_NAMES[key] || key) + " ওয়াক্ত হয়েছে",
            isIftar ? "ইফতারের সময় হয়েছে। আল্লাহ কবুল করুন।" : (BN_NAMES[key] || key) + " নামাজের সময় হয়েছে।",
            isIftar ? "iftar" : "azan");
        });

        if (bmPS.sehriAlarm && bmPS.sehriAlarm.enabled && calSehri) {
          var sPre = Math.max(5, Math.min(120, bmPS.sehriAlarm.preMin || 45));
          pushAlarm(off, calSehri, -sPre,
            "🌙 সাহারী খাওয়ার সময় হয়েছে!",
            "সাহারী শেষ হতে " + bn_(sPre) + " মিনিট বাকি (শেষ সময়: " + fmt12_(calSehri) + ")।",
            "sehri");
          if (bmPS.sehriAlarm.warn5) {
            pushAlarm(off, calSehri, -5,
              "⏳ সাহারীর মাত্র ৫ মিনিট বাকি!",
              "পানি পান ও নিয়ত সেরে নিন (শেষ সময়: " + fmt12_(calSehri) + ")",
              "sehri");
          }
          if (bmPS.sehriAlarm.warnEnd) {
            pushAlarm(off, calSehri, 0,
              "🛑 সাহারীর শেষ সময় হয়েছে",
              "আজকের সাহারীর সময় শেষ (" + fmt12_(calSehri) + ")।",
              "pre");
          }
        }
      });

      window.BmAndroid.syncPrayerAlarms(JSON.stringify(alarms));
    } catch(e) {}
  }
  function bmSaveTasbih_() {
    try { localStorage.setItem(LS_TASBIH, JSON.stringify(bmPS.tasbih)); } catch(e) {}
  }
  function bmGetCalSehri_(d) {
    if (!d) return "";
    if (d.fajr) return addMinsHHMM_(d.fajr, bmPS.ramadanCal.sehriAdj);
    return d.imsak || "";
  }
  function bmGetCalIftar_(d) {
    if (!d) return "";
    if (d.maghrib) return addMinsHHMM_(d.maghrib, bmPS.ramadanCal.iftarAdj);
    return d.sunset || "";
  }
  function bmFormatRemainLong_(secs) {
    if (secs < 0) secs = 0;
    var h = Math.floor(secs / 3600);
    var m = Math.floor((secs % 3600) / 60);
    var s = secs % 60;
    var out = "";
    if (h > 0) out += bn_(h) + " ঘণ্টা ";
    out += bn_(m) + " মিনিট " + bn_(s) + " সেকেন্ড";
    return out;
  }
  function bmGetRamadanCountdown_(d, nowObj, mode) {
    if (!d) return null;
    var nowMs = nowObj.getTime();
    var sehriStr = bmGetCalSehri_(d), iftarStr = bmGetCalIftar_(d);
    var tSehriToday = timeToDate_(sehriStr, false);
    var tIftarToday = timeToDate_(iftarStr, false);
    var tSehriTom = timeToDate_(sehriStr, true);
    var tIftarTom = timeToDate_(iftarStr, true);
    var target = tIftarToday, kind = "iftar", verb = "ইফতারের বাকি", subVerb = "";

    if (mode === "sehri") {
      kind = "sehri";
      if (tSehriToday && nowMs < tSehriToday.getTime()) {
        target = tSehriToday; verb = "সাহারীর শেষ সময়ের বাকি";
      } else {
        target = tSehriTom; verb = "পরবর্তী সাহারীর বাকি";
      }
    } else if (mode === "iftar") {
      kind = "iftar";
      if (tIftarToday && nowMs < tIftarToday.getTime()) {
        target = tIftarToday; verb = "ইফতারের বাকি";
      } else {
        target = tIftarTom; verb = "পরবর্তী ইফতারের বাকি";
      }
    } else {
      if (tSehriToday && nowMs < tSehriToday.getTime()) {
        target = tSehriToday; kind = "sehri"; verb = "সাহারীর শেষ সময়ের বাকি";
      } else if (tIftarToday && nowMs < tIftarToday.getTime()) {
        target = tIftarToday; kind = "iftar"; verb = "ইফতারের বাকি";
      } else {
        target = tSehriTom; kind = "sehri"; verb = "আগামী রাতের সাহারীর বাকি";
      }
    }
    var secs = target ? Math.max(0, Math.floor((target.getTime() - nowMs) / 1000)) : 0;
    var totalMins = Math.ceil(secs / 60);
    subVerb = "সাহারী: " + fmt12_(sehriStr) + "  |  ইফতার: " + fmt12_(iftarStr);
    return {
      kind: kind,
      verb: verb,
      secs: secs,
      totalMins: totalMins,
      hhmmss: fmtCD_(secs),
      longText: verb + " " + bmFormatRemainLong_(secs),
      subText: subVerb,
      sehriStr: sehriStr,
      iftarStr: iftarStr
    };
  }
  function bmGetNextSehriAlarmInfo_(d, nowObj) {
    var sehriStr = bmGetCalSehri_(d);
    var tToday = timeToDate_(sehriStr, false);
    if (!tToday) return "";
    var preMs = (bmPS.sehriAlarm.preMin || 45) * 60000;
    var trig = new Date(tToday.getTime() - preMs);
    var dayWord = "আজ রাতে";
    if (nowObj.getTime() > trig.getTime()) {
      trig = new Date(trig.getTime() + 86400000);
      dayWord = "আগামী রাতে";
    }
    var hhmm = pad2_(trig.getHours()) + ":" + pad2_(trig.getMinutes());
    return dayWord + " " + fmt12_(hhmm) + " (" + bn_(bmPS.sehriAlarm.preMin) + " মি আগে  |  শেষ: " + fmt12_(sehriStr) + ")";
  }

  function bmLoadFiredToday_() {
    var key = LS_FIRED_PFX + todayKey_();
    try {
      var s = localStorage.getItem(key); if (!s) return;
      JSON.parse(s).forEach(function(k){ bmPS.azanFiredToday[k] = true; });
    } catch(e) {}
  }
  function bmMarkFired_(pKey) {
    bmPS.azanFiredToday[pKey] = true;
    var key = LS_FIRED_PFX + todayKey_();
    try {
      var arr = []; try { arr = JSON.parse(localStorage.getItem(key) || "[]"); } catch(e) {}
      if (arr.indexOf(pKey) === -1) arr.push(pKey);
      localStorage.setItem(key, JSON.stringify(arr));
    } catch(e) {}
  }
  function bmIftarOn_(isRamadan) {
    var v = bmPS.azanSettings.iftar;
    return (v === null || v === undefined) ? !!isRamadan : !!v;
  }

  function bmSaveLoc_(id, lat, lon, label) {
    try { localStorage.setItem(LS_LOC, JSON.stringify({ id:id, lat:lat, lon:lon, label:label })); } catch(e) {}
  }
  function bmLoadLoc_() {
    try {
      var s = JSON.parse(localStorage.getItem(LS_LOC) || "null");
      if (s && isFinite(s.lat) && isFinite(s.lon)) return s;
    } catch(e) {}
    return null;
  }

  /* ══ RELIABLE AUDIO + WEB AUDIO ADHAN CHIME ENGINE ══════════ */
  function bmGetAudio_() {
    var a = $id_("bmAzanAudioGlobal");
    if (!a) {
      a = document.createElement("audio");
      a.id = "bmAzanAudioGlobal";
      a.preload = "auto";
      document.body.appendChild(a);
    }
    a.volume = bmPS.azanSettings.volume || 0.9;
    return a;
  }
  function bmEnsureAudioCtx_() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        bmPS.audioCtx = bmPS.audioCtx || new AC();
        if (bmPS.audioCtx.state === "suspended") bmPS.audioCtx.resume().catch(function(){});
      }
    } catch(e) {}
    return bmPS.audioCtx;
  }
  function bmPlaySynthAdhan_(isPreAlert) {
    bmStopChimeTimers_();
    var ctx = bmEnsureAudioCtx_();
    if (!ctx) return false;
    var vol = Math.max(0.08, (bmPS.azanSettings.volume || 0.85) * (isPreAlert ? 0.25 : 0.35));
    /* মৃদু ও প্রশান্তিময় ইসলামিক তাকবীর-কর্ড মেলোডি (আযানের সতর্কতা/ব্যাকআপ) */
    var seq = isPreAlert
      ? [ {f:392.0, t:0, d:0.45}, {f:493.88, t:0.35, d:0.55}, {f:587.33, t:0.7, d:0.9} ]
      : [
          {f:293.66, t:0, d:0.9},   {f:349.23, t:0.95, d:0.9},
          {f:440.00, t:1.95, d:1.2}, {f:392.00, t:3.25, d:0.9},
          {f:349.23, t:4.25, d:1.1}, {f:293.66, t:5.5, d:1.5}
        ];
    try {
      var now = ctx.currentTime;
      seq.forEach(function(n){
        var o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
        o1.type = "sine"; o1.frequency.setValueAtTime(n.f, now + n.t);
        o2.type = "triangle"; o2.frequency.setValueAtTime(n.f * 1.5, now + n.t);
        g.gain.setValueAtTime(0.0001, now + n.t);
        g.gain.exponentialRampToValueAtTime(vol, now + n.t + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d);
        var g2 = ctx.createGain(); g2.gain.value = 0.22;
        o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(ctx.destination);
        o1.start(now + n.t); o1.stop(now + n.t + n.d + 0.05);
        o2.start(now + n.t); o2.stop(now + n.t + n.d + 0.05);
      });
      if (!isPreAlert) {
        bmPS.isPlaying = true;
        bmShowStopFloat_("🎵 আযান সতর্কতা চলছে — বন্ধ করুন");
        bmUpdateTestBtn_();
        var tid = setTimeout(function(){ bmPS.isPlaying = false; bmHideStopFloat_(); bmUpdateTestBtn_(); }, 7200);
        bmPS.chimeTimers.push(tid);
      }
      return true;
    } catch(e) { return false; }
  }
  function bmStopChimeTimers_() {
    bmPS.chimeTimers.forEach(function(id){ clearTimeout(id); });
    bmPS.chimeTimers = [];
    if (bmPS.sehriLoopTimer) { clearInterval(bmPS.sehriLoopTimer); bmPS.sehriLoopTimer = null; }
  }
  function bmPlaySehriAlarm_(isTest, labelTxt) {
    bmStopAzan_();
    var ctx = bmEnsureAudioCtx_();
    if (!ctx) return false;
    var vol = Math.max(0.18, Math.min(0.65, (bmPS.azanSettings.volume || 0.9) * 0.55));
    var notes = [523.25, 659.25, 783.99, 1046.50, 783.99];
    function ringOnce() {
      try {
        var now = ctx.currentTime;
        notes.forEach(function(freq, i){
          var o = ctx.createOscillator(), g = ctx.createGain();
          o.type = "triangle";
          o.frequency.setValueAtTime(freq, now + i * 0.17);
          g.gain.setValueAtTime(0.0001, now + i * 0.17);
          g.gain.exponentialRampToValueAtTime(vol, now + i * 0.17 + 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.17 + 0.42);
          o.connect(g); g.connect(ctx.destination);
          o.start(now + i * 0.17);
          o.stop(now + i * 0.17 + 0.45);
        });
      } catch(e) {}
    }
    ringOnce();
    bmPS.isPlaying = true;
    bmPS.playingKind = "sehri";
    bmPS.sehriLoopTimer = setInterval(ringOnce, 2200);
    bmShowStopFloat_(labelTxt || "⏰ সাহারীর অ্যালার্ম চলছে — বন্ধ করুন");
    bmUpdateTestBtn_();
    var maxTid = setTimeout(bmStopAzan_, isTest ? 12000 : 40000);
    bmPS.chimeTimers.push(maxTid);
    return true;
  }

  function bmPlayAzanStream_(isTest, labelTxt) {
    var track = AZAN_TRACKS[bmPS.azanSettings.track] || AZAN_TRACKS.makkah;
    var urls = track.urls || [];
    if (!urls.length) {
      bmPlaySynthAdhan_(false);
      return;
    }
    var audio = bmGetAudio_();
    var idx = 0;

    function tryNext() {
      if (idx >= urls.length) {
        bmPlaySynthAdhan_(false);
        return;
      }
      var u = urls[idx++];
      try {
        audio.pause();
        audio.src = u;
        audio.currentTime = 0;
        audio.volume = bmPS.azanSettings.volume || 0.9;
        audio.onerror = tryNext;
        audio.onended = function(){ bmPS.isPlaying = false; bmPS.playingKind = ""; bmHideStopFloat_(); bmUpdateTestBtn_(); };
        var p = audio.play();
        if (p && p.then) {
          p.then(function(){
            bmPS.isPlaying = true;
            bmPS.playingKind = "azan";
            bmShowStopFloat_(labelTxt || "🔇 আযান বন্ধ করুন");
            bmUpdateTestBtn_();
          }).catch(function(err){
            if (err && err.name === "NotAllowedError") {
              bmShowArmBar_(true);
            } else {
              tryNext();
            }
          });
        }
      } catch(e) { tryNext(); }
    }
    tryNext();
  }

  function bmStopAzan_() {
    bmStopChimeTimers_();
    try { var a = $id_("bmAzanAudioGlobal"); if (a) { a.pause(); a.currentTime = 0; } } catch(e) {}
    try { if (window.BmAndroid && window.BmAndroid.stopPlayingAlarm) window.BmAndroid.stopPlayingAlarm(); } catch(e) {}
    bmPS.isPlaying = false;
    bmPS.playingKind = "";
    bmHideStopFloat_();
    bmUpdateTestBtn_();
  }
  function bmUpdateTestBtn_() {
    var btn = $id_("bmPTestAzanBtn");
    if (btn) {
      if (bmPS.isPlaying && bmPS.playingKind !== "sehri") {
        btn.classList.add("playing");
        btn.innerHTML = '<i class="fas fa-stop"></i> বন্ধ করুন';
      } else {
        btn.classList.remove("playing");
        btn.innerHTML = '<i class="fas fa-volume-up"></i> আযান টেস্ট';
      }
    }
    var sBtn = $id_("bmRmSehriTestBtn");
    if (sBtn) {
      if (bmPS.isPlaying && bmPS.playingKind === "sehri") {
        sBtn.classList.add("playing");
        sBtn.innerHTML = '<i class="fas fa-stop"></i> বন্ধ করুন';
      } else {
        sBtn.classList.remove("playing");
        sBtn.innerHTML = '<i class="fas fa-bell"></i> টেস্ট';
      }
    }
  }
  function bmShowStopFloat_(txt) {
    var el = $id_("bmAzanStopFloat");
    if (!el) {
      el = document.createElement("button");
      el.type = "button";
      el.id = "bmAzanStopFloat";
      el.onclick = bmStopAzan_;
      document.body.appendChild(el);
    }
    el.textContent = txt || "🔇 আযান বন্ধ করুন";
    el.style.display = "flex";
  }
  function bmHideStopFloat_() {
    var el = $id_("bmAzanStopFloat"); if (el) el.style.display = "none";
  }

  function bmHideArmBar_() {
    var b = $id_("bmAzanArmBar"); if (b) b.style.display = "none";
  }
  function bmShowArmBar_(playNow) {
    var b = $id_("bmAzanArmBar");
    if (!b) {
      b = document.createElement("button");
      b.type = "button";
      b.id = "bmAzanArmBar";
      b.style.cssText = "position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:10050;background:#064e3b;color:#d1fae5;border:1px solid #10b981;border-radius:12px;padding:11px 18px;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.5);font-family:'Hind Siliguri',sans-serif;max-width:92vw;text-align:center;";
      b.onclick = function() {
        bmEnsureAudioCtx_();
        if (bmPS.pendingAzan) {
          bmPS.pendingAzan = false;
          bmPlayAzanStream_(false, "🔇 আযান বন্ধ করুন");
        } else {
          try {
            var a = bmGetAudio_();
            var tr = AZAN_TRACKS[bmPS.azanSettings.track] || AZAN_TRACKS.makkah;
            if (tr.urls.length) a.src = tr.urls[0];
            a.muted = true;
            var p = a.play();
            if (p && p.then) p.then(function(){ a.pause(); a.currentTime = 0; a.muted = false; }).catch(function(){ a.muted = false; });
          } catch(e) {}
        }
        bmHideArmBar_();
      };
      document.body.appendChild(b);
    }
    if (playNow) bmPS.pendingAzan = true;
    b.textContent = playNow ? "🔔 আযান বাজাতে এখানে ট্যাপ করুন" : "🔔 অটো-আযান চালু করতে একবার ট্যাপ করুন";
    b.style.display = "block";
  }
  function bmSetupAudioUnlock_() {
    var anyOn = AZAN_KEYS.some(function(k){ return !!bmPS.azanSettings[k]; });
    var activated = navigator.userActivation && navigator.userActivation.hasBeenActive;
    function unlock() {
      ["pointerdown","keydown","touchstart"].forEach(function(ev){ document.removeEventListener(ev, unlock, true); });
      bmEnsureAudioCtx_();
      try {
        var a = bmGetAudio_();
        var tr = AZAN_TRACKS[bmPS.azanSettings.track] || AZAN_TRACKS.makkah;
        if (!a.src && tr.urls.length) a.src = tr.urls[0];
        a.muted = true;
        var p = a.play();
        if (p && p.then) p.then(function(){ a.pause(); a.currentTime = 0; a.muted = false; }).catch(function(){ a.muted = false; });
      } catch(e) {}
      bmHideArmBar_();
    }
    ["pointerdown","keydown","touchstart"].forEach(function(ev){ document.addEventListener(ev, unlock, true); });
  }

  /* ══ ALADHAN API + LOCAL FALLBACK FETCHERS ══════════════════ */
  function fetchAlAdhanToday_(lat, lon, method, school) {
    var d = new Date();
    var ddmm = pad2_(d.getDate()) + "-" + pad2_(d.getMonth() + 1) + "-" + d.getFullYear();
    var url = "https://api.aladhan.com/v1/timings/" + ddmm +
      "?latitude=" + encodeURIComponent(lat) +
      "&longitude=" + encodeURIComponent(lon) +
      "&method=" + encodeURIComponent(method) +
      "&school=" + encodeURIComponent(school);
    var ctrl = window.AbortController ? new AbortController() : null;
    var tid = ctrl ? setTimeout(function(){ ctrl.abort(); }, 6500) : null;
    return fetch(url, ctrl ? { signal: ctrl.signal } : {})
      .then(function(res){ if (tid) clearTimeout(tid); return res.json(); })
      .then(function(json){
        if (!json || json.code !== 200 || !json.data || !json.data.timings) throw new Error("bad_resp");
        var tm = json.data.timings;
        var h = (json.data.date && json.data.date.hijri) || {};
        var hm = parseInt((h.month && h.month.number) || "0", 10);
        var sr = cleanHHMM_(tm.Sunrise), fj = cleanHHMM_(tm.Fajr), mg = cleanHHMM_(tm.Maghrib), ss = cleanHHMM_(tm.Sunset || tm.Maghrib);
        var localExtras = computeLocalTimes_(d, lat, lon, school, method);
        return {
          success: true,
          data: {
            fajr: fj,
            imsak: cleanHHMM_(tm.Imsak) || addMinsHHMM_(fj, -6),
            sunrise: sr,
            ishraq: addMinsHHMM_(sr, 15),
            dhuhr: cleanHHMM_(tm.Dhuhr),
            asr: cleanHHMM_(tm.Asr),
            sunset: ss,
            maghrib: mg,
            isha: cleanHHMM_(tm.Isha),
            tahajjud: localExtras.tahajjud,
            hijriDate: bn_(h.day || localExtras.hijriDate),
            hijriMonth: String(hm || localExtras.hijriMonth),
            hijriMonthName: HIJRI_BN[(hm || 1) - 1] || localExtras.hijriMonthName,
            hijriYear: bn_(h.year || localExtras.hijriYear),
            gregorianDate: pad2_(d.getDate()) + "-" + pad2_(d.getMonth() + 1) + "-" + d.getFullYear(),
            source: "aladhan"
          }
        };
      });
  }

  function fetchAlAdhanMonth_(year, month, lat, lon, method, school) {
    var url = "https://api.aladhan.com/v1/calendar/" + year + "/" + month +
      "?latitude=" + encodeURIComponent(lat) +
      "&longitude=" + encodeURIComponent(lon) +
      "&method=" + encodeURIComponent(method) +
      "&school=" + encodeURIComponent(school);
    var ctrl = window.AbortController ? new AbortController() : null;
    var tid = ctrl ? setTimeout(function(){ ctrl.abort(); }, 7000) : null;
    return fetch(url, ctrl ? { signal: ctrl.signal } : {})
      .then(function(res){ if (tid) clearTimeout(tid); return res.json(); })
      .then(function(json){
        if (!json || json.code !== 200 || !Array.isArray(json.data)) throw new Error("bad_month");
        var rows = json.data.map(function(item){
          var tm = item.timings || {};
          var g = (item.date && item.date.gregorian) || {};
          var h = (item.date && item.date.hijri) || {};
          var hm = (h.month && h.month.number) || "";
          return {
            gregorianDate: g.date || "",
            hijriDate: (h.day || "") + " " + (HIJRI_BN[(parseInt(hm, 10) || 1) - 1] || ""),
            hijriMonth: String(hm),
            fajr: cleanHHMM_(tm.Fajr),
            sunrise: cleanHHMM_(tm.Sunrise),
            dhuhr: cleanHHMM_(tm.Dhuhr),
            asr: cleanHHMM_(tm.Asr),
            maghrib: cleanHHMM_(tm.Maghrib),
            isha: cleanHHMM_(tm.Isha)
          };
        });
        return { success: true, rows: rows };
      });
  }

  function buildLocalMonth_(year, month, lat, lon, school, method) {
    var days = new Date(year, month, 0).getDate();
    var rows = [];
    for (var day = 1; day <= days; day++) {
      var dObj = new Date(year, month - 1, day);
      var t = computeLocalTimes_(dObj, lat, lon, school, method);
      rows.push({
        gregorianDate: t.gregorianDate,
        hijriDate: t.hijriDate + " " + (t.hijriMonthName || ""),
        hijriMonth: t.hijriMonth,
        fajr: t.fajr, sunrise: t.sunrise, dhuhr: t.dhuhr,
        asr: t.asr, maghrib: t.maghrib, isha: t.isha
      });
    }
    return { success: true, rows: rows };
  }

  /* ══ BACKGROUND LOAD & TICKER ═══════════════════════════════ */
  function bmBgLoad_() {
    if (bmPS.bgLoading && Date.now() - bmPS.bgLoading < 45000) return;
    bmPS.bgLoading = Date.now();
    var loc = bmLoadLoc_() || DEFAULT_LOC;
    if (!bmPS.lat) { bmPS.lat = loc.lat; bmPS.lon = loc.lon; bmPS.label = loc.label; bmPS.cityId = loc.id || "dhaka"; }
    bmPS.tz = tz_();

    var cKey = LS_DATA_PFX + Number(loc.lat).toFixed(3) + "_" + Number(loc.lon).toFixed(3) + "_" + bmPS.school + "_" + bmPS.method + "_" + todayDateStr_();
    var entry = lsGet_(cKey);
    if (entry && entry.value && entry.value.success && entry.value.data) {
      bmPS.data = entry.value.data; bmPS.dataDate = todayDateStr_();
      return;
    }
    /* অবিলম্বে লোকাল অফলাইন গণনা বসাও — যাতে ব্যাকগ্রাউন্ড আযান কখনো না থামে */
    var localRes = { success: true, data: computeLocalTimes_(new Date(), loc.lat, loc.lon, bmPS.school, bmPS.method) };
    bmPS.data = localRes.data; bmPS.dataDate = todayDateStr_();
    bmSyncNativeAlarms_();

    fetchAlAdhanToday_(loc.lat, loc.lon, bmPS.method, bmPS.school)
      .then(function(res){
        lsSet_(cKey, res);
        bmPS.data = res.data; bmPS.dataDate = todayDateStr_();
        bmSyncNativeAlarms_();
      })
      .catch(function(){});
  }

  function bmStartTicker_() {
    if (bmPS.azanTimer) return;
    try {
      var src = "setInterval(function(){postMessage(1)},1000);";
      var blob = new Blob([src], { type: "application/javascript" });
      bmPS.worker = new Worker(URL.createObjectURL(blob));
      bmPS.worker.onmessage = bmAzanCheck_;
      bmPS.worker.onerror = function(){};
    } catch(e) { bmPS.worker = null; }
    bmPS.azanTimer = setInterval(bmAzanCheck_, 1000);
    document.addEventListener("visibilitychange", function(){ if (!document.hidden) bmAzanCheck_(); });
    window.addEventListener("focus", bmAzanCheck_);
  }

  function bmAzanCheck_() {
    if (bmPS.firedDay !== todayKey_()) {
      bmPS.firedDay = todayKey_();
      bmPS.azanFiredToday = {};
      bmLoadFiredToday_();
    }
    if (!bmPS.data || bmPS.dataDate !== todayDateStr_()) { bmBgLoad_(); return; }

    var now = new Date();
    var isRamadan = String(bmPS.data.hijriMonth) === "9";
    var preMin = bmPS.azanSettings.preMin || 0;
    var calIftar = bmGetCalIftar_(bmPS.data);
    var calSehri = bmGetCalSehri_(bmPS.data);

    PRAYER_KEYS.forEach(function(key) {
      var targetHHMM = key === "maghrib" ? (calIftar || bmPS.data.maghrib) : bmPS.data[key];
      var t = timeToDate_(targetHHMM, false);
      if (!t) return;
      var diffSec = (now.getTime() - t.getTime()) / 1000;

      /* প্রি-আযান সতর্কতা */
      if (preMin > 0 && !bmPS.azanFiredToday["pre_" + key]) {
        var preAt = t.getTime() - preMin * 60000;
        var preLate = (now.getTime() - preAt) / 1000;
        if (preLate >= 0 && preLate <= 90) {
          var enabled = key === "maghrib" ? (bmIftarOn_(isRamadan) || bmPS.azanSettings.maghrib) : !!bmPS.azanSettings[key];
          if (enabled) {
            bmMarkFired_("pre_" + key);
            bmNotify_(
              "⏰ " + bn_(preMin) + " মিনিট পর " + (BN_NAMES[key] || key),
              (BN_NAMES[key] || key) + " ওয়াক্ত শুরু হতে " + bn_(preMin) + " মিনিট বাকি।",
              "pre_" + key
            );
            bmPlaySynthAdhan_(true);
          }
        }
      }

      /* মূল আযান */
      if (bmPS.azanFiredToday[key]) return;
      if (diffSec < 0 || diffSec > AZAN_GRACE_SEC) return;

      var mode = null;
      if (key === "maghrib") {
        if (bmIftarOn_(isRamadan)) mode = "iftar";
        else if (bmPS.azanSettings.maghrib) mode = "maghrib";
      } else if (bmPS.azanSettings[key]) {
        mode = key;
      }
      if (!mode) return;
      bmMarkFired_(key);
      bmPlayAzan_(key, mode === "iftar");
    });

    /* সাহারী জাগরণের অ্যালার্ম */
    if (bmPS.sehriAlarm.enabled && calSehri) {
      var sehriToday = timeToDate_(calSehri, false);
      if (sehriToday) {
        var sPreMin = Math.max(5, Math.min(120, bmPS.sehriAlarm.preMin || 45));
        var mainAt = sehriToday.getTime() - sPreMin * 60000;
        var mainDiff = (now.getTime() - mainAt) / 1000;
        if (!bmPS.azanFiredToday["sehri_main"] && mainDiff >= 0 && mainDiff <= AZAN_GRACE_SEC) {
          bmMarkFired_("sehri_main");
          bmNotify_(
            "🌙 সাহারী খাওয়ার সময় হয়েছে!",
            "সাহারী শেষ হতে " + bn_(sPreMin) + " মিনিট বাকি (শেষ সময়: " + fmt12_(calSehri) + ")।",
            "sehri_main"
          );
          bmPlaySehriAlarm_(false, "⏰ সাহারী অ্যালার্ম (" + bn_(sPreMin) + " মি বাকি) — বন্ধ করুন");
        }
        if (bmPS.sehriAlarm.warn5 && !bmPS.azanFiredToday["sehri_warn5"]) {
          var w5At = sehriToday.getTime() - 5 * 60000;
          var w5Diff = (now.getTime() - w5At) / 1000;
          if (w5Diff >= 0 && w5Diff <= 90) {
            bmMarkFired_("sehri_warn5");
            bmNotify_("⏳ সাহারীর মাত্র ৫ মিনিট বাকি!", "পানি পান ও নিয়ত সেরে নিন (শেষ সময়: " + fmt12_(calSehri) + ")", "sehri_warn5");
            bmPlaySehriAlarm_(true, "⏳ সাহারীর ৫ মিনিট সতর্কতা — বন্ধ করুন");
          }
        }
        if (bmPS.sehriAlarm.warnEnd && !bmPS.azanFiredToday["sehri_end"]) {
          var endDiff = (now.getTime() - sehriToday.getTime()) / 1000;
          if (endDiff >= 0 && endDiff <= 90) {
            bmMarkFired_("sehri_end");
            bmNotify_("🛑 সাহারীর শেষ সময় হয়েছে", "আজকের সাহারীর সময় শেষ (" + fmt12_(calSehri) + ")। রোজার নিয়ত করুন।", "sehri_end");
            bmPlaySynthAdhan_(true);
          }
        }
      }
    }
  }

  function bmNotify_(title, body, tag) {
    if (window.Notification && Notification.permission === "granted") {
      try { new Notification(title, { body: body, tag: tag }); } catch(e) {}
    }
    try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch(e) {}
  }

  function bmPlayAzan_(pKey, isIftar) {
    bmNotify_(
      isIftar ? "🌙 ইফতারের সময় হয়েছে" : "🕌 " + (BN_NAMES[pKey] || pKey) + " ওয়াক্ত হয়েছে",
      isIftar ? "ইফতারের সময় হয়েছে। আল্লাহ কবুল করুন।" : (BN_NAMES[pKey] || pKey) + " নামাজের সময় হয়েছে।",
      "azan_" + pKey
    );
    bmPlayAzanStream_(false, isIftar ? "🌙 ইফতার আযান চলছে — বন্ধ করুন" : "🔇 " + (BN_NAMES[pKey] || "") + " আযান বন্ধ করুন");
  }

  /* ══ MODAL & TABS ═══════════════════════════════════════════ */
  window.openRamadanQuran = function() {
    window.openPrayerTimes("ramadan");
  };

  window.openPrayerTimes = function(initialTab) {
    bmLoadSettings_();
    bmLoadFiredToday_();
    if (initialTab && ["today","ramadan","qibla","month"].indexOf(initialTab) !== -1) {
      bmPS.tab = initialTab;
    }
    var old = $id_("bmPrayerModal"); if (old) old.remove();

    var cityOpts = BD_CITIES.map(function(c){
      return '<option value="' + c.id + '">' + c.label + '</option>';
    }).join("");

    var modal = document.createElement("div");
    modal.id = "bmPrayerModal";
    modal.innerHTML = [
      '<div class="bm-p-box">',
        '<div class="bm-p-head">',
          '<div class="bm-p-head-row">',
            '<div class="bm-p-head-l">',
              '<div class="bm-p-head-icon"><i class="fas fa-mosque"></i></div>',
              '<div class="bm-p-head-text">',
                '<h3>নামাজ ও রমজান স্টুডিও</h3>',
                '<div class="bm-p-head-meta" id="bmPHijri">সময়সূচি প্রস্তুত হচ্ছে...</div>',
              '</div>',
            '</div>',
            '<div class="bm-p-head-r">',
              '<div class="bm-p-clock bm-num-ui" id="bmPLiveClock">--:--:--</div>',
              '<button class="bm-p-close" id="bmPClose" type="button" aria-label="বন্ধ করুন"><i class="fas fa-times"></i></button>',
            '</div>',
          '</div>',
        '</div>',
        '<div class="bm-p-tabs">',
          '<button type="button" class="bm-p-tab' + (bmPS.tab === "today" ? " on" : "") + '" data-ptab="today"><i class="fas fa-clock"></i><span>ওয়াক্ত</span></button>',
          '<button type="button" class="bm-p-tab' + (bmPS.tab === "ramadan" ? " on" : "") + '" data-ptab="ramadan"><i class="fas fa-moon"></i><span>রমজান</span></button>',
          '<button type="button" class="bm-p-tab' + (bmPS.tab === "qibla" ? " on" : "") + '" data-ptab="qibla"><i class="fas fa-compass"></i><span>কিবলা</span></button>',
          '<button type="button" class="bm-p-tab' + (bmPS.tab === "month" ? " on" : "") + '" data-ptab="month"><i class="fas fa-calendar-alt"></i><span>সূচি</span></button>',
        '</div>',
        '<div class="bm-p-body">',
          '<div class="bm-p-locbar">',
            '<div class="bm-p-locinfo">',
              '<div class="bm-p-locname" id="bmPLocLabel"><i class="fas fa-map-marker-alt"></i> লোকেশন লোড হচ্ছে...</div>',
              '<div class="bm-p-locsub bm-num-ui" id="bmPLocSub">বাংলাদেশ</div>',
            '</div>',
            '<div class="bm-p-locsel-row">',
              '<select class="bm-p-sel" id="bmPCitySel" aria-label="শহর নির্বাচন">' + cityOpts + '</select>',
              '<select class="bm-p-sel" id="bmPSchoolSel" aria-label="মাজহাব">',
                '<option value="1">হানাফি</option>',
                '<option value="0">শাফেয়ী</option>',
              '</select>',
            '</div>',
          '</div>',
          '<div id="bmPContent"><div class="bm-p-error"><i class="fas fa-spinner bm-p-spin"></i> সময়সূচি লোড হচ্ছে...</div></div>',
        '</div>',
      '</div>'
    ].join("");

    document.body.appendChild(modal);
    $id_("bmPClose").onclick = window.bmClosePrayerTimes;
    modal.addEventListener("click", function(e){ if (e.target === modal) window.bmClosePrayerTimes(); });

    modal.querySelectorAll(".bm-p-tab").forEach(function(btn){
      btn.onclick = function() {
        bmPS.tab = this.getAttribute("data-ptab") || "today";
        modal.querySelectorAll(".bm-p-tab").forEach(function(b){ b.classList.toggle("on", b === btn); });
        bmRenderActiveTab_();
      };
    });

    var savedLoc = bmLoadLoc_() || DEFAULT_LOC;
    bmPS.cityId = savedLoc.id || "dhaka";
    var citySel = $id_("bmPCitySel");
    if (citySel) citySel.value = bmPS.cityId;
    var schSel = $id_("bmPSchoolSel");
    if (schSel) schSel.value = String(bmPS.school);

    citySel.onchange = function() {
      var val = this.value;
      bmPS.cityId = val;
      if (val === "gps") { bmLocateGPS_(); return; }
      var found = BD_CITIES.filter(function(c){ return c.id === val; })[0];
      if (found) bmLoad_(found.id, found.lat, found.lon, found.label);
    };
    schSel.onchange = function() {
      bmPS.school = parseInt(this.value, 10) || 0;
      bmSaveSettings_();
      if (bmPS.lat != null) bmLoad_(bmPS.cityId, bmPS.lat, bmPS.lon, bmPS.label);
    };

    if (savedLoc.id === "gps" && !savedLoc.lat) bmLocateGPS_();
    else bmLoad_(savedLoc.id || "dhaka", savedLoc.lat, savedLoc.lon, savedLoc.label);
  };

  window.bmClosePrayerTimes = function() {
    try { if (bmPS.timer) { clearInterval(bmPS.timer); bmPS.timer = null; } } catch(e) {}
    bmStopCompass_();
    bmPauseQuran_();
    bmCloseFullscreenQuran_();
    bmReleaseWakeLock_();
    var m = $id_("bmPrayerModal");
    if (m && m.parentNode) m.parentNode.removeChild(m);
  };

  function bmLocateGPS_() {
    var lbl = $id_("bmPLocLabel");
    if (lbl) lbl.textContent = "📡 GPS লোকেশন খোঁজা হচ্ছে...";
    if (!navigator.geolocation) {
      bmLoad_(DEFAULT_LOC.id, DEFAULT_LOC.lat, DEFAULT_LOC.lon, DEFAULT_LOC.label);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      function(pos){ bmLoad_("gps", pos.coords.latitude, pos.coords.longitude, "বর্তমান GPS লোকেশন"); },
      function(){ bmLoad_(DEFAULT_LOC.id, DEFAULT_LOC.lat, DEFAULT_LOC.lon, DEFAULT_LOC.label); },
      { enableHighAccuracy:true, timeout:9000, maximumAge:300000 }
    );
  }

  function bmLoad_(cityId, lat, lon, label) {
    bmPS.cityId = cityId; bmPS.lat = lat; bmPS.lon = lon; bmPS.label = label; bmPS.tz = tz_();
    bmSaveLoc_(cityId, lat, lon, label);

    var q = calcQibla_(lat, lon);
    bmPS.qiblaDeg = q.deg; bmPS.qiblaDist = q.distKm;

    var lbl = $id_("bmPLocLabel"), sub = $id_("bmPLocSub");
    if (lbl) lbl.innerHTML = '<i class="fas fa-map-marker-alt"></i> ' + label;
    if (sub) sub.textContent = Number(lat).toFixed(2) + "°N, " + Number(lon).toFixed(2) + "°E";

    var cKey = LS_DATA_PFX + Number(lat).toFixed(3) + "_" + Number(lon).toFixed(3) + "_" + bmPS.school + "_" + bmPS.method + "_" + todayDateStr_();
    var entry = lsGet_(cKey);

    /* ১) ক্যাশ থাকলে দেখাও; নইলে সাথে সাথে নির্ভুল লোকাল গণনা দেখাও (শূন্য অপেক্ষা) */
    if (entry && entry.value && entry.value.success && entry.value.data) {
      bmApplyData_(entry.value.data, entry.ts);
    } else {
      var localData = computeLocalTimes_(new Date(), lat, lon, bmPS.school, bmPS.method);
      bmApplyData_(localData, Date.now());
    }

    /* ২) অনলাইন হলে নীরবে AlAdhan API থেকে অফিশিয়াল ডেটা নিয়ে আপডেট করো */
    fetchAlAdhanToday_(lat, lon, bmPS.method, bmPS.school)
      .then(function(res){
        lsSet_(cKey, res);
        bmApplyData_(res.data, Date.now());
      })
      .catch(function(){});
  }

  function bmApplyData_(d, savedTs) {
    bmPS.data = d;
    bmPS.dataDate = todayDateStr_();
    bmPS.savedTs = savedTs;

    var hijriEl = $id_("bmPHijri");
    if (hijriEl) {
      hijriEl.textContent = (d.hijriDate ? d.hijriDate + " " : "") + (d.hijriMonthName || "") + " " + (d.hijriYear || "") + " হিজরি  |  " + bn_(d.gregorianDate || "");
    }
    bmRenderActiveTab_();
    if (bmPS.timer) clearInterval(bmPS.timer);
    bmTick_();
    bmPS.timer = setInterval(bmTick_, 1000);
    bmStartTicker_();
    bmSyncNativeAlarms_();
  }

  function bmRenderActiveTab_() {
    var content = $id_("bmPContent");
    if (!content || !bmPS.data) return;
    if (bmPS.tab !== "qibla") bmStopCompass_();
    if (bmPS.tab === "today") bmRenderTodayTab_(content);
    else if (bmPS.tab === "ramadan") bmRenderRamadanTab_(content);
    else if (bmPS.tab === "qibla") bmRenderQiblaTab_(content);
    else bmRenderMonthTab_(content);
  }

  /* ══ TAB 1: TODAY'S PRAYERS + ADHAN STUDIO ══════════════════ */
  function bmRenderTodayTab_(content) {
    var d = bmPS.data;
    var isRamadan = String(d.hijriMonth) === "9";
    var calSehri = bmGetCalSehri_(d), calIftar = bmGetCalIftar_(d);
    var ssTime = d.sunset || d.maghrib;
    var prayers = [
      { key:"fajr",    ar:ARABIC.fajr,    bn:"ফজর",    time:d.fajr,    end:addMinsHHMM_(d.sunrise, -1) },
      { key:"dhuhr",   ar:ARABIC.dhuhr,   bn:"যোহর",   time:d.dhuhr,   end:addMinsHHMM_(d.asr, -1) },
      { key:"asr",     ar:ARABIC.asr,     bn:"আসর",    time:d.asr,     end:addMinsHHMM_(ssTime, -1) },
      { key:"maghrib", ar:ARABIC.maghrib, bn:"মাগরিব", time:d.maghrib, end:addMinsHHMM_(d.isha, -1), special:true },
      { key:"isha",    ar:ARABIC.isha,    bn:"এশা",    time:d.isha,    end:addMinsHHMM_(d.fajr, -1) }
    ];
    var forbids = [
      { lbl:"🌅 সূর্যোদয় (ভোর)", start:d.sunrise, end:addMinsHHMM_(d.sunrise, 15), note:"ইশরাকের আগ পর্যন্ত" },
      { lbl:"☀️ ঠিক দ্বিপ্রহর", start:addMinsHHMM_(d.dhuhr, -10), end:d.dhuhr, note:"যোহরের ১০মিঃ আগে" },
      { lbl:"🌇 সূর্যাস্ত (সন্ধ্যা)", start:addMinsHHMM_(ssTime, -15), end:ssTime, note:"মাগরিবের ১৫মিঃ আগে" }
    ];
    var trackOpts = Object.keys(AZAN_TRACKS).map(function(k){
      return '<option value="' + k + '"' + (bmPS.azanSettings.track === k ? " selected" : "") + '>' + AZAN_TRACKS[k].name + '</option>';
    }).join("");
    var togglesHtml = AZAN_KEYS.map(function(key){
      var on = key === "iftar" ? bmIftarOn_(isRamadan) : !!bmPS.azanSettings[key];
      return '<button type="button" class="bm-p-azan-toggle-btn' + (on ? " on" : "") + '" id="bmATgl_' + key + '">' +
        '<span class="bm-p-azan-toggle-dot"></span>' + (key === "iftar" ? "🌙 " : "") + BN_LABEL[key] + '</button>';
    }).join("");

    content.innerHTML = [
      '<div class="bm-p-hero">',
        '<div class="bm-p-hero-top">',
          '<div>',
            '<div class="bm-p-next-label">পরবর্তী ওয়াক্ত</div>',
            '<div class="bm-p-next-name" id="bmPNextName">—</div>',
            '<div class="bm-p-hero-cur bm-num-ui" id="bmPCurrentWaqt"></div>',
          '</div>',
          '<div class="bm-p-next-cd bm-num-ui" id="bmPNextCd">--:--:--</div>',
        '</div>',
        '<div class="bm-p-progress"><div class="bm-p-progress-fill" id="bmPProgress" style="width:0%"></div></div>',
      '</div>',

      '<div class="bm-p-makruh" id="bmPMakruhBar"></div>',

      '<div class="bm-p-iftar-bar" id="bmPIftarBar">',
        '<span class="bm-p-iftar-label" id="bmPIftarLabel"></span>',
        '<span class="bm-p-iftar-cd bm-num-ui" id="bmPIftarCd"></span>',
      '</div>',

      '<div class="bm-p-grid">',
        prayers.map(function(p){
          return '<div class="bm-p-card' + (p.special ? " maghrib-card" : "") + '" data-prayer="' + p.key + '">' +
            '<div class="bm-p-arabic">' + p.ar + '</div>' +
            '<div class="bm-p-name">' + p.bn + '</div>' +
            '<div class="bm-p-time bm-num-ui"><span class="bm-p-lbl-s">শুরু:</span> ' + fmt12_(p.time) + '</div>' +
            '<div class="bm-p-range bm-num-ui"><span class="bm-p-lbl-s">শেষ:</span> ' + fmt12_(p.end) + '</div>' +
            '<div class="bm-p-card-cd bm-num-ui" id="bmCd_' + p.key + '">--:--:--</div>' +
          '</div>';
        }).join(""),
      '</div>',

      '<div class="bm-p-forbid-box">',
        '<div class="bm-p-forbid-head">',
          '<span>⛔ নামাজের নিষিদ্ধ সময় (৩ ওয়াক্ত)</span>',
          '<span class="bm-p-forbid-sub">এই সময়ে নামাজ পড়া মাকরূহ</span>',
        '</div>',
        '<div class="bm-p-forbid-grid">',
          forbids.map(function(f, idx){
            return '<div class="bm-p-forbid-item" id="bmForbid_' + idx + '">' +
              '<span class="bm-p-forbid-lbl">' + f.lbl + '</span>' +
              '<span class="bm-p-forbid-time bm-num-ui">' + fmt12_(f.start) + ' – ' + fmt12_(f.end) + '</span>' +
              '<span class="bm-p-forbid-note">' + f.note + '</span>' +
            '</div>';
          }).join(""),
        '</div>',
      '</div>',

      '<div class="bm-p-extras">',
        '<div class="bm-p-extra-item"><label>সেহরির শেষ</label><b class="bm-num-ui">' + fmt12_(calSehri) + '</b></div>',
        '<div class="bm-p-extra-item"><label>ইফতারের সময়</label><b class="bm-num-ui">' + fmt12_(calIftar) + '</b></div>',
        '<div class="bm-p-extra-item"><label>সূর্যোদয়</label><b class="bm-num-ui">' + fmt12_(d.sunrise) + '</b></div>',
        '<div class="bm-p-extra-item"><label>তাহাজ্জুদ</label><b class="bm-num-ui">' + fmt12_(d.tahajjud) + '</b></div>',
      '</div>',

      isRamadan ? [
        '<div class="bm-p-ramadan show">',
          '<div class="bm-p-ramadan-head"><i class="fas fa-moon"></i> পবিত্র রমজানুল মোবারক</div>',
          '<div class="bm-p-ramadan-row">',
            '<div><label>সেহরির শেষ</label><b class="bm-num-ui">' + fmt12_(calSehri) + '</b></div>',
            '<div><label>ইফতারের সময়</label><b class="bm-num-ui">' + fmt12_(calIftar) + '</b></div>',
          '</div>',
        '</div>'
      ].join("") : "",

      '<div class="bm-p-azan-panel">',
        '<div class="bm-p-azan-header">',
          '<span class="bm-p-azan-title"><i class="fas fa-bell"></i> অটো আযান ও সতর্কতা</span>',
          '<div class="bm-p-azan-head-btns">',
            '<button type="button" class="bm-p-test-btn" id="bmPTestAzanBtn"><i class="fas fa-volume-up"></i> আযান টেস্ট</button>',
            '<button type="button" class="bm-p-mini-btn" id="bmPAllOnBtn">সব চালু</button>',
            '<button type="button" class="bm-p-mini-btn" id="bmPAllOffBtn">সব বন্ধ</button>',
            '<button type="button" class="bm-p-mini-btn" id="bmPCopySchedBtn"><i class="fas fa-copy"></i> কপি</button>',
          '</div>',
        '</div>',
        '<div class="bm-p-azan-body">',
          '<div class="bm-p-azan-controls">',
            '<div class="bm-p-ctrl">',
              '<label for="bmPTrackSel">মুয়াজ্জিন / আযান সুর</label>',
              '<select class="bm-p-sel" id="bmPTrackSel">' + trackOpts + '</select>',
            '</div>',
            '<div class="bm-p-ctrl">',
              '<label for="bmPPreSel">ওয়াক্তের আগে সতর্কতা</label>',
              '<select class="bm-p-sel" id="bmPPreSel">',
                '<option value="0"' + (bmPS.azanSettings.preMin === 0 ? " selected" : "") + '>বন্ধ</option>',
                '<option value="5"' + (bmPS.azanSettings.preMin === 5 ? " selected" : "") + '>৫ মিনিট আগে</option>',
                '<option value="10"' + (bmPS.azanSettings.preMin === 10 ? " selected" : "") + '>১০ মিনিট আগে</option>',
                '<option value="15"' + (bmPS.azanSettings.preMin === 15 ? " selected" : "") + '>১৫ মিনিট আগে</option>',
              '</select>',
            '</div>',
            '<div class="bm-p-ctrl">',
              '<label for="bmPVolRange">শব্দের মাত্রা (<span id="bmPVolVal">' + bn_(Math.round((bmPS.azanSettings.volume || 0.9) * 100)) + '%</span>)</label>',
              '<input type="range" id="bmPVolRange" min="10" max="100" step="5" value="' + Math.round((bmPS.azanSettings.volume || 0.9) * 100) + '">',
            '</div>',
          '</div>',
          '<div class="bm-p-azan-toggles">' + togglesHtml + '</div>',
          '<div class="bm-p-azan-foot">',
            '<button type="button" class="bm-p-notif-btn" id="bmPNotifBtn"><i class="fas fa-bell"></i> নোটিফিকেশন চালু</button>',
            '<span class="bm-p-cache-status">' + (d.source === "aladhan" ? "AlAdhan লাইভ" : "অফলাইন হিসাব") + (bmPS.savedTs ? "  |  " + fmtSavedTime_(bmPS.savedTs) : "") + '</span>',
          '</div>',
        '</div>',
      '</div>'
    ].join("");

    bmUpdateTestBtn_();
    $id_("bmPTestAzanBtn").onclick = function() {
      bmEnsureAudioCtx_();
      if (bmPS.isPlaying) { bmStopAzan_(); return; }
      bmPlayAzanStream_(true, "টেস্ট আযান বন্ধ করুন");
    };
    $id_("bmPAllOnBtn").onclick = function() {
      PRAYER_KEYS.forEach(function(k){ bmPS.azanSettings[k] = true; });
      bmPS.azanSettings.iftar = true;
      bmSaveSettings_();
      bmRenderTodayTab_(content);
      bmTick_();
    };
    $id_("bmPAllOffBtn").onclick = function() {
      PRAYER_KEYS.forEach(function(k){ bmPS.azanSettings[k] = false; });
      bmPS.azanSettings.iftar = false;
      bmSaveSettings_();
      bmRenderTodayTab_(content);
      bmTick_();
    };
    $id_("bmPCopySchedBtn").onclick = function() {
      var btn = this;
      var txt = "আজকের নামাজের সময়সূচি (" + bmPS.label + ")\n" +
        "তারিখ: " + (d.gregorianDate || "") + "\n" +
        "• ফজর: " + fmt12_(d.fajr) + " – " + fmt12_(addMinsHHMM_(d.sunrise, -1)) +
        "\n• সূর্যোদয়: " + fmt12_(d.sunrise) +
        "\n• যোহর: " + fmt12_(d.dhuhr) + " – " + fmt12_(addMinsHHMM_(d.asr, -1)) +
        "\n• আসর: " + fmt12_(d.asr) + " – " + fmt12_(addMinsHHMM_(ssTime, -1)) +
        "\n• মাগরিব: " + fmt12_(d.maghrib) + " – " + fmt12_(addMinsHHMM_(d.isha, -1)) +
        "\n• এশা: " + fmt12_(d.isha) + " – " + fmt12_(addMinsHHMM_(d.fajr, -1)) +
        "\n\n⛔ নামাজের নিষিদ্ধ সময়:\n" +
        "• সূর্যোদয়: " + fmt12_(d.sunrise) + " – " + fmt12_(addMinsHHMM_(d.sunrise, 15)) +
        "\n• ঠিক দ্বিপ্রহর: " + fmt12_(addMinsHHMM_(d.dhuhr, -10)) + " – " + fmt12_(d.dhuhr) +
        "\n• সূর্যাস্ত: " + fmt12_(addMinsHHMM_(ssTime, -15)) + " – " + fmt12_(ssTime);
      try {
        navigator.clipboard.writeText(txt).then(function(){
          btn.innerHTML = '<i class="fas fa-check"></i> কপি হয়েছে';
          setTimeout(function(){ btn.innerHTML = '<i class="fas fa-copy"></i> কপি'; }, 1800);
        });
      } catch(e) {}
    };
    $id_("bmPTrackSel").onchange = function() { bmPS.azanSettings.track = this.value; bmSaveSettings_(); };
    $id_("bmPPreSel").onchange = function() { bmPS.azanSettings.preMin = parseInt(this.value, 10) || 0; bmSaveSettings_(); };
    $id_("bmPVolRange").oninput = function() {
      var v = parseInt(this.value, 10) / 100;
      bmPS.azanSettings.volume = v;
      var vv = $id_("bmPVolVal"); if (vv) vv.textContent = bn_(this.value) + "%";
      var a = $id_("bmAzanAudioGlobal"); if (a) a.volume = v;
      bmSaveSettings_();
    };

    var notifBtn = $id_("bmPNotifBtn");
    var hasNativeApk = !!(window.BmAndroid && window.BmAndroid.syncPrayerAlarms);
    if (hasNativeApk) {
      notifBtn.innerHTML = '<i class="fas fa-shield-alt"></i> অ্যাপ অনুমতি / ব্যাটারি';
      notifBtn.onclick = function() {
        try { window.BmAndroid.openNotificationSettings(); } catch(e) {}
      };
    } else {
      if (window.Notification && Notification.permission === "granted") {
        notifBtn.innerHTML = '<i class="fas fa-check"></i> নোটিফিকেশন চালু';
      }
      notifBtn.onclick = function() {
        if (window.Notification) {
          Notification.requestPermission().then(function(p){
            if (p === "granted") notifBtn.innerHTML = '<i class="fas fa-check"></i> নোটিফিকেশন চালু';
          }).catch(function(){});
        }
      };
    }

    AZAN_KEYS.forEach(function(key){
      var btn = $id_("bmATgl_" + key);
      if (!btn) return;
      btn.onclick = function() {
        bmEnsureAudioCtx_();
        if (key === "iftar") bmPS.azanSettings.iftar = !bmIftarOn_(isRamadan);
        else bmPS.azanSettings[key] = !bmPS.azanSettings[key];
        bmSaveSettings_();
        if (bmPS.azanSettings[key]) {
          try {
            var a = bmGetAudio_(); a.muted = true;
            a.play().then(function(){ a.pause(); a.currentTime = 0; a.muted = false; }).catch(function(){ a.muted = false; });
          } catch(e) {}
          bmHideArmBar_();
        }
        bmRenderTodayTab_(content);
        bmTick_();
      };
    });
  }

  /* ══ QURAN ENGINE (আরবি তিলাওয়াত + বাংলা অর্থ ও পাঠ) ════════ */
  var QURAN_SURAHS = [
    ["আল-ফাতিহা",7],["আল-বাকারা",286],["আলে ইমরান",200],["আন-নিসা",176],["আল-মায়িদাহ",120],
    ["আল-আনআম",165],["আল-আরাফ",206],["আল-আনফাল",75],["আত-তাওবাহ",129],["ইউনুস",109],
    ["হুদ",123],["ইউসুফ",111],["আর-রাদ",43],["ইবরাহিম",52],["আল-হিজর",99],
    ["আন-নাহল",128],["বনী ইসরাঈল",111],["আল-কাহফ",110],["মারইয়াম",98],["ত্বহা",135],
    ["আল-আম্বিয়া",112],["আল-হাজ্জ",78],["আল-মুমিনুন",118],["আন-নূর",64],["আল-ফুরকান",77],
    ["আশ-শুআরা",227],["আন-নামল",93],["আল-কাসাস",88],["আল-আনকাবুত",69],["আর-রূম",60],
    ["লুকমান",34],["আস-সাজদাহ",30],["আল-আহযাব",73],["সাবা",54],["ফাতির",45],
    ["ইয়াসিন",83],["আস-সাফফাত",182],["সাদ",88],["আয-যুমার",75],["আল-মুমিন",85],
    ["হা-মীম সাজদাহ",54],["আশ-শূরা",53],["আয-যুখরুফ",89],["আদ-দুখান",59],["আল-জাসিয়াহ",37],
    ["আল-আহকাফ",35],["মুহাম্মদ",38],["আল-ফাতহ",29],["আল-হুজুরাত",18],["ক্বাফ",45],
    ["আয-যারিয়াত",60],["আত-তূর",49],["আন-নাজম",62],["আল-ক্বামার",55],["আর-রহমান",78],
    ["আল-ওয়াকিয়াহ",96],["আল-হাদীদ",29],["আল-মুজাদালাহ",22],["আল-হাশর",24],["আল-মুমতাহিনাহ",13],
    ["আস-সাফ",14],["আল-জুমুআহ",11],["আল-মুনাফিকূন",11],["আত-তাগাবুন",18],["আত-তালাক",12],
    ["আত-তাহরীম",12],["আল-মুলক",30],["আল-ক্বালাম",52],["আল-হাক্কাহ",52],["আল-মাআরিজ",44],
    ["নূহ",28],["আল-জিন",28],["আল-মুযযাম্মিল",20],["আল-মুদ্দাসসির",56],["আল-ক্বিয়ামাহ",40],
    ["আদ-দাহর",31],["আল-মুরসালাত",50],["আন-নাবা",40],["আন-নাযিআত",46],["আবাসা",42],
    ["আত-তাকভীর",29],["আল-ইনফিতার",19],["আল-মুতাফফিফীন",36],["আল-ইনশিকাক",25],["আল-বুরূজ",22],
    ["আত-তারিক",17],["আল-আলা",19],["আল-গাশিয়াহ",26],["আল-ফাজর",30],["আল-বালাদ",20],
    ["আশ-শামস",15],["আল-লাইল",21],["আদ-দুহা",11],["আল-ইনশিরাহ",8],["আত-তীন",8],
    ["আল-আলাক",19],["আল-ক্বদর",5],["আল-বাইয়্যিনাহ",8],["আয-যিলযাল",8],["আল-আদিয়াত",11],
    ["আল-ক্বারিয়াহ",11],["আত-তাকাসুর",8],["আল-আসর",3],["আল-হুমাযাহ",9],["আল-ফীল",5],
    ["কুরাইশ",4],["আল-মাউন",7],["আল-কাওসার",3],["আল-কাফিরূন",6],["আন-নাসর",3],
    ["আল-লাহাব",5],["আল-ইখলাস",4],["আল-ফালাক",5],["আন-নাস",6]
  ];
  var QURAN_BUNDLED = {
    1: {
      ar: ["بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ","الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ","الرَّحْمَٰنِ الرَّحِيمِ","مَالِكِ يَوْمِ الدِّينِ","إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ","اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ","صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"],
      bn: ["শুরু করছি পরম করুণাময় অসীম দয়ালু আল্লাহর নামে।","সমস্ত প্রশংসা জগতসমূহের প্রতিপালক আল্লাহর জন্য।","তিনি পরম করুণাময়, অতিশয় দয়ালু।","প্রতিদান দিবসের একমাত্র মালিক।","আমরা একমাত্র আপনারই ইবাদত করি এবং শুধু আপনারই সাহায্য প্রার্থনা করি।","আমাদেরকে সরল-সঠিক পথ প্রদর্শন করুন।","তাদের পথ, যাদের প্রতি আপনি অনুগ্রহ করেছেন; তাদের পথ নয় যারা অভিশপ্ত ও পথভ্রষ্ট হয়েছে।"]
    },
    112: {
      ar: ["قُلْ هُوَ اللَّهُ أَحَدٌ","اللَّهُ الصَّمَدُ","لَمْ يَلِدْ وَلَمْ يُولَدْ","وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ"],
      bn: ["বলুন, তিনি আল্লাহ, এক ও অদ্বিতীয়।","আল্লাহ অমুখাপেক্ষী, সকলে তাঁর মুখাপেক্ষী।","তিনি কাউকে জন্ম দেননি এবং কারো থেকে জন্ম নেননি।","আর তাঁর সমতুল্য কেউ নেই।"]
    },
    113: {
      ar: ["قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ","مِن شَرِّ مَا خَلَقَ","وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ","وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ","وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ"],
      bn: ["বলুন, আমি আশ্রয় প্রার্থনা করছি ভোরের প্রতিপালকের কাছে।","তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে।","অন্ধকার রাত্রির অনিষ্ট থেকে যখন তা গভীর হয়।","গ্রন্থিতে ফুঁকদানকারী জাদুকরদের অনিষ্ট থেকে।","এবং হিংসুকের অনিষ্ট থেকে যখন সে হিংসা করে।"]
    },
    114: {
      ar: ["قُلْ أَعُوذُ بِرَبِّ النَّاسِ","مَلِكِ النَّاسِ","إِلَٰهِ النَّاسِ","مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ","الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ","مِنَ الْجِنَّةِ وَالنَّاسِ"],
      bn: ["বলুন, আমি আশ্রয় নিচ্ছি মানুষের প্রতিপালকের।","মানুষের অধিপতির।","মানুষের একমাত্র উপাস্যের।","আত্মগোপনকারী কুমন্ত্রণাদাতার অনিষ্ট থেকে।","যে মানুষের অন্তরে কুমন্ত্রণা দেয়।","জিন ও মানুষের মধ্য থেকে।"]
    }
  };
  var QURAN_RECITERS = [
    { id:"ar.alafasy", name:"মিশারি রশিদ আল-আফাসি" },
    { id:"ar.husary",  name:"মাহমুদ খলিল আল-হুসারি" },
    { id:"ar.minshawi",name:"সিদ্দিক আল-মিনশাওয়ি" }
  ];
  var QURAN_QUICK = [
    { s:1, n:"ফাতিহা" },{ s:36, n:"ইয়াসিন" },{ s:55, n:"আর-রহমান" },
    { s:56, n:"ওয়াকিয়াহ" },{ s:67, n:"মুলক" },{ s:97, n:"ক্বদর" },
    { s:112, n:"ইখলাস" },{ s:113, n:"ফালাক" },{ s:114, n:"নাস" }
  ];

  var bmQS = {
    surah:1, ayah:1, mode:"ar_bn", reciter:"ar.alafasy",
    autoNext:true, repeatAyah:false, fontScale:1, animEnabled:true,
    playing:false, phase:"", playGen:0, cache:{},
    bnTmr:null, fsOpen:false
  };
  (function(){
    try {
      var p = JSON.parse(localStorage.getItem(LS_QURAN_PREF) || "null");
      if (p) {
        if (p.surah >= 1 && p.surah <= 114) bmQS.surah = p.surah;
        if (p.ayah >= 1) bmQS.ayah = p.ayah;
        if (p.mode) bmQS.mode = p.mode;
        if (p.reciter) bmQS.reciter = p.reciter;
        if (typeof p.autoNext === "boolean") bmQS.autoNext = p.autoNext;
        if (typeof p.fontScale === "number") bmQS.fontScale = Math.max(0.8, Math.min(1.4, p.fontScale));
        if (typeof p.animEnabled === "boolean") bmQS.animEnabled = p.animEnabled;
      }
    } catch(e) {}
  })();

  function bmSaveQuranPref_() {
    try {
      localStorage.setItem(LS_QURAN_PREF, JSON.stringify({
        surah: bmQS.surah, ayah: bmQS.ayah, mode: bmQS.mode,
        reciter: bmQS.reciter, autoNext: bmQS.autoNext,
        fontScale: bmQS.fontScale, animEnabled: bmQS.animEnabled
      }));
    } catch(e) {}
  }
  function bmQuranGlobalAyah_(surah, ayah) {
    var sum = 0;
    for (var i = 0; i < surah - 1 && i < QURAN_SURAHS.length; i++) sum += QURAN_SURAHS[i][1];
    return sum + ayah;
  }
  function bmGetQuranAudio_() {
    var a = $id_("bmQuranAudioGlobal");
    if (!a) {
      a = document.createElement("audio");
      a.id = "bmQuranAudioGlobal";
      a.preload = "auto";
      document.body.appendChild(a);
    }
    return a;
  }
  function bmStopQuranTimers_() {
    if (bmQS.bnTmr) { clearTimeout(bmQS.bnTmr); bmQS.bnTmr = null; }
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch(e) {}
    try {
      var a = $id_("bmQuranAudioGlobal");
      if (a) { a.pause(); a.onended = null; a.onerror = null; }
    } catch(e) {}
  }
  function bmRequestWakeLock_() {
    try {
      if (navigator.wakeLock && !bmPS.wakeLock) {
        navigator.wakeLock.request("screen").then(function(wl){
          bmPS.wakeLock = wl;
          wl.addEventListener("release", function(){ bmPS.wakeLock = null; bmUpdateQuranViews_(); });
          bmUpdateQuranViews_();
        }).catch(function(){});
      }
    } catch(e) {}
  }
  function bmReleaseWakeLock_() {
    try { if (bmPS.wakeLock) { bmPS.wakeLock.release(); bmPS.wakeLock = null; } } catch(e) {}
  }
  function bmFetchSurah_(surah) {
    if (bmQS.cache[surah]) return Promise.resolve(bmQS.cache[surah]);
    try {
      var ls = localStorage.getItem(LS_QURAN_CACHE + surah);
      if (ls) {
        var parsed = JSON.parse(ls);
        if (parsed && Array.isArray(parsed.ar) && parsed.ar.length) {
          bmQS.cache[surah] = parsed;
          return Promise.resolve(parsed);
        }
      }
    } catch(e) {}
    var ctrl = window.AbortController ? new AbortController() : null;
    var tid = ctrl ? setTimeout(function(){ ctrl.abort(); }, 10000) : null;
    return fetch("https://api.alquran.cloud/v1/surah/" + surah + "/editions/quran-uthmani,bn.bengali", ctrl ? { signal: ctrl.signal } : {})
      .then(function(res){ if (tid) clearTimeout(tid); return res.json(); })
      .then(function(json){
        if (!json || json.code !== 200 || !Array.isArray(json.data) || json.data.length < 2) throw new Error("quran_err");
        var arAyahs = (json.data[0].ayahs || []).map(function(x){ return x.text || ""; });
        var bnAyahs = (json.data[1].ayahs || []).map(function(x){ return x.text || ""; });
        var obj = { ar: arAyahs, bn: bnAyahs };
        bmQS.cache[surah] = obj;
        try { localStorage.setItem(LS_QURAN_CACHE + surah, JSON.stringify(obj)); } catch(e) {}
        return obj;
      })
      .catch(function(){
        if (QURAN_BUNDLED[surah]) { bmQS.cache[surah] = QURAN_BUNDLED[surah]; return QURAN_BUNDLED[surah]; }
        throw new Error("offline");
      });
  }
  function bmSpeakBangla_(text, gen, onDone) {
    var words = String(text || "").trim().split(/\s+/).length;
    var fallbackMs = Math.max(2800, Math.min(12000, words * 430));
    var synth = window.speechSynthesis;
    if (!synth || typeof SpeechSynthesisUtterance === "undefined") {
      bmQS.bnTmr = setTimeout(function(){ if (bmQS.playGen === gen) onDone(); }, fallbackMs);
      return;
    }
    try { synth.cancel(); } catch(e) {}
    var voices = [];
    try { voices = synth.getVoices() || []; } catch(e) {}
    var bnVoice = voices.filter(function(v){ return /bn/i.test(v.lang || ""); })[0] || null;
    if (voices.length > 0 && !bnVoice) {
      /* ডিভাইসে বাংলা TTS ভয়েস না থাকলে স্পষ্টভাবে পর্দায় পড়ার সময় দিয়ে পরের আয়াতে যাবে */
      bmQS.bnTmr = setTimeout(function(){ if (bmQS.playGen === gen) onDone(); }, fallbackMs);
      return;
    }
    var finished = false;
    function finishOnce() {
      if (finished) return;
      finished = true;
      if (bmQS.bnTmr) { clearTimeout(bmQS.bnTmr); bmQS.bnTmr = null; }
      if (bmQS.playGen === gen) onDone();
    }
    var utt = new SpeechSynthesisUtterance(text);
    utt.lang = bnVoice ? bnVoice.lang : "bn-BD";
    if (bnVoice) utt.voice = bnVoice;
    utt.rate = 0.94;
    utt.onend = finishOnce;
    utt.onerror = finishOnce;
    bmQS.bnTmr = setTimeout(finishOnce, Math.max(6000, fallbackMs + 4500));
    try { synth.speak(utt); } catch(e) { finishOnce(); }
  }
  function bmUpdateQuranViews_() {
    var info = QURAN_SURAHS[bmQS.surah - 1] || ["সূরা", 7];
    var data = bmQS.cache[bmQS.surah] || QURAN_BUNDLED[bmQS.surah] || null;
    var idx = Math.max(0, Math.min(info[1] - 1, bmQS.ayah - 1));
    var arTxt = data && data.ar[idx] ? data.ar[idx] : "আরবি আয়াত লোড হচ্ছে...";
    var bnTxt = data && data.bn[idx] ? data.bn[idx] : "বাংলা অর্থ লোড হচ্ছে...";
    var metaTxt = "সূরা " + bn_(bmQS.surah) + ": " + info[0] + "  |  আয়াত " + bn_(bmQS.ayah) + " / " + bn_(info[1]);
    var phaseTxt = bmQS.phase || (bmQS.playing ? "তিলাওয়াত চলছে..." : "শুরু করতে নিচের প্লে বাটনে ট্যাপ করুন");

    var isMob = (window.innerWidth || 800) <= 640;
    ["bmQMeta","bmFsMeta"].forEach(function(id){ var el = $id_(id); if (el) el.textContent = metaTxt; });
    ["bmQAr","bmFsAr"].forEach(function(id){
      var el = $id_(id);
      if (el) { el.textContent = arTxt; el.style.fontSize = Math.round((id === "bmFsAr" ? (isMob ? 26 : 34) : 22) * bmQS.fontScale) + "px"; }
    });
    ["bmQBn","bmFsBn"].forEach(function(id){
      var el = $id_(id);
      if (el) { el.textContent = bnTxt; el.style.fontSize = Math.round((id === "bmFsBn" ? (isMob ? 17 : 21) : 15.5) * bmQS.fontScale) + "px"; }
    });
    ["bmQPhase","bmFsPhase"].forEach(function(id){ var el = $id_(id); if (el) el.textContent = phaseTxt; });

    var pBtn = $id_("bmQPlayBtn");
    if (pBtn) pBtn.innerHTML = bmQS.playing ? '<i class="fas fa-pause"></i> বিরতি' : '<i class="fas fa-play"></i> শুরু করুন';
    var fsPBtn = $id_("bmFsPlayBtn");
    if (fsPBtn) fsPBtn.innerHTML = bmQS.playing ? '<i class="fas fa-pause"></i> বিরতি' : '<i class="fas fa-play"></i> প্লে করুন';

    ["bmQRepeatBtn","bmFsRepeatBtn"].forEach(function(id){ var e = $id_(id); if (e) e.classList.toggle("on", !!bmQS.repeatAyah); });
    ["bmQAutoBtn","bmFsAutoBtn"].forEach(function(id){ var e = $id_(id); if (e) e.classList.toggle("on", !!bmQS.autoNext); });
    ["bmQWakeBtn","bmFsWakeBtn"].forEach(function(id){ if ($id_(id)) $id_(id).classList.toggle("on", !!bmPS.wakeLock); });

    document.querySelectorAll(".bm-q-chip").forEach(function(c){
      c.classList.toggle("on", parseInt(c.getAttribute("data-qs"), 10) === bmQS.surah);
    });
    if ($id_("bmQSurahSel")) $id_("bmQSurahSel").value = String(bmQS.surah);
    if ($id_("bmFsSurahSel")) $id_("bmFsSurahSel").value = String(bmQS.surah);
    if ($id_("bmQModeSel")) $id_("bmQModeSel").value = bmQS.mode;
    if ($id_("bmFsModeSel")) $id_("bmFsModeSel").value = bmQS.mode;
    if ($id_("bmQReciterSel")) $id_("bmQReciterSel").value = bmQS.reciter;
    if ($id_("bmFsReciterSel")) $id_("bmFsReciterSel").value = bmQS.reciter;

    var fs = $id_("bmIftarQuranScreen");
    if (fs) {
      fs.classList.toggle("is-playing", !!bmQS.playing);
      fs.classList.toggle("anim-off", !bmQS.animEnabled);
      if (fs.getAttribute("data-anim-surah") !== String(bmQS.surah)) {
        bmApplyFsBgAnim_(fs, bmQS.surah);
      }
    }
    if ($id_("bmFsAnimBtn")) $id_("bmFsAnimBtn").classList.toggle("on", !!bmQS.animEnabled);
  }
  function bmAdvanceAyah_(step) {
    var total = (QURAN_SURAHS[bmQS.surah - 1] || ["", 7])[1];
    var nextA = bmQS.ayah + step;
    if (nextA > total) {
      if (bmQS.surah < 114) { bmQS.surah++; bmQS.ayah = 1; }
      else { bmQS.surah = 1; bmQS.ayah = 1; }
    } else if (nextA < 1) {
      bmQS.surah = bmQS.surah > 1 ? bmQS.surah - 1 : 114;
      bmQS.ayah = (QURAN_SURAHS[bmQS.surah - 1] || ["", 7])[1];
    } else {
      bmQS.ayah = nextA;
    }
    bmSaveQuranPref_();
  }
  function bmPlayCurrentAyah_() {
    bmStopQuranTimers_();
    bmQS.playing = true;
    var gen = ++bmQS.playGen;
    bmQS.phase = "আয়াত লোড হচ্ছে...";
    bmUpdateQuranViews_();

    bmFetchSurah_(bmQS.surah).then(function(data){
      if (bmQS.playGen !== gen) return;
      var idx = Math.max(0, Math.min(data.ar.length - 1, bmQS.ayah - 1));
      var bnLine = data.bn[idx] || "";
      bmUpdateQuranViews_();

      function finishVerse() {
        if (bmQS.playGen !== gen || !bmQS.playing) return;
        if (bmQS.repeatAyah) { bmPlayCurrentAyah_(); return; }
        if (bmQS.autoNext) { bmAdvanceAyah_(1); bmPlayCurrentAyah_(); }
        else { bmStopQuran_(); }
      }
      function playArabic(thenFn) {
        bmQS.phase = "🔊 আরবি তিলাওয়াত চলছে...";
        bmUpdateQuranViews_();
        var gNum = bmQuranGlobalAyah_(bmQS.surah, bmQS.ayah);
        var urls = [
          "https://cdn.islamic.network/quran/audio/128/" + bmQS.reciter + "/" + gNum + ".mp3",
          "https://cdn.islamic.network/quran/audio/64/" + bmQS.reciter + "/" + gNum + ".mp3"
        ];
        var a = bmGetQuranAudio_(), uIdx = 0;
        function tryAudio() {
          if (bmQS.playGen !== gen) return;
          if (uIdx >= urls.length) {
            bmQS.phase = "📖 পর্দায় আয়াত ও বাংলা অর্থ দেখুন";
            bmUpdateQuranViews_();
            bmQS.bnTmr = setTimeout(thenFn, 3800);
            return;
          }
          a.src = urls[uIdx++];
          a.currentTime = 0;
          a.onerror = tryAudio;
          a.onended = function(){ if (bmQS.playGen === gen) thenFn(); };
          var p = a.play();
          if (p && p.catch) p.catch(function(){ tryAudio(); });
        }
        tryAudio();
      }
      if (bmQS.mode === "bn") {
        bmQS.phase = "🇧🇩 বাংলা অর্থ পাঠ চলছে...";
        bmUpdateQuranViews_();
        bmSpeakBangla_(bnLine, gen, finishVerse);
      } else if (bmQS.mode === "ar") {
        playArabic(finishVerse);
      } else {
        playArabic(function(){
          if (bmQS.playGen !== gen || !bmQS.playing) return;
          bmQS.phase = "🇧🇩 বাংলা অর্থ পাঠ চলছে...";
          bmUpdateQuranViews_();
          bmSpeakBangla_(bnLine, gen, finishVerse);
        });
      }
    }).catch(function(){
      if (bmQS.playGen !== gen) return;
      bmQS.phase = "⚠️ অফলাইনে আছেন — সূরা ১, ১১২-১১৪ বিনা ইন্টারনেটে শুনতে পারবেন";
      bmQS.playing = false;
      bmUpdateQuranViews_();
    });
  }
  function bmPauseQuran_() {
    bmQS.playGen++;
    bmQS.playing = false;
    bmQS.phase = "⏸ বিরতি দেওয়া হয়েছে";
    bmStopQuranTimers_();
    bmUpdateQuranViews_();
  }
  function bmStopQuran_() {
    bmPauseQuran_();
    bmQS.ayah = 1;
    bmQS.phase = "⏹ থামানো হয়েছে";
    bmSaveQuranPref_();
    bmUpdateQuranViews_();
  }
  var FS_ISLAMIC_PALETTES = [
    { c1:"rgba(16,185,129,.25)",  c2:"rgba(251,191,36,.22)",  glow:"rgba(16,185,129,.14)",  s1:"#34d399", s2:"#fbbf24" },
    { c1:"rgba(56,189,248,.24)",  c2:"rgba(251,191,36,.20)",  glow:"rgba(56,189,248,.13)",  s1:"#38bdf8", s2:"#fde68a" },
    { c1:"rgba(20,184,166,.25)",  c2:"rgba(245,158,11,.21)",  glow:"rgba(45,212,191,.13)",  s1:"#2dd4bf", s2:"#fcd34d" },
    { c1:"rgba(129,140,248,.24)", c2:"rgba(251,191,36,.20)",  glow:"rgba(165,180,252,.13)", s1:"#a5b4fc", s2:"#fbbf24" },
    { c1:"rgba(244,114,182,.20)", c2:"rgba(251,191,36,.22)",  glow:"rgba(251,191,36,.13)",  s1:"#f9a8d4", s2:"#fbbf24" },
    { c1:"rgba(6,182,212,.24)",   c2:"rgba(52,211,153,.20)",  glow:"rgba(34,211,238,.13)",  s1:"#22d3ee", s2:"#6ee7b7" },
    { c1:"rgba(217,119,6,.24)",   c2:"rgba(253,224,71,.18)",  glow:"rgba(245,158,11,.13)",  s1:"#fbbf24", s2:"#fef08a" },
    { c1:"rgba(167,139,250,.22)", c2:"rgba(56,189,248,.20)",  glow:"rgba(167,139,250,.13)", s1:"#c4b5fd", s2:"#7dd3fc" },
    { c1:"rgba(132,204,22,.20)",  c2:"rgba(251,191,36,.22)",  glow:"rgba(163,230,53,.12)",  s1:"#bef264", s2:"#fcd34d" },
    { c1:"rgba(14,165,233,.24)",  c2:"rgba(45,212,191,.20)",  glow:"rgba(14,165,233,.13)",  s1:"#7dd3fc", s2:"#5eead4" },
    { c1:"rgba(5,150,105,.26)",   c2:"rgba(252,211,77,.20)",  glow:"rgba(52,211,153,.14)",  s1:"#6ee7b7", s2:"#fde68a" },
    { c1:"rgba(59,130,246,.24)",  c2:"rgba(251,191,36,.21)",  glow:"rgba(96,165,250,.13)",  s1:"#93c5fd", s2:"#fbbf24" }
  ];
  var FS_THEME_MAP = { 1:0, 2:5, 18:7, 24:6, 36:1, 55:3, 56:6, 67:2, 78:6, 87:1, 97:4, 108:0, 112:3, 113:2, 114:7 };
  var FS_THEME_NAMES = ["mihrab","crescent","lantern","mandala","qadr","lattice","noor","dome"];

  function bmFsRubElHizb_(cx, cy, r, stroke, cls) {
    var d = r * 0.7071;
    return '<g class="' + (cls || "") + '">' +
      '<rect x="' + (cx - d) + '" y="' + (cy - d) + '" width="' + (d * 2) + '" height="' + (d * 2) + '" fill="none" stroke="' + stroke + '" stroke-width="1.35"/>' +
      '<rect x="' + (cx - d) + '" y="' + (cy - d) + '" width="' + (d * 2) + '" height="' + (d * 2) + '" transform="rotate(45 ' + cx + ' ' + cy + ')" fill="none" stroke="' + stroke + '" stroke-width="1.35"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.35) + '" fill="none" stroke="' + stroke + '" stroke-width="1.1"/>' +
    '</g>';
  }

  function bmFsBuildSceneSvg_(theme, s1, s2, side, surah) {
    var mir = side === "r" ? ' transform="translate(180 0) scale(-1 1)"' : "";
    var rotSeed = ((surah * 17) % 45);
    if (theme === "mihrab") {
      return '<svg viewBox="0 0 180 280" fill="none"><g' + mir + '>' +
        '<path d="M26 260 V115 Q26 42 90 18 Q154 42 154 115 V260" stroke="' + s1 + '" stroke-width="1.6" stroke-opacity=".55"/>' +
        '<path d="M40 250 V120 Q40 58 90 36 Q140 58 140 120 V250" stroke="' + s2 + '" stroke-width="1.1" stroke-opacity=".42" stroke-dasharray="4 4"/>' +
        bmFsRubElHizb_(90, 96, 30, s2, "bm-fs-spin") +
        '<circle cx="90" cy="185" r="18" stroke="' + s1 + '" stroke-width="1.1" stroke-opacity=".45" class="bm-fs-float"/>' +
      '</g></svg>';
    }
    if (theme === "crescent") {
      return '<svg viewBox="0 0 180 280" fill="none"><g' + mir + '>' +
        '<circle cx="92" cy="126" r="56" stroke="' + s1 + '" stroke-width="1.1" stroke-dasharray="3 5" stroke-opacity=".42" class="bm-fs-spin"/>' +
        '<path d="M104 78 A44 44 0 1 0 104 172 A34 34 0 1 1 104 78 Z" fill="' + s2 + '" fill-opacity=".22" stroke="' + s2 + '" stroke-width="1.6" stroke-opacity=".75" class="bm-fs-float"/>' +
        bmFsRubElHizb_(114, 125, 14, s1, "bm-fs-spin-rev") +
        '<circle cx="52" cy="64" r="3" fill="' + s2 + '" fill-opacity=".75" class="bm-fs-float"/>' +
        '<circle cx="136" cy="204" r="2.6" fill="' + s1 + '" fill-opacity=".75" class="bm-fs-float"/>' +
      '</g></svg>';
    }
    if (theme === "lantern") {
      return '<svg viewBox="0 0 180 280" fill="none"><g' + mir + ' class="bm-fs-sway">' +
        '<line x1="90" y1="0" x2="90" y2="56" stroke="' + s2 + '" stroke-width="1.5" stroke-opacity=".6"/>' +
        '<path d="M68 78 Q90 52 112 78 L122 104 L112 172 L90 198 L68 172 L58 104 Z" fill="' + s1 + '" fill-opacity=".14" stroke="' + s2 + '" stroke-width="1.6" stroke-opacity=".78"/>' +
        '<path d="M74 108 H106 M72 140 H108 M90 78 V198" stroke="' + s1 + '" stroke-width="1.1" stroke-opacity=".55"/>' +
        '<circle cx="90" cy="128" r="14" fill="' + s2 + '" fill-opacity=".35" class="bm-fs-float"/>' +
        '<circle cx="90" cy="128" r="34" stroke="' + s2 + '" stroke-width="1" stroke-opacity=".3" class="bm-fs-ripple"/>' +
      '</g></svg>';
    }
    if (theme === "mandala") {
      return '<svg viewBox="0 0 180 280" fill="none"><g transform="rotate(' + rotSeed + ' 90 140)">' +
        '<circle cx="90" cy="140" r="64" stroke="' + s1 + '" stroke-width="1.1" stroke-opacity=".42" stroke-dasharray="6 4"/>' +
        bmFsRubElHizb_(90, 140, 56, s2, "bm-fs-spin") +
        bmFsRubElHizb_(90, 140, 38, s1, "bm-fs-spin-rev") +
        '<circle cx="90" cy="140" r="8" fill="' + s2 + '" fill-opacity=".45"/>' +
      '</g></svg>';
    }
    if (theme === "qadr") {
      return '<svg viewBox="0 0 180 280" fill="none"><g' + mir + '>' +
        '<polygon points="35,0 65,0 135,270 85,270" fill="' + s2 + '" fill-opacity=".14" class="bm-fs-beam"/>' +
        '<polygon points="90,0 118,0 165,240 128,240" fill="' + s1 + '" fill-opacity=".12" class="bm-fs-beam"/>' +
        bmFsRubElHizb_(84, 72, 20, s2, "bm-fs-spin") +
        '<path d="M58 188 A24 24 0 1 0 58 232 A18 18 0 1 1 58 188 Z" fill="' + s1 + '" fill-opacity=".3" class="bm-fs-float"/>' +
      '</g></svg>';
    }
    if (theme === "lattice") {
      var cells = "";
      [70, 140, 210].forEach(function(cy, i){
        cells += bmFsRubElHizb_(i % 2 === 0 ? 74 : 106, cy, 24, i % 2 === 0 ? s1 : s2, i % 2 === 0 ? "bm-fs-spin" : "bm-fs-spin-rev");
      });
      return '<svg viewBox="0 0 180 280" fill="none"><g' + mir + '>' +
        '<line x1="28" y1="20" x2="28" y2="260" stroke="' + s1 + '" stroke-width="1.1" stroke-opacity=".35" stroke-dasharray="4 6"/>' +
        cells +
      '</g></svg>';
    }
    if (theme === "noor") {
      return '<svg viewBox="0 0 180 280" fill="none"><g' + mir + '>' +
        '<circle cx="90" cy="140" r="24" stroke="' + s2 + '" stroke-width="1.5" stroke-opacity=".7" class="bm-fs-ripple"/>' +
        '<circle cx="90" cy="140" r="24" stroke="' + s1 + '" stroke-width="1.4" stroke-opacity=".6" class="bm-fs-ripple-2"/>' +
        '<circle cx="90" cy="140" r="10" fill="' + s2 + '" fill-opacity=".38" class="bm-fs-float"/>' +
        bmFsRubElHizb_(90, 140, 40, s1, "bm-fs-spin") +
      '</g></svg>';
    }
    /* dome */
    return '<svg viewBox="0 0 180 280" fill="none"><g' + mir + ' class="bm-fs-float">' +
      '<path d="M90 42 V58 M85 48 A8 8 0 1 0 95 48" stroke="' + s2 + '" stroke-width="1.5"/>' +
      '<path d="M40 165 Q40 94 90 66 Q140 94 140 165 Z" fill="' + s1 + '" fill-opacity=".14" stroke="' + s1 + '" stroke-width="1.5" stroke-opacity=".68"/>' +
      '<rect x="46" y="165" width="88" height="70" stroke="' + s2 + '" stroke-width="1.3" stroke-opacity=".48"/>' +
      '<path d="M74 235 V195 Q90 176 106 195 V235" stroke="' + s2 + '" stroke-width="1.3" stroke-opacity=".65"/>' +
    '</g></svg>';
  }

  function bmApplyFsBgAnim_(fs, surah) {
    if (!fs) return;
    var s = Math.max(1, Math.min(114, parseInt(surah, 10) || 1));
    var pal = FS_ISLAMIC_PALETTES[(s - 1) % FS_ISLAMIC_PALETTES.length];
    var tIdx = FS_THEME_MAP[s] !== undefined ? FS_THEME_MAP[s] : ((s * 5 + 3) % FS_THEME_NAMES.length);
    var theme = FS_THEME_NAMES[tIdx];
    var dur = 13 + (s % 7);
    var rotDur = 24 + (s % 11) * 2;
    var rotDir = s % 2 === 0 ? "reverse" : "normal";

    fs.setAttribute("data-anim-surah", String(s));
    var layer = $id_("bmFsBgAnim");
    if (!layer) return;
    layer.setAttribute("data-theme-name", theme);
    layer.style.setProperty("--fs-c1", pal.c1);
    layer.style.setProperty("--fs-c2", pal.c2);
    layer.style.setProperty("--fs-glow", pal.glow);
    layer.style.setProperty("--fs-star", pal.s2);
    layer.style.setProperty("--fs-dur", dur + "s");
    layer.style.setProperty("--fs-rot-dur", rotDur + "s");
    layer.style.setProperty("--fs-rot-dur2", (rotDur + 9) + "s");
    layer.style.setProperty("--fs-rot-dir", rotDir);

    var motesHtml = "";
    var glyph = (s % 3 === 0) ? "✦" : ((s % 3 === 1) ? "۞" : "✧");
    for (var i = 0; i < 8; i++) {
      var isLeft = i % 2 === 0;
      var xPct = 4 + ((s * 7 + i * 5) % 12);
      var yPct = 14 + ((s * 11 + i * 19) % 70);
      var mDur = 7 + ((s + i) % 5);
      var mDel = -((i * 1.4) % mDur).toFixed(1);
      var fSz = 12 + ((s + i) % 8);
      motesHtml += '<span class="bm-fs-mote" style="' + (isLeft ? "left:" : "right:") + xPct + '%;top:' + yPct + '%;font-size:' + fSz + 'px;--m-dur:' + mDur + 's;--m-del:' + mDel + 's">' + glyph + '</span>';
    }

    layer.innerHTML =
      '<div class="bm-fs-aura-l"></div>' +
      '<div class="bm-fs-aura-r"></div>' +
      '<div class="bm-fs-halo"></div>' +
      '<div class="bm-fs-orn-l">' + bmFsBuildSceneSvg_(theme, pal.s1, pal.s2, "l", s) + '</div>' +
      '<div class="bm-fs-orn-r">' + bmFsBuildSceneSvg_(theme, pal.s1, pal.s2, "r", s) + '</div>' +
      '<div class="bm-fs-motes">' + motesHtml + '</div>';
  }

  function bmOpenFullscreenQuran_() {
    bmCloseFullscreenQuran_();
    bmQS.fsOpen = true;
    var surahOpts = QURAN_SURAHS.map(function(s, i){
      return '<option value="' + (i + 1) + '"' + (bmQS.surah === i + 1 ? " selected" : "") + '>' + bn_(i + 1) + '. ' + s[0] + ' (' + bn_(s[1]) + ')</option>';
    }).join("");
    var recOpts = QURAN_RECITERS.map(function(r){
      return '<option value="' + r.id + '"' + (bmQS.reciter === r.id ? " selected" : "") + '>' + r.name + '</option>';
    }).join("");
    var fs = document.createElement("div");
    fs.id = "bmIftarQuranScreen";
    fs.className = (bmQS.playing ? "is-playing " : "") + (!bmQS.animEnabled ? "anim-off" : "");
    fs.innerHTML = [
      '<div class="bm-fs-bg-anim" id="bmFsBgAnim" aria-hidden="true"></div>',
      '<div class="bm-fs-top">',
        '<div class="bm-fs-bar">',
          '<div class="bm-fs-mode-btns">',
            '<button type="button" class="bm-fs-mode-btn' + (bmPS.rmMode === "auto" ? " on" : "") + '" data-fsrmm="auto">স্বয়ংক্রিয়</button>',
            '<button type="button" class="bm-fs-mode-btn' + (bmPS.rmMode === "iftar" ? " on" : "") + '" data-fsrmm="iftar">ইফতার</button>',
            '<button type="button" class="bm-fs-mode-btn' + (bmPS.rmMode === "sehri" ? " on" : "") + '" data-fsrmm="sehri">সাহারী</button>',
          '</div>',
          '<div class="bm-fs-top-btns">',
            '<button type="button" class="bm-fs-btn icon bm-num-ui" id="bmFsFontMinus" aria-label="ফন্ট ছোট">A-</button>',
            '<button type="button" class="bm-fs-btn icon bm-num-ui" id="bmFsFontPlus" aria-label="ফন্ট বড়">A+</button>',
            '<button type="button" class="bm-fs-btn icon' + (bmQS.animEnabled ? " on" : "") + '" id="bmFsAnimBtn" aria-label="ব্যাকগ্রাউন্ড এনিমেশন"><i class="fas fa-star-and-crescent"></i></button>',
            '<button type="button" class="bm-fs-btn icon" id="bmFsWakeBtn" aria-label="স্ক্রিন চালু রাখুন"><i class="fas fa-sun"></i></button>',
            '<button type="button" class="bm-fs-btn" id="bmFsCloseBtn" aria-label="সাধারণ স্ক্রিন"><i class="fas fa-compress"></i> সাধারণ</button>',
          '</div>',
        '</div>',
        '<div class="bm-fs-cd-wrap">',
          '<div class="bm-fs-cd-lbl" id="bmFsCdLbl">ইফতারের বাকি</div>',
          '<div class="bm-fs-cd-big bm-num-ui" id="bmFsCdBig">--:--:--</div>',
          '<div class="bm-fs-times" id="bmFsTimes">',
            '<span>সাহারী শেষ: <b class="bm-num-ui" id="bmFsSehriVal">--:--</b></span>',
            '<span>ইফতার: <b class="bm-num-ui" id="bmFsIftarVal">--:--</b></span>',
          '</div>',
        '</div>',
      '</div>',
      '<div class="bm-fs-center">',
        '<div class="bm-fs-stage">',
          '<div class="bm-fs-meta" id="bmFsMeta"></div>',
          '<div class="bm-fs-ar" id="bmFsAr"></div>',
          '<div class="bm-fs-bn" id="bmFsBn"></div>',
          '<div class="bm-fs-phase" id="bmFsPhase"></div>',
        '</div>',
      '</div>',
      '<div class="bm-fs-dock">',
        '<div class="bm-fs-sel-row">',
          '<select class="bm-fs-sel" id="bmFsSurahSel">' + surahOpts + '</select>',
          '<select class="bm-fs-sel" id="bmFsModeSel">',
            '<option value="ar_bn">আরবি + বাংলা অর্থ</option>',
            '<option value="ar">শুধু আরবি (পর্দায় অর্থ)</option>',
            '<option value="bn">শুধু বাংলা অর্থ</option>',
          '</select>',
          '<select class="bm-fs-sel" id="bmFsReciterSel">' + recOpts + '</select>',
        '</div>',
        '<div class="bm-fs-ctrl-row">',
          '<button type="button" class="bm-fs-btn icon" id="bmFsPrevBtn" aria-label="পূর্বের আয়াত"><i class="fas fa-backward-step"></i></button>',
          '<button type="button" class="bm-fs-btn on" id="bmFsPlayBtn"><i class="fas fa-play"></i> প্লে করুন</button>',
          '<button type="button" class="bm-fs-btn icon" id="bmFsStopBtn" aria-label="থামান"><i class="fas fa-stop"></i></button>',
          '<button type="button" class="bm-fs-btn icon" id="bmFsNextBtn" aria-label="পরের আয়াত"><i class="fas fa-forward-step"></i></button>',
          '<button type="button" class="bm-fs-btn" id="bmFsRepeatBtn"><i class="fas fa-repeat"></i> রিপিট</button>',
          '<button type="button" class="bm-fs-btn" id="bmFsAutoBtn"><i class="fas fa-forward"></i> অটো</button>',
        '</div>',
      '</div>'
    ].join("");
    document.body.appendChild(fs);
    bmApplyFsBgAnim_(fs, bmQS.surah);
    bmFetchSurah_(bmQS.surah).then(bmUpdateQuranViews_).catch(bmUpdateQuranViews_);
    bmTick_();

    fs.querySelectorAll(".bm-fs-mode-btn").forEach(function(b){
      b.onclick = function(){
        bmPS.rmMode = this.getAttribute("data-fsrmm") || "auto";
        fs.querySelectorAll(".bm-fs-mode-btn").forEach(function(x){ x.classList.toggle("on", x === b); });
        document.querySelectorAll("#bmPrayerModal .bm-rm-mode-btn").forEach(function(x){
          x.classList.toggle("on", x.getAttribute("data-rmm") === bmPS.rmMode);
        });
        bmTick_();
      };
    });
    $id_("bmFsCloseBtn").onclick = bmCloseFullscreenQuran_;
    $id_("bmFsFontMinus").onclick = function(){ bmQS.fontScale = Math.max(0.8, +(bmQS.fontScale - 0.1).toFixed(1)); bmSaveQuranPref_(); bmUpdateQuranViews_(); };
    $id_("bmFsFontPlus").onclick = function(){ bmQS.fontScale = Math.min(1.4, +(bmQS.fontScale + 0.1).toFixed(1)); bmSaveQuranPref_(); bmUpdateQuranViews_(); };
    $id_("bmFsAnimBtn").onclick = function(){ bmQS.animEnabled = !bmQS.animEnabled; bmSaveQuranPref_(); bmUpdateQuranViews_(); };
    $id_("bmFsWakeBtn").onclick = function(){ bmPS.wakeLock ? bmReleaseWakeLock_() : bmRequestWakeLock_(); };
    $id_("bmFsSurahSel").onchange = function(){
      bmQS.surah = parseInt(this.value, 10) || 1; bmQS.ayah = 1; bmSaveQuranPref_();
      if (bmQS.playing) bmPlayCurrentAyah_();
      else bmFetchSurah_(bmQS.surah).then(bmUpdateQuranViews_).catch(bmUpdateQuranViews_);
    };
    $id_("bmFsModeSel").onchange = function(){ bmQS.mode = this.value; bmSaveQuranPref_(); bmUpdateQuranViews_(); if (bmQS.playing) bmPlayCurrentAyah_(); };
    $id_("bmFsReciterSel").onchange = function(){ bmQS.reciter = this.value; bmSaveQuranPref_(); bmUpdateQuranViews_(); if (bmQS.playing) bmPlayCurrentAyah_(); };
    $id_("bmFsPlayBtn").onclick = function(){ bmQS.playing ? bmPauseQuran_() : bmPlayCurrentAyah_(); };
    $id_("bmFsStopBtn").onclick = bmStopQuran_;
    $id_("bmFsPrevBtn").onclick = function(){ bmAdvanceAyah_(-1); if (bmQS.playing) bmPlayCurrentAyah_(); else bmFetchSurah_(bmQS.surah).then(bmUpdateQuranViews_).catch(bmUpdateQuranViews_); };
    $id_("bmFsNextBtn").onclick = function(){ bmAdvanceAyah_(1); if (bmQS.playing) bmPlayCurrentAyah_(); else bmFetchSurah_(bmQS.surah).then(bmUpdateQuranViews_).catch(bmUpdateQuranViews_); };
    $id_("bmFsRepeatBtn").onclick = function(){ bmQS.repeatAyah = !bmQS.repeatAyah; bmUpdateQuranViews_(); };
    $id_("bmFsAutoBtn").onclick = function(){ bmQS.autoNext = !bmQS.autoNext; bmSaveQuranPref_(); bmUpdateQuranViews_(); };
  }
  function bmCloseFullscreenQuran_() {
    bmQS.fsOpen = false;
    var fs = $id_("bmIftarQuranScreen");
    if (fs && fs.parentNode) fs.parentNode.removeChild(fs);
  }

  /* ══ TAB 2: RAMADAN, SEHRI ALARM, CALIBRATION & QURAN ══════ */
  function bmFindUpcomingRamadan_(lat, lon, school, method) {
    var rows = [];
    var cursor = new Date();
    cursor.setHours(12, 0, 0, 0);
    var inRamadan = false;
    for (var i = 0; i < 400; i++) {
      var h = getHijriApprox_(cursor);
      if (String(h.month) === "9") {
        inRamadan = true;
        var t = computeLocalTimes_(cursor, lat, lon, school, method);
        rows.push({
          ramadanDay: rows.length + 1,
          gregorianDate: t.gregorianDate,
          hijriLabel: bn_(h.day || (rows.length + 1)) + " রমজান",
          fajr: t.fajr,
          maghrib: t.maghrib,
          year: cursor.getFullYear(),
          month: cursor.getMonth() + 1
        });
      } else if (inRamadan) {
        break;
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    return rows;
  }

  function bmRenderRamadanTab_(content) {
    var d = bmPS.data;
    var calSehri = bmGetCalSehri_(d), calIftar = bmGetCalIftar_(d);
    var surahOpts = QURAN_SURAHS.map(function(s, i){
      return '<option value="' + (i + 1) + '"' + (bmQS.surah === i + 1 ? " selected" : "") + '>' + bn_(i + 1) + '. ' + s[0] + ' (' + bn_(s[1]) + ')</option>';
    }).join("");
    var recOpts = QURAN_RECITERS.map(function(r){
      return '<option value="' + r.id + '"' + (bmQS.reciter === r.id ? " selected" : "") + '>' + r.name + '</option>';
    }).join("");
    var quickChips = QURAN_QUICK.map(function(q){
      return '<button type="button" class="bm-q-chip' + (bmQS.surah === q.s ? " on" : "") + '" data-qs="' + q.s + '">' + bn_(q.s) + '. ' + q.n + '</button>';
    }).join("");
    var sa = bmPS.sehriAlarm, rc = bmPS.ramadanCal;
    var preChoices = [30, 45, 60, 75, 90];

    content.innerHTML = [
      /* 1. লাইভ ডিজিটাল ইফতার / সাহারী কাউন্টডাউন + ফুলস্ক্রিন */
      '<div class="bm-rm-hero">',
        '<div class="bm-rm-top">',
          '<div class="bm-rm-mode-btns">',
            '<button type="button" class="bm-rm-mode-btn' + (bmPS.rmMode === "auto" ? " on" : "") + '" data-rmm="auto">স্বয়ংক্রিয়</button>',
            '<button type="button" class="bm-rm-mode-btn' + (bmPS.rmMode === "iftar" ? " on" : "") + '" data-rmm="iftar">ইফতার</button>',
            '<button type="button" class="bm-rm-mode-btn' + (bmPS.rmMode === "sehri" ? " on" : "") + '" data-rmm="sehri">সাহারী</button>',
          '</div>',
          '<button type="button" class="bm-rm-fs-btn" id="bmRmFsOpenBtn"><i class="fas fa-expand"></i> ফুলস্ক্রিন</button>',
        '</div>',
        '<div class="bm-rm-cd-wrap">',
          '<div class="bm-rm-cd-lbl" id="bmRmCdLbl">ইফতারের বাকি</div>',
          '<div class="bm-rm-cd-main bm-num-ui" id="bmRmCdMain">--:--:--</div>',
        '</div>',
        '<div class="bm-rm-times">',
          '<div>সাহারী শেষ: <b class="bm-num-ui">' + fmt12_(calSehri) + '</b></div>',
          '<div>ইফতার: <b class="bm-num-ui">' + fmt12_(calIftar) + '</b></div>',
        '</div>',
      '</div>',

      /* 2. কুরআন মাজিদ প্লেয়ার (বাংলা অর্থসহ) */
      '<div class="bm-q-card">',
        '<div class="bm-q-head">',
          '<span class="bm-q-title"><i class="fas fa-book-open"></i> কুরআন ও বাংলা অর্থ</span>',
          '<div class="bm-q-head-tools">',
            '<button type="button" class="bm-p-mini-btn bm-num-ui" id="bmQFontMinus" aria-label="ফন্ট ছোট">A-</button>',
            '<button type="button" class="bm-p-mini-btn bm-num-ui" id="bmQFontPlus" aria-label="ফন্ট বড়">A+</button>',
            '<button type="button" class="bm-p-mini-btn" id="bmQWakeBtn"><i class="fas fa-sun"></i> স্ক্রিন</button>',
          '</div>',
        '</div>',
        '<div class="bm-q-quick">' + quickChips + '</div>',
        '<div class="bm-q-selectors">',
          '<select class="bm-p-sel" id="bmQSurahSel">' + surahOpts + '</select>',
          '<select class="bm-p-sel" id="bmQModeSel">',
            '<option value="ar_bn">আরবি + বাংলা</option>',
            '<option value="ar">শুধু আরবি</option>',
            '<option value="bn">শুধু বাংলা অর্থ</option>',
          '</select>',
          '<select class="bm-p-sel" id="bmQReciterSel">' + recOpts + '</select>',
        '</div>',
        '<div class="bm-q-stage">',
          '<div class="bm-q-meta" id="bmQMeta"></div>',
          '<div class="bm-q-ar" id="bmQAr"></div>',
          '<div class="bm-q-bn" id="bmQBn"></div>',
          '<div class="bm-q-phase" id="bmQPhase"></div>',
        '</div>',
        '<div class="bm-q-dock">',
          '<div class="bm-q-dock-main">',
            '<button type="button" class="bm-q-btn" id="bmQPrevBtn" aria-label="পূর্বের আয়াত"><i class="fas fa-backward-step"></i></button>',
            '<button type="button" class="bm-q-btn primary" id="bmQPlayBtn"><i class="fas fa-play"></i> শুরু করুন</button>',
            '<button type="button" class="bm-q-btn" id="bmQStopBtn" aria-label="থামান"><i class="fas fa-stop"></i></button>',
            '<button type="button" class="bm-q-btn" id="bmQNextBtn" aria-label="পরের আয়াত"><i class="fas fa-forward-step"></i></button>',
          '</div>',
          '<div class="bm-q-dock-sub">',
            '<button type="button" class="bm-q-btn sub" id="bmQRepeatBtn"><i class="fas fa-repeat"></i> রিপিট</button>',
            '<button type="button" class="bm-q-btn sub" id="bmQAutoBtn"><i class="fas fa-forward"></i> অটো-পরের</button>',
          '</div>',
        '</div>',
      '</div>',

      /* 3. সাহারীর জাগরণ অ্যালার্ম */
      '<div class="bm-rm-box">',
        '<h4><span><i class="fas fa-bell"></i> সাহারীর অ্যালার্ম</span>' +
          '<button type="button" class="bm-p-mini-btn' + (sa.enabled ? " on" : "") + '" id="bmRmSehriEnBtn">' + (sa.enabled ? '<i class="fas fa-check"></i> চালু' : "চালু করুন") + '</button>' +
        '</h4>',
        '<div class="bm-rm-presets">' +
          preChoices.map(function(m){
            return '<button type="button" class="bm-rm-pre' + (sa.preMin === m ? " on" : "") + '" data-spre="' + m + '">' + (m === 60 ? "১ ঘণ্টা" : bn_(m) + " মি") + '</button>';
          }).join("") +
        '</div>',
        '<div class="bm-rm-row">',
          '<span>কাস্টম সময় (<span class="bm-num-ui">5-120</span> মি):</span>',
          '<div class="bm-rm-step">',
            '<button type="button" id="bmRmPreMinus" aria-label="কমান"><i class="fas fa-minus"></i></button>',
            '<span class="bm-num-ui" id="bmRmPreVal">' + bn_(sa.preMin) + ' মি</span>',
            '<button type="button" id="bmRmPrePlus" aria-label="বাড়ান"><i class="fas fa-plus"></i></button>',
          '</div>',
        '</div>',
        '<div class="bm-rm-row">',
          '<label style="display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="bmRmWarn5"' + (sa.warn5 ? " checked" : "") + '> ৫ মি আগে সতর্কতা</label>',
          '<label style="display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="bmRmWarnEnd"' + (sa.warnEnd ? " checked" : "") + '> শেষ সময়ে অ্যালার্ট</label>',
        '</div>',
        '<div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:6px">',
          '<button type="button" class="bm-p-test-btn" id="bmRmSehriTestBtn"><i class="fas fa-bell"></i> টেস্ট</button>',
          '<button type="button" class="bm-p-mini-btn" id="bmRmNotifBtn"><i class="fas fa-bell"></i> নোটিফিকেশন</button>',
        '</div>',
        '<div class="bm-rm-info-line" id="bmRmNextAlarmInfo">' + (sa.enabled ? 'পরবর্তী অ্যালার্ম: <b>' + bmGetNextSehriAlarmInfo_(d, new Date()) + '</b>' : "অ্যালার্ম চালু করলে সাহারীর নির্দিষ্ট সময় আগে বেল ও নোটিফিকেশন বাজবে।") + '</div>',
      '</div>',

      /* 4. নির্ভূল সাহারী ও ইফতার সমন্বয় (Collapsible Drawer) */
      '<div class="bm-rm-drawer">',
        '<button type="button" class="bm-rm-drawer-btn" id="bmRmCalToggleBtn">',
          '<span class="bm-rm-drawer-l"><i class="fas fa-sliders-h"></i><span>সাহারী ও ইফতার সমন্বয়</span></span>',
          '<span class="bm-rm-drawer-r"><span class="bm-num-ui">' + fmt12_(calSehri) + ' / ' + fmt12_(calIftar) + '</span><i class="fas fa-chevron-' + (bmPS.calOpen ? "up" : "down") + '"></i></span>',
        '</button>',
        (bmPS.calOpen ? [
          '<div class="bm-rm-drawer-body">',
            '<div class="bm-rm-presets cols-3">',
              '<button type="button" class="bm-rm-pre' + (rc.preset === "ifb" ? " on" : "") + '" data-calp="ifb">IFB <span class="bm-num-ui">(-6/+1)</span></button>',
              '<button type="button" class="bm-rm-pre' + (rc.preset === "aladhan" ? " on" : "") + '" data-calp="aladhan">সরাসরি <span class="bm-num-ui">(0/0)</span></button>',
              '<button type="button" class="bm-rm-pre' + (rc.preset === "safe" ? " on" : "") + '" data-calp="safe">সতর্ক <span class="bm-num-ui">(-10/+2)</span></button>',
            '</div>',
            '<div class="bm-rm-row">',
              '<span>সাহারী শেষ (ফজর থেকে):</span>',
              '<div class="bm-rm-step">',
                '<button type="button" id="bmCalSMinus" aria-label="সাহারী কমান"><i class="fas fa-minus"></i></button>',
                '<span class="bm-num-ui">' + (rc.sehriAdj >= 0 ? "+" : "") + rc.sehriAdj + ' মি</span>',
                '<button type="button" id="bmCalSPlus" aria-label="সাহারী বাড়ান"><i class="fas fa-plus"></i></button>',
              '</div>',
            '</div>',
            '<div class="bm-rm-row">',
              '<span>ইফতার (মাগরিব থেকে):</span>',
              '<div class="bm-rm-step">',
                '<button type="button" id="bmCalIMinus" aria-label="ইফতার কমান"><i class="fas fa-minus"></i></button>',
                '<span class="bm-num-ui">' + (rc.iftarAdj >= 0 ? "+" : "") + rc.iftarAdj + ' মি</span>',
                '<button type="button" id="bmCalIPlus" aria-label="ইফতার বাড়ান"><i class="fas fa-plus"></i></button>',
              '</div>',
            '</div>',
            '<div class="bm-rm-info-line">আজকের সমন্বিত সময়: <b class="bm-num-ui">সাহারী ' + fmt12_(calSehri) + '  |  ইফতার ' + fmt12_(calIftar) + '</b></div>',
          '</div>'
        ].join("") : ""),
      '</div>',

      /* 5. আসন্ন ৩০ দিনের রমজান সূচি (Collapsible Drawer) */
      '<div class="bm-rm-drawer">',
        '<button type="button" class="bm-rm-drawer-btn" id="bmRmTableToggleBtn">',
          '<span class="bm-rm-drawer-l"><i class="fas fa-calendar-alt"></i><span>৩০ দিনের রমজান সূচি</span></span>',
          '<span class="bm-rm-drawer-r"><i class="fas fa-chevron-' + (bmPS.rmShowTable ? "up" : "down") + '"></i></span>',
        '</button>',
        (bmPS.rmShowTable ? '<div class="bm-rm-drawer-body"><div id="bmRmTableArea"></div></div>' : '<div id="bmRmTableArea"></div>'),
      '</div>'
    ].join("");

    bmFetchSurah_(bmQS.surah).then(bmUpdateQuranViews_).catch(bmUpdateQuranViews_);
    bmTick_();

    content.querySelectorAll(".bm-rm-mode-btn").forEach(function(b){
      b.onclick = function(){
        bmPS.rmMode = this.getAttribute("data-rmm") || "auto";
        content.querySelectorAll(".bm-rm-mode-btn").forEach(function(x){ x.classList.toggle("on", x === b); });
        bmTick_();
      };
    });
    $id_("bmRmFsOpenBtn").onclick = bmOpenFullscreenQuran_;

    content.querySelectorAll(".bm-q-chip").forEach(function(c){
      c.onclick = function(){
        bmQS.surah = parseInt(this.getAttribute("data-qs"), 10) || 1;
        bmQS.ayah = 1; bmSaveQuranPref_();
        if (bmQS.playing) bmPlayCurrentAyah_();
        else bmFetchSurah_(bmQS.surah).then(bmUpdateQuranViews_).catch(bmUpdateQuranViews_);
      };
    });
    $id_("bmQSurahSel").onchange = function(){
      bmQS.surah = parseInt(this.value, 10) || 1; bmQS.ayah = 1; bmSaveQuranPref_();
      if (bmQS.playing) bmPlayCurrentAyah_();
      else bmFetchSurah_(bmQS.surah).then(bmUpdateQuranViews_).catch(bmUpdateQuranViews_);
    };
    $id_("bmQModeSel").onchange = function(){ bmQS.mode = this.value; bmSaveQuranPref_(); if (bmQS.playing) bmPlayCurrentAyah_(); };
    $id_("bmQReciterSel").onchange = function(){ bmQS.reciter = this.value; bmSaveQuranPref_(); if (bmQS.playing) bmPlayCurrentAyah_(); };
    $id_("bmQFontMinus").onclick = function(){ bmQS.fontScale = Math.max(0.8, +(bmQS.fontScale - 0.1).toFixed(1)); bmSaveQuranPref_(); bmUpdateQuranViews_(); };
    $id_("bmQFontPlus").onclick = function(){ bmQS.fontScale = Math.min(1.4, +(bmQS.fontScale + 0.1).toFixed(1)); bmSaveQuranPref_(); bmUpdateQuranViews_(); };
    $id_("bmQWakeBtn").onclick = function(){ bmPS.wakeLock ? bmReleaseWakeLock_() : bmRequestWakeLock_(); };
    $id_("bmQPlayBtn").onclick = function(){ bmQS.playing ? bmPauseQuran_() : bmPlayCurrentAyah_(); };
    $id_("bmQStopBtn").onclick = bmStopQuran_;
    $id_("bmQPrevBtn").onclick = function(){ bmAdvanceAyah_(-1); if (bmQS.playing) bmPlayCurrentAyah_(); else bmFetchSurah_(bmQS.surah).then(bmUpdateQuranViews_).catch(bmUpdateQuranViews_); };
    $id_("bmQNextBtn").onclick = function(){ bmAdvanceAyah_(1); if (bmQS.playing) bmPlayCurrentAyah_(); else bmFetchSurah_(bmQS.surah).then(bmUpdateQuranViews_).catch(bmUpdateQuranViews_); };
    $id_("bmQRepeatBtn").onclick = function(){ bmQS.repeatAyah = !bmQS.repeatAyah; bmUpdateQuranViews_(); };
    $id_("bmQAutoBtn").onclick = function(){ bmQS.autoNext = !bmQS.autoNext; bmSaveQuranPref_(); bmUpdateQuranViews_(); };

    /* সাহারী অ্যালার্ম হ্যান্ডলার */
    $id_("bmRmSehriEnBtn").onclick = function(){
      bmEnsureAudioCtx_();
      bmPS.sehriAlarm.enabled = !bmPS.sehriAlarm.enabled;
      bmSaveSehriAlarm_();
      bmRenderRamadanTab_(content);
    };
    content.querySelectorAll("[data-spre]").forEach(function(b){
      b.onclick = function(){
        bmPS.sehriAlarm.preMin = parseInt(this.getAttribute("data-spre"), 10) || 45;
        bmPS.sehriAlarm.enabled = true;
        delete bmPS.azanFiredToday["sehri_main"];
        bmSaveSehriAlarm_();
        bmRenderRamadanTab_(content);
      };
    });
    $id_("bmRmPreMinus").onclick = function(){
      bmPS.sehriAlarm.preMin = Math.max(5, bmPS.sehriAlarm.preMin - 1);
      delete bmPS.azanFiredToday["sehri_main"];
      bmSaveSehriAlarm_(); bmRenderRamadanTab_(content);
    };
    $id_("bmRmPrePlus").onclick = function(){
      bmPS.sehriAlarm.preMin = Math.min(120, bmPS.sehriAlarm.preMin + 1);
      delete bmPS.azanFiredToday["sehri_main"];
      bmSaveSehriAlarm_(); bmRenderRamadanTab_(content);
    };
    $id_("bmRmWarn5").onchange = function(){ bmPS.sehriAlarm.warn5 = !!this.checked; bmSaveSehriAlarm_(); };
    $id_("bmRmWarnEnd").onchange = function(){ bmPS.sehriAlarm.warnEnd = !!this.checked; bmSaveSehriAlarm_(); };
    $id_("bmRmSehriTestBtn").onclick = function(){
      bmEnsureAudioCtx_();
      if (bmPS.isPlaying && bmPS.playingKind === "sehri") { bmStopAzan_(); return; }
      bmPlaySehriAlarm_(true, "টেস্ট সাহারী অ্যালার্ম বন্ধ করুন");
    };
    $id_("bmRmNotifBtn").onclick = function(){
      if (window.BmAndroid && window.BmAndroid.openNotificationSettings) {
        try { window.BmAndroid.openNotificationSettings(); } catch(e) {}
      } else if (window.Notification) {
        Notification.requestPermission().then(function(){ bmRenderRamadanTab_(content); }).catch(function(){});
      }
    };
    if (window.BmAndroid && window.BmAndroid.syncPrayerAlarms) {
      $id_("bmRmNotifBtn").innerHTML = '<i class="fas fa-check"></i> ব্যাকগ্রাউন্ড সক্রিয়';
    } else if (window.Notification && Notification.permission === "granted") {
      $id_("bmRmNotifBtn").innerHTML = '<i class="fas fa-check"></i> অনুমতি চালু';
    }
    bmUpdateTestBtn_();

    /* ক্যালিব্রেশন ড্রয়ার ও হ্যান্ডলার */
    $id_("bmRmCalToggleBtn").onclick = function(){
      bmPS.calOpen = !bmPS.calOpen;
      bmRenderRamadanTab_(content);
    };
    if (bmPS.calOpen) {
      content.querySelectorAll("[data-calp]").forEach(function(b){
        b.onclick = function(){
          var p = this.getAttribute("data-calp");
          bmPS.ramadanCal.preset = p;
          if (p === "ifb") { bmPS.ramadanCal.sehriAdj = -6; bmPS.ramadanCal.iftarAdj = 1; }
          else if (p === "aladhan") { bmPS.ramadanCal.sehriAdj = 0; bmPS.ramadanCal.iftarAdj = 0; }
          else { bmPS.ramadanCal.sehriAdj = -10; bmPS.ramadanCal.iftarAdj = 2; }
          bmSaveRamadanCal_(); bmRenderRamadanTab_(content);
        };
      });
      $id_("bmCalSMinus").onclick = function(){ bmPS.ramadanCal.preset = "custom"; bmPS.ramadanCal.sehriAdj = Math.max(-15, bmPS.ramadanCal.sehriAdj - 1); bmSaveRamadanCal_(); bmRenderRamadanTab_(content); };
      $id_("bmCalSPlus").onclick = function(){ bmPS.ramadanCal.preset = "custom"; bmPS.ramadanCal.sehriAdj = Math.min(15, bmPS.ramadanCal.sehriAdj + 1); bmSaveRamadanCal_(); bmRenderRamadanTab_(content); };
      $id_("bmCalIMinus").onclick = function(){ bmPS.ramadanCal.preset = "custom"; bmPS.ramadanCal.iftarAdj = Math.max(-15, bmPS.ramadanCal.iftarAdj - 1); bmSaveRamadanCal_(); bmRenderRamadanTab_(content); };
      $id_("bmCalIPlus").onclick = function(){ bmPS.ramadanCal.preset = "custom"; bmPS.ramadanCal.iftarAdj = Math.min(15, bmPS.ramadanCal.iftarAdj + 1); bmSaveRamadanCal_(); bmRenderRamadanTab_(content); };
    }

    /* ৩০ দিনের রমজান টেবিল ড্রয়ার */
    function drawRmTable() {
      var area = $id_("bmRmTableArea");
      if (!area) return;
      if (!bmPS.rmShowTable) { area.innerHTML = ""; return; }
      var rows = bmFindUpcomingRamadan_(bmPS.lat, bmPS.lon, bmPS.school, bmPS.method);
      if (!rows.length) { area.innerHTML = '<div class="bm-p-error">রমজানের তারিখ হিসাব করা যায়নি।</div>'; return; }
      area.innerHTML = '<div class="bm-p-table-wrap"><table class="bm-p-table"><thead><tr>' +
        '<th>রোজা</th><th>তারিখ</th><th>সেহরির শেষ</th><th>ফজর</th><th>ইফতার</th>' +
        '</tr></thead><tbody>' +
        rows.map(function(r){
          return '<tr class="ramadan-row">' +
            '<td><b>' + bn_(r.ramadanDay) + '</b></td>' +
            '<td>' + bn_(r.gregorianDate) + '</td>' +
            '<td><b>' + fmt12_(addMinsHHMM_(r.fajr, bmPS.ramadanCal.sehriAdj)) + '</b></td>' +
            '<td>' + fmt12_(r.fajr) + '</td>' +
            '<td><b>' + fmt12_(addMinsHHMM_(r.maghrib, bmPS.ramadanCal.iftarAdj)) + '</b></td>' +
          '</tr>';
        }).join("") +
        '</tbody></table></div>';
    }
    $id_("bmRmTableToggleBtn").onclick = function(){
      bmPS.rmShowTable = !bmPS.rmShowTable;
      bmRenderRamadanTab_(content);
    };
    if (bmPS.rmShowTable) drawRmTable();
  }

  /* ══ TAB 3: QIBLA COMPASS & DIGITAL TASBIH ══════════════════ */
  function bmRenderQiblaTab_(content) {
    var dItem = DHIKR_LIST.filter(function(x){ return x.id === bmPS.tasbih.dhikr; })[0] || DHIKR_LIST[0];
    var dhikrOpts = DHIKR_LIST.map(function(x){
      return '<option value="' + x.id + '"' + (x.id === bmPS.tasbih.dhikr ? " selected" : "") + '>' + x.bn + '</option>';
    }).join("");
    var qDegRound = Math.round(bmPS.qiblaDeg);

    content.innerHTML = [
      '<div class="bm-p-qt-grid">',
        '<div class="bm-p-panel">',
          '<h4><span><i class="fas fa-compass"></i> কিবলা দিকনির্দেশক</span><button type="button" class="bm-p-mini-btn" id="bmQiblaSensBtn"><i class="fas fa-location-arrow"></i> লাইভ</button></h4>',
          '<div class="bm-qibla-wrap">',
            '<div class="bm-qibla-dial">',
              '<svg viewBox="0 0 200 200" aria-hidden="true">',
                '<circle cx="100" cy="100" r="88" fill="none" stroke="#1e3a5c" stroke-width="4"/>',
                '<circle cx="100" cy="100" r="76" fill="none" stroke="#182e49" stroke-width="1" stroke-dasharray="4 4"/>',
                '<g id="bmCompassRose" transform="rotate(0 100 100)">',
                  '<text x="100" y="25" text-anchor="middle" fill="#f87171" font-size="13" font-weight="800">N</text>',
                  '<text x="176" y="104" text-anchor="middle" fill="#64748b" font-size="11" font-weight="700">E</text>',
                  '<text x="100" y="183" text-anchor="middle" fill="#64748b" font-size="11" font-weight="700">S</text>',
                  '<text x="24" y="104" text-anchor="middle" fill="#64748b" font-size="11" font-weight="700">W</text>',
                  '<g id="bmQiblaArrow" transform="rotate(' + qDegRound + ' 100 100)">',
                    '<polygon points="100,26 109,98 100,88 91,98" fill="#10b981"/>',
                    '<polygon points="100,174 106,102 100,110 94,102" fill="#334155"/>',
                    '<text x="100" y="49" text-anchor="middle" font-size="13">🕋</text>',
                  '</g>',
                '</g>',
                '<circle cx="100" cy="100" r="6" fill="#e2e8f0"/>',
              '</svg>',
            '</div>',
            '<div class="bm-qibla-deg bm-num-ui" id="bmQiblaDeg">' + bn_(qDegRound) + '°</div>',
            '<div class="bm-qibla-sub" id="bmQiblaInfo">',
              bmPS.label + ' থেকে কাবা শরীফের দূরত্ব ~' + bn_(bmPS.qiblaDist) + ' কিমি।<br>উত্তর দিক থেকে ঘড়ির কাঁটার দিকে ' + bn_(qDegRound) + '°।',
            '</div>',
          '</div>',
        '</div>',

        '<div class="bm-p-panel">',
          '<h4><span><i class="fas fa-circle-notch"></i> ডিজিটাল তাসবিহ</span><button type="button" class="bm-p-mini-btn" id="bmTasbihResetBtn"><i class="fas fa-redo"></i> রিসেট</button></h4>',
          '<div class="bm-tasbih-wrap">',
            '<div class="bm-tasbih-row">',
              '<select class="bm-p-sel" id="bmTasbihDhikrSel">' + dhikrOpts + '</select>',
              '<select class="bm-p-sel" id="bmTasbihTgtSel">',
                '<option value="33"' + (bmPS.tasbih.target === 33 ? " selected" : "") + '>লক্ষ্য: ৩৩</option>',
                '<option value="99"' + (bmPS.tasbih.target === 99 ? " selected" : "") + '>লক্ষ্য: ৯৯</option>',
                '<option value="100"' + (bmPS.tasbih.target === 100 ? " selected" : "") + '>লক্ষ্য: ১০০</option>',
                '<option value="0"' + (bmPS.tasbih.target === 0 ? " selected" : "") + '>অসীম</option>',
              '</select>',
            '</div>',
            '<div style="font-size:16px;color:#34d399;font-weight:700" id="bmTasbihAr">' + dItem.ar + '</div>',
            '<button type="button" class="bm-tasbih-tap" id="bmTasbihTapBtn">',
              '<div>',
                '<div class="bm-tasbih-cnt bm-num-ui" id="bmTasbihCnt">' + bn_(bmPS.tasbih.count) + '</div>',
                '<div class="bm-tasbih-tgt bm-num-ui" id="bmTasbihTgt">' + (bmPS.tasbih.target > 0 ? "/ " + bn_(bmPS.tasbih.target) : "অসীম") + '</div>',
              '</div>',
            '</button>',
            '<div class="bm-tasbih-foot">',
              '<span id="bmTasbihTotal">মোট: ' + bn_(bmPS.tasbih.total) + ' বার</span>',
              '<button type="button" class="bm-p-mini-btn" id="bmTasbihVibBtn"><i class="fas fa-mobile-alt"></i> ' + (bmPS.tasbih.vib ? "কম্পন চালু" : "কম্পন বন্ধ") + '</button>',
            '</div>',
          '</div>',
        '</div>',
      '</div>'
    ].join("");

    $id_("bmQiblaSensBtn").onclick = bmToggleCompass_;

    $id_("bmTasbihDhikrSel").onchange = function() {
      bmPS.tasbih.dhikr = this.value;
      bmPS.tasbih.count = 0;
      bmSaveTasbih_();
      var item = DHIKR_LIST.filter(function(x){ return x.id === bmPS.tasbih.dhikr; })[0] || DHIKR_LIST[0];
      $id_("bmTasbihAr").textContent = item.ar;
      $id_("bmTasbihCnt").textContent = bn_(0);
    };
    $id_("bmTasbihTgtSel").onchange = function() {
      bmPS.tasbih.target = parseInt(this.value, 10) || 0;
      bmSaveTasbih_();
      $id_("bmTasbihTgt").textContent = bmPS.tasbih.target > 0 ? "/ " + bn_(bmPS.tasbih.target) : "অসীম";
    };
    $id_("bmTasbihVibBtn").onclick = function() {
      bmPS.tasbih.vib = !bmPS.tasbih.vib;
      bmSaveTasbih_();
      this.innerHTML = '<i class="fas fa-mobile-alt"></i> ' + (bmPS.tasbih.vib ? "কম্পন চালু" : "কম্পন বন্ধ");
    };
    $id_("bmTasbihResetBtn").onclick = function() {
      bmPS.tasbih.count = 0;
      bmSaveTasbih_();
      $id_("bmTasbihCnt").textContent = bn_(0);
    };
    $id_("bmTasbihTapBtn").onclick = function() {
      bmPS.tasbih.count++;
      bmPS.tasbih.total++;
      var hitTarget = bmPS.tasbih.target > 0 && bmPS.tasbih.count === bmPS.tasbih.target;
      if (bmPS.tasbih.vib && navigator.vibrate) {
        try { navigator.vibrate(hitTarget ? [80, 50, 120] : 25); } catch(e) {}
      }
      if (hitTarget) {
        bmPlaySynthAdhan_(true);
      }
      bmSaveTasbih_();
      $id_("bmTasbihCnt").textContent = bn_(bmPS.tasbih.count);
      $id_("bmTasbihTotal").textContent = "মোট: " + bn_(bmPS.tasbih.total) + " বার";
    };
  }

  function bmCompassHandler_(e) {
    var heading = null;
    if (typeof e.webkitCompassHeading === "number") heading = e.webkitCompassHeading;
    else if (e.absolute && typeof e.alpha === "number") heading = (360 - e.alpha) % 360;
    else if (typeof e.alpha === "number") heading = (360 - e.alpha) % 360;
    if (heading == null || !isFinite(heading)) return;

    bmPS.compassHeading = heading;
    var rose = $id_("bmCompassRose");
    if (rose) rose.setAttribute("transform", "rotate(" + (-heading).toFixed(1) + " 100 100)");
    var diff = Math.abs(((bmPS.qiblaDeg - heading + 540) % 360) - 180);
    var degEl = $id_("bmQiblaDeg");
    if (degEl) {
      degEl.textContent = diff <= 6 ? "কিবলামুখী!" : bn_(Math.round(bmPS.qiblaDeg)) + "° (ফোন: " + bn_(Math.round(heading)) + "°)";
      degEl.style.color = diff <= 6 ? "#34d399" : "#38bdf8";
    }
  }
  function bmToggleCompass_() {
    if (bmPS.compassActive) { bmStopCompass_(); return; }
    function listen() {
      bmPS.compassActive = true;
      window.addEventListener("deviceorientationabsolute", bmCompassHandler_, true);
      window.addEventListener("deviceorientation", bmCompassHandler_, true);
      var b = $id_("bmQiblaSensBtn"); if (b) b.innerHTML = '<i class="fas fa-check"></i> চালু';
    }
    if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === "function") {
      DeviceOrientationEvent.requestPermission().then(function(st){
        if (st === "granted") listen();
      }).catch(function(){});
    } else if (window.DeviceOrientationEvent) {
      listen();
    } else {
      var info = $id_("bmQiblaInfo");
      if (info) info.textContent = "এই ডিভাইসে কম্পাস সেন্সর নেই — উপরের কোণ (" + bn_(Math.round(bmPS.qiblaDeg)) + "°) দেখে পশ্চিম-উত্তর দিকে মুখ করুন।";
    }
  }
  function bmStopCompass_() {
    if (!bmPS.compassActive) return;
    bmPS.compassActive = false;
    window.removeEventListener("deviceorientationabsolute", bmCompassHandler_, true);
    window.removeEventListener("deviceorientation", bmCompassHandler_, true);
  }

  /* ══ TAB 3: MONTHLY SCHEDULE ════════════════════════════════ */
  function bmRenderMonthTab_(content) {
    var now = new Date();
    if (!bmPS.schedYear) bmPS.schedYear = now.getFullYear();
    if (!bmPS.schedMonth) bmPS.schedMonth = now.getMonth() + 1;

    content.innerHTML = [
      '<div class="bm-p-month-controls">',
        '<span style="font-size:13px;font-weight:700;color:#94a3b8;">পুরো মাসের নামাজের সূচি</span>',
        '<div class="bm-p-month-nav">',
          '<button type="button" class="bm-p-nav-btn" id="bmPMonthPrev" aria-label="পূর্বের মাস"><i class="fas fa-chevron-left"></i></button>',
          '<span class="bm-p-month-label" id="bmPMonthLabel"></span>',
          '<button type="button" class="bm-p-nav-btn" id="bmPMonthNext" aria-label="পরের মাস"><i class="fas fa-chevron-right"></i></button>',
        '</div>',
      '</div>',
      '<div id="bmPMonthArea"></div>'
    ].join("");

    $id_("bmPMonthPrev").onclick = function() {
      bmPS.schedMonth--; if (bmPS.schedMonth < 1) { bmPS.schedMonth = 12; bmPS.schedYear--; }
      bmLoadMonth_(bmPS.schedYear, bmPS.schedMonth);
    };
    $id_("bmPMonthNext").onclick = function() {
      bmPS.schedMonth++; if (bmPS.schedMonth > 12) { bmPS.schedMonth = 1; bmPS.schedYear++; }
      bmLoadMonth_(bmPS.schedYear, bmPS.schedMonth);
    };
    bmLoadMonth_(bmPS.schedYear, bmPS.schedMonth);
  }

  function bmLoadMonth_(year, month) {
    if (bmPS.lat == null) return;
    var area = $id_("bmPMonthArea"), labelEl = $id_("bmPMonthLabel");
    if (!area) return;
    if (labelEl) labelEl.textContent = BN_MONTHS[month - 1] + " " + bn_(year);

    var cKey = LS_MONTH_PFX + Number(bmPS.lat).toFixed(3) + "_" + Number(bmPS.lon).toFixed(3) + "_" + bmPS.school + "_" + bmPS.method + "_" + year + "_" + month;
    var entry = lsGet_(cKey);
    if (entry && entry.value && entry.value.success && entry.value.rows) {
      bmRenderMonthTable_(entry.value.rows, area);
      return;
    }

    var localMonth = buildLocalMonth_(year, month, bmPS.lat, bmPS.lon, bmPS.school, bmPS.method);
    bmRenderMonthTable_(localMonth.rows, area);

    fetchAlAdhanMonth_(year, month, bmPS.lat, bmPS.lon, bmPS.method, bmPS.school)
      .then(function(res){
        lsSet_(cKey, res);
        if ($id_("bmPMonthArea")) bmRenderMonthTable_(res.rows, $id_("bmPMonthArea"));
      })
      .catch(function(){});
  }

  function bmRenderMonthTable_(rows, area) {
    var today = new Date();
    var todayStr = pad2_(today.getDate()) + "-" + pad2_(today.getMonth() + 1) + "-" + today.getFullYear();
    area.innerHTML = '<div class="bm-p-table-wrap"><table class="bm-p-table"><thead><tr>' +
      '<th>তারিখ</th><th>হিজরি</th><th>ফজর</th><th>সূর্যোদয়</th>' +
      '<th>যোহর</th><th>আসর</th><th>মাগরিব</th><th>এশা</th>' +
      '</tr></thead><tbody>' +
      rows.map(function(row){
        var ramadan = String(row.hijriMonth) === "9", isToday = row.gregorianDate === todayStr;
        return '<tr class="' + (ramadan ? "ramadan-row " : "") + (isToday ? "today" : "") + '">' +
          '<td>' + bn_(row.gregorianDate) + (isToday ? " ★" : "") + '</td>' +
          '<td>' + bn_(row.hijriDate) + '</td>' +
          '<td>' + fmt12_(row.fajr) + '</td>' +
          '<td>' + fmt12_(row.sunrise) + '</td>' +
          '<td>' + fmt12_(row.dhuhr) + '</td>' +
          '<td>' + fmt12_(row.asr) + '</td>' +
          '<td><b>' + fmt12_(row.maghrib) + '</b></td>' +
          '<td>' + fmt12_(row.isha) + '</td>' +
        '</tr>';
      }).join("") +
      '</tbody></table></div>';
  }

  /* ══ COUNTDOWN & MAKRUH TIME TICK ══════════════════════════ */
  function bmTick_() {
    var clk = $id_("bmPLiveClock");
    var now = new Date();
    if (clk) clk.textContent = fmt12_(pad2_(now.getHours()) + ":" + pad2_(now.getMinutes())) + " :" + bn_(pad2_(now.getSeconds()));
    if (!bmPS.data) return;

    var d = bmPS.data;
    var nowMs = now.getTime();
    var isRamadan = String(d.hijriMonth) === "9";
    var ssStr = d.sunset || d.maghrib;
    var srT = timeToDate_(d.sunrise, false);
    var fjT = timeToDate_(d.fajr, false);
    var dhT = timeToDate_(d.dhuhr, false);
    var asT = timeToDate_(d.asr, false);
    var mgT = timeToDate_(d.maghrib, false);
    var isT = timeToDate_(d.isha, false);
    var ssT = timeToDate_(ssStr, false);

    var curKey = null;
    if (fjT && srT && nowMs >= fjT.getTime() && nowMs < srT.getTime()) curKey = "fajr";
    else if (dhT && asT && nowMs >= dhT.getTime() && nowMs < asT.getTime()) curKey = "dhuhr";
    else if (asT && ssT && nowMs >= asT.getTime() && nowMs < ssT.getTime()) curKey = "asr";
    else if (mgT && isT && nowMs >= mgT.getTime() && nowMs < isT.getTime()) curKey = "maghrib";
    else if ((isT && nowMs >= isT.getTime()) || (fjT && nowMs < fjT.getTime())) curKey = "isha";

    var WAQT_END_MAP = {
      fajr: addMinsHHMM_(d.sunrise, -1),
      dhuhr: addMinsHHMM_(d.asr, -1),
      asr: addMinsHHMM_(ssStr, -1),
      maghrib: addMinsHHMM_(d.isha, -1),
      isha: addMinsHHMM_(d.fajr, -1)
    };

    var nextKey = null, nextTime = null, prevTime = null, foundNext = false;

    PRAYER_KEYS.forEach(function(k){
      var t = timeToDate_(d[k], false);
      var cdEl = $id_("bmCd_" + k);
      var card = cdEl ? cdEl.closest(".bm-p-card") : null;
      if (!t || !cdEl) return;
      var diff = Math.floor((t.getTime() - nowMs) / 1000);
      if (diff > 0) {
        cdEl.textContent = fmtCD_(diff);
        if (card) card.classList.remove("past");
        if (!foundNext) { foundNext = true; nextKey = k; nextTime = t; }
      } else {
        cdEl.textContent = (curKey === k) ? "● চলমান" : "সম্পন্ন";
        if (card) {
          card.classList.toggle("past", curKey !== k);
          card.classList.remove("next");
        }
        prevTime = t;
      }
    });

    if (!foundNext) {
      var fT = timeToDate_(d.fajr, true);
      if (fT) {
        nextKey = "fajr"; nextTime = fT;
        var el = $id_("bmCd_fajr");
        if (el) { el.textContent = fmtCD_(Math.floor((fT.getTime() - nowMs) / 1000)); var c = el.closest(".bm-p-card"); if (c) c.classList.remove("past"); }
      }
    }

    document.querySelectorAll("#bmPContent .bm-p-card").forEach(function(card){
      var pk = card.getAttribute("data-prayer");
      card.classList.toggle("next", pk === nextKey);
      card.classList.toggle("current", pk === curKey);
    });

    var nameEl = $id_("bmPNextName"), cdEl2 = $id_("bmPNextCd"), progEl = $id_("bmPProgress"), curEl = $id_("bmPCurrentWaqt");
    if (nameEl && nextKey) nameEl.textContent = BN_NAMES[nextKey] + " — " + fmt12_(bmPS.data[nextKey]);
    if (curEl) {
      if (curKey) {
        curEl.textContent = "চলমান: " + BN_NAMES[curKey] + " (শুরু " + fmt12_(d[curKey]) + " • শেষ " + fmt12_(WAQT_END_MAP[curKey]) + ")";
      } else {
        curEl.textContent = "ফজর শেষ: " + fmt12_(WAQT_END_MAP.fajr) + " • যোহর শুরু: " + fmt12_(d.dhuhr) + " (চাশত)";
      }
    }
    if (cdEl2 && nextTime) {
      var secsLeft = Math.max(0, Math.floor((nextTime.getTime() - nowMs) / 1000));
      cdEl2.textContent = fmtCD_(secsLeft);
      if (progEl && prevTime) {
        var total = nextTime.getTime() - prevTime.getTime();
        if (total > 0) progEl.style.width = Math.min(100, Math.max(0, ((nowMs - prevTime.getTime()) / total) * 100)).toFixed(1) + "%";
      }
    }

    /* নিষিদ্ধ / মাকরূহ সময় সনাক্তকরণ (সূর্যোদয়ের +১৫মি, ঠিক দ্বিপ্রহর -১০মি, সূর্যাস্তের -১৫মি) */
    var mkEl = $id_("bmPMakruhBar");
    var mkIdx = -1;
    var mkMsg = "";
    if (srT && nowMs >= srT.getTime() && nowMs <= srT.getTime() + 15 * 60000) {
      mkIdx = 0;
      mkMsg = "⚠️ সূর্যোদয়ের নিষিদ্ধ সময় চলছে (ইশরাক শুরু: " + fmt12_(d.ishraq) + ")";
    } else if (dhT && nowMs >= dhT.getTime() - 10 * 60000 && nowMs < dhT.getTime()) {
      mkIdx = 1;
      mkMsg = "⚠️ ঠিক দ্বিপ্রহর (জাওয়াল) — যোহর পর্যন্ত নফল নামাজ মাকরূহ (" + fmt12_(d.dhuhr) + ")";
    } else if (ssT && nowMs >= ssT.getTime() - 15 * 60000 && nowMs < ssT.getTime()) {
      mkIdx = 2;
      mkMsg = "⚠️ সূর্যাস্তের নিষিদ্ধ সময় চলছে (মাগরিব শুরু: " + fmt12_(d.maghrib) + ")";
    }
    if (mkEl) {
      mkEl.classList.toggle("show", !!mkMsg);
      mkEl.textContent = mkMsg;
    }
    for (var fi = 0; fi < 3; fi++) {
      var fEl = $id_("bmForbid_" + fi);
      if (fEl) fEl.classList.toggle("active", fi === mkIdx);
    }

    var iBar = $id_("bmPIftarBar"), iLab = $id_("bmPIftarLabel"), iCd = $id_("bmPIftarCd");
    var calIftarStr = bmGetCalIftar_(d) || d.maghrib;
    var maghribT = timeToDate_(calIftarStr, false);
    if (iBar && maghribT) {
      var mDiff = Math.floor((maghribT.getTime() - nowMs) / 1000);
      if (mDiff > 0 && isRamadan) {
        iBar.classList.add("show");
        if (iLab) iLab.textContent = "🌙 ইফতারের বাকি";
        if (iCd) iCd.textContent = fmtCD_(mDiff);
      } else if (mDiff <= 0 && mDiff > -120 && isRamadan) {
        iBar.classList.add("show");
        if (iLab) iLab.textContent = "🌙 ইফতারের সময় হয়েছে — আল্লাহ কবুল করুন";
        if (iCd) iCd.textContent = "";
      } else {
        iBar.classList.remove("show");
      }
    }

    /* রমজান ট্যাব ও ফুলস্ক্রিন ইফতার/কুরআন কাউন্টডাউন সিঙ্ক */
    var rc = bmGetRamadanCountdown_(d, now, bmPS.rmMode);
    if (rc) {
      var rmLbl = $id_("bmRmCdLbl"), rmMain = $id_("bmRmCdMain");
      if (rmLbl) rmLbl.textContent = rc.verb;
      if (rmMain) rmMain.textContent = rc.hhmmss;
      var fsLbl = $id_("bmFsCdLbl"), fsBig = $id_("bmFsCdBig");
      var fsS = $id_("bmFsSehriVal"), fsI = $id_("bmFsIftarVal");
      if (fsLbl) fsLbl.textContent = rc.verb;
      if (fsBig) fsBig.textContent = rc.hhmmss;
      if (fsS) fsS.textContent = fmt12_(rc.sehriStr);
      if (fsI) fsI.textContent = fmt12_(rc.iftarStr);
    }
  }

  /* ══ BOOT ══════════════════════════════════════════════════ */
  function bmBoot_() {
    document.addEventListener("click", function(e) {
      var t = e.target;
      if (t && t.closest && t.closest("#bmPClose")) { e.preventDefault(); window.bmClosePrayerTimes(); return; }
      if (t && t.id === "bmPrayerModal") window.bmClosePrayerTimes();
    }, true);
    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape") {
        if ($id_("bmIftarQuranScreen")) bmCloseFullscreenQuran_();
        else if ($id_("bmPrayerModal")) window.bmClosePrayerTimes();
      }
    });

    bmLoadSettings_();
    bmPS.firedDay = todayKey_();
    bmLoadFiredToday_();
    bmSetupAudioUnlock_();
    bmBgLoad_();
    bmStartTicker_();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bmBoot_);
  else bmBoot_();

})();
