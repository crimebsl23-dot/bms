/* Lazy module: downloadManager.js (auto-generated for Bandhumahal Samiti 2013) */

if (window._bmInjectCss) window._bmInjectCss("bm-css-dm", "\n  #bmDmModal { position:fixed; inset:0; z-index:4000; background:rgba(0,0,0,.72); display:flex;\n    align-items:center; justify-content:center; padding:10px; font-family:'Noto Serif Bengali',sans-serif; }\n  #bmDmModal .dm-box { width:100%; max-width:1000px; height:min(92vh,760px); display:flex; flex-direction:column;\n    background:#0f1b2e; border:1px solid #1e3a5c; border-radius:16px; overflow:hidden; color:#e2e8f0;\n    box-shadow:0 24px 70px rgba(0,0,0,.7); }\n  #bmDmModal .dm-head { display:flex; align-items:center; gap:10px; padding:12px 16px;\n    background:linear-gradient(135deg,#0f766e,#0369a1); color:#fff; }\n  #bmDmModal .dm-head b { flex:1; font-size:17px; }\n  #bmDmModal .dm-x { background:rgba(255,255,255,.18); border:0; color:#fff; width:34px; height:34px; border-radius:50%; font-size:16px; cursor:pointer; }\n  #bmDmModal .dm-tabs { display:flex; gap:8px; padding:10px 12px 0; overflow-x:auto; }\n  #bmDmModal .dm-tab { flex:0 0 auto; border:1px solid #1e3a5c; background:#13243b; color:#cbd5e1; padding:8px 12px;\n    border-radius:10px; cursor:pointer; font:600 13px 'Noto Serif Bengali',sans-serif; }\n  #bmDmModal .dm-tab.on { background:#0f766e; border-color:#14b8a6; color:#fff; }\n  #bmDmModal .dm-desc { padding:6px 14px 0; font-size:12px; color:#94a3b8; }\n  #bmDmModal .dm-opts { display:flex; flex-wrap:wrap; gap:10px 18px; align-items:center; padding:10px 14px; }\n  #bmDmModal .dm-grp { display:flex; align-items:center; gap:6px; font-size:13px; }\n  #bmDmModal .dm-grp label { cursor:pointer; display:flex; align-items:center; gap:4px; }\n  #bmDmModal select, #bmDmModal input[type=number] { background:#07101d; color:#fff; border:1px solid #334155; border-radius:8px; padding:6px 8px; font:13px 'Noto Serif Bengali',sans-serif; }\n  #bmDmModal input[type=number] { width:78px; }\n  #bmDmModal .dm-sum { padding:0 14px 6px; font-size:12px; color:#7dd3fc; min-height:18px; }\n  #bmDmModal .dm-wrap { flex:1; overflow:auto; margin:0 12px; border:1px solid #1e3a5c; border-radius:10px; background:#0a1628; }\n  #bmDmModal table { border-collapse:collapse; width:100%; font-size:13px; }\n  #bmDmModal th { position:sticky; top:0; background:#12355a; color:#e0f2fe; padding:7px 8px; text-align:left; white-space:nowrap; border-bottom:1px solid #1e3a5c; }\n  #bmDmModal td { padding:6px 8px; border-bottom:1px solid #16304d; }\n  #bmDmModal td.n { text-align:right; font-variant-numeric:tabular-nums; }\n  #bmDmModal tr.flag td { background:rgba(245,158,11,.18); }\n  #bmDmModal tr.tot td { background:#12355a; font-weight:800; position:sticky; bottom:0; }\n  #bmDmModal .dm-empty { text-align:center; color:#94a3b8; padding:34px 10px; }\n  #bmDmModal .dm-foot { display:flex; gap:10px; padding:12px; flex-wrap:wrap; }\n  #bmDmModal .dm-btn { flex:1; min-width:150px; border:0; border-radius:10px; padding:11px; cursor:pointer; color:#fff; font:700 14px 'Noto Serif Bengali',sans-serif; }\n  #bmDmModal .dm-btn.pdf { background:linear-gradient(135deg,#b91c1c,#dc2626); }\n  #bmDmModal .dm-btn.xls { background:linear-gradient(135deg,#047857,#059669); }\n  #bmDmModal .dm-btn.wa { background:linear-gradient(135deg,#128c7e,#25d366); color:#06281a; }\n  #bmDmModal .dm-share { margin:0 12px 8px; padding:9px 12px; background:#0b2a22; border:1px solid #14b8a6; border-radius:10px; font-size:12px; color:#a7f3d0; }\n  #bmDmModal .dm-share button { margin-top:6px; border:0; border-radius:8px; padding:8px 12px; background:#25d366; color:#06281a; font:700 13px 'Noto Serif Bengali',sans-serif; cursor:pointer; }\n  #bmDmModal .dm-btn:disabled { opacity:.5; cursor:not-allowed; }\n  #bmDmModal .dm-note { padding:0 14px 8px; font-size:11px; color:#fbbf24; }\n");

