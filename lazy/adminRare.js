/* Lazy module: adminRare.js (rarely-used admin tools) */

/* --- committee+pad+bank --- */
function showCommitteeManager() {
    const contentArea = document.getElementById("admin-content-area");
    contentArea.innerHTML = '<p style="text-align:center; color:white;"><i class="fas fa-spinner fa-spin"></i> ডাটা লোড হচ্ছে...</p>';
    logAction("VIEW", "কমিটি ম্যানেজমেন্ট পেজ খোলা হয়েছে");

    google.script.run.withSuccessHandler(data => {
        const members = data.members;
        const committee = data.committee;
        
        let html = `<div style="background:rgba(30,41,59,0.9); padding:20px; border-radius:15px; color:white;">
            <h3 style="text-align:center; color:#10b981; margin-bottom:20px;"><i class="fas fa-sitemap"></i> কমিটি ম্যানেজমেন্ট</h3>
            
            <div style="background:#1e293b; padding:15px; border-radius:10px; margin-bottom:20px;">
                <h4 style="margin-bottom:10px; font-size:14px; color:#94a3b8;">নতুন পদবী নিয়োগ</h4>
                <div style="display:grid; grid-template-columns:1fr 1fr 1fr auto; gap:10px; align-items:end;">
                    <div>
                        <label style="font-size:12px; display:block; margin-bottom:5px;">সদস্য নির্বাচন</label>
                        <select id="committeeMemberSelect" style="width:100%; padding:8px; border-radius:5px; background:#334155; color:white; border:1px solid #475569;">
                            ${members.map(m => `<option value="${m.serial}">${m.name} (ID: ${m.serial})</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label style="font-size:12px; display:block; margin-bottom:5px;">পদবী</label>
                        <select id="committeePositionSelect" style="width:100%; padding:8px; border-radius:5px; background:#334155; color:white; border:1px solid #475569;">
                            <option value="সভাপতি">সভাপতি</option>
                            <option value="সহ-সভাপতি">সহ-সভাপতি</option>
                            <option value="সাধারণ সম্পাদক">সাধারণ সম্পাদক</option>
                            <option value="যুগ্ম সাধারণ সম্পাদক">যুগ্ম সাধারণ সম্পাদক</option>
                            <option value="কোষাধ্যক্ষ">কোষাধ্যক্ষ</option>
                            <option value="সাংগঠনিক সম্পাদক">সাংগঠনিক সম্পাদক</option>
                            <option value="প্রচার সম্পাদক">প্রচার সম্পাদক</option>
                            <option value="মুখপাত্র">মুখপাত্র</option>
                            <option value="সদস্য">সদস্য</option>
                        </select>
                    </div>
                    <button onclick="processCommitteeUpdate()" style="background:#10b981; color:white; border:none; padding:10px 20px; border-radius:5px; cursor:pointer; font-weight:bold;">
                        নিয়োগ দিন
                    </button>
                </div>
            </div>

            <h4 style="margin-bottom:10px; font-size:14px; color:#94a3b8;">বর্তমান ও সাবেক কমিটি রেকর্ড</h4>
            <div style="overflow-x:auto;">
                <table style="width:100%; border-collapse:collapse; font-size:13px;">
                    <thead>
                        <tr style="background:#1e293b; color:#94a3b8;">
                            <th style="padding:10px; text-align:left;">নাম (ID)</th>
                            <th style="padding:10px; text-align:left;">পদবী</th>
                            <th style="padding:10px; text-align:left;">শুরু</th>
                            <th style="padding:10px; text-align:left;">শেষ</th>
                            <th style="padding:10px; text-align:center;">স্ট্যাটাস</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${committee.map(c => `
                            <tr style="border-bottom:1px solid #334155;">
                                <td style="padding:10px;">${c.name} (${c.id})</td>
                                <td style="padding:10px;">${c.position}</td>
                                <td style="padding:10px;">${c.startDate}</td>
                                <td style="padding:10px;">${c.endDate || 'চলমান'}</td>
                                <td style="padding:10px; text-align:center;">
                                    <span style="background:${c.status === 'Active' ? '#065f46' : '#450a0a'}; color:${c.status === 'Active' ? '#34d399' : '#f87171'}; padding:2px 8px; border-radius:10px; font-size:11px;">
                                        ${c.status}
                                    </span>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>`;
        contentArea.innerHTML = html;
    }).getCommitteePageData();
}

function processCommitteeUpdate() {
    const id = document.getElementById("committeeMemberSelect").value;
    const select = document.getElementById("committeeMemberSelect");
    const name = select.options[select.selectedIndex].text.split(" (ID:")[0];
    const position = document.getElementById("committeePositionSelect").value;
    
    if(!confirm(`${name}-কে "${position}" হিসেবে নিয়োগ দিতে চান?`)) return;
    
    google.script.run.withSuccessHandler(res => {
        toast(res.message);
        if(res.success) showCommitteeManager();
    }).saveCommitteeMember(id, name, position);
}

function showOfficialPadForm() {
    const contentArea = document.getElementById("admin-content-area");
    logAction("VIEW", "অফিশিয়াল প্যাড ফর্ম খোলা হয়েছে");
    
    let html = `<div style="background:rgba(30,41,59,0.9); padding:20px; border-radius:15px; color:white;">
        <h3 style="text-align:center; color:#7c3aed; margin-bottom:20px;"><i class="fas fa-file-alt"></i> অফিশিয়াল প্যাড - নোটিশ জেনারেশন</h3>
        
        <div style="background:#1e293b; padding:20px; border-radius:10px;">
            <div style="margin-bottom:15px;">
                <label style="font-size:12px; display:block; margin-bottom:5px; color:#94a3b8;">নোটিশের শিরোনাম</label>
                <input type="text" id="padTitle" placeholder="যেমন: সাধারণ সভার নোটিশ" style="width:100%; padding:10px; border-radius:5px; background:#334155; color:white; border:1px solid #475569;">
            </div>
            
            <div style="margin-bottom:15px;">
                <label style="font-size:12px; display:block; margin-bottom:5px; color:#94a3b8;">
                    নোটিশের বিষয়বস্তু
                    <span style="font-size:11px; color:#64748b; margin-left:8px;">(Word/Excel থেকে টেবিল সরাসরি পেস্ট করা যাবে)</span>
                </label>
                <div
                    id="padContent"
                    contenteditable="true"
                    placeholder="নোটিশের বিস্তারিত লিখুন অথবা টেবিল পেস্ট করুন..."
                    style="
                        width:100%;
                        min-height:220px;
                        max-height:420px;
                        overflow-y:auto;
                        padding:10px;
                        border-radius:5px;
                        background:#334155;
                        color:white;
                        border:1px solid #475569;
                        font-family:'Noto Serif Bengali', sans-serif;
                        font-size:14px;
                        line-height:1.7;
                        outline:none;
                        white-space:pre-wrap;
                        word-break:break-word;
                    "
                ></div>
                <style>
                    #padContent[contenteditable]:empty:before {
                        content: attr(placeholder);
                        color: #64748b;
                        pointer-events: none;
                    }
                    /* contenteditable এর ভেতরের টেবিল স্টাইল (প্রিভিউ) */
                    #padContent table {
                        border-collapse: collapse;
                        width: 100%;
                        margin: 8px 0;
                        font-size: 13px;
                    }
                    #padContent table th,
                    #padContent table td {
                        border: 1px solid #94a3b8;
                        padding: 5px 8px;
                        color: #f1f5f9;
                    }
                    #padContent table th {
                        background: #1e3a5f;
                        font-weight: bold;
                    }
                    #padContent table tr:nth-child(even) td {
                        background: rgba(255,255,255,0.05);
                    }
                </style>
            </div>
            
            <button onclick="processPadGeneration()" id="padGenerateBtn" style="background:#7c3aed; color:white; border:none; padding:12px 30px; border-radius:5px; cursor:pointer; font-weight:bold; width:100%;">
                <i class="fas fa-download"></i> পিডিএফ ডাউনলোড করুন
            </button>
        </div>
    </div>`;
    contentArea.innerHTML = html;
}

function processPadGeneration() {
    const title = document.getElementById("padTitle").value.trim();

    // contenteditable div থেকে innerHTML নেওয়া হচ্ছে (টেবিল সাপোর্টের জন্য)
    const contentDiv = document.getElementById("padContent");
    const content = contentDiv.innerHTML.trim();
    
    if(!title || !content || content === '<br>') {
        toast("শিরোনাম এবং বিষয়বস্তু উভয়ই প্রয়োজন!");
        return;
    }
    
    const btn = document.getElementById("padGenerateBtn");
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> তৈরি হচ্ছে...'; }

    google.script.run
        .withFailureHandler(err => {
            if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-download"></i> পিডিএফ ডাউনলোড করুন'; }
            toast('PDF তৈরিতে ত্রুটি: ' + err.message);
        })
        .withSuccessHandler(res => {
            if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-download"></i> পিডিএফ ডাউনলোড করুন'; }
            
            if(res.success) {
                const b64Data = res.pdfBlobBase64;
                const byteCharacters = atob(b64Data);
                const byteArrays = [];
                for (let offset = 0; offset < byteCharacters.length; offset += 512) {
                    const slice = byteCharacters.slice(offset, offset + 512);
                    const byteNumbers = new Array(slice.length);
                    for (let i = 0; i < slice.length; i++) byteNumbers[i] = slice.charCodeAt(i);
                    byteArrays.push(new Uint8Array(byteNumbers));
                }
                const blob = new Blob(byteArrays, {type: 'application/pdf'});
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = res.filename;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
                logAction("DOWNLOAD", "অফিশিয়াল প্যাড পিডিএফ ডাউনলোড করা হয়েছে");
            } else {
                toast("ত্রুটি: " + res.message);
            }
        }).generateOfficialPadPDF(title, content);
}

function showBankingAuthorizationForm() {
    const contentArea = document.getElementById("admin-content-area");
    logAction("VIEW", "ব্যাংকিং ক্ষমতাপত্র ফর্ম খোলা হয়েছে");
    
    google.script.run.withSuccessHandler(members => {
        let html = `<div style="background:rgba(30,41,59,0.9); padding:20px; border-radius:15px; color:white;">
            <h3 style="text-align:center; color:#dc2626; margin-bottom:20px;"><i class="fas fa-certificate"></i> ব্যাংকিং ক্ষমতাপত্র (নিয়ম ৩৩)</h3>
            
            <div style="background:#1e293b; padding:20px; border-radius:10px;">
                <p style="color:#94a3b8; margin-bottom:15px; font-size:13px;">
                    <strong>নোট:</strong> কোষাধ্যক্ষ অনুপস্থিত থাকলে সভাপতি এবং অন্য যেকোনো একজন সদস্য ব্যাংকিং কার্যক্রম পরিচালনা করতে পারবেন।
                </p>
                
                <div style="margin-bottom:15px;">
                    <label style="font-size:12px; display:block; margin-bottom:5px; color:#94a3b8;">অনুমোদিত সদস্য নির্বাচন করুন (সভাপতি ছাড়া)</label>
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; max-height:300px; overflow-y:auto;">
                        ${members.map(m => `
                            <label style="display:flex; align-items:center; gap:8px; cursor:pointer; padding:8px; background:#334155; border-radius:5px;">
                                <input type="checkbox" class="bankingMemberCheck" value="${m.serial}" data-name="${m.name}" style="cursor:pointer;">
                                <span style="font-size:13px;">${m.name} (ID: ${m.serial})</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
                
                <button onclick="processBankingAuthorization(this)" style="background:#dc2626; color:white; border:none; padding:12px 30px; border-radius:5px; cursor:pointer; font-weight:bold; width:100%;">
                    <i class="fas fa-download"></i> ক্ষমতাপত্র ডাউনলোড করুন
                </button>
            </div>
        </div>`;
        contentArea.innerHTML = html;
    }).getMemberNamesOnlyFull();
}

function processBankingAuthorization(btn) {
    const checks = document.querySelectorAll(".bankingMemberCheck:checked");
    if(checks.length === 0) {
        toast("অন্তত একজন সদস্য নির্বাচন করুন!");
        return;
    }
    
    const members = Array.from(checks).map(c => ({ id: c.value, name: c.dataset.name }));
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> তৈরি হচ্ছে...';
    
    google.script.run.withSuccessHandler(res => {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-download"></i> ক্ষমতাপত্র ডাউনলোড করুন';
        
        if(res.success) {
            const b64Data = res.pdfBlobBase64;
            const byteCharacters = atob(b64Data);
            const byteArrays = [];
            for (let offset = 0; offset < byteCharacters.length; offset += 512) {
                const slice = byteCharacters.slice(offset, offset + 512);
                const byteNumbers = new Array(slice.length);
                for (let i = 0; i < slice.length; i++) byteNumbers[i] = slice.charCodeAt(i);
                byteArrays.push(new Uint8Array(byteNumbers));
            }
            const blob = new Blob(byteArrays, {type: 'application/pdf'});
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = res.filename;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            logAction("DOWNLOAD", "ব্যাংকিং ক্ষমতাপত্র ডাউনলোড করা হয়েছে");
        } else {
            toast("ত্রুটি: " + res.message);
        }
    }).generateBankingAuthorizationLetter(members);
}


/* --- profitDist --- */
let _pMemberData    = [];  // সদস্য ক্যাশ
let _pSkCategories  = {};  // { skName: "লাভযোগ্য"|"অলাভযোগ্য" }
let _pSkList        = [];  // সব SK
let _pStartDate     = "";  // শুরুর তারিখ
let _pEndDate       = "";  // শেষ তারিখ (কাট-অফ)
let _pExcludedCount = 0;   // কাট-অফের পরে বাদ পড়া এন্ট্রি সংখ্যা

function showProfitDistribution() {
    logAction("VIEW", "লাভ বণ্টন হিসাব পেজ খোলা হয়েছে");
    _pStartDate = ""; 
    _pEndDate = getBangladeshDate(); // ডিফল্ট = আজকের তারিখ
    pLoadMemberData(_pStartDate, _pEndDate);
}

function pReloadWithCutoff() {
    const startInput = document.getElementById("pStartDateInput");
    const endInput = document.getElementById("pEndDateInput");
    const startDate = startInput ? startInput.value : "";
    const endDate = endInput ? endInput.value : getBangladeshDate();
    
    if (!endDate) return toast("শেষ তারিখ নির্বাচন করুন!");
    logAction("PROFIT_RANGE_CHANGE", "লাভ বণ্টন হিসাবের সময়সীমা পরিবর্তন: " + (startDate || "শুরু") + " থেকে " + endDate);
    pLoadMemberData(startDate, endDate);
}

function pLoadMemberData(startDate, endDate) {
    const contentArea = document.getElementById("admin-content-area");
    contentArea.innerHTML = '<p style="text-align:center; color:white;"><i class="fas fa-spinner fa-spin"></i> সদস্যদের ডাটা লোড হচ্ছে...</p>';
    _pStartDate = startDate;
    _pEndDate = endDate;

    Promise.all([
        new Promise(res => google.script.run
            .withSuccessHandler(res)
            .withFailureHandler(e => res({success:false, message:e.toString()}))
            .getMemberDepositSummaryV3(startDate, endDate)),
        new Promise(res => google.script.run
            .withSuccessHandler(res)
            .withFailureHandler(e => res({success:false, message:e.toString()}))
            .getAllSpecialKistiWithCategory())
    ]).then(([memRes, skRes]) => {
        if (!memRes.success) {
            contentArea.innerHTML = `<div style="text-align:center; color:#ef4444; padding:20px;">ডাটা লোড ব্যর্থ: ${memRes.message || 'অজানা ত্রুটি'}</div>`;
            return;
        }

        _pMemberData    = memRes.members || [];
        _pExcludedCount = memRes.excludedCount || 0;
        _pSkList        = (skRes.success ? skRes.list : []) || [];
        _pSkCategories  = {};
        _pSkList.forEach(sk => { _pSkCategories[sk.name] = sk.category || 'লাভযোগ্য'; });

        const investProfitEl = document.getElementById("investProfit");
        let autoProfitValue = 0;
        if (investProfitEl) {
            // ✅ বাংলা সংখ্যাকে ইংরেজি সংখ্যায় রূপান্তর করার হেল্পার
            const bnToEn = (str) => {
              const map = {'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
              return str.replace(/[০-৯]/g, (d) => map[d]);
            };
            const raw = bnToEn(investProfitEl.innerText).replace(/[^\d.]/g, "");
            if (raw && !isNaN(parseFloat(raw))) autoProfitValue = parseFloat(raw);
        }
        // ✅ সংশোধন: সর্বোচ্চ উপলব্ধ ইনভেস্টমেন্ট লাভ গ্লোবালে রাখা (অতিরিক্ত বণ্টন রোধে)
        window._pMaxProfit = autoProfitValue;

        const profitableSKs = _pSkList.filter(sk => (sk.category||'লাভযোগ্য') === 'লাভযোগ্য');

        const skCheckboxesHtml = profitableSKs.length > 0
            ? profitableSKs.map(sk => `
                <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;
                    padding:3px 10px;border:1px solid #f59e0b33;border-radius:20px;font-size:12px;color:#fbbf24;margin:3px;">
                    <input type="checkbox" class="sk-chk" data-name="${sk.name}" checked
                        onchange="pUpdateSummary()"> ${sk.name}
                </label>`).join('')
            : '<span style="color:#64748b;font-size:12px;">কোনো লাভযোগ্য বিশেষ কিস্তি নেই</span>';

        const memberCheckboxesHtml = _pMemberData.map(m => `
            <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;
                padding:3px 10px;border:1px solid #334155;border-radius:20px;font-size:12px;color:white;
                background:rgba(30,41,59,0.8);margin:3px;">
                <input type="checkbox" class="mem-chk" data-id="${m.id}" checked
                    onchange="pUpdateSummary()"> ${m.name}
            </label>`).join('');

        contentArea.innerHTML = `
        <div style="background:rgba(30,41,59,0.9); padding:25px; border-radius:15px; color:white; border:1px solid #f59e0b;">
            <h3 style="color:#fbbf24; text-align:center; margin-bottom:5px;">
                <i class="fas fa-chart-pie"></i> আনুপাতিক লাভ বণ্টন হিসাব
            </h3>
            <p style="text-align:center; color:#94a3b8; font-size:12px; margin-bottom:15px;">
                <b style="color:#fbbf24;">সূত্র:</b> আমার লাভ = (আমার নির্বাচিত জমা ÷ সকলের মোট নির্বাচিত জমা) × সমিতির মোট লাভ
            </p>

            <!-- তারিখ সময়সীমা (নতুন আপডেট) -->
            <div style="background:rgba(220,38,38,0.08); border:1px solid #ef4444; padding:12px 15px; border-radius:10px; margin-bottom:12px; display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
                <div style="display:flex; align-items:center; gap:8px;">
                  <label style="font-size:13px; color:#f87171; white-space:nowrap;"><i class="fas fa-calendar-alt"></i> শুরু তারিখ:</label>
                  <input type="date" id="pStartDateInput" value="${startDate || ''}"
                      style="padding:6px; border-radius:8px; background:#0f172a; color:white; border:1px solid #ef4444; font-size:12px;">
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                  <label style="font-size:13px; color:#f87171; white-space:nowrap;"><i class="fas fa-lock"></i> শেষ তারিখ:</label>
                  <input type="date" id="pEndDateInput" value="${endDate}"
                      style="padding:6px; border-radius:8px; background:#0f172a; color:white; border:1px solid #ef4444; font-size:12px;">
                </div>
                <button onclick="pReloadWithCutoff()"
                    style="background:#ef4444; color:white; border:none; padding:8px 16px; border-radius:8px; font-weight:bold; cursor:pointer;">
                    <i class="fas fa-sync"></i> রিফ্রেশ
                </button>
                ${_pExcludedCount > 0
                    ? `<span style="font-size:11px;color:#fca5a5;">⚠ এই তারিখের পরের ${_pExcludedCount}টি জমা এবারের হিসাবে ধরা হয়নি (পরবর্তী বণ্টনে যোগ হবে)।</span>`
                    : ''
                }
            </div>

            <!-- লাভের পরিমাণ ও হিসাব বাটন -->
            <div style="background:rgba(15,23,42,0.6); padding:15px; border-radius:10px; margin-bottom:12px; border:1px solid #f59e0b; display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
                <label style="font-size:14px; color:#fbbf24; white-space:nowrap;"><i class="fas fa-coins"></i> সমিতির মোট লাভ (৳):</label>
                <input type="number" id="totalProfitInput" value="${autoProfitValue || ''}" placeholder="যেমন: 50000"
                    ${autoProfitValue > 0 ? 'max="' + autoProfitValue + '"' : ''}
                    style="flex:1; min-width:150px; padding:10px; border-radius:8px; background:#0f172a; color:white; border:1px solid #f59e0b; font-size:16px;"
                    oninput="pUpdateSummary(); pCheckProfitLimit()">
                ${autoProfitValue > 0 ? '<span style=\"font-size:11px; color:#f87171; white-space:nowrap; background:rgba(239,68,68,0.1); border:1px solid #ef444455; border-radius:6px; padding:4px 8px;\"><i class=\"fas fa-exclamation-triangle\"></i> সর্বোচ্চ দেওয়া যাবে: ৳' + autoProfitValue.toLocaleString('bn-BD') + '</span>' : ''}
                <button onclick="pCalculate()"
                    style="background:#f59e0b; color:#0f172a; border:none; padding:10px 22px; border-radius:8px; font-weight:bold; cursor:pointer; white-space:nowrap;">
                    <i class="fas fa-calculator"></i> হিসাব করুন
                </button>
                <button onclick="pDownloadPDF()" id="profitPdfBtn" disabled
                    style="background:#64748b; color:white; border:none; padding:10px 18px; border-radius:8px; font-weight:bold; cursor:not-allowed; white-space:nowrap; opacity:0.5;">
                    <i class="fas fa-file-pdf"></i> PDF ডাউনলোড
                </button>
            </div>
            ${autoProfitValue > 0
                ? `<p style="font-size:11px;color:#10b981;margin-bottom:10px;text-align:center;"><i class="fas fa-check-circle"></i> ড্যাশবোর্ড থেকে ইনভেস্টমেন্ট লাভ (৳${autoProfitValue.toLocaleString('bn-BD')}) স্বয়ংক্রিয়ভাবে এসেছে।</p>`
                : '<p style="font-size:11px;color:#94a3b8;margin-bottom:10px;text-align:center;">উপরে লাভের পরিমাণ লিখে "হিসাব করুন" চাপুন।</p>'
            }

            <!-- উৎস নির্বাচন -->
            <div style="background:rgba(15,23,42,0.4); border:1px solid #334155; border-radius:10px; padding:14px; margin-bottom:12px;">
                <div style="font-size:13px; color:#94a3b8; font-weight:bold; margin-bottom:10px;"><i class="fas fa-filter"></i> লাভের উৎস নির্বাচন:</div>
                <div style="display:flex; flex-wrap:wrap; gap:16px; align-items:center; margin-bottom:10px;">
                    <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;color:#10b981;">
                        <input type="checkbox" id="src-kisti" checked onchange="pUpdateSummary()">
                        <span>📋 কিস্তি</span>
                    </label>
                    <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;color:#fb923c;">
                        <input type="checkbox" id="src-special" checked onchange="pOnSpecialChange()">
                        <span>⭐ বিশেষ কিস্তি</span>
                    </label>
                    <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;color:#c084fc;">
                        <input type="checkbox" id="src-invest" checked onchange="pUpdateSummary()">
                        <span>💰 বিনিয়োগ</span>
                    </label>
                </div>
                <div id="sk-panel" style="border-top:1px solid #1e293b; padding-top:10px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; flex-wrap:wrap; gap:6px;">
                        <span style="font-size:12px; color:#fb923c;"><i class="fas fa-star"></i> লাভযোগ্য বিশেষ কিস্তি:</span>
                        <span>
                            <button onclick="pSelectAllSK(true)"  style="background:#1e293b;color:#10b981;border:1px solid #10b981;padding:3px 10px;border-radius:4px;cursor:pointer;font-size:11px;">☑ সব</button>
                            <button onclick="pSelectAllSK(false)" style="background:#1e293b;color:#f87171;border:1px solid #f87171;padding:3px 10px;border-radius:4px;cursor:pointer;font-size:11px;">☐ বাদ</button>
                        </span>
                    </div>
                    <div id="sk-checkboxes">${skCheckboxesHtml}</div>
                </div>
            </div>

            <!-- সদস্য নির্বাচন -->
            <div style="background:rgba(15,23,42,0.4); border:1px solid #334155; border-radius:10px; padding:14px; margin-bottom:12px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
                    <div style="font-size:13px; color:#94a3b8; font-weight:bold;"><i class="fas fa-users"></i> সদস্য নির্বাচন:</div>
                    <span>
                        <button onclick="pSelectAllMem(true)"  style="background:#1e293b;color:#10b981;border:1px solid #10b981;padding:3px 10px;border-radius:4px;cursor:pointer;font-size:11px;">☑ সব সদস্য</button>
                        <button onclick="pSelectAllMem(false)" style="background:#1e293b;color:#f87171;border:1px solid #f87171;padding:3px 10px;border-radius:4px;cursor:pointer;font-size:11px;">☐ সব বাদ</button>
                    </span>
                </div>
                <div id="member-checkboxes">${memberCheckboxesHtml}</div>
            </div>

            <!-- সারসংক্ষেপ -->
            <div id="p-summary" style="display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:10px; margin-bottom:15px;"></div>

            <!-- ফলাফল টেবিল -->
            <div style="overflow-x:auto;">
                <table style="width:100%; border-collapse:collapse; font-size:12px; color:white; min-width:750px;" id="profit-table-main">
                    <thead>
                        <tr style="background:#1e293b; text-align:right;">
                            <th style="padding:10px; text-align:center;">ID</th>
                            <th style="padding:10px; text-align:left;">নাম</th>
                            <th style="padding:10px;" id="th-kisti">কিস্তি</th>
                            <th style="padding:10px;" id="th-special">বিশেষ কিস্তি</th>
                            <th style="padding:10px;" id="th-invest">বিনিয়োগ</th>
                            <th style="padding:10px;">মোট জমা</th>
                            <th style="padding:10px; text-align:center;">অনুপাত</th>
                            <th style="padding:10px; color:#fbbf24;">আমার লাভ</th>
                            <th style="padding:10px; color:#10b981;">লাভসহ পাওনা</th>
                            <th style="padding:10px; text-align:center;">ডিসবার্সমেন্ট</th>
                        </tr>
                    </thead>
                    <tbody id="profitTableBody"></tbody>
                    <tfoot>
                        <tr style="background:rgba(251,191,36,0.1); font-weight:bold; border-top:2px solid #fbbf24; text-align:right;">
                            <td colspan="2" style="padding:10px; text-align:left; color:#fbbf24;">সর্বমোট:</td>
                            <td style="padding:10px; color:#10b981;" id="ft-kisti">—</td>
                            <td style="padding:10px; color:#fb923c;" id="ft-special">—</td>
                            <td style="padding:10px; color:#c084fc;" id="ft-invest">—</td>
                            <td style="padding:10px; color:#fbbf24;" id="ft-total">—</td>
                            <td style="padding:10px; text-align:center; color:#94a3b8;">—</td>
                            <td style="padding:10px; color:#fbbf24;" id="grandTotalProfit">—</td>
                            <td style="padding:10px; color:#10b981;" id="grandTotalWithProfit">—</td>
                            <td></td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            <p style="font-size:11px; color:#475569; margin-top:10px; text-align:center;">
                ★ লাভ = (আমার নির্বাচিত জমা ÷ সকলের মোট নির্বাচিত জমা) × সমিতির মোট লাভ
            </p>
            <p style="font-size:11px; color:#94a3b8; margin-top:6px; text-align:center;">
                ★ যাদের ব্যক্তিগত বিনিয়োগ (member_invest) নেই, শুধুমাত্র কিস্তি/বিশেষ কিস্তি দিয়েছেন — তাদেরও এখান থেকেই লভ্যাংশ ডিসবার্স করা যাবে।
            </p>
        </div>`;

        pUpdateSummary();
        // যাদের লাভ আগেই ডিসবার্স হয়েছে তাদের হিসাব থেকে বাদ দিয়ে তারপর হিসাব (নইলে বাকিদের টাকা কমে দেখায়)
        pMarkDisbursed(function() { if (autoProfitValue > 0) setTimeout(pCalculate, 200); });
    });
}

// ── আগেই ডিসবার্স হওয়া সদস্যদের স্বয়ংক্রিয়ভাবে নির্বাচন থেকে বাদ ──
window._pDisbursedIds = [];
function pMarkDisbursed(done) {
    const endDate = _pEndDate || getBangladeshDate();
    google.script.run
        .withSuccessHandler(function(res) {
            const ids = (res && res.success && res.ids) ? res.ids.map(String) : [];
            window._pDisbursedIds = ids;
            const old = document.getElementById('pDisbBanner'); if (old) old.remove();
            let n = 0;
            document.querySelectorAll('.mem-chk').forEach(function(cb) {
                if (ids.indexOf(String(cb.dataset.id)) !== -1) {
                    cb.checked = false; n++;
                    const lb = cb.closest('label');
                    if (lb) { lb.style.opacity = '0.55'; lb.title = 'এই তারিখ পর্যন্ত লাভ আগেই ডিসবার্স হয়েছে'; }
                }
            });
            if (n > 0) {
                const h = document.querySelector('#admin-content-area h3');
                if (h) h.insertAdjacentHTML('afterend',
                    '<div id="pDisbBanner" style="background:rgba(16,185,129,.12);border:1px solid #10b981;color:#6ee7b7;border-radius:8px;padding:10px 14px;margin:8px 0 12px;font-size:12px;line-height:1.7;">'
                    + '✅ <b>' + n + ' জন</b> সদস্যের লাভ ' + endDate + ' পর্যন্ত আগেই ডিসবার্স হয়েছে — তাদের হিসাব থেকে বাদ রাখা হয়েছে, '
                    + 'তাই বাকিদের লভ্যাংশ আগের হিসাবের সমানই আসবে। '
                    + '<button onclick="pIncludeDisbursed()" style="margin-left:6px;background:#334155;color:#e2e8f0;border:0;border-radius:6px;padding:3px 10px;cursor:pointer;font-size:11px;">তাদেরও ধরুন</button></div>');
            }
            pUpdateSummary();
            if (typeof done === 'function') done();
        })
        .withFailureHandler(function() { if (typeof done === 'function') done(); })
        .getProfitDisbursedIds(endDate);
}
function pIncludeDisbursed() {
    (window._pDisbursedIds || []).forEach(function(id) {
        const cb = document.querySelector('.mem-chk[data-id="' + id + '"]');
        if (cb) { cb.checked = true; const lb = cb.closest('label'); if (lb) lb.style.opacity = '1'; }
    });
    const b = document.getElementById('pDisbBanner'); if (b) b.remove();
    pUpdateSummary();
}

function pGetSelections() {
    const srcKisti   = !!(document.getElementById('src-kisti')   && document.getElementById('src-kisti').checked);
    const srcSpecial = !!(document.getElementById('src-special') && document.getElementById('src-special').checked);
    const srcInvest  = !!(document.getElementById('src-invest')  && document.getElementById('src-invest').checked);
    const selectedMemIds = new Set([...document.querySelectorAll('.mem-chk:checked')].map(c=>c.dataset.id));
    const selectedSKs    = new Set([...document.querySelectorAll('.sk-chk:checked')].map(c=>c.dataset.name));
    return { srcKisti, srcSpecial, srcInvest, selectedMemIds, selectedSKs };
}

function pCalcEffective(m, srcKisti, srcSpecial, srcInvest, selectedSKs) {
    let eff = 0;
    if (srcKisti)  eff += m.kisti      || 0;
    if (srcInvest) eff += m.investment || 0;
    if (srcSpecial) {
        Object.entries(m.specialKistiByName || {}).forEach(([name, amt]) => {
            if ((_pSkCategories[name]||'লাভযোগ্য') === 'লাভযোগ্য' && selectedSKs.has(name)) eff += amt;
        });
    }
    return eff;
}

function pUpdateSummary() {
    const { srcKisti, srcSpecial, srcInvest, selectedMemIds, selectedSKs } = pGetSelections();
    let tK=0, tS=0, tI=0;
    _pMemberData.forEach(m => {
        if (!selectedMemIds.has(m.id)) return;
        if (srcKisti)  tK += m.kisti || 0;
        if (srcInvest) tI += m.investment || 0;
        if (srcSpecial) {
            Object.entries(m.specialKistiByName||{}).forEach(([name,amt]) => {
                if ((_pSkCategories[name]||'লাভযোগ্য') === 'লাভযোগ্য' && selectedSKs.has(name)) tS += amt;
            });
        }
    });
    const grand = tK + tS + tI;
    const profitAmt = Number(document.getElementById('totalProfitInput')?.value||0);

    const summaryEl = document.getElementById('p-summary');
    if (!summaryEl) return;
    const mkCard = (label, val, color, border) =>
        `<div style="background:rgba(${color},0.1); border:1px solid rgba(${color},0.5); border-radius:8px; padding:10px; text-align:center;">
            <div style="font-size:11px; color:#94a3b8; margin-bottom:3px;">${label}</div>
            <div style="font-size:1rem; font-weight:bold; color:rgb(${color});">${val}</div>
         </div>`;

    summaryEl.innerHTML =
        mkCard('নির্বাচিত সদস্য', selectedMemIds.size + ' জন', '59,130,246') +
        (srcKisti   ? mkCard('কিস্তি',   '৳ '+tK.toLocaleString('bn-BD'), '16,185,129') : '') +
        (srcSpecial ? mkCard('বিশেষ কিস্তি', '৳ '+tS.toLocaleString('bn-BD'), '251,146,60') : '') +
        (srcInvest  ? mkCard('বিনিয়োগ', '৳ '+tI.toLocaleString('bn-BD'), '168,85,247') : '') +
        mkCard('মোট লাভযোগ্য মূলধন', '৳ '+grand.toLocaleString('bn-BD'), '251,191,36') +
        (profitAmt > 0 ? mkCard('বিতরণযোগ্য লাভ', '৳ '+profitAmt.toLocaleString('bn-BD'), '245,158,11') : '');
}

function pSelectAllMem(checked) {
    document.querySelectorAll('.mem-chk').forEach(c => { c.checked = checked; });
    pUpdateSummary();
}

function pSelectAllSK(checked) {
    document.querySelectorAll('.sk-chk').forEach(c => { c.checked = checked; });
    pUpdateSummary();
}

function pOnSpecialChange() {
    const panel = document.getElementById('sk-panel');
    if (panel) panel.style.display = document.getElementById('src-special').checked ? 'block' : 'none';
    pUpdateSummary();
}

function pCalculate() {
    const totalProfitEl = document.getElementById('totalProfitInput');
    const totalProfit = parseFloat(totalProfitEl ? totalProfitEl.value : 0) || 0;
    if (totalProfit <= 0) return toast("মোট লাভের পরিমাণ লিখুন!");
    
    // ✅ কঠোর নিরাপত্তা চেক: ইনভেস্টমেন্ট লাভের চেয়ে বেশি দেওয়া যাবে না
    if (window._pMaxProfit !== undefined && totalProfit > window._pMaxProfit) {
        return toast("❌ সর্বোচ্চ বণ্টনযোগ্য লাভ ৳" + window._pMaxProfit.toLocaleString('bn-BD') + " এর বেশি দেওয়া সম্ভব নয়!", 'error');
    }

    const srcKisti   = document.getElementById('src-kisti')   ? document.getElementById('src-kisti').checked   : true;
    const srcSpecial = document.getElementById('src-special') ? document.getElementById('src-special').checked : true;
    const srcInvest  = document.getElementById('src-invest')  ? document.getElementById('src-invest').checked  : true;

    const { selectedMemIds, selectedSKs } = pGetSelections();
    if (selectedMemIds.size === 0) return toast("কমপক্ষে একজন সদস্য নির্বাচন করুন!");

    const selected = _pMemberData.filter(m => selectedMemIds.has(m.id)).map(m => ({
        ...m,
        effDeposit: pCalcEffective(m, srcKisti, srcSpecial, srcInvest, selectedSKs),
        effKisti  : srcKisti  ? (m.kisti||0) : 0,
        effSpecial: srcSpecial ? Object.entries(m.specialKistiByName||{}).filter(([n])=>(_pSkCategories[n]||'লাভযোগ্য')==='লাভযোগ্য'&&selectedSKs.has(n)).reduce((s,[,v])=>s+v,0) : 0,
        effInvest : srcInvest ? (m.investment||0) : 0
    }));

    const sumTotal = selected.reduce((s,m) => s + m.effDeposit, 0);
    if (sumTotal === 0) return toast("নির্বাচিত উৎসে কোনো জমা নেই!");

    logAction("PROFIT_CALC", "লাভ বণ্টন হিসাব | মোট লাভ: ৳" + totalProfit);

    let grandProfit = 0, grandWithProfit = 0;
    let tK=0, tS=0, tI=0, tDep=0;

    window._pDisburseRows = [];

    const canDisburse = typeof userPermissions !== 'undefined' &&
        (userPermissions.includes("ALL") || userPermissions.includes("ProfitDisburse"));

    const tbody = document.getElementById('profitTableBody');
    if (tbody) {
        tbody.innerHTML = selected.map((m, i) => {
            const share = (m.effDeposit / sumTotal) * totalProfit;
            const ratio = ((m.effDeposit / sumTotal) * 100).toFixed(2);
            grandProfit     += share;
            grandWithProfit += m.effDeposit + share;
            tK   += m.effKisti;
            tS   += m.effSpecial;
            tI   += m.effInvest;
            tDep += m.effDeposit;

            window._pDisburseRows[i] = {
                memberId: m.id,
                memberName: m.name,
                shareAmount: share,
                investAmount: m.effInvest || 0
            };

            const disburseCell = canDisburse
                ? `<div style="display:flex; gap:4px; align-items:center; justify-content:center; flex-wrap:wrap;">
                        <label title="বাল্ক ডিসবার্সের জন্য নির্বাচন" style="display:flex;align-items:center;cursor:pointer;background:rgba(245,158,11,0.08);border:1px solid #f59e0b44;border-radius:5px;padding:4px 6px;">
                            <input type="checkbox" class="p-disburse-check" data-idx="${i}"
                                style="width:15px;height:15px;cursor:pointer;accent-color:#f59e0b;"
                                onchange="pUpdateBulkBar()">
                        </label>
                        <select id="p-choice-${i}" style="padding:4px 6px; background:#0f172a; color:white; border:1px solid #334155; border-radius:6px; font-size:11px;">
                            <option value="cash">নগদ প্রদান</option>
                            <option value="reinvest">পুনঃবিনিয়োগ</option>
                        </select>
                        <button onclick="pDisburseOne(${i})"
                            style="background:#f59e0b; color:#0f172a; border:none; padding:5px 10px; border-radius:6px; font-weight:bold; cursor:pointer; font-size:11px; white-space:nowrap;">
                            <i class="fas fa-paper-plane"></i> ডিসবার্স
                        </button>
                   </div>`
                : `<span style="color:#475569; font-size:11px;" title="শুধুমাত্র ক্যাশিয়ার বা সুপার এডমিন ডিসবার্স করতে পারবেন">
                       <i class="fas fa-lock"></i> শুধু দেখুন
                   </span>`;

            return `<tr id="p-row-${i}" style="border-bottom:1px solid #334155; background:${i%2===0?'rgba(15,23,42,0.3)':'transparent'}">
                <td style="padding:9px; color:#fbbf24; font-weight:bold; text-align:center;">${m.id}</td>
                <td style="padding:9px;">${m.name}</td>
                <td style="padding:9px; text-align:right; color:#10b981;">৳ ${m.effKisti.toLocaleString('bn-BD')}</td>
                <td style="padding:9px; text-align:right; color:#fb923c;">৳ ${m.effSpecial.toLocaleString('bn-BD')}</td>
                <td style="padding:9px; text-align:right; color:#c084fc;">৳ ${m.effInvest.toLocaleString('bn-BD')}</td>
                <td style="padding:9px; text-align:right; font-weight:bold; color:#3b82f6;">৳ ${m.effDeposit.toLocaleString('bn-BD')}</td>
                <td style="padding:9px; text-align:center; color:#94a3b8; font-size:11px;">${ratio}%</td>
                <td style="padding:9px; text-align:right; color:#fbbf24; font-weight:bold;">৳ ${share.toLocaleString('bn-BD',{maximumFractionDigits:2})}</td>
                <td style="padding:9px; text-align:right; font-weight:bold; color:#10b981;">৳ ${(m.effDeposit+share).toLocaleString('bn-BD',{maximumFractionDigits:2})}</td>
                <td style="padding:9px; text-align:center;" id="p-action-${i}">${disburseCell}</td>
            </tr>`;
        }).join('');
    }

    // টেবিল হেডারের "ডিসবার্সমেন্ট" কলামে "সব নির্বাচন" চেকবক্স যোগ
    if (canDisburse) {
        const thLast = document.querySelector('#profit-table-main thead tr th:last-child');
        if (thLast) {
            thLast.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;gap:5px;">
                <label title="সব নির্বাচন / বাদ দিন" style="display:flex;align-items:center;gap:3px;cursor:pointer;">
                    <input type="checkbox" id="p-select-all-check"
                        style="width:15px;height:15px;cursor:pointer;accent-color:#f59e0b;"
                        onchange="pToggleSelectAll(this.checked)">
                    <span style="font-size:10px;color:#94a3b8;white-space:nowrap;">সব</span>
                </label>
                ডিসবার্সমেন্ট
            </div>`;
        }

        // বাল্ক বার যোগ (না থাকলে তৈরি করুন)
        let bulkBar = document.getElementById('p-bulk-bar');
        if (!bulkBar) {
            bulkBar = document.createElement('div');
            bulkBar.id = 'p-bulk-bar';
            const tableWrapper = document.getElementById('profit-table-main');
            if (tableWrapper && tableWrapper.parentNode) {
                tableWrapper.parentNode.insertBefore(bulkBar, tableWrapper);
            }
        }
        bulkBar.innerHTML = `
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; background:rgba(245,158,11,0.08); border:1px solid #f59e0b55; border-radius:10px; padding:10px 14px; margin-bottom:10px;">
                <span style="font-size:13px; color:#fbbf24; font-weight:bold; white-space:nowrap;">
                    <i class="fas fa-layer-group"></i> বাল্ক ডিসবার্স:
                </span>
                <label style="display:flex;align-items:center;gap:5px;cursor:pointer;color:#e2e8f0;font-size:13px;">
                    <input type="checkbox" id="p-bulk-select-all"
                        style="width:15px;height:15px;accent-color:#f59e0b;cursor:pointer;"
                        onchange="pToggleSelectAll(this.checked)">
                    সব নির্বাচন করুন
                </label>
                <select id="p-bulk-choice" style="padding:6px 10px; background:#0f172a; color:white; border:1px solid #f59e0b; border-radius:7px; font-size:12px; flex:1; min-width:140px; max-width:200px;">
                    <option value="cash">নগদ প্রদান</option>
                    <option value="reinvest">পুনঃবিনিয়োগ</option>
                </select>
                <button onclick="pDisburseSelected()"
                    style="background:linear-gradient(135deg,#f59e0b,#d97706); color:#0f172a; border:none; padding:8px 18px; border-radius:8px; font-weight:bold; cursor:pointer; font-size:12px; white-space:nowrap; box-shadow:0 2px 8px rgba(245,158,11,0.3);">
                    <i class="fas fa-paper-plane"></i> নির্বাচিতদের ডিসবার্স করুন
                </button>
                <span id="p-bulk-count" style="font-size:12px; color:#94a3b8; white-space:nowrap;"></span>
            </div>`;
        pUpdateBulkBar();
    } else {
        // পারমিশন না থাকলে বাল্ক বার লুকান
        const bulkBar = document.getElementById('p-bulk-bar');
        if (bulkBar) bulkBar.remove();
    }

    // footer
    const setT = (id,val) => { const el=document.getElementById(id); if(el) el.innerText = val; };
    setT('ft-kisti',   '৳ ' + tK.toLocaleString('bn-BD'));
    setT('ft-special', '৳ ' + tS.toLocaleString('bn-BD'));
    setT('ft-invest',  '৳ ' + tI.toLocaleString('bn-BD'));
    setT('ft-total',   '৳ ' + tDep.toLocaleString('bn-BD'));
    setT('grandTotalProfit',     '৳ ' + grandProfit.toLocaleString('bn-BD', {maximumFractionDigits:2}));
    setT('grandTotalWithProfit', '৳ ' + grandWithProfit.toLocaleString('bn-BD', {maximumFractionDigits:2}));

    window._lastProfitCalc = { selected, totalProfit, sumTotal, grandProfit, grandWithProfit, srcKisti, srcSpecial, srcInvest, startDate: _pStartDate, endDate: _pEndDate };

    const pdfBtn = document.getElementById("profitPdfBtn");
    if (pdfBtn) { pdfBtn.disabled=false; pdfBtn.style.background="#ef4444"; pdfBtn.style.cursor="pointer"; pdfBtn.style.opacity="1"; }
}



function pDownloadPDF() {
    const calc = window._lastProfitCalc;
    if (!calc) return toast("আগে হিসাব করুন!");
    const btn = document.getElementById("profitPdfBtn");
    if (btn) { btn.disabled=true; btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> তৈরি হচ্ছে...'; }
    logAction("PDF", "লাভ বণ্টন হিসাব PDF ডাউনলোড | মোট লাভ: ৳" + calc.totalProfit);

    const rows = calc.selected.map(m => {
        const share = calc.sumTotal > 0 ? (m.effDeposit / calc.sumTotal) * calc.totalProfit : 0;
        const ratio = calc.sumTotal > 0 ? ((m.effDeposit / calc.sumTotal) * 100).toFixed(2) : "0.00";
        return {
            id: m.id, name: m.name,
            kisti: m.effKisti, special: m.effSpecial, investment: m.effInvest,
            totalDeposit: m.effDeposit,
            ratio, share,
            totalWithProfit: m.effDeposit + share
        };
    });

    google.script.run
        .withSuccessHandler(res => {
            if (btn) { btn.disabled=false; btn.innerHTML='<i class="fas fa-file-pdf"></i> PDF ডাউনলোড'; }
            handlePDFDownload(res);
        })
        .withFailureHandler(err => {
            if (btn) { btn.disabled=false; btn.innerHTML='<i class="fas fa-file-pdf"></i> PDF ডাউনলোড'; }
            toast("PDF তৈরিতে ত্রুটি: " + err.message);
        })
        .generateProfitSharePDF({
            rows,
            totalProfit     : calc.totalProfit,
            grandTotalDeposit: calc.sumTotal,
            grandProfit     : calc.grandProfit,
            grandWithProfit : calc.grandWithProfit
        });
}

/**
 * একজন সদস্যের হিসাবকৃত লভ্যাংশ ডিসবার্স করা (নগদ অথবা পুনঃবিনিয়োগ)
 * — member_invest শিটে ব্যক্তিগত বিনিয়োগ থাকুক বা না থাকুক, কাজ করবে।
 */
function pDisburseOne(i) {
    // নিরাপত্তা যাচাই: শুধুমাত্র সুপার এডমিন বা ProfitShare পারমিশনধারী (ক্যাশিয়ার) ডিসবার্স করতে পারবেন
    const _canDisburse = typeof userPermissions !== 'undefined' &&
        (userPermissions.includes("ALL") || userPermissions.includes("ProfitDisburse"));
    if (!_canDisburse) return toast("❌ অনুমতি নেই! শুধুমাত্র সুপার এডমিন বা ক্যাশিয়ার লাভ ডিসবার্স করতে পারবেন।", 'error');

    const row = window._pDisburseRows && window._pDisburseRows[i];
    if (!row) return toast("ডাটা পাওয়া যায়নি, আবার হিসাব করুন।");

    const choiceEl = document.getElementById('p-choice-' + i);
    const choice = choiceEl ? choiceEl.value : 'cash';
    const shareAmount = Math.round(row.shareAmount * 100) / 100;

    const choiceLabel = choice === 'reinvest' ? 'পুনঃবিনিয়োগ (হিসাবে যোগ)' : 'নগদ প্রদান';
    if (!confirm(`${row.memberName} কে ৳${shareAmount.toLocaleString('bn-BD')} লভ্যাংশ "${choiceLabel}" হিসেবে ডিসবার্স করতে চান?`)) return;

    const actionCell = document.getElementById('p-action-' + i);
    if (actionCell) actionCell.innerHTML = '<i class="fas fa-spinner fa-spin" style="color:#94a3b8;"></i>';

    logAction("PROFIT_DISBURSE", "লাভ ডিসবার্সমেন্ট | " + row.memberName + " [ID: " + row.memberId + "] | ধরন: " + choice + " | ৳" + shareAmount);

    google.script.run
        .withSuccessHandler(res => {
            if (res.success) {
                if (actionCell) actionCell.innerHTML = '<span style="color:#10b981; font-size:12px;"><i class="fas fa-check-circle"></i> সম্পন্ন</span>';
                fetchDashboardData();
            } else {
                if (actionCell) actionCell.innerHTML = '<span style="color:#ef4444; font-size:11px;">' + (res.message || 'ব্যর্থ') + '</span>';
                toast("❌ " + res.message);
            }
        })
        .withFailureHandler(err => {
            if (actionCell) actionCell.innerHTML = '<span style="color:#ef4444; font-size:11px;">ব্যর্থ</span>';
            toast("সার্ভার এরর: " + err.message);
        })
        .disburseProfitShare({
            memberId: row.memberId,
            memberName: row.memberName,
            shareAmount: shareAmount,
            investAmount: row.investAmount,
            choice: choice,
            date: _pEndDate || getBangladeshDate(),
            note: (_pStartDate ? "সময়সীমা: " + _pStartDate + " হতে " : "পর্যন্ত: ") + (_pEndDate || getBangladeshDate()),
            adminId: currentAdminId || "Admin",
            sessionToken: currentSessionToken
        });
}

// সব চেকবক্স একসাথে সিলেক্ট বা ডিসিলেক্ট করা
function pToggleSelectAll(checked) {
    // দুটো "সব নির্বাচন" চেকবক্স সিনক রাখা (হেডার + বাল্ক বার)
    const headerCb = document.getElementById('p-select-all-check');
    const bulkCb   = document.getElementById('p-bulk-select-all');
    if (headerCb) headerCb.checked = checked;
    if (bulkCb)   bulkCb.checked   = checked;

    document.querySelectorAll('.p-disburse-check').forEach(cb => {
        // শুধু যেসব রো এখনো "সম্পন্ন" হয়নি সেগুলো সিলেক্ট করা
        const idx = parseInt(cb.dataset.idx);
        const actionCell = document.getElementById('p-action-' + idx);
        const isDone = actionCell && actionCell.querySelector('.fa-check-circle');
        if (!isDone) cb.checked = checked;
    });
    pUpdateBulkBar();
}

// বাল্ক বারের কাউন্ট ও টোটাল আপডেট করা
function pUpdateBulkBar() {
    const countEl = document.getElementById('p-bulk-count');
    if (!countEl) return;
    const checked = Array.from(document.querySelectorAll('.p-disburse-check:checked'));
    if (checked.length === 0) {
        countEl.innerHTML = '<span style="color:#64748b;">কোনো সদস্য নির্বাচিত নেই</span>';
    } else {
        const total = checked.reduce((s, cb) => {
            const row = window._pDisburseRows && window._pDisburseRows[parseInt(cb.dataset.idx)];
            return s + (row ? Math.round(row.shareAmount * 100) / 100 : 0);
        }, 0);
        countEl.innerHTML = `<span style="color:#10b981;font-weight:bold;">${checked.length} জন নির্বাচিত</span>
            <span style="color:#94a3b8; margin:0 4px;">|</span>
            <span style="color:#fbbf24;font-weight:bold;">মোট: ৳${total.toLocaleString('bn-BD',{maximumFractionDigits:2})}</span>`;
    }
}

// নির্বাচিত সব সদস্যকে একসাথে ডিসবার্স করা
function pDisburseSelected() {
    const _canDisburse = typeof userPermissions !== 'undefined' &&
        (userPermissions.includes("ALL") || userPermissions.includes("ProfitDisburse"));
    if (!_canDisburse) return toast("❌ অনুমতি নেই! শুধুমাত্র সুপার এডমিন বা ক্যাশিয়ার লাভ ডিসবার্স করতে পারবেন।", 'error');

    const checkedBoxes = Array.from(document.querySelectorAll('.p-disburse-check:checked'));
    if (checkedBoxes.length === 0) return toast("কোনো সদস্য নির্বাচিত নেই! চেকবক্স দিয়ে সদস্য নির্বাচন করুন।", 'error');

    const bulkChoiceEl = document.getElementById('p-bulk-choice');
    const bulkChoice   = bulkChoiceEl ? bulkChoiceEl.value : 'cash';
    const choiceLabel  = bulkChoice === 'reinvest' ? 'পুনঃবিনিয়োগ (হিসাবে যোগ)' : 'নগদ প্রদান';

    // নির্বাচিত সদস্যদের তথ্য সংগ্রহ
    const toProcess = checkedBoxes
        .map(cb => {
            const idx = parseInt(cb.dataset.idx);
            const row = window._pDisburseRows && window._pDisburseRows[idx];
            return row ? { ...row, idx, shareAmount: Math.round(row.shareAmount * 100) / 100 } : null;
        })
        .filter(r => r && r.shareAmount > 0);

    if (toProcess.length === 0) return toast("নির্বাচিত সদস্যদের লভ্যাংশ শূন্য।", 'error');

    const grandTotal = toProcess.reduce((s, r) => s + r.shareAmount, 0);
    const memberList = toProcess.map(r => `${r.memberName}: ৳${r.shareAmount.toLocaleString('bn-BD')}`).join('\n');

    if (!confirm(
        `নিচের ${toProcess.length} জন সদস্যকে "${choiceLabel}" হিসেবে ডিসবার্স করতে চান?\n\n` +
        memberList +
        `\n\nমোট: ৳${grandTotal.toLocaleString('bn-BD')} টাকা`
    )) return;

    // বাল্ক বাটন লক করা
    const bulkBtn = document.querySelector('#p-bulk-bar button[onclick="pDisburseSelected()"]');
    if (bulkBtn) { bulkBtn.disabled=true; bulkBtn.innerHTML='<i class="fas fa-spinner fa-spin"></i> প্রক্রিয়া চলছে...'; bulkBtn.style.opacity='0.7'; }

    logAction("PROFIT_DISBURSE_BULK", `বাল্ক লাভ ডিসবার্সমেন্ট | ${toProcess.length} জন | ধরন: ${bulkChoice} | মোট: ৳${grandTotal}`);

    window._pFailMsgs = [];
    let doneCount  = 0;
    let failCount  = 0;
    let totalDone  = 0;
    let processed  = 0;
    const total    = toProcess.length;

    // একটি একটি করে সিকোয়েন্সিয়ালি পাঠানো হবে (server overload এড়াতে)
    function processNext(index) {
        if (index >= total) {
            // সব শেষ — ফলাফল দেখান
            if (bulkBtn) { bulkBtn.disabled=false; bulkBtn.innerHTML='<i class="fas fa-paper-plane"></i> নির্বাচিতদের ডিসবার্স করুন'; bulkBtn.style.opacity='1'; }
            if (failCount === 0) {
                toast(`✅ ${doneCount} জনের ডিসবার্স সফল হয়েছে! মোট ৳${totalDone.toLocaleString('bn-BD',{maximumFractionDigits:2})} প্রদান করা হয়েছে।`, 'success');
                fetchDashboardData();
            } else {
                toast(`⚠️ ${doneCount} জন সফল, ${failCount} জন ব্যর্থ। ব্যর্থ রেকর্ডগুলো পুনরায় চেষ্টা করুন (ডুপ্লিকেট হবে না)।`, 'warning');
                console.warn('ব্যর্থ ডিসবার্স:', window._pFailMsgs);
            }
            pUpdateBulkBar();
            return;
        }

        const row = toProcess[index];
        const actionCell = document.getElementById('p-action-' + row.idx);

        // লোডিং স্টেট
        if (actionCell) actionCell.innerHTML = '<i class="fas fa-spinner fa-spin" style="color:#f59e0b;"></i> <span style="font-size:10px;color:#94a3b8;">পাঠানো হচ্ছে...</span>';

        // countEl আপডেট
        const countEl = document.getElementById('p-bulk-count');
        if (countEl) countEl.innerHTML = `<span style="color:#f59e0b;">প্রক্রিয়া চলছে: ${index+1}/${total}</span>`;

        const payload = {
            memberId    : row.memberId,
            memberName  : row.memberName,
            shareAmount : row.shareAmount,
            investAmount: row.investAmount,
            choice      : bulkChoice,
            date        : _pEndDate || getBangladeshDate(),
            note        : (_pStartDate ? "সময়সীমা: " + _pStartDate + " হতে " : "পর্যন্ত: ") + (_pEndDate || getBangladeshDate()),
            adminId     : currentAdminId || "Admin",
            sessionToken: currentSessionToken
        };
        const MAX_TRY = 3;
        // সার্ভারে ডুপ্লিকেট-রোধ আছে, তাই সংযোগ ব্যর্থ হলে স্বয়ংক্রিয় রিট্রাই নিরাপদ
        function attempt(n) {
            google.script.run
                .withSuccessHandler(res => {
                    if (res && res.success) {
                        doneCount++;
                        totalDone += row.shareAmount;
                        const dupNote = res.duplicate ? ' (আগেই হয়েছিল)' : '';
                        if (actionCell) actionCell.innerHTML = '<span style="color:#10b981; font-size:12px;"><i class="fas fa-check-circle"></i> সম্পন্ন' + dupNote + '</span>';
                    } else {
                        failCount++;
                        const m = (res && res.message) ? String(res.message).replace(/"/g, "'") : 'ব্যর্থ';
                        window._pFailMsgs = window._pFailMsgs || [];
                        window._pFailMsgs.push(row.memberName + ": " + m);
                        if (actionCell) actionCell.innerHTML = `<span style="color:#ef4444; font-size:11px;" title="${m}"><i class="fas fa-times-circle"></i> ব্যর্থ</span>`;
                    }
                    processed++;
                    setTimeout(() => processNext(index + 1), 350);
                })
                .withFailureHandler(err => {
                    const em = (err && err.message) ? String(err.message).replace(/"/g, "'") : 'সংযোগ ব্যর্থ';
                    if (n < MAX_TRY) {
                        if (actionCell) actionCell.innerHTML = '<span style="color:#f59e0b; font-size:10px;"><i class="fas fa-rotate fa-spin"></i> আবার চেষ্টা ' + (n + 1) + '/' + MAX_TRY + '</span>';
                        setTimeout(() => attempt(n + 1), 2500 * n);
                        return;
                    }
                    failCount++;
                    window._pFailMsgs = window._pFailMsgs || [];
                    window._pFailMsgs.push(row.memberName + ": " + em);
                    if (actionCell) actionCell.innerHTML = `<span style="color:#ef4444; font-size:11px;" title="${em}"><i class="fas fa-times-circle"></i> সার্ভার এরর</span>`;
                    processed++;
                    setTimeout(() => processNext(index + 1), 600);
                })
                .disburseProfitShare(payload);
        }
        attempt(1);
    }

    processNext(0);
}


// ✅ সংশোধন: রিয়েল-টাইম ইনপুট ভ্যালিডেশন — ইনভেস্টমেন্ট লাভের চেয়ে বেশি দেওয়া যাবে না
function pCheckProfitLimit() {
    const input = document.getElementById('totalProfitInput');
    if (!input || window._pMaxProfit === undefined) return;
    const val = parseFloat(input.value) || 0;
    // ৳০ কার্ড হলে যেকোনো ইনপুটেই সতর্কতা
    if (window._pMaxProfit <= 0 || val > window._pMaxProfit) {
        input.style.borderColor = '#ef4444';
        input.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.25)';
        // সতর্কবার্তা দেখানো
        let warnEl = document.getElementById('profitLimitWarn');
        if (!warnEl) {
            warnEl = document.createElement('p');
            warnEl.id = 'profitLimitWarn';
            warnEl.style.cssText = 'color:#ef4444; font-size:12px; margin:6px 0 0; text-align:center;';
            input.parentNode.insertBefore(warnEl, input.nextSibling);
        }
        warnEl.innerHTML = window._pMaxProfit <= 0
            ? '<i class="fas fa-ban"></i> ইনভেস্টমেন্ট লাভ ৳০ — বণ্টন সম্ভব নয়।'
            : '<i class="fas fa-exclamation-circle"></i> সর্বোচ্চ ৳' + window._pMaxProfit.toLocaleString('bn-BD') + ' দেওয়া সম্ভব। এর বেশি লিখলে হিসাব করা যাবে না।';
    } else {
        input.style.borderColor = '#f59e0b';
        input.style.boxShadow = '';
        const warnEl = document.getElementById('profitLimitWarn');
        if (warnEl) warnEl.remove();
    }
}

// পিছনের সামঞ্জস্য — পুরানো কোড যদি এই নাম ব্যবহার করে
function calculateProfitShare()    { pCalculate();    }
function downloadProfitSharePDF()  { pDownloadPDF();  }


/* --- resolution --- */
let currentResolutionData = null;
let editingResolutionId = null;
let editingResolutionRow = null;

function showResolutionForm() {
  const contentArea = document.getElementById("admin-content-area");
  contentArea.innerHTML = '<p style="text-align:center;color:white;padding:40px;"><i class="fas fa-spinner fa-spin fa-2x"></i><br>ডাটা লোড হচ্ছে...</p>';
  google.script.run
    .withSuccessHandler(data => {
      if (!data.success) {
        contentArea.innerHTML = '<div style="color:#ef4444;padding:20px;">ত্রুটি: ' + data.message + '</div>';
        return;
      }
      currentResolutionData = data;
      renderResolutionDashboard(data);
    })
    .withFailureHandler(err => {
      contentArea.innerHTML = '<div style="color:#ef4444;padding:20px;">সার্ভার ত্রুটি: ' + err.message + '</div>';
    })
    .getResolutionData();
}

// ড্যাশবোর্ড — তারিখ clean, topics list
function renderResolutionDashboard(data) {
  const contentArea = document.getElementById("admin-content-area");

  let rows = '';
  if (!data.allResolutions || data.allResolutions.length === 0) {
    rows = '<tr><td colspan="3" style="text-align:center;padding:30px;color:#64748b;">কোনো রেজুলেশন পাওয়া যায়নি।</td></tr>';
  } else {
    data.allResolutions.forEach(res => {
      let topics = [];
      try { topics = JSON.parse(res.topics || "[]"); } catch(e) {}
      if (topics.length === 0) topics = [{ title: res.topicTitle || "" }];

      // সব topics title list
      const topicsList = topics.map((t, i) =>
        '<div style="font-size:12px; padding:1px 0;">' +
        '<span style="color:#94a3b8; margin-right:4px;">' + (t.no || (i+1)) + '.</span>' +
        (t.title || "") +
        '</div>'
      ).join('');

      rows += `
      <tr style="border-bottom:1px solid #334155; vertical-align:top;">
        <td style="padding:12px; min-width:140px;">
          <b style="color:white;">${res.date}</b><br>
          <small style="color:#94a3b8;">অধিবেশন নং: ${res.sessionNo}</small>
        </td>
        <td style="padding:12px;">${topicsList}</td>
        <td style="padding:12px; text-align:center; white-space:nowrap;">
          <div style="display:flex;gap:6px;justify-content:center;">
            <button onclick="editResolution('${res.id}')" style="background:#3b82f6;color:white;border:none;padding:6px 10px;border-radius:4px;cursor:pointer;" title="এডিট"><i class="fas fa-edit"></i></button>
            <button onclick="downloadResPDF('${res.id}', this)" style="background:#ef4444;color:white;border:none;padding:6px 10px;border-radius:4px;cursor:pointer;" title="PDF"><i class="fas fa-file-pdf"></i></button>
            <button onclick="deleteRes('${res.id}')" style="background:#64748b;color:white;border:none;padding:6px 10px;border-radius:4px;cursor:pointer;" title="ডিলিট"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>`;
    });
  }

  contentArea.innerHTML = `
  <div style="background:rgba(30,41,59,0.95);padding:20px;border-radius:15px;color:white;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
      <h3 style="color:#10b981;margin:0;"><i class="fas fa-file-contract"></i> সভার কার্যবিবরণী (রেজুলেশন)</h3>
      <button onclick="createNewResolution()" style="background:#10b981;color:white;border:none;padding:10px 18px;border-radius:8px;cursor:pointer;font-weight:bold;">
        <i class="fas fa-plus"></i> নতুন রেজুলেশন
      </button>
    </div>
    <div style="overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <thead>
          <tr style="background:#1e293b;color:#94a3b8;">
            <th style="padding:12px;text-align:left;width:160px;">তারিখ ও সভা নং</th>
            <th style="padding:12px;text-align:left;">বিষয়সমূহ</th>
            <th style="padding:12px;text-align:center;width:130px;">অ্যাকশন</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </div>`;
}

function createNewResolution() {
  editingResolutionId = null;
  editingResolutionRow = null;
  renderResolutionForm({});
}

function editResolution(id) {
  const res = currentResolutionData.allResolutions.find(r => r.id === id);
  if (!res) return toast("রেজুলেশন পাওয়া যায়নি!");
  editingResolutionId = id;
  editingResolutionRow = res.row;

  let present = [], committee = [], topics = [];
  // fullData থেকে সবকিছু নেওয়া
  if (res.fullData) {
    try {
      const fd = JSON.parse(res.fullData);
      if (fd.topics && fd.topics.length > 0) topics = fd.topics;
      if (fd.presentMembers && fd.presentMembers.length > 0) present = fd.presentMembers;
      if (fd.committeeMembers && fd.committeeMembers.length > 0) committee = fd.committeeMembers;
    } catch(e) {}
  }
  // fallback
  if (topics.length === 0) { try { topics = JSON.parse(res.topics || "[]"); } catch(e) {} }
  if (topics.length === 0) topics = [{ no: res.topicNo || "০১", title: res.topicTitle || "", discussion: res.discussion || "" }];
  if (present.length === 0) { try { present = JSON.parse(res.presentMembers); } catch(e) {} }

  renderResolutionForm({
    date: res.meetingDateInput || res.date, // yyyy-MM-dd for input
    sessionNo: res.sessionNo,
    location: res.location,
    time: res.time,
    chairman: res.chairman,
    topics: topics,
    present: present
  });
}

function renderResolutionForm(initialData) {
  const contentArea = document.getElementById("admin-content-area");
  const data = currentResolutionData;

  const chairmanOptions = data.committeeMembers.map(m =>
    `<option value="${m.name}" ${initialData.chairman === m.name ? 'selected' : ''}>${m.name} (${m.position})</option>`
  ).join('');

  // বিগত সভার options — নিজের রেজুলেশন বাদ
  const prevOptions = data.allResolutions
    .filter(r => r.id !== editingResolutionId)
    .map(r => `<option value="${r.id}">${r.date} — অধিবেশন নং: ${r.sessionNo}</option>`)
    .join('');

  const initTopics = (initialData.topics && initialData.topics.length > 0)
    ? initialData.topics
    : [{ no: "০১", title: "", discussion: "" }];

  const topicsHtml = initTopics.map((t, idx) => buildTopicHtml(t, idx)).join('');

  const membersHtml = data.members.map(m => {
    const isChecked = initialData.present && initialData.present.some(p => String(p.serial) === String(m.serial));
    return `<label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:12px;padding:3px 0;">
      <input type="checkbox" class="present-member-cb" data-serial="${m.serial}" data-name="${m.name}" ${isChecked ? 'checked' : ''}>
      ${m.name} <span style="color:#64748b;font-size:11px;">[${m.serial}]</span>
    </label>`;
  }).join('');

  contentArea.innerHTML = `
  <div style="background:rgba(30,41,59,0.95);padding:20px;border-radius:15px;color:white;">
    <h3 style="color:#fbbf24;margin-bottom:20px;text-align:center;">
      <i class="fas fa-edit"></i> ${editingResolutionId ? 'রেজুলেশন সংশোধন' : 'নতুন রেজুলেশন তৈরি'}
    </h3>

    <!-- মূল তথ্য -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:15px;margin-bottom:20px;">
      <div>
        <label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:4px;">সভার তারিখ:</label>
        <input type="date" id="resDate" value="${initialData.date || data.today}"
          style="width:100%;padding:10px;border-radius:8px;background:#0f172a;color:white;border:1px solid #334155;box-sizing:border-box;">
      </div>
      <div>
        <label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:4px;">অধিবেশন নং:</label>
        <input type="number" id="resSessionNo" value="${initialData.sessionNo || ''}"
          style="width:100%;padding:10px;border-radius:8px;background:#0f172a;color:white;border:1px solid #334155;box-sizing:border-box;">
      </div>
      <div>
        <label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:4px;">সভার স্থান:</label>
        <input type="text" id="resLocation" value="${escapeHtmlAttr(initialData.location || 'সমিতির কার্যালয়')}"
          style="width:100%;padding:10px;border-radius:8px;background:#0f172a;color:white;border:1px solid #334155;box-sizing:border-box;">
      </div>
      <div>
        <label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:4px;">সভার সময়:</label>
        <input type="time" id="resTime" value="${initialData.time || ''}"
          style="width:100%;padding:10px;border-radius:8px;background:#0f172a;color:white;border:1px solid #334155;box-sizing:border-box;">
      </div>
    </div>

    <!-- সভাপতি -->
    <div style="margin-bottom:20px;">
      <label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:4px;">সভাপতি নির্বাচন করুন:</label>
      <select id="resChairman"
        style="width:100%;padding:10px;border-radius:8px;background:#0f172a;color:white;border:1px solid #334155;">
        <option value="">-- নির্বাচন করুন --</option>
        ${chairmanOptions}
      </select>
    </div>

    <!-- বিগত সভার আলোচনা — সবসময় দৃশ্যমান -->
    <div style="background:rgba(99,102,241,0.1);padding:15px;border-radius:10px;margin-bottom:20px;border:1px solid #4f46e5;">
      <p style="font-size:13px;color:#a5b4fc;font-weight:bold;margin:0 0 10px;">
        <i class="fas fa-history"></i> বিগত সভার আলোচনা নতুন বিষয় হিসেবে যোগ করুন (ঐচ্ছিক):
      </p>
      ${prevOptions
        ? `<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <select id="prevResSelect"
              style="flex:1;min-width:200px;padding:10px;border-radius:8px;background:#0f172a;color:white;border:1px solid #4f46e5;">
              <option value="">-- বিগত সভা নির্বাচন করুন --</option>
              ${prevOptions}
            </select>
            <button onclick="appendPrevDiscussion()"
              style="background:#6366f1;color:white;border:none;padding:10px 20px;border-radius:8px;cursor:pointer;font-size:13px;white-space:nowrap;">
              <i class="fas fa-plus"></i> যোগ করুন
            </button>
          </div>`
        : '<p style="color:#64748b;font-size:12px;margin:0;">কোনো বিগত সভা নেই।</p>'
      }
    </div>

    <!-- বিষয়সমূহ -->
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <label style="font-size:13px;color:#10b981;font-weight:bold;">
        <i class="fas fa-list"></i> আলোচনার বিষয়সমূহ:
      </label>
      <button onclick="addNewTopicField()"
        style="background:#0f766e;color:white;border:none;padding:8px 16px;border-radius:8px;cursor:pointer;font-size:12px;">
        <i class="fas fa-plus"></i> নতুন বিষয় যোগ করুন
      </button>
    </div>
    <div id="topicsContainer">${topicsHtml}</div>

    <!-- উপস্থিত সদস্য -->
    <div style="margin-bottom:20px;">
      <label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:10px;">
<i class="fas fa-users"></i> উপস্থিত সদস্য নির্বাচন করুন:
        <button onclick="toggleSelectAllMembers(this)" data-state="none" 
          style="background:#334155; color:#cbd5e1; border:1px solid #475569; padding:2px 8px; border-radius:4px; font-size:10px; cursor:pointer; margin-left:10px;">
          <i class="fas fa-check-double"></i> সব সিলেক্ট করুন
        </button>
      </label>
      <div style="max-height:220px;overflow-y:auto;background:#0f172a;padding:12px;border-radius:8px;
                  border:1px solid #334155;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:4px;">
        ${membersHtml}
      </div>
    </div>

    <!-- বাটন -->
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:25px;">
      <button onclick="previewResolution()"
        style="background:#64748b;color:white;border:none;padding:12px 25px;border-radius:8px;cursor:pointer;font-weight:bold;">
        <i class="fas fa-eye"></i> প্রিভিউ
      </button>
      <button onclick="submitResolution()" id="submitResBtn"
        style="background:#10b981;color:white;border:none;padding:12px 25px;border-radius:8px;cursor:pointer;font-weight:bold;">
        <i class="fas fa-save"></i> সংরক্ষণ করুন
      </button>
      <button onclick="renderResolutionDashboard(currentResolutionData)"
        style="background:#334155;color:white;border:none;padding:12px 25px;border-radius:8px;cursor:pointer;">
        <i class="fas fa-arrow-left"></i> ফিরে যান
      </button>
    </div>
  </div>`;
}

function toggleSelectAllMembers(btn) {
  const checkboxes = document.querySelectorAll('.present-member-cb');
  const currentState = btn.getAttribute('data-state');
  
  if (currentState === 'all') {
    checkboxes.forEach(cb => cb.checked = false);
    btn.setAttribute('data-state', 'none');
    btn.innerHTML = '<i class="fas fa-check-double"></i> সব সিলেক্ট করুন';
    btn.style.background = '#334155';
  } else {
    checkboxes.forEach(cb => cb.checked = true);
    btn.setAttribute('data-state', 'all');
    btn.innerHTML = '<i class="fas fa-times"></i> সব বাদ দিন';
    btn.style.background = '#0f766e';
  }
}

function buildTopicHtml(t, idx) {
  return `
  <div class="topic-item" style="background:rgba(15,118,110,0.08);padding:15px;border-radius:10px;margin-bottom:12px;border:1px solid #1e3a38;position:relative;">
    ${idx > 0 ? `<button onclick="this.parentElement.remove()" title="এই বিষয় সরিয়ে দিন"
      style="position:absolute;top:8px;right:8px;background:#ef4444;border:none;color:white;width:26px;height:26px;
             border-radius:50%;cursor:pointer;font-size:11px;">✕</button>` : ''}
    <div style="display:grid;grid-template-columns:90px 1fr;gap:12px;margin-bottom:10px;">
      <div>
        <label style="font-size:11px;color:#94a3b8;display:block;margin-bottom:3px;">বিষয় নং:</label>
        <input type="text" class="resTopicNo" value="${escapeHtmlAttr(t.no || '')}"
          style="width:100%;padding:8px;border-radius:6px;background:#0f172a;color:white;border:1px solid #334155;box-sizing:border-box;font-size:13px;">
      </div>
      <div>
        <label style="font-size:11px;color:#94a3b8;display:block;margin-bottom:3px;">বিষয়ের শিরোনাম:</label>
        <input type="text" class="resTopicTitle" value="${escapeHtmlAttr(t.title || '')}"
          style="width:100%;padding:8px;border-radius:6px;background:#0f172a;color:white;border:1px solid #334155;box-sizing:border-box;font-size:13px;">
      </div>
    </div>
    <div>
      <label style="font-size:11px;color:#94a3b8;display:block;margin-bottom:3px;">আলোচনা ও সিদ্ধান্ত:</label>
      <textarea class="resDiscussion" rows="4"
        style="width:100%;padding:8px;border-radius:6px;background:#0f172a;color:white;border:1px solid #334155;resize:vertical;box-sizing:border-box;font-size:13px;">${escapeHtml(t.discussion || '')}</textarea>
    </div>
  </div>`;
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function escapeHtmlAttr(str) {
  return String(str || '').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function addNewTopicField() {
  const container = document.getElementById("topicsContainer");
  const idx = container.querySelectorAll(".topic-item").length;
  const banglaNum = ["০১","০২","০৩","০৪","০৫","০৬","০৭","০৮","০৯","১০","১১","১২","১৩","১৪","১৫","১৬","১৭","১৮","১৯","২০"];
  const no = banglaNum[idx] || String(idx + 1);
  const div = document.createElement("div");
  div.innerHTML = buildTopicHtml({ no: no, title: "", discussion: "" }, idx);
  container.appendChild(div.firstElementChild);
}

// বিগত সভার topics নতুন বিষয় হিসেবে যোগ করা
function appendPrevDiscussion() {
  const sel = document.getElementById("prevResSelect");
  if (!sel) return;
  const resId = sel.value;
  if (!resId) { toast("প্রথমে একটি বিগত সভা নির্বাচন করুন!"); return; }

  const prevRes = currentResolutionData.allResolutions.find(r => r.id === resId);
  if (!prevRes) return;

  let prevTopics = [];
  if (prevRes.fullData) {
    try {
      const fd = JSON.parse(prevRes.fullData);
      if (fd.topics && fd.topics.length > 0) prevTopics = fd.topics;
    } catch(e) {}
  }
  if (prevTopics.length === 0) {
    try { prevTopics = JSON.parse(prevRes.topics || "[]"); } catch(e) {}
  }
  if (prevTopics.length === 0) {
    prevTopics = [{ no: prevRes.topicNo || "০১", title: prevRes.topicTitle || "", discussion: prevRes.discussion || "" }];
  }

  const container = document.getElementById("topicsContainer");
  let currentCount = container.querySelectorAll(".topic-item").length;

  prevTopics.forEach((t, i) => {
    const div = document.createElement("div");
    div.innerHTML = buildTopicHtml({
      no: "বিগত-" + (i + 1),
      title: "[বিগত অধিবেশন " + prevRes.sessionNo + " | " + prevRes.date + "] " + (t.title || ""),
      discussion: t.discussion || ""
    }, currentCount + i);
    container.appendChild(div.firstElementChild);
  });

  sel.value = "";
  toast("✅ " + prevTopics.length + "টি বিষয় যোগ হয়েছে। প্রয়োজনে সম্পাদনা করুন।");
}

function getFormData() {
  const date = document.getElementById("resDate").value;
  const session = document.getElementById("resSessionNo").value;
  const location = document.getElementById("resLocation").value;
  const time = document.getElementById("resTime").value;
  const chairman = document.getElementById("resChairman").value;

  const topics = [];
  document.querySelectorAll(".topic-item").forEach(item => {
    const no = item.querySelector(".resTopicNo").value.trim();
    const title = item.querySelector(".resTopicTitle").value.trim();
    const discussion = item.querySelector(".resDiscussion").value.trim();
    if (title || discussion) topics.push({ no: no || "০১", title, discussion });
  });

  if (!date || !session || !chairman) {
    toast("অনুগ্রহ করে তারিখ, অধিবেশন নং এবং সভাপতি পূরণ করুন!");
    return null;
  }
  if (topics.length === 0) {
    toast("অন্তত একটি বিষয়ের শিরোনাম বা আলোচনা লিখুন!");
    return null;
  }

  const presentMembers = [];
  document.querySelectorAll('.present-member-cb:checked').forEach(cb => {
    presentMembers.push({ serial: cb.dataset.serial, name: cb.dataset.name });
  });
  if (presentMembers.length === 0) {
    toast("অন্তত একজন উপস্থিত সদস্য নির্বাচন করুন!");
    return null;
  }

  return {
    id: editingResolutionId,
    row: editingResolutionRow,
    meetingDate: date,
    sessionNo: session,
    location: location,
    time: time,
    chairmanName: chairman,
    topicNo: topics[0].no,
    topicTitle: topics[0].title,
    discussion: topics[0].discussion,
    topics: topics,
    presentMembers: presentMembers,
    committeeMembers: currentResolutionData.committeeMembers,
    adminName: document.getElementById("displayAdminName").innerText,
    adminId: currentAdminId
  };
}

function previewResolution() {
  const data = getFormData();
  if (!data) return;

  let meetingDateStr = data.meetingDate;
  if (meetingDateStr && meetingDateStr.includes("-")) {
    const [y, m, d] = meetingDateStr.split("-");
    meetingDateStr = d + "/" + m + "/" + y;
  }

  const topicsHtml = data.topics.map(t => `
  <tr>
    <td style="border:1px solid #e2e8f0;padding:6px;text-align:center;vertical-align:top;">${escapeHtml(t.no)}</td>
    <td style="border:1px solid #e2e8f0;padding:6px;vertical-align:top;"><strong>${escapeHtml(t.title)}</strong></td>
    <td style="border:1px solid #e2e8f0;padding:6px;vertical-align:top;white-space:pre-wrap;">${escapeHtml(t.discussion)}</td>
  </tr>`).join('');

  let presentHtml = '';
  for (let i = 0; i < data.presentMembers.length; i += 3) {
    presentHtml += '<tr>';
    for (let j = 0; j < 3; j++) {
      const idx = i + j;
      if (idx < data.presentMembers.length) {
        const m = data.presentMembers[idx];
        presentHtml +=
          `<td style="border:1px solid #e2e8f0;padding:3px;text-align:center;background:#f8fafc;font-weight:bold;font-size:9px;width:4%;">${idx+1}</td>
           <td style="border:1px solid #e2e8f0;padding:3px;font-size:9px;width:21%;">
             ${escapeHtml(m.name)} <span style="color:#64748b;">[${m.serial}]</span>
           </td>
           <td style="border:1px solid #e2e8f0;padding:3px;font-size:9px;text-align:center;color:#94a3b8;width:8%;">স্বাক্ষর</td>`;
      } else {
        presentHtml += '<td style="border:1px solid #e2e8f0;width:4%;"></td><td style="border:1px solid #e2e8f0;width:21%;"></td><td style="border:1px solid #e2e8f0;width:8%;"></td>';
      }
    }
    presentHtml += '</tr>';
  }

  const committeeHtml = data.committeeMembers.map(m => `
  <div style="width:30%;text-align:center;margin-bottom:20px;">
    <div style="border-top:1px solid #334155;padding-top:4px;font-size:10px;font-weight:bold;">
      ${escapeHtml(m.name)}<br><span style="font-weight:normal;font-size:9px;">${escapeHtml(m.position)}</span>
    </div>
  </div>`).join('');

  const modal = document.createElement('div');
  modal.id = "resPreviewModal";
  modal.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:2000;overflow-y:auto;padding:20px;";
  modal.innerHTML = `
  <div style="background:white;color:#333;width:95%;max-width:820px;border-radius:10px;padding:30px;
              font-family:'Noto Serif Bengali',Arial,sans-serif;font-size:11px;margin:auto;">
    <div style="text-align:right;margin-bottom:15px;">
      <button onclick="document.getElementById('resPreviewModal').remove()"
        style="background:#ef4444;color:white;border:none;padding:7px 20px;border-radius:6px;cursor:pointer;font-size:13px;">
        ✕ বন্ধ করুন
      </button>
    </div>

    <div style="text-align:center;border-bottom:2.5px solid #0f766e;padding-bottom:12px;margin-bottom:18px;">
      <h2 style="color:#0f766e;margin:4px 0;font-size:20px;">বন্ধুমহল সমিতি ২০১৩</h2>
      <p style="margin:2px 0;color:#555;">প্রতিষ্ঠিত: ২০২৬ ইং | লেবুখালী, দুমকি, পটুয়াখালী</p>
      <p style="margin:2px 0;color:#555;">🌐 sites.google.com/view/bondhumohol2013</p>
    </div>

    <h3 style="text-align:center;text-decoration:underline;color:#0f766e;margin-bottom:18px;font-size:14px;">
      সভার কার্যবিবরণী / রেজুলেশন
    </h3>

    <table style="width:100%;border-collapse:collapse;margin-bottom:18px;font-size:11px;">
      <tr>
        <td style="padding:5px 8px;border:1px solid #dde;font-weight:bold;background:#f1f5f9;width:18%;">তারিখ:</td>
        <td style="padding:5px 8px;border:1px solid #dde;">${meetingDateStr}</td>
        <td style="padding:5px 8px;border:1px solid #dde;font-weight:bold;background:#f1f5f9;width:18%;">অধিবেশন নং:</td>
        <td style="padding:5px 8px;border:1px solid #dde;">${escapeHtml(data.sessionNo)}</td>
      </tr>
      <tr>
        <td style="padding:5px 8px;border:1px solid #dde;font-weight:bold;background:#f1f5f9;">স্থান:</td>
        <td style="padding:5px 8px;border:1px solid #dde;">${escapeHtml(data.location)}</td>
        <td style="padding:5px 8px;border:1px solid #dde;font-weight:bold;background:#f1f5f9;">সময়:</td>
        <td style="padding:5px 8px;border:1px solid #dde;">${escapeHtml(data.time)}</td>
      </tr>
      <tr>
        <td style="padding:5px 8px;border:1px solid #dde;font-weight:bold;background:#f1f5f9;">সভাপতি:</td>
        <td colspan="3" style="padding:5px 8px;border:1px solid #dde;">${escapeHtml(data.chairmanName)}</td>
      </tr>
    </table>

    <div style="background:#0f766e;color:white;padding:6px 12px;font-weight:bold;border-radius:4px;margin-bottom:8px;">
      আলোচনা ও সিদ্ধান্ত (মোট ${data.topics.length}টি বিষয়)
    </div>
    <table style="width:100%;border-collapse:collapse;margin-bottom:18px;font-size:11px;">
      <thead><tr style="background:#f1f5f9;">
        <th style="border:1px solid #e2e8f0;padding:6px;text-align:center;width:8%;">বিষয় নং</th>
        <th style="border:1px solid #e2e8f0;padding:6px;text-align:left;width:27%;">বিষয়ের শিরোনাম</th>
        <th style="border:1px solid #e2e8f0;padding:6px;text-align:left;">আলোচনা ও সিদ্ধান্ত</th>
      </tr></thead>
      <tbody>${topicsHtml}</tbody>
    </table>

    <div style="background:#0f766e;color:white;padding:6px 12px;font-weight:bold;border-radius:4px;margin-bottom:8px;">
      উপস্থিত সদস্যবৃন্দ ও স্বাক্ষর (${data.presentMembers.length} জন)
    </div>
    <table style="width:100%;border-collapse:collapse;margin-bottom:8px;font-size:9px;">
      <tbody>${presentHtml}</tbody>
    </table>
    <div style="background:#fefce8;border:1px solid #fde047;border-radius:4px;padding:6px 10px;font-size:9px;color:#713f12;margin-bottom:15px;">
      ⚖️ সমিতির সংবিধানের অনুচ্ছেদ নং-৩১ অনুসারে এই দলিলে প্রদত্ত ই-স্বাক্ষর আইনগতভাবে বৈধ এবং হাতের স্বাক্ষরের সমতুল্য।
    </div>

    <div style="background:#0f766e;color:white;padding:6px 12px;font-weight:bold;border-radius:4px;margin-bottom:8px;">
      পরিচালনা পরিষদ / কমিটির স্বাক্ষর
    </div>
    <div style="display:flex;flex-wrap:wrap;justify-content:space-around;margin-top:20px;">${committeeHtml}</div>
    <div style="background:#fefce8;border:1px solid #fde047;border-radius:4px;padding:6px 10px;font-size:9px;color:#713f12;margin-top:10px;">
      ⚖️ সমিতির সংবিধানের অনুচ্ছেদ নং-৩১ অনুসারে এই দলিলে প্রদত্ত ই-স্বাক্ষর আইনগতভাবে বৈধ এবং হাতের স্বাক্ষরের সমতুল্য।
    </div>

    <div style="text-align:center;margin-top:20px;font-size:9px;color:#94a3b8;border-top:1px solid #e2e8f0;padding-top:8px;">
      এটি একটি প্রিভিউ কপি | জেনারেট করেছেন: ${escapeHtml(data.adminName)}
    </div>
  </div>`;

  document.body.appendChild(modal);
}

function submitResolution() {
  const data = getFormData();
  if (!data) return;
  const btn = document.getElementById("submitResBtn");
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> সংরক্ষণ হচ্ছে...';
  google.script.run
    .withSuccessHandler(res => {
      if (res.success) { toast("✅ " + res.message); showResolutionForm(); }
      else { toast("❌ ত্রুটি: " + res.message); btn.disabled = false; btn.innerHTML = '<i class="fas fa-save"></i> সংরক্ষণ করুন'; }
    })
    .withFailureHandler(err => {
      toast("সার্ভার ত্রুটি: " + err.message);
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-save"></i> সংরক্ষণ করুন';
    })
    .saveResolution(data);
}

function downloadResPDF(id, el) {
  const res = currentResolutionData.allResolutions.find(r => r.id === id);
  if (!res) return toast("রেজুলেশন পাওয়া যায়নি!");

  // লোডিং ইন্ডিকেটর দিন করা
  const downloadBtn = el || document.activeElement;
  const originalText = downloadBtn.innerHTML;
  downloadBtn.disabled = true;
  downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ডাউনলোড হচ্ছে...';
  downloadBtn.style.opacity = '0.6';

  let data = null;
  if (res.fullData) { try { data = JSON.parse(res.fullData); } catch(e) {} }

  if (!data || !data.topics || data.topics.length === 0) {
    let present = [], committee = [], topics = [];
    try { present = JSON.parse(res.presentMembers); } catch(e) {}
    try { committee = JSON.parse(res.committeeMembers); } catch(e) {}
    try { topics = JSON.parse(res.topics || "[]"); } catch(e) {}
    if (topics.length === 0) topics = [{ no: res.topicNo, title: res.topicTitle, discussion: res.discussion }];
    data = {
      meetingDate: res.meetingDateInput || res.date,
      sessionNo: res.sessionNo, location: res.location, time: res.time,
      chairmanName: res.chairman, topicNo: topics[0].no, topicTitle: topics[0].title,
      discussion: topics[0].discussion, topics: topics,
      presentMembers: present, committeeMembers: committee, adminName: res.admin
    };
  }
  // committee সবসময় currentResolutionData থেকে নিশ্চিত করা (স্বাক্ষর সহ)
  if (!data.committeeMembers || data.committeeMembers.length === 0) {
    data.committeeMembers = currentResolutionData.committeeMembers;
  }

  google.script.run
    .withSuccessHandler(result => {
      // লোডিং ইন্ডিকেটর বন্ধ করা
      downloadBtn.disabled = false;
      downloadBtn.innerHTML = originalText;
      downloadBtn.style.opacity = '1';
      
      if (result.success) {
        const blob = b64toBlob(result.pdfBlobBase64, 'application/pdf');
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = result.filename; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      } else toast("❌ PDF ত্রুটি: " + result.message);
    })
    .withFailureHandler(err => {
      // লোডিং ইন্ডিকেটর বন্ধ করা
      downloadBtn.disabled = false;
      downloadBtn.innerHTML = originalText;
      downloadBtn.style.opacity = '1';
      toast("সার্ভার ত্রুটি: " + err.message);
    })
    .generateResolutionPDF(data);
}

function deleteRes(id) {
  const isSuperAdmin = typeof userPermissions !== 'undefined' && userPermissions.includes("ALL");
  if (!isSuperAdmin) {
    toast("⚠️ রেজুলেশন মুছে ফেলা শুধুমাত্র সুপার এডমিন করতে পারবেন!");
    return;
  }
  if (!confirm("⚠️ আপনি কি নিশ্চিত?\nএই রেজুলেশনটি স্থায়ীভাবে মুছে যাবে।")) return;
  const adminName = document.getElementById("displayAdminName").innerText;
  const adminId = currentAdminId;
  google.script.run
    .withSuccessHandler(res => {
      if (res.success) { toast("✅ " + res.message); showResolutionForm(); }
      else toast("❌ ত্রুটি: " + res.message);
    })
    .deleteResolution(id, adminName, adminId);
}




/* --- print+transfer --- */
/* ========================= সদস্য ফরম প্রিন্ট ম্যানেজার ========================= */
function showMemberPrintManager() {
    logAction("VIEW", "সদস্য ফরম প্রিন্ট ম্যানেজার খোলা");
    const modal = document.createElement("div");
    modal.id = "memberPrintModal";
    modal.className = "modal-overlay";
    modal.style.cssText = "display:flex; position:fixed; inset:0; background:rgba(0,0,0,0.7); z-index:3000; justify-content:center; align-items:center; backdrop-filter:blur(4px);";

    modal.innerHTML = `
    <div style="background:#1e293b; border-radius:16px; width:min(95vw, 600px); max-height:90vh; overflow-y:auto; border:1px solid #334155;">
        <div style="background:linear-gradient(135deg,#0f766e,#0d9488); padding:18px 20px; display:flex; justify-content:space-between; align-items:center; border-radius:16px 16px 0 0;">
            <h3 style="margin:0; color:white; font-size:16px;"><i class="fas fa-print"></i> সদস্য ফরম প্রিন্ট</h3>
            <span onclick="this.closest('.modal-overlay').remove()" style="color:white; font-size:22px; cursor:pointer;">&times;</span>
        </div>
        <div style="padding:20px;">
            <div style="background:rgba(15,118,110,0.1); border:1px solid #0f766e; border-radius:10px; padding:15px; margin-bottom:20px; color:#5eead4; font-size:13px;">
                <i class="fas fa-info-circle"></i> এখান থেকে আপনি নির্দিষ্ট সদস্যের ফরম প্রিন্ট করতে পারবেন। একাধিক সদস্য একসাথে প্রিন্ট করতে বাম পাশের বক্সে টিক দিন।
            </div>
            
            <div style="display:flex; gap:10px; margin-bottom:15px;">
                <input type="text" id="memberPrintSearch" placeholder="নাম বা আইডি দিয়ে খুঁজুন..." 
                    style="flex:1; padding:12px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:white;"
                    oninput="filterMemberPrintList(this.value)">
                <button onclick="printSelectedMembers()" id="bulkPrintBtn"
                    style="background:#3b82f6; color:white; border:none; padding:0 20px; border-radius:8px; cursor:pointer; font-weight:bold; display:none;">
                    নির্বাচিতগুলো প্রিন্ট করুন
                </button>
            </div>

            <div style="margin-bottom:10px; display:flex; align-items:center; gap:8px; padding-left:5px;">
                <input type="checkbox" id="selectAllPrint" onchange="toggleSelectAllPrint(this.checked)" style="cursor:pointer;">
                <label for="selectAllPrint" style="color:#94a3b8; font-size:12px; cursor:pointer;">সবাইকে সিলেক্ট করুন</label>
            </div>

            <div id="memberPrintList" style="display:flex; flex-direction:column; gap:10px; max-height:400px; overflow-y:auto; padding-right:5px;">
                <p style="text-align:center; color:#64748b;"><i class="fas fa-spinner fa-spin"></i> লোড হচ্ছে...</p>
            </div>
        </div>
    </div>`;

    document.body.appendChild(modal);
    
    // সদস্য তালিকা লোড করা
    google.script.run.withSuccessHandler(members => {
        window.allMembersForPrint = members;
        renderMemberPrintList(members);
    }).getAllMembers();
}

function renderMemberPrintList(members) {
    const listDiv = document.getElementById("memberPrintList");
    if (!listDiv) return;
    
    if (!members || members.length === 0) {
        listDiv.innerHTML = `<p style="text-align:center; color:#64748b; padding:20px;">কোনো সদস্য পাওয়া যায়নি</p>`;
        return;
    }

    listDiv.innerHTML = members.map(m => `
        <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.05); padding:12px 15px; border-radius:8px; border:1px solid #334155;">
            <div style="display:flex; align-items:center; gap:12px;">
                <input type="checkbox" class="member-print-check" value="${m.serial}" onchange="updateBulkPrintBtn()" style="cursor:pointer;">
                <div>
                    <span style="color:#fbbf24; font-weight:bold; margin-right:10px;">ID: ${m.serial}</span>
                    <span style="color:white;">${m.name}</span>
                </div>
            </div>
            <button onclick="printMemberInfo('${m.serial}')" 
                style="background:#0f766e; color:white; border:none; padding:8px 15px; border-radius:6px; cursor:pointer; font-size:12px;">
                <i class="fas fa-print"></i> প্রিন্ট
            </button>
        </div>
    `).join('');
}

function filterMemberPrintList(query) {
    if (!window.allMembersForPrint) return;
    const filtered = window.allMembersForPrint.filter(m => 
        String(m.serial).includes(query) || 
        m.name.toLowerCase().includes(query.toLowerCase())
    );
    renderMemberPrintList(filtered);
}

function toggleSelectAllPrint(checked) {
    document.querySelectorAll(".member-print-check").forEach(cb => cb.checked = checked);
    updateBulkPrintBtn();
}

function updateBulkPrintBtn() {
    const selected = document.querySelectorAll(".member-print-check:checked").length;
    const btn = document.getElementById("bulkPrintBtn");
    if (btn) {
        btn.style.display = selected > 0 ? "block" : "none";
        btn.innerText = selected + " জন প্রিন্ট করুন";
    }
}

async function printSelectedMembers() {
    const checkboxes = document.querySelectorAll(".member-print-check:checked");
    const ids = Array.from(checkboxes).map(cb => cb.value);
    
    if (ids.length === 0) return;
    
    const btn = document.getElementById("bulkPrintBtn");
    const originalText = btn.innerText;
    btn.disabled = true;
    
    for (let i = 0; i < ids.length; i++) {
        btn.innerText = `প্রিন্ট হচ্ছে (${i+1}/${ids.length})...`;
        // একে একে প্রিন্ট ফাংশন কল করা হচ্ছে যাতে সার্ভার ওভারলোড না হয়
        await new Promise((resolve) => {
            printMemberInfo(ids[i], true); // skipConfirm = true
            // ছোট একটা ডিলে দেওয়া হচ্ছে যাতে ব্রাউজার পপআপ ব্লক না করে
            setTimeout(resolve, 1500);
        });
    }
    
    btn.disabled = false;
    btn.innerText = originalText;
    toast("নির্বাচিত " + ids.length + " জন সদস্যের প্রিন্ট কমান্ড পাঠানো হয়েছে।");
}

/**
 * মালিকানা পরিবর্তন UI দেখানোর ফাংশন
 */
function showMemberTransferUI() {
  const contentArea = document.getElementById("admin-content-area");
  contentArea.innerHTML = 
    `<div style="background: #1e293b; padding: 25px; border-radius: 12px; border: 1px solid #334155; max-width: 900px; margin: auto; color: #f8fafc; font-family: 'Noto Serif Bengali', sans-serif;">
      <h3 style="color: #6d28d9; border-bottom: 3px solid #6d28d9; padding-bottom: 10px; margin-bottom: 20px; text-align: center;">
        <i class="fas fa-exchange-alt"></i> সদস্য মালিকানা পরিবর্তন
      </h3>
      <p style="text-align: center; color: #94a3b8; margin-bottom: 20px;">যে সদস্যের মালিকানা পরিবর্তন করতে চান, তাকে তালিকা থেকে নির্বাচন করুন।</p>
      <div id="memberTransferList" style="max-height: 400px; overflow-y: auto; border: 1px solid #334155; border-radius: 8px; padding: 10px; background: #0f172a;">
        <p style="text-align:center; color:white;"><i class="fas fa-spinner fa-spin"></i> সদস্য তালিকা লোড হচ্ছে...</p>
      </div>
      <div id="memberTransferFormArea" style="margin-top: 20px;"></div>
    </div>`;

  logAction("VIEW", "মালিকানা পরিবর্তন UI খোলা হয়েছে");
  loadMembersForTransfer();
}

/**
 * মালিকানা পরিবর্তনের জন্য সদস্যদের তালিকা লোড করা
 */
function loadMembersForTransfer() {
  google.script.run
    .withSuccessHandler(function(members) {
      const listDiv = document.getElementById("memberTransferList");
      if (!listDiv) return;

      if (!members || members.length === 0) {
        listDiv.innerHTML = `<p style="text-align:center; padding:20px; color:#ef4444;">কোনো সক্রিয় সদস্য পাওয়া যায়নি।</p>`;
        return;
      }

      let html = `<table style="width:100%; border-collapse:collapse; font-size:14px;">
                    <thead>
                      <tr style="background:#334155;">
                        <th style="padding:10px; text-align:left; color:white;">ID</th>
                        <th style="padding:10px; text-align:left; color:white;">নাম</th>
                        <th style="padding:10px; text-align:left; color:white;">মোবাইল</th>
                        <th style="padding:10px; text-align:center; color:white;">অ্যাকশন</th>
                      </tr>
                    </thead>
                    <tbody>`;
      members.forEach(m => {
        const safeName = String(m.name || "").replace(/'/g, "\\'");
        html += `<tr style="border-bottom:1px solid #444;">
                  <td style="padding:10px; color:#fbbf24; font-weight:bold;">${m.serial}</td>
                  <td style="padding:10px;">${m.name}</td>
                  <td style="padding:10px;">${bmFixPhone(m.mobile)}</td>
                  <td style="padding:10px; text-align:center;">
                    <button onclick="openTransferForm('${m.serial}', '${safeName}')" 
                            style="background:#6d28d9; color:white; border:none; padding:8px 12px; border-radius:5px; cursor:pointer; font-weight:bold; font-size:13px;">
                      <i class="fas fa-exchange-alt"></i> মালিকানা পরিবর্তন
                    </button>
                  </td>
                </tr>`;
      });
      html += `</tbody></table>`;
      listDiv.innerHTML = html;
    })
    .withFailureHandler(err => {
      const listDiv = document.getElementById("memberTransferList");
      if (listDiv) listDiv.innerHTML = `<p style="text-align:center; padding:20px; color:#ef4444;">সদস্য তালিকা লোড করতে সমস্যা হয়েছে: ${err.message}</p>`;
    })
    .getAllMembers(); // এই ফাংশনটি সকল সক্রিয় সদস্যের তালিকা দেয়
}

/**
 * মালিকানা পরিবর্তনের জন্য নতুন সদস্যের তথ্য ফরম দেখানো
 */
function openTransferForm(oldSerial, oldName) {
  const formArea = document.getElementById("memberTransferFormArea");
  formArea.innerHTML = 
    `<div style="background: #1e293b; padding: 25px; border-radius: 12px; border: 1px solid #334155; margin-top: 20px; color: #f8fafc;">
      <h4 style="color: #6d28d9; border-bottom: 2px solid #6d28d9; padding-bottom: 8px; margin-bottom: 15px;">
        <i class="fas fa-user-edit"></i> নতুন মালিকের তথ্য
      </h4>
      <p style="color: #94a3b8; margin-bottom: 15px;">পুরাতন সদস্য: <b>${oldName} (ID: ${oldSerial})</b></p>
      
      <div id="newOwnerFormContent"></div>

      <div style="display: flex; justify-content: center; gap: 15px; margin-top: 25px;">
        <button onclick="submitMembershipTransfer('${oldSerial}')" id="transferSubmitBtn" 
                style="background: linear-gradient(135deg, #6d28d9, #4c1d95); color: white; padding: 12px 25px; border: none; border-radius: 8px; font-weight: bold; font-size: 16px; cursor: pointer;">
          <i class="fas fa-check-circle"></i> মালিকানা পরিবর্তন নিশ্চিত করুন
        </button>
        <button onclick="document.getElementById('memberTransferFormArea').innerHTML = '';" 
                style="background: #334155; color: white; padding: 12px 25px; border: none; border-radius: 8px; font-weight: bold; font-size: 16px; cursor: pointer;">
          <i class="fas fa-times-circle"></i> বাতিল
        </button>
      </div>
    </div>`;

  // নতুন সদস্য যোগ করার ফর্ম লোড করা হবে
  google.script.run.withSuccessHandler(html => {
    const newOwnerFormContent = document.getElementById("newOwnerFormContent");
    if (newOwnerFormContent) {
      newOwnerFormContent.innerHTML = html;
      // মালিকানা পরিবর্তনের ক্ষেত্রে পুরাতন ID-ই থাকবে
      const memIDInput = document.getElementById("memID");
      if (memIDInput) {
        memIDInput.value = oldSerial;
        memIDInput.setAttribute("readonly", "true");
        memIDInput.style.background = "#0f172a";
        memIDInput.style.color = "#63b3ed";
      }
      document.getElementById("joinDate").value = getBangladeshDate();
      
      // 'সদস্য নিবন্ধন সম্পন্ন করুন' বাটনটি হাইড করা
      const saveBtn = document.getElementById("saveBtn");
      if (saveBtn) {
        saveBtn.style.display = "none";
      }
      
      // ফরমের শিরোনাম পরিবর্তন
      const formTitle = newOwnerFormContent.querySelector("h3");
      if (formTitle) {
        formTitle.innerHTML = '<i class="fas fa-exchange-alt"></i> নতুন মালিকের তথ্য ফরম';
      }
    }
  }).getFormHtml('MemberForm');
}

/**
 * মালিকানা পরিবর্তন সাবমিট করার ফাংশন
 */
function submitMembershipTransfer(oldMemberSerial) {
  const btn = document.getElementById("transferSubmitBtn");
  const newMemberData = {
    a: document.getElementById("memID").value, b: document.getElementById("memName").value, c: document.getElementById("memFather").value,
    d: document.getElementById("memMother").value, e: document.getElementById("memVill").value, f: document.getElementById("memThana").value,
    g: document.getElementById("memDist").value, h: document.getElementById("memDOB").value, i: document.getElementById("memNID").value,
    j: bmFixPhone(document.getElementById("memPhone").value), k: document.getElementById("memJob").value, l: document.getElementById("nomName").value,
    m: document.getElementById("nomFather").value, n: document.getElementById("nomMother").value, o: document.getElementById("nomVill").value,
    p: document.getElementById("nomThana").value, q: document.getElementById("nomDist").value, r: document.getElementById("nomDOB").value,
    s: document.getElementById("nomNID").value, t: bmSheetPhone(document.getElementById("nomPhone").value), u: document.getElementById("nomRelation").value,
    v: document.getElementById("joinDate").value, w: document.getElementById("memEmail").value,
    signature: document.getElementById("memSignature") ? document.getElementById("memSignature").value : "",
    photo: document.getElementById("memPhoto") ? document.getElementById("memPhoto").value : ""
  };

  if (!newMemberData.b || !newMemberData.j) return toast("নতুন মালিকের নাম এবং মোবাইল নম্বর অবশ্যই দিতে হবে!");
  if (!confirm(`আপনি কি নিশ্চিত যে সদস্য ${oldMemberSerial}-এর মালিকানা নতুন মালিকের কাছে হস্তান্তর করতে চান? এই প্রক্রিয়াটি অপরিবর্তনীয়।`)) return;

  btn.disabled = true;
  btn.innerHTML = 
    `<i class="fas fa-spinner fa-spin"></i> প্রক্রিয়া চলছে...`;

  google.script.run
    .withSuccessHandler(res => {
      btn.disabled = false;
      btn.innerHTML = 
        `<i class="fas fa-check-circle"></i> মালিকানা পরিবর্তন নিশ্চিত করুন`;
      if (res.success) {
        toast("✅ " + res.message);
        logAction("MEMBER_TRANSFER", `মালিকানা পরিবর্তন: পুরাতন সদস্য ID ${oldMemberSerial} থেকে নতুন মালিক ${newMemberData.b}`);
        // UI রিফ্রেশ করুন
        showMemberTransferUI();
        fetchDashboardData(true);
      } else {
        toast("❌ " + res.message);
      }
    })
    .withFailureHandler(err => {
      btn.disabled = false;
      btn.innerHTML = 
        `<i class="fas fa-check-circle"></i> মালিকানা পরিবর্তন নিশ্চিত করুন`;
      toast("সার্ভার এরর: " + err.message);
    })
    .transferMembership(oldMemberSerial, newMemberData, currentAdminId, currentSessionToken);
}



/* --- docGen --- */
let _docMembersList = [];

var _docAssets = { logo:'', chairman:{name:'',sign:''}, secretary:{name:'',sign:''}, cashier:{name:'',sign:''} };
var _docLoadCount = 0;

function showDocumentGenerator() {
  const ca = document.getElementById("admin-content-area");
  logAction("VIEW", "নথিপত্র তৈরি পেজ খোলা হয়েছে");
  ca.innerHTML = '<p style="text-align:center;color:white;padding:50px;"><i class="fas fa-spinner fa-spin fa-2x"></i><br><br>তথ্য লোড হচ্ছে...</p>';
  _docLoadCount = 0;

  // সদস্য তালিকা ও কমিটি assets একসাথে লোড
  google.script.run
    .withSuccessHandler(function(ms){ _docMembersList = ms||[]; _docLoadCount++; if(_docLoadCount===2) _renderDocUI(); })
    .withFailureHandler(function(){
      // নতুন ফাংশন না থাকলে/ব্যর্থ হলে শুধু সক্রিয় সদস্য দিয়ে চালু রাখা
      google.script.run
        .withSuccessHandler(function(ms){ _docMembersList = ms||[]; _docLoadCount++; if(_docLoadCount===2) _renderDocUI(); })
        .withFailureHandler(function(){ _docMembersList = []; _docLoadCount++; if(_docLoadCount===2) _renderDocUI(); })
        .getMemberNamesOnlyFull();
    })
    .getMemberNamesForDocs();

  google.script.run
    .withSuccessHandler(function(a){ if(a) _docAssets = a; _docLoadCount++; if(_docLoadCount===2) _renderDocUI(); })
    .withFailureHandler(function(){                          _docLoadCount++; if(_docLoadCount===2) _renderDocUI(); })
    .getDocGenAssets();
}

function _renderDocUI() {
  const ca = document.getElementById("admin-content-area");
  ca.innerHTML = `
  <div style="background:rgba(30,41,59,0.95);padding:22px;border-radius:15px;color:white;border:1px solid #0891b2;">
    <h3 style="text-align:center;color:#06b6d4;margin:0 0 20px;font-size:18px;">
      <i class="fas fa-file-contract"></i> নথিপত্র ও পত্র তৈরি
    </h3>
    <div style="background:#1e293b;padding:15px;border-radius:10px;margin-bottom:18px;">
      <label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:8px;"><i class="fas fa-list"></i> নথির ধরন নির্বাচন করুন:</label>
      <select id="docTypeSelect" onchange="_docOnTypeChange()"
        style="width:100%;padding:12px;border-radius:8px;background:#0f172a;color:white;border:2px solid #06b6d4;font-size:14px;font-family:'Noto Serif Bengali',sans-serif;cursor:pointer;">
        <option value="">── নথির ধরন বেছে নিন ──</option>
        <optgroup label="👤 সদস্য সংক্রান্ত">
          <option value="member_cert">সদস্য প্রত্যায়ন পত্র</option>
          <option value="member_noc">সদস্যপদ সমাপ্তি পত্র (NOC)</option>
          <option value="loan_clear">ঋণ পরিশোধ সনদপত্র</option>
          <option value="welcome">নতুন সদস্য স্বাগত পত্র</option>
          <option value="character">সচ্ছলতা / চরিত্র প্রত্যায়ন পত্র</option>
        </optgroup>
        <optgroup label="🏛️ সভা ও প্রশাসনিক">
          <option value="agm_notice">সাধারণ / বার্ষিক সভার নোটিশ</option>
          <option value="special_notice">বিশেষ / জরুরি সভার নোটিশ</option>
          <option value="general_approval">সাধারণ অনুমোদন / অনুমতি পত্র</option>
        </optgroup>
        <optgroup label="💰 আর্থিক">
          <option value="loan_approval">ঋণ অনুমোদন পত্র</option>
          <option value="profit_approval">লাভ বণ্টন অনুমোদন পত্র</option>
        </optgroup>
      </select>
    </div>
    <div id="docFieldsArea"></div>
    <div id="docPrintBtnArea" style="display:none;margin-top:16px;">
      <button id="docGenBtn" onclick="_docGenerate()"
        style="width:100%;padding:14px;background:linear-gradient(135deg,#06b6d4,#0891b2);color:white;border:none;border-radius:10px;font-size:15px;font-weight:bold;cursor:pointer;font-family:'Noto Serif Bengali',sans-serif;">
        <i class="fas fa-file-pdf"></i>&nbsp; PDF ডাউনলোড করুন
      </button>
    </div>
  </div>`;
}

function _docOnTypeChange() {
  const type = document.getElementById('docTypeSelect').value;
  const fa   = document.getElementById('docFieldsArea');
  const ba   = document.getElementById('docPrintBtnArea');
  if (!type) { fa.innerHTML=''; ba.style.display='none'; return; }
  ba.style.display = 'block';

  const today = new Date().toISOString().split('T')[0];
  // সদস্য তালিকা: সক্রিয় / বাতিল / হস্তান্তরিত — আলাদা গ্রুপে
  function _mOptGroup(label, st) {
    const items = _docMembersList.filter(function(m){ return (m.status||'active') === st; });
    if (!items.length) return '';
    return '<optgroup label="'+label+' ('+items.length+')">'+items.map(function(m){
      return '<option value="'+m.serial+'|'+m.name+'">'+m.name+' (ID: '+m.serial+')</option>';
    }).join('')+'</optgroup>';
  }
  const mOpts = _mOptGroup('✅ সক্রিয় সদস্য','active')
              + _mOptGroup('❌ বাতিল / লেনদেন নিষ্পত্তি হওয়া সদস্য','cancelled')
              + _mOptGroup('🔁 হস্তান্তরিত (পুরাতন মালিক)','transferred');

  function mSel(req) {
    return '<div style="margin-bottom:14px;">'
      +'<label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:5px;">সদস্য নির্বাচন করুন'+(req?' <span style="color:#ef4444;">*</span>':'')+'</label>'
      +'<select id="df_member" style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;background:#0f172a;color:white;border:1px solid #06b6d4;font-size:13px;font-family:\'Noto Serif Bengali\',sans-serif;">'
      +'<option value="">── সদস্য বেছে নিন ──</option>'+mOpts+'</select></div>';
  }
  function tf(id,lbl,ph,req) {
    return '<div style="margin-bottom:14px;"><label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:5px;">'+lbl+(req?' <span style="color:#ef4444;">*</span>':'')+'</label>'
      +'<input type="text" id="'+id+'" placeholder="'+ph+'" style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;background:#0f172a;color:white;border:1px solid #334155;font-size:13px;font-family:\'Noto Serif Bengali\',sans-serif;"></div>';
  }
  function nf(id,lbl,ph) {
    return '<div style="margin-bottom:14px;"><label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:5px;">'+lbl+'</label>'
      +'<input type="number" id="'+id+'" placeholder="'+ph+'" style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;background:#0f172a;color:white;border:1px solid #334155;font-size:13px;"></div>';
  }
  function df(id,lbl,val) {
    return '<div style="margin-bottom:14px;"><label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:5px;">'+lbl+'</label>'
      +'<input type="date" id="'+id+'" value="'+(val||today)+'" style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;background:#0f172a;color:white;border:1px solid #334155;font-size:13px;"></div>';
  }
  function af(id,lbl,ph) {
    return '<div style="margin-bottom:14px;"><label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:5px;">'+lbl+'</label>'
      +'<textarea id="'+id+'" placeholder="'+ph+'" rows="4" style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;background:#0f172a;color:white;border:1px solid #334155;font-size:13px;font-family:\'Noto Serif Bengali\',sans-serif;resize:vertical;"></textarea></div>';
  }
  function sec(title, body) {
    return '<div style="background:#1e293b;padding:16px;border-radius:10px;margin-bottom:14px;border-left:3px solid #06b6d4;">'
      +'<p style="font-size:11px;color:#06b6d4;margin:0 0 12px;text-transform:uppercase;letter-spacing:.5px;font-weight:bold;">'+title+'</p>'
      +body+'</div>';
  }

  var fields = {
    member_cert: sec('সদস্য তথ্য', mSel(true))
      + sec('পত্রের বিবরণ',
          tf('df_purpose','প্রত্যায়নের উদ্দেশ্য','যেমন: ব্যাংক একাউন্ট খোলার জন্য',true)
        + df('df_date','পত্রের তারিখ')),

    member_noc: sec('সদস্য তথ্য', mSel(true))
      + sec('সমাপ্তির বিবরণ',
          df('df_termdate','সদস্যপদ সমাপ্তির তারিখ')
        + nf('df_refund','প্রাপ্য / পরিশোধিত মোট টাকা (৳)','যেমন: ৫০০০')
        + tf('df_reason','কারণ (ঐচ্ছিক)','যেমন: স্বেচ্ছায় পদত্যাগ', false)
        + df('df_date','পত্রের তারিখ')),

    loan_clear: sec('সদস্য তথ্য', mSel(true))
      + sec('ঋণের বিবরণ',
          nf('df_loanamt','ঋণের মোট পরিমাণ (৳)','যেমন: ১০০০০')
        + df('df_loandate','ঋণ গ্রহণের তারিখ')
        + df('df_cleardate','সম্পূর্ণ পরিশোধের তারিখ')
        + df('df_date','পত্রের তারিখ')),

    welcome: sec('সদস্য তথ্য', mSel(true))
      + sec('স্বাগত পত্রের বিবরণ',
          df('df_joindate','যোগদানের তারিখ')
        + nf('df_kisti','মাসিক কিস্তির পরিমাণ (৳)','যেমন: ৫০০')
        + df('df_date','পত্রের তারিখ')),

    character: sec('সদস্য তথ্য', mSel(true))
      + sec('প্রত্যায়নের বিবরণ',
          tf('df_purpose','উদ্দেশ্য','যেমন: চাকরির আবেদনের জন্য',true)
        + tf('df_since','সদস্যপদের মেয়াদ','যেমন: ২০২৩ সাল হতে বর্তমান', false)
        + df('df_date','পত্রের তারিখ')),

    agm_notice: sec('সভার তথ্য',
        df('df_meetdate','সভার তারিখ')
      + tf('df_time','সভার সময়','যেমন: বিকাল ৩:০০ টা',true)
      + tf('df_venue','সভার স্থান','যেমন: সভাপতির বাসভবন',true)
      + af('df_agenda','আলোচ্য বিষয়সমূহ (প্রতিটি বিষয় আলাদা লাইনে লিখুন)','১. বার্ষিক হিসাব অনুমোদন\n২. নতুন কমিটি গঠন')
      + df('df_date','নোটিশের তারিখ')),

    special_notice: sec('বিশেষ সভার তথ্য',
        df('df_meetdate','সভার তারিখ')
      + tf('df_time','সভার সময়','যেমন: রাত ৮:০০ টা',true)
      + tf('df_venue','সভার স্থান','যেমন: সভাপতির বাসভবন',true)
      + tf('df_purpose','বিশেষ উদ্দেশ্য / কারণ','যেমন: জরুরি আর্থিক সিদ্ধান্ত',true)
      + df('df_date','নোটিশের তারিখ')),

    general_approval:
      sec('প্রাপকের তথ্য',
          tf('df_to','প্রাপক','যেমন: বাংলাদেশ কৃষি ব্যাংক, দুমকি শাখা',true)
        + tf('df_subject','বিষয়','যেমন: একাউন্ট পরিবর্তনের অনুমোদন',true))
      + sec('পত্রের বিষয়বস্তু',
          af('df_body','বিষয়বস্তু বিস্তারিত লিখুন','পত্রের মূল বক্তব্য...')
        + df('df_date','তারিখ')),

    loan_approval: sec('সদস্য তথ্য', mSel(true))
      + sec('ঋণের বিবরণ',
          nf('df_loanamt','অনুমোদিত ঋণের পরিমাণ (৳)','যেমন: ১৫০০০')
        + tf('df_interest','সুদের হার','যেমন: বার্ষিক ১২%', false)
        + nf('df_installments','কিস্তির সংখ্যা (মাস)','যেমন: ১২')
        + nf('df_monthly','মাসিক কিস্তির পরিমাণ (৳)','যেমন: ১৩৫০')
        + df('df_loandate','ঋণ প্রদানের তারিখ')
        + df('df_date','পত্রের তারিখ')),

    profit_approval:
      sec('লাভ বণ্টনের বিবরণ',
          nf('df_totalprofit','মোট বণ্টিত লাভের পরিমাণ (৳)','যেমন: ৫০০০০')
        + nf('df_members','মোট অংশগ্রহণকারী সদস্য সংখ্যা','যেমন: ৫০')
        + df('df_meetdate','অনুমোদনের সভার তারিখ')
        + df('df_disbdate','বণ্টনের তারিখ')
        + df('df_date','পত্রের তারিখ'))
  };

  fa.innerHTML = fields[type] || '';
}

// ── হেল্পার ফাংশন ────────────────────────────────────────────────
function _g(id) { var e=document.getElementById(id); return e ? e.value.trim() : ''; }

function _docFmtDate(iso) {
  if (!iso) return '';
  try {
    var d = new Date(iso);
    return d.toLocaleDateString('bn-BD', {day:'numeric', month:'long', year:'numeric'});
  } catch(e) { return iso; }
}

function _parseMem(val) {
  if (!val || val.indexOf('|')===-1) return {id:'', name:''};
  var p = val.split('|');
  return {id: p[0], name: p[1]};
}

function _docLetterhead() {
  var logo = (_docAssets && _docAssets.logo) ? _docAssets.logo : '';
  var d = new Date();
  var dateStr = String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();
  return '<div style="display:table;width:100%;border-bottom:3px solid #0f766e;padding-bottom:6px;margin-bottom:12px;">'
    +'<div style="display:table-cell;width:72px;vertical-align:middle;">'
    +(logo ? '<img src="'+logo+'" style="height:62px;width:auto;display:block;">' : '')
    +'</div>'
    +'<div style="display:table-cell;vertical-align:middle;text-align:center;">'
    +'<h1 style="color:#0f766e;font-size:19px;font-weight:700;margin:0 0 2px;font-family:\'Noto Serif Bengali\',Arial,sans-serif;">বন্ধুমহল সমিতি ২০১৩</h1>'
    +'<p style="color:#555;font-size:11px;margin:1px 0;">প্রতিষ্ঠিত: ২০২৬ | লেবুখালী, দুমকি, পটুয়াখালী</p>'
    +'<p style="color:#555;font-size:11px;margin:1px 0;">&#127760; sites.google.com/view/bondhumohol2013</p>'
    +'</div>'
    +'<div style="display:table-cell;width:72px;vertical-align:top;text-align:right;font-size:10px;color:#666;padding-top:4px;">'
    +'তারিখ:<br>'+dateStr
    +'</div>'
    +'</div>';
}

function _docSig(extra) {
  var a = _docAssets || {};
  function _si(b64) {
    return b64
      ? '<img src="'+b64+'" style="height:34px;max-width:100px;object-fit:contain;display:block;margin:0 auto 2px;">'
      : '<div style="height:34px;"></div>';
  }
  function _sc(sign, name, role) {
    return '<div style="display:table-cell;width:33.33%;text-align:center;padding:0 4px;">'
      + _si(sign)
      +'<div style="border-top:1.5px solid #333;padding-top:3px;font-size:11.5px;font-weight:700;color:#222;font-family:\'Noto Serif Bengali\',Arial,sans-serif;">'
      +(name ? name : '')
      +'</div>'
      +'<div style="font-size:10px;color:#555;margin-top:2px;">'+role+'<br>বন্ধুমহল সমিতি ২০১৩</div>'
      +'</div>';
  }
  var s = '<div style="display:table;width:100%;margin-top:50px;">'
    + _sc(a.chairman  && a.chairman.sign  ? a.chairman.sign  : '', a.chairman  && a.chairman.name  ? a.chairman.name  : '', 'সভাপতি')
    + _sc(a.secretary && a.secretary.sign ? a.secretary.sign : '', a.secretary && a.secretary.name ? a.secretary.name : '', 'সাধারণ সম্পাদক')
    + _sc(a.cashier   && a.cashier.sign   ? a.cashier.sign   : '', a.cashier   && a.cashier.name   ? a.cashier.name   : '', 'কোষাধ্যক্ষ')
    +'</div>';
  if (extra) s += extra;
  return s;
}

function _docPrintWrap(title, body) {
  return '<!DOCTYPE html><html lang="bn"><head><meta charset="UTF-8">'
    +'<title>'+title+'</title>'
    +'<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Bengali:wght@300;400;500;600;700&display=swap" rel="stylesheet">'
    +'<style>'
    +'* { margin:0; padding:0; box-sizing:border-box; }'
    +'body { font-family:"Noto Serif Bengali",Arial,sans-serif; font-size:12.5px; color:#222; background:#fff; padding:12px 18px; line-height:1.6; }'
    +'p { margin-bottom:8px; text-align:justify; }'
    +'h2 { font-size:15px; text-align:center; margin-bottom:6px; }'
    +'h3 { font-size:13px; }'
    +'</style>'
    +'</head><body>'
    +body
    +'</body></html>';
}

// ── Generate ─────────────────────────────────────────────────────
function _docGenerate() {
  var type = _g('docTypeSelect') || (document.getElementById('docTypeSelect') ? document.getElementById('docTypeSelect').value : '');
  if (!type) { toast('নথির ধরন নির্বাচন করুন!'); return; }

  var html = '';
  try {
    switch (type) {
      case 'member_cert':      html = _tMemberCert();      break;
      case 'member_noc':       html = _tMemberNOC();       break;
      case 'loan_clear':       html = _tLoanClear();       break;
      case 'welcome':          html = _tWelcome();         break;
      case 'character':        html = _tCharacter();       break;
      case 'agm_notice':       html = _tAGMNotice();       break;
      case 'special_notice':   html = _tSpecialNotice();   break;
      case 'general_approval': html = _tGeneralApproval(); break;
      case 'loan_approval':    html = _tLoanApproval();    break;
      case 'profit_approval':  html = _tProfitApproval();  break;
      default: toast('অজানা নথির ধরন!'); return;
    }
  } catch(e) { toast('নথি তৈরিতে সমস্যা: '+e.message); return; }

  var btn = document.getElementById('docGenBtn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>&nbsp; তৈরি হচ্ছে...'; }

  google.script.run
    .withSuccessHandler(function(res) {
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-file-pdf"></i>&nbsp; PDF ডাউনলোড করুন'; }
      if (res && res.success) {
        var bytes = atob(res.pdfBlobBase64);
        var arr   = new Array(bytes.length);
        for (var i = 0; i < bytes.length; i++) arr[i] = bytes.charCodeAt(i);
        var blob  = new Blob([new Uint8Array(arr)], { type: 'application/pdf' });
        var url   = window.URL.createObjectURL(blob);
        var a     = document.createElement('a');
        a.href     = url;
        a.download = res.filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        logAction("DOC_GEN", "নথি ডাউনলোড হয়েছে: " + type);
      } else {
        toast('ত্রুটি: ' + (res ? res.message : 'অজানা সমস্যা'));
      }
    })
    .withFailureHandler(function(err) {
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-file-pdf"></i>&nbsp; PDF ডাউনলোড করুন'; }
      toast('PDF তৈরিতে ত্রুটি: ' + err.message);
    })
    .generateDocumentPDF(html, type);
}

// ═══════════════════════════════════════════════════════════════════
// ডকুমেন্ট টেমপ্লেট ফাংশনসমূহ
// ═══════════════════════════════════════════════════════════════════

function _tMemberCert() {
  var mem = _parseMem(_g('df_member'));
  if (!mem.name) { toast('সদস্য নির্বাচন করুন!'); throw new Error('no member'); }
  var purpose = _g('df_purpose');
  if (!purpose) { toast('উদ্দেশ্য লিখুন!'); throw new Error('no purpose'); }
  var date = _docFmtDate(_g('df_date'));
  var lh   = _docLetterhead();
  var body = lh
    +'<h2 style="text-decoration:underline;margin-bottom:16px;">সদস্য প্রত্যায়ন পত্র</h2>'
    +'<p style="text-align:right;">তারিখ: '+date+'</p>'
    +'<p>আপনার সদয়  অবগতির জন্য জানানো যাইতেছে যে,</p>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;<strong>'+mem.name+'</strong> (সদস্য নং: '+mem.id+') বন্ধুমহল সমিতি ২০১৩-এর একজন নিবন্ধিত ও সক্রিয় সদস্য। তিনি সমিতির গঠনতন্ত্র মেনে নিয়মিতভাবে সমিতির কার্যক্রমে অংশগ্রহণ করে আসছেন।</p>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;<strong>'+purpose+'</strong> উপলক্ষে তাঁর অনুরোধক্রমে এই প্রত্যায়নপত্র প্রদান করা হলো।</p>'
    +'<p>তাঁর যেকোনো কাজে সকলের সহযোগিতা কামনা করা যাচ্ছে।</p>'
    + _docSig('<p style="text-align:center;margin-top:20px;font-size:11px;color:#475569;">এই পত্রটি সিস্টেম-জেনারেটেড। মোহরসহ স্বাক্ষরে কার্যকর।</p>');
  return _docPrintWrap('সদস্য প্রত্যায়ন পত্র', body);
}

function _tMemberNOC() {
  var mem     = _parseMem(_g('df_member'));
  if (!mem.name) { toast('সদস্য নির্বাচন করুন!'); throw new Error('no member'); }
  var termdate = _docFmtDate(_g('df_termdate'));
  var refund   = _g('df_refund');
  var reason   = _g('df_reason') || 'স্বেচ্ছায় পদত্যাগ';
  var date     = _docFmtDate(_g('df_date'));
  var lh = _docLetterhead();
  var body = lh
    +'<h2 style="text-decoration:underline;margin-bottom:16px;">সদস্যপদ সমাপ্তি প্রত্যায়ন পত্র (NOC)</h2>'
    +'<p style="text-align:right;">তারিখ: '+date+'</p>'
    +'<p>আপনার সদয়  অবগতির জন্য জানানো যাইতেছে যে,</p>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;<strong>'+mem.name+'</strong> (সদস্য নং: '+mem.id+') বন্ধুমহল সমিতি ২০১৩-এর একজন সদস্য ছিলেন। তিনি <strong>'+termdate+'</strong> তারিখে <strong>'+reason+'</strong> কারণে সমিতির সদস্যপদ সমাপ্ত করেছেন।</p>'
    +(refund ? '<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;সমিতির সাথে তাঁর সকল আর্থিক লেনদেন নিষ্পত্তি হয়েছে এবং প্রাপ্য মোট <strong>৳ '+Number(refund).toLocaleString('bn-BD')+'</strong> টাকা বুঝিয়ে দেওয়া হয়েছে।</p>' : '')
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;তাঁর বিরুদ্ধে সমিতির কোনো আর্থিক বা অন্য কোনো দাবি-দাওয়া নাই। ভবিষ্যতে তাঁর যেকোনো প্রয়োজনে সমিতি সহযোগিতা করতে প্রতিশ্রুতিবদ্ধ।</p>'
    + _docSig('<p style="text-align:center;margin-top:20px;font-size:11px;color:#475569;">এই পত্রটি সিস্টেম-জেনারেটেড। মোহরসহ স্বাক্ষরে কার্যকর।</p>');
  return _docPrintWrap('সদস্যপদ সমাপ্তি পত্র', body);
}

function _tLoanClear() {
  var mem       = _parseMem(_g('df_member'));
  if (!mem.name) { toast('সদস্য নির্বাচন করুন!'); throw new Error('no member'); }
  var loanamt   = _g('df_loanamt');
  var loandate  = _docFmtDate(_g('df_loandate'));
  var cleardate = _docFmtDate(_g('df_cleardate'));
  var date      = _docFmtDate(_g('df_date'));
  var lh = _docLetterhead();
  var body = lh
    +'<h2 style="text-decoration:underline;margin-bottom:16px;">ঋণ পরিশোধ সনদপত্র</h2>'
    +'<p style="text-align:right;">তারিখ: '+date+'</p>'
    +'<p>আপনার সদয়  অবগতির জন্য জানানো যাইতেছে যে,</p>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;<strong>'+mem.name+'</strong> (সদস্য নং: '+mem.id+') <strong>'+loandate+'</strong> তারিখে বন্ধুমহল সমিতি ২০১৩ হতে <strong>৳ '+(loanamt ? Number(loanamt).toLocaleString('bn-BD') : '___')+'</strong> টাকা ঋণ গ্রহণ করেছিলেন।</p>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;উক্ত ঋণের মূল ও সুদসহ সম্পূর্ণ অর্থ <strong>'+cleardate+'</strong> তারিখে পূর্ণমাত্রায় পরিশোধিত হয়েছে। তাঁর বিরুদ্ধে সমিতির আর কোনো ঋণ দাবি নেই।</p>'
    +'<p>তাঁর উজ্জ্বল ভবিষ্যৎ কামনায় এই সনদপত্র প্রদান করা হলো।</p>'
    + _docSig('<p style="text-align:center;margin-top:20px;font-size:11px;color:#475569;">এই পত্রটি সিস্টেম-জেনারেটেড। মোহরসহ স্বাক্ষরে কার্যকর।</p>');
  return _docPrintWrap('ঋণ পরিশোধ সনদপত্র', body);
}

function _tWelcome() {
  var mem      = _parseMem(_g('df_member'));
  if (!mem.name) { toast('সদস্য নির্বাচন করুন!'); throw new Error('no member'); }
  var joindate = _docFmtDate(_g('df_joindate'));
  var kisti    = _g('df_kisti');
  var date     = _docFmtDate(_g('df_date'));
  var lh = _docLetterhead();
  var body = lh
    +'<h2 style="text-decoration:underline;margin-bottom:16px;">নতুন সদস্য স্বাগত পত্র</h2>'
    +'<p style="text-align:right;">তারিখ: '+date+'</p>'
    +'<p>জনাব/জনাবা,<br><strong>'+mem.name+'</strong><br>সদস্য নং: '+mem.id+'</p>'
    +'<p>প্রিয় সদস্য,</p>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;আন্তরিক শুভেচ্ছা ও অভিনন্দন! <strong>'+joindate+'</strong> তারিখ হতে আপনি বন্ধুমহল সমিতি ২০১৩-এর একজন সম্মানিত সদস্য হিসেবে যোগদান করেছেন — এতে আমরা অত্যন্ত আনন্দিত।</p>'
    +(kisti ? '<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;আপনার মাসিক কিস্তির পরিমাণ <strong>৳ '+Number(kisti).toLocaleString('bn-BD')+'</strong> টাকা নির্ধারণ করা হয়েছে। প্রতি মাসে যথাসময়ে কিস্তি প্রদান করলে সমিতি আপনার সাথে সুদীর্ঘ পথ চলতে পারবে।</p>' : '')
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;সমিতির লক্ষ্য হলো পারস্পরিক সহযোগিতা ও আর্থিক সমৃদ্ধি নিশ্চিত করা। আপনার যেকোনো প্রয়োজনে সমিতির কর্তৃপক্ষ সর্বদা পাশে আছে।</p>'
    +'<p>সদস্যপদ গ্রহণের জন্য আবারও আন্তরিক ধন্যবাদ ও অভিনন্দন।</p>'
    +'<p style="margin-top:20px;">বিনীত,</p>'
    + _docSig();
  return _docPrintWrap('নতুন সদস্য স্বাগত পত্র', body);
}

function _tCharacter() {
  var mem     = _parseMem(_g('df_member'));
  if (!mem.name) { toast('সদস্য নির্বাচন করুন!'); throw new Error('no member'); }
  var purpose = _g('df_purpose');
  if (!purpose) { toast('উদ্দেশ্য লিখুন!'); throw new Error('no purpose'); }
  var since   = _g('df_since') || 'সমিতি প্রতিষ্ঠাকাল হতে';
  var date    = _docFmtDate(_g('df_date'));
  var lh = _docLetterhead();
  var body = lh
    +'<h2 style="text-decoration:underline;margin-bottom:16px;">সচ্ছলতা ও চরিত্র প্রত্যায়ন পত্র</h2>'
    +'<p style="text-align:right;">তারিখ: '+date+'</p>'
    +'<p>আপনার সদয়  অবগতির জন্য জানানো যাইতেছে যে,</p>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;<strong>'+mem.name+'</strong> (সদস্য নং: '+mem.id+') <strong>'+since+'</strong> বন্ধুমহল সমিতি ২০১৩-এর একজন নিবন্ধিত ও সক্রিয় সদস্য। তিনি সমিতির সাথে যুক্ত থাকাকালীন সময়ে সকল আর্থিক দায়িত্ব যথাসময়ে পালন করেছেন।</p>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;আমাদের জানামতে তিনি সৎ, নির্ভরযোগ্য ও সচ্ছল ব্যক্তি। তাঁর চরিত্র ও আচরণ সম্পর্কে আমাদের কোনো নেতিবাচক মন্তব্য নেই।</p>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;<strong>'+purpose+'</strong> উপলক্ষে তাঁর অনুরোধক্রমে এই প্রত্যায়নপত্র প্রদান করা হলো।</p>'
    + _docSig('<p style="text-align:center;margin-top:20px;font-size:11px;color:#475569;">এই পত্রটি সিস্টেম-জেনারেটেড। মোহরসহ স্বাক্ষরে কার্যকর।</p>');
  return _docPrintWrap('চরিত্র প্রত্যায়ন পত্র', body);
}

function _tAGMNotice() {
  var meetdate = _docFmtDate(_g('df_meetdate'));
  var time     = _g('df_time');
  var venue    = _g('df_venue');
  var agendaRaw= (document.getElementById('df_agenda')||{}).value || '';
  var date     = _docFmtDate(_g('df_date'));
  if (!time||!venue) { toast('সময় ও স্থান পূরণ করুন!'); throw new Error('missing'); }
  var agendaLines = agendaRaw.split('\n').filter(function(l){ return l.trim(); });
  var agendaHTML = '<ol style="margin:10px 0 10px 25px;">'
    + agendaLines.map(function(l){ return '<li>'+l.trim()+'</li>'; }).join('')
    +'</ol>';
  var lh = _docLetterhead();
  var body = lh
    +'<h2 style="text-decoration:underline;margin-bottom:16px;">সাধারণ / বার্ষিক সভার নোটিশ</h2>'
    +'<p style="text-align:right;">তারিখ: '+date+'</p>'
    +'<p>বন্ধুমহল সমিতি ২০১৩-এর সকল সদস্যকে জানানো যাচ্ছে যে, আসন্ন সাধারণ সভা নিম্নোক্ত তারিখে অনুষ্ঠিত হবে:</p>'
    +'<table style="width:100%;border-collapse:collapse;margin:14px 0;font-size:13px;">'
    +'<tr><td style="padding:7px 12px;border:1px solid #cbd5e1;width:30%;background:#f8fafc;font-weight:bold;">সভার তারিখ</td><td style="padding:7px 12px;border:1px solid #cbd5e1;">'+meetdate+'</td></tr>'
    +'<tr><td style="padding:7px 12px;border:1px solid #cbd5e1;background:#f8fafc;font-weight:bold;">সময়</td><td style="padding:7px 12px;border:1px solid #cbd5e1;">'+time+'</td></tr>'
    +'<tr><td style="padding:7px 12px;border:1px solid #cbd5e1;background:#f8fafc;font-weight:bold;">স্থান</td><td style="padding:7px 12px;border:1px solid #cbd5e1;">'+venue+'</td></tr>'
    +'</table>'
    +'<p><strong>আলোচ্য বিষয়সমূহ:</strong></p>'
    +agendaHTML
    +'<p>সকল সদস্যকে নির্ধারিত সময়ে উপস্থিত থাকার জন্য বিশেষভাবে অনুরোধ করা হচ্ছে।</p>'
    + _docSig();
  return _docPrintWrap('সাধারণ সভার নোটিশ', body);
}

function _tSpecialNotice() {
  var meetdate = _docFmtDate(_g('df_meetdate'));
  var time     = _g('df_time');
  var venue    = _g('df_venue');
  var purpose  = _g('df_purpose');
  var date     = _docFmtDate(_g('df_date'));
  if (!time||!venue||!purpose) { toast('সময়, স্থান ও উদ্দেশ্য পূরণ করুন!'); throw new Error('missing'); }
  var lh = _docLetterhead();
  var body = lh
    +'<h2 style="text-decoration:underline;color:#dc2626;margin-bottom:16px;">বিশেষ / জরুরি সভার নোটিশ</h2>'
    +'<p style="text-align:right;">তারিখ: '+date+'</p>'
    +'<p>বন্ধুমহল সমিতি ২০১৩-এর সকল সদস্যকে জরুরিভিত্তিতে জানানো যাচ্ছে যে, একটি বিশেষ সভা আহ্বান করা হয়েছে:</p>'
    +'<table style="width:100%;border-collapse:collapse;margin:14px 0;font-size:13px;">'
    +'<tr><td style="padding:7px 12px;border:1px solid #cbd5e1;width:30%;background:#fef2f2;font-weight:bold;">সভার তারিখ</td><td style="padding:7px 12px;border:1px solid #cbd5e1;">'+meetdate+'</td></tr>'
    +'<tr><td style="padding:7px 12px;border:1px solid #cbd5e1;background:#fef2f2;font-weight:bold;">সময়</td><td style="padding:7px 12px;border:1px solid #cbd5e1;">'+time+'</td></tr>'
    +'<tr><td style="padding:7px 12px;border:1px solid #cbd5e1;background:#fef2f2;font-weight:bold;">স্থান</td><td style="padding:7px 12px;border:1px solid #cbd5e1;">'+venue+'</td></tr>'
    +'<tr><td style="padding:7px 12px;border:1px solid #cbd5e1;background:#fef2f2;font-weight:bold;">বিষয়</td><td style="padding:7px 12px;border:1px solid #cbd5e1;font-weight:bold;color:#dc2626;">'+purpose+'</td></tr>'
    +'</table>'
    +'<p><strong>গুরুত্বপূর্ণ নোট:</strong> বিষয়টির জরুরি প্রকৃতির কারণে সকল সদস্যকে অবশ্যই উপস্থিত থাকার জন্য আন্তরিকভাবে অনুরোধ করা হচ্ছে। অনুপস্থিত সদস্যদের উপস্থিত সদস্যদের সিদ্ধান্ত মেনে নিতে হবে।</p>'
    + _docSig();
  return _docPrintWrap('বিশেষ সভার নোটিশ', body);
}

function _tGeneralApproval() {
  var to      = _g('df_to');
  var subject = _g('df_subject');
  var body2   = (document.getElementById('df_body')||{}).value || '';
  var date    = _docFmtDate(_g('df_date'));
  if (!to||!subject) { toast('প্রাপক ও বিষয় পূরণ করুন!'); throw new Error('missing'); }
  var lh = _docLetterhead();
  var body = lh
    +'<p style="text-align:right;">স্মারক নং: বস/'+new Date().getFullYear()+'/____<br>তারিখ: '+date+'</p>'
    +'<p>বরাবর,<br><strong>'+to+'</strong></p>'
    +'<p><strong>বিষয়: '+subject+'</strong></p>'
    +'<p>জনাব,</p>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;'+body2.replace(/\n/g,'</p><p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;')+'</p>'
    +'<p>আপনার বিবেচনার জন্য অনুরোধ রইল।</p>'
    +'<p style="margin-top:30px;">বিনীত,</p>'
    + _docSig();
  return _docPrintWrap(subject, body);
}

function _tLoanApproval() {
  var mem          = _parseMem(_g('df_member'));
  if (!mem.name) { toast('সদস্য নির্বাচন করুন!'); throw new Error('no member'); }
  var loanamt      = _g('df_loanamt');
  var interest     = _g('df_interest') || 'প্রযোজ্য হার অনুযায়ী';
  var installments = _g('df_installments');
  var monthly      = _g('df_monthly');
  var loandate     = _docFmtDate(_g('df_loandate'));
  var date         = _docFmtDate(_g('df_date'));
  var lh = _docLetterhead();
  var body = lh
    +'<h2 style="text-decoration:underline;margin-bottom:16px;">ঋণ অনুমোদন পত্র</h2>'
    +'<p style="text-align:right;">তারিখ: '+date+'</p>'
    +'<p>জনাব/জনাবা,<br><strong>'+mem.name+'</strong><br>সদস্য নং: '+mem.id+'</p>'
    +'<p>প্রিয় সদস্য,</p>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;আপনার ঋণ আবেদনটি বন্ধুমহল সমিতি ২০১৩-এর পরিচালনা কমিটি কর্তৃক পর্যালোচনা করা হয়েছে এবং নিম্নোক্ত শর্তে অনুমোদন দেওয়া হয়েছে:</p>'
    +'<table style="width:100%;border-collapse:collapse;margin:14px 0;font-size:13px;">'
    +(loanamt ? '<tr><td style="padding:8px 12px;border:1px solid #cbd5e1;width:40%;background:#f0fdf4;font-weight:bold;">অনুমোদিত ঋণের পরিমাণ</td><td style="padding:8px 12px;border:1px solid #cbd5e1;"><strong>৳ '+Number(loanamt).toLocaleString('bn-BD')+'</strong></td></tr>' : '')
    +'<tr><td style="padding:8px 12px;border:1px solid #cbd5e1;background:#f0fdf4;font-weight:bold;">সুদের হার</td><td style="padding:8px 12px;border:1px solid #cbd5e1;">'+interest+'</td></tr>'
    +(installments ? '<tr><td style="padding:8px 12px;border:1px solid #cbd5e1;background:#f0fdf4;font-weight:bold;">কিস্তির সংখ্যা</td><td style="padding:8px 12px;border:1px solid #cbd5e1;">'+Number(installments).toLocaleString('bn-BD')+' মাস</td></tr>' : '')
    +(monthly ? '<tr><td style="padding:8px 12px;border:1px solid #cbd5e1;background:#f0fdf4;font-weight:bold;">মাসিক কিস্তি</td><td style="padding:8px 12px;border:1px solid #cbd5e1;">৳ '+Number(monthly).toLocaleString('bn-BD')+'</td></tr>' : '')
    +(loandate ? '<tr><td style="padding:8px 12px;border:1px solid #cbd5e1;background:#f0fdf4;font-weight:bold;">প্রদানের তারিখ</td><td style="padding:8px 12px;border:1px solid #cbd5e1;">'+loandate+'</td></tr>' : '')
    +'</table>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;প্রতি মাসে নির্ধারিত তারিখে কিস্তি পরিশোধ না করলে সমিতির নিয়ম অনুযায়ী জরিমানা প্রযোজ্য হবে। ঋণের শর্তাবলি মেনে নিয়ে স্বাক্ষর করলে এই অনুমোদন কার্যকর হবে।</p>'
    + _docSig('<div style="margin-top:40px;"><p><strong>ঋণগ্রহীতার স্বীকৃতি:</strong></p><p style="margin-top:40px;border-top:1px solid #000;display:inline-block;padding-top:5px;min-width:200px;">ঋণগ্রহীতার স্বাক্ষর ও তারিখ</p></div>');
  return _docPrintWrap('ঋণ অনুমোদন পত্র', body);
}

function _tProfitApproval() {
  var totalprofit = _g('df_totalprofit');
  var members     = _g('df_members');
  var meetdate    = _docFmtDate(_g('df_meetdate'));
  var disbdate    = _docFmtDate(_g('df_disbdate'));
  var date        = _docFmtDate(_g('df_date'));
  var lh = _docLetterhead();
  var body = lh
    +'<h2 style="text-decoration:underline;margin-bottom:16px;">লাভ বণ্টন অনুমোদন পত্র / রেজুলেশন</h2>'
    +'<p style="text-align:right;">তারিখ: '+date+'</p>'
    +'<p>সকল সদস্যের অবগতির জন্য জানানো যাচ্ছে যে,</p>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;<strong>'+meetdate+'</strong> তারিখে অনুষ্ঠিত সাধারণ সভায় সর্বসম্মতিক্রমে বন্ধুমহল সমিতি ২০১৩-এর অর্জিত লাভ সদস্যদের মধ্যে বণ্টনের সিদ্ধান্ত গ্রহণ করা হয়েছে।</p>'
    +'<table style="width:100%;border-collapse:collapse;margin:14px 0;font-size:13px;">'
    +(totalprofit ? '<tr><td style="padding:8px 12px;border:1px solid #cbd5e1;width:40%;background:#fffbeb;font-weight:bold;">মোট বণ্টিত লাভের পরিমাণ</td><td style="padding:8px 12px;border:1px solid #cbd5e1;"><strong>৳ '+Number(totalprofit).toLocaleString('bn-BD')+'</strong></td></tr>' : '')
    +(members ? '<tr><td style="padding:8px 12px;border:1px solid #cbd5e1;background:#fffbeb;font-weight:bold;">অংশগ্রহণকারী সদস্য সংখ্যা</td><td style="padding:8px 12px;border:1px solid #cbd5e1;">'+Number(members).toLocaleString('bn-BD')+' জন</td></tr>' : '')
    +'<tr><td style="padding:8px 12px;border:1px solid #cbd5e1;background:#fffbeb;font-weight:bold;">বণ্টনের ভিত্তি</td><td style="padding:8px 12px;border:1px solid #cbd5e1;">আনুপাতিক জমার ভিত্তিতে</td></tr>'
    +(disbdate ? '<tr><td style="padding:8px 12px;border:1px solid #cbd5e1;background:#fffbeb;font-weight:bold;">বণ্টনের তারিখ</td><td style="padding:8px 12px;border:1px solid #cbd5e1;">'+disbdate+'</td></tr>' : '')
    +'</table>'
    +'<p style="text-align:justify;">&nbsp;&nbsp;&nbsp;&nbsp;প্রতিটি সদস্যের লভ্যাংশ তাঁর মোট জমার অনুপাত অনুযায়ী নির্ধারিত হয়েছে। লাভের টাকা নগদ প্রদান বা পুনঃবিনিয়োগের মাধ্যমে বণ্টন করা হয়েছে।</p>'
    +'<p>এই সিদ্ধান্ত কমিটির সকল সদস্য কর্তৃক অনুমোদিত।</p>'
    + _docSig();
  return _docPrintWrap('লাভ বণ্টন অনুমোদন পত্র', body);
}