(function () {
  "use strict";

  /* ══ রিপোর্টের তালিকা — নতুন রিপোর্ট যোগ করতে এখানে একটি লাইন বাড়ান ══
     opts: status (সক্রিয়/বাতিল/উভয়), period (সব সময়/মাস), unpaid (শুধু বকেয়া — মাস নির্বাচিত থাকলে) */
  var DM_REPORTS = [
    { id: "kistiSummary", label: "সদস্যভিত্তিক কিস্তির হিসাব",
      desc: "প্রতি সদস্যের নিয়মিত কিস্তি ও প্রতিটি বিশেষ কিস্তির আলাদা কলাম। হলুদ সারি = সম্ভাব্য ভুল (স্বাভাবিকের চেয়ে ভিন্ন / ধার্যের বেশি)।",
      opts: { status: true, period: true, unpaid: true } },
    { id: "kistiLog", label: "কিস্তি এন্ট্রি তালিকা",
      desc: "প্রতিটি এন্ট্রি আলাদাভাবে — তারিখ, রশিদ নং, সদস্য, কিস্তির ধরন ও টাকা। কোন এন্ট্রিটি বাড়তি তা খুঁজে বের করতে।",
      opts: { status: true, period: true } },
    { id: "contactList", label: "সদস্য যোগাযোগ তালিকা",
      desc: "আইডি, নাম, মোবাইল নং ও হাতে লেখার জন্য ফাঁকা মন্তব্য কলাম।",
      opts: { status: true } },
    { id: "previousMemberships", label: "পূর্ববর্তী সদস্যপদ (পুনঃভর্তি)",
      desc: "পরিশোধের পর যাঁরা আবার ভর্তি হয়েছেন তাঁদের পুরোনো হিসাবের আর্কাইভ — কত জমা ছিল, কত পরিশোধ হয়েছিল।",
      opts: {} },
    { id: "depositSummary", label: "সদস্যভিত্তিক মোট জমা",
      desc: "কার কত টাকা সমিতিতে জমা আছে — নিয়মিত কিস্তি, প্রতিটি বিশেষ কিস্তির আলাদা কলাম, লাভ/পুনঃবিনিয়োগ ও মোট। সক্রিয়/বাতিল/উভয় বেছে নেওয়া যায়।",
      opts: { status: true } },
    { id: "dueList", label: "মাসের বকেয়া তালিকা",
      desc: "সক্রিয় সদস্যদের মধ্যে যাদের ওই মাসের নিয়মিত কিস্তি (এবং চালু বিশেষ কিস্তির ধার্য টাকা) জমা হয়নি। PDF ও বার্তা WhatsApp গ্রুপে পাঠানো যায়।",
      opts: { monthOnly: true, special: true }, share: true }
  ];
  var MONTHS = ["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
  var st = { rep: DM_REPORTS[0], model: null, seq: 0, busy: false, xlsxLoading: null };

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function bn(v) { return String(v).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }); }
  function say(msg) { if (typeof toast === "function") toast(msg); else alert(msg); }

  function admin() {
    try {
      return (typeof isAdminLoggedIn !== "undefined" && isAdminLoggedIn) &&
             (typeof currentAdminId !== "undefined" && currentAdminId) &&
             (typeof currentSessionToken !== "undefined" && currentSessionToken) &&
             (typeof userPermissions !== "undefined" && userPermissions && userPermissions.indexOf("ALL") !== -1)
        ? { id: currentAdminId, token: currentSessionToken } : null;
    } catch (e) { return null; }
  }

  function close() { var m = $("bmDmModal"); if (m && m.parentNode) m.parentNode.removeChild(m); st.seq++; }

  /* ── ইউজারের বাছাই করা অপশন → সার্ভারের প্যারামিটার ── */
  function params() {
    var p = { filter: "all", period: "all" };
    var f = document.querySelector('input[name="dmStatus"]:checked'); if (f) p.filter = f.value;
    var per = $("dmPeriod");
    var monthOn = per ? per.value === "month" : !!$("dmMonth");     /* শুধু-মাস রিপোর্টে সময়ের ড্রপডাউন নেই */
    if (monthOn) {
      p.period = "month"; p.month = Number($("dmMonth").value); p.year = Number($("dmYear").value);
      var u = $("dmUnpaid"); if (u && u.checked) p.onlyUnpaid = true;
    }
    var sp = $("dmSpecial"); if (sp) p.includeSpecial = !!sp.checked;
    return p;
  }

  /* ── অপশন প্যানেল ── */
  function renderOpts() {
    var o = st.rep.opts, now = new Date(), h = "";
    if (o.status) h += '<div class="dm-grp"><b>সদস্য:</b>' +
      '<label><input type="radio" name="dmStatus" value="active" checked> সক্রিয়</label>' +
      '<label><input type="radio" name="dmStatus" value="cancelled"> বাতিল</label>' +
      '<label><input type="radio" name="dmStatus" value="all"> উভয়</label></div>';
    if (o.period) h += '<div class="dm-grp"><b>সময়:</b><select id="dmPeriod"><option value="all">সর্বমোট (সব সময়)</option>' +
      '<option value="month">মাস বাছাই (এন্ট্রির তারিখ)</option></select>' +
      '<span id="dmMonthBox" style="display:none;gap:6px;align-items:center"><select id="dmMonth">' +
      MONTHS.map(function (m, i) { return '<option value="' + (i + 1) + '"' + (i === now.getMonth() ? " selected" : "") + '>' + m + '</option>'; }).join("") +
      '</select><input type="number" id="dmYear" value="' + now.getFullYear() + '" min="2013" max="2100"></span></div>';
    if (o.monthOnly) h += '<div class="dm-grp"><b>মাস:</b><select id="dmMonth">' +
      MONTHS.map(function (m, i) { return '<option value="' + (i + 1) + '"' + (i === now.getMonth() ? " selected" : "") + '>' + m + '</option>'; }).join("") +
      '</select><input type="number" id="dmYear" value="' + now.getFullYear() + '" min="2013" max="2100"></div>';
    if (o.special) h += '<div class="dm-grp"><label><input type="checkbox" id="dmSpecial" checked> চালু বিশেষ কিস্তির বকেয়াও দেখান</label></div>';
    if (o.unpaid) h += '<div class="dm-grp" id="dmUnpaidBox" style="display:none"><label><input type="checkbox" id="dmUnpaid"> শুধু যারা নিয়মিত কিস্তি জমা দেননি</label></div>';
    $("dmOpts").innerHTML = h;
    $("dmDesc").textContent = st.rep.desc;

    $("dmOpts").addEventListener("change", function (e) {
      if (e.target.id === "dmPeriod") {
        var on = e.target.value === "month";
        $("dmMonthBox").style.display = on ? "inline-flex" : "none";
        var ub = $("dmUnpaidBox"); if (ub) ub.style.display = on ? "flex" : "none";
      }
      load();
    });
    $("dmYear") && $("dmYear").addEventListener("input", function () { clearTimeout(st.t); st.t = setTimeout(load, 500); });
  }

  /* ── ডেটা লোড ও টেবিল ── */
  function setButtons(on) {
    $("dmPdf").disabled = !on; $("dmXls").disabled = !on;
    var w = $("dmWa"); if (w) { w.style.display = st.rep.share ? "" : "none"; w.disabled = !on; }
    var sb = $("dmShare"); if (sb) sb.style.display = "none";
  }

  function load() {
    var a = admin(); if (!a) { close(); return; }
    var my = ++st.seq;
    st.model = null; setButtons(false);
    $("dmSum").textContent = "";
    $("dmWrap").innerHTML = '<div class="dm-empty">লোড হচ্ছে…</div>';
    google.script.run
      .withSuccessHandler(function (res) {
        if (my !== st.seq || !$("bmDmModal")) return;          /* পুরনো অনুরোধের উত্তর বাদ */
        if (!res || !res.success) { $("dmWrap").innerHTML = '<div class="dm-empty">' + esc((res && res.message) || "লোড করা যায়নি") + '</div>'; return; }
        st.model = res.model; renderTable(); setButtons(res.model.rows.length > 0);
      })
      .withFailureHandler(function () { if (my === st.seq && $("dmWrap")) $("dmWrap").innerHTML = '<div class="dm-empty">সার্ভারে সমস্যা, আবার চেষ্টা করুন।</div>'; })
      .dmGetReport(a.id, a.token, st.rep.id, params());
  }

  function fmt(v, c) {
    if (v === "" || v == null) return "";
    if ((c.type === "num" || c.type === "int") && typeof v === "string" && isNaN(Number(v))) return esc(v);
    if (c.type === "num" || c.type === "int") return bn(v);
    return esc(/^[\d+]+$/.test(String(v)) ? bn(v) : v);
  }

  function renderTable() {
    var m = st.model; if (!m) return;
    $("dmSum").textContent = m.subtitle + " · " + bn(m.rows.length) + " সারি";
    if (!m.rows.length) { $("dmWrap").innerHTML = '<div class="dm-empty">কোনো তথ্য পাওয়া যায়নি।</div>'; return; }
    var h = "<table><thead><tr>" + m.columns.map(function (c) { return "<th>" + esc(c.label) + "</th>"; }).join("") + "</tr></thead><tbody>";
    m.rows.forEach(function (r, i) {
      h += "<tr" + (m.flags[i] ? ' class="flag"' : "") + ">" + r.map(function (v, j) {
        var c = m.columns[j], n = c.type === "num" || c.type === "int";
        return "<td" + (n ? ' class="n"' : "") + ">" + fmt(v, c) + "</td>";
      }).join("") + "</tr>";
    });
    if (m.totals) h += '<tr class="tot">' + m.totals.map(function (v, j) {
      var c = m.columns[j], n = c.type === "num" || c.type === "int";
      return "<td" + (n ? ' class="n"' : "") + ">" + fmt(v, c) + "</td>";
    }).join("") + "</tr>";
    $("dmWrap").innerHTML = h + "</tbody></table>";
    var flagged = m.flags.filter(Boolean).length;
    $("dmNote").textContent = flagged ? "⚠ " + bn(flagged) + "টি সারি হলুদ — নোট কলামে কারণ লেখা আছে, নগদ টাকার সাথে মিলিয়ে দেখুন।" : "";
  }

  /* ── ডাউনলোড ── */
  function saveBlob(blob, name) {
    var url = URL.createObjectURL(blob), a = document.createElement("a");
    a.style.display = "none"; a.href = url; a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} if (a.parentNode) a.parentNode.removeChild(a); }, 1500);
  }

  function fetchPdf(done) {
    var a = admin(); if (!a || !st.model) return;
    google.script.run
      .withSuccessHandler(function (res) {
        if (!res || !res.success) { done(null, (res && res.message) || "PDF তৈরি হয়নি"); return; }
        var bin = atob(res.pdfBlobBase64), arr = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        done({ blob: new Blob([arr], { type: "application/pdf" }), name: res.filename || "report.pdf" });
      })
      .withFailureHandler(function (e) { done(null, "PDF তৈরিতে ত্রুটি: " + (e && e.message)); })
      .dmBuildPdf(a.id, a.token, st.rep.id, params());
  }

  function downloadPdf() {
    if (!admin() || !st.model) return;
    var b = $("dmPdf"), old = b.textContent; b.disabled = true; b.textContent = "PDF তৈরি হচ্ছে…";
    fetchPdf(function (f, err) {
      b.disabled = false; b.textContent = old;
      if (!f) { say("⚠️ " + err); return; }
      saveBlob(f.blob, f.name);
    });
  }

  /* WhatsApp গ্রুপে পাঠানো: ফোনে সরাসরি শেয়ার (PDF সহ); না হলে PDF ডাউনলোড + বার্তা কপি + গ্রুপ লিংক বাটন */
  function copyText(t) {
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t); return; } } catch (e) {}
    var ta = document.createElement("textarea"); ta.value = t; ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} document.body.removeChild(ta);
  }

  function shareWa() {
    var m = st.model; if (!admin() || !m || !m.shareText) return;
    var b = $("dmWa"), old = b.textContent; b.disabled = true; b.textContent = "প্রস্তুত হচ্ছে…";
    copyText(m.shareText);                                         /* ক্লিকের মুহূর্তেই কপি — ব্রাউজার এটাই অনুমোদন করে */
    fetchPdf(function (f, err) {
      b.disabled = false; b.textContent = old;
      if (!f) { say("⚠️ " + err); return; }
      function fallback() {
        saveBlob(f.blob, f.name);
        var box = $("dmShare"); if (!box) return;
        box.style.display = "block";
        box.innerHTML = "✅ PDF ডাউনলোড হয়েছে এবং বার্তা কপি করা হয়েছে।<br>গ্রুপ খুলে প্রথমে PDF সংযুক্ত করুন, তারপর বার্তা পেস্ট করে পাঠান।" +
          (m.groupUrl ? '<br><button type="button" id="dmOpenGrp">💬 WhatsApp গ্রুপ খুলুন</button>' : "");
        var g = $("dmOpenGrp"); if (g) g.onclick = function () { window.open(m.groupUrl, "_blank"); };
      }
      try {
        var file = new File([f.blob], f.name, { type: "application/pdf" });
        if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
          navigator.share({ files: [file], text: m.shareText, title: m.title })
            .catch(function (e) { if (!e || e.name !== "AbortError") fallback(); });
          return;
        }
      } catch (e) {}
      fallback();
    });
  }

  /* Excel: SheetJS (CDN) দিয়ে আসল .xlsx; লোড না হলে CSV (UTF-8 BOM) */
  function loadXlsx() {
    if (window.XLSX) return Promise.resolve(window.XLSX);
    if (st.xlsxLoading) return st.xlsxLoading;
    st.xlsxLoading = new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
      s.onload = function () { window.XLSX ? res(window.XLSX) : rej(); };
      s.onerror = function () { st.xlsxLoading = null; rej(); };
      document.head.appendChild(s);
    });
    return st.xlsxLoading;
  }

  function modelRows() {
    var m = st.model, out = [[m.title], [m.subtitle], [], m.columns.map(function (c) { return c.label; })];
    m.rows.forEach(function (r) { out.push(r.slice()); });
    if (m.totals) out.push(m.totals.slice());
    return out;
  }

  function downloadCsv() {
    var m = st.model;
    var lines = modelRows().map(function (row, ri) {
      return row.map(function (v, ci) {
        var c = ri >= 4 ? m.columns[ci] : null, s = String(v == null ? "" : v);
        if (c && c.label === "মোবাইল নং" && s) s = '="' + s + '"';         /* Excel যেন শুরুর ০ না কাটে */
        return '"' + s.replace(/"/g, '""') + '"';
      }).join(",");
    });
    saveBlob(new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" }), m.filename + ".csv");
  }

  function downloadXls() {
    if (!st.model) return;
    var m = st.model;
    loadXlsx().then(function (X) {
      var ws = X.utils.aoa_to_sheet(modelRows());
      /* মোবাইল ও আইডি কলাম টেক্সট হিসেবে রাখা */
      m.columns.forEach(function (c, ci) {
        if (c.type !== "text") return;
        for (var r = 4; r < 4 + m.rows.length; r++) {
          var cell = ws[X.utils.encode_cell({ r: r, c: ci })];
          if (cell && cell.v !== "" && cell.v != null) { cell.t = "s"; cell.v = String(cell.v); }
        }
      });
      ws["!cols"] = m.columns.map(function (c) { return { wch: c.label === "নাম" ? 26 : c.wide ? 30 : 14 }; });
      var wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws, "Report");
      var out = X.write(wb, { bookType: "xlsx", type: "array" });
      saveBlob(new Blob([out], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), m.filename + ".xlsx");
    }).catch(function () { downloadCsv(); say("Excel লাইব্রেরি লোড হয়নি — CSV ফাইল ডাউনলোড হয়েছে (Excel-এ খুললে একই)।"); });
  }

  /* ── মডাল ── */
  function open() {
    if (!admin()) return;
    close();
    var m = document.createElement("div"); m.id = "bmDmModal";
    m.innerHTML = '<div class="dm-box" role="dialog" aria-modal="true">' +
      '<div class="dm-head"><span style="font-size:20px">📥</span><b>ডাউনলোড ম্যানেজার</b><button type="button" class="dm-x" id="dmClose" aria-label="বন্ধ করুন">✕</button></div>' +
      '<div class="dm-tabs" id="dmTabs"></div><div class="dm-desc" id="dmDesc"></div>' +
      '<div class="dm-opts" id="dmOpts"></div><div class="dm-sum" id="dmSum"></div>' +
      '<div class="dm-wrap" id="dmWrap"></div><div class="dm-note" id="dmNote"></div><div class="dm-share" id="dmShare" style="display:none"></div>' +
      '<div class="dm-foot"><button type="button" class="dm-btn pdf" id="dmPdf" disabled>📄 PDF ডাউনলোড</button>' +
      '<button type="button" class="dm-btn xls" id="dmXls" disabled>📊 Excel ডাউনলোড</button>' +
      '<button type="button" class="dm-btn wa" id="dmWa" disabled style="display:none">💬 WhatsApp গ্রুপে পাঠান</button></div></div>';
    document.body.appendChild(m);
    $("dmClose").addEventListener("click", close);
    $("dmPdf").addEventListener("click", downloadPdf);
    $("dmXls").addEventListener("click", downloadXls);
    $("dmWa").addEventListener("click", shareWa);
    $("dmTabs").innerHTML = DM_REPORTS.map(function (r, i) {
      return '<button type="button" class="dm-tab' + (r === st.rep ? " on" : "") + '" data-i="' + i + '">' + esc(r.label) + '</button>';
    }).join("");
    $("dmTabs").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".dm-tab") : null; if (!b) return;
      st.rep = DM_REPORTS[Number(b.getAttribute("data-i"))];
      [].forEach.call($("dmTabs").children, function (x) { x.classList.toggle("on", x === b); });
      $("dmNote").textContent = "";
      var fresh = $("dmOpts").cloneNode(false); $("dmOpts").parentNode.replaceChild(fresh, $("dmOpts"));  /* পুরনো লিসেনার বাদ */
      renderOpts(); load();
    });
    renderOpts(); load();
  }

  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && $("bmDmModal")) close(); });
  window.openDownloadManager = open;
  window.closeDownloadManager = close;

  function boot() {
    if (!window.bmRegisterMoreItem) { setTimeout(boot, 300); return; }
    window.bmRegisterMoreItem({
      id: "dm", icon: "fa-download", label: "ডাউনলোড ম্যানেজার", sub: "কিস্তির হিসাব, যোগাযোগ তালিকা — PDF/Excel",
      bg: "linear-gradient(135deg,#0f766e,#0369a1)",
      visible: function () { return !!admin(); }, action: open
    });
    setInterval(function () { if (!admin() && $("bmDmModal")) close(); }, 3000);   /* লগআউটে বন্ধ */
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
