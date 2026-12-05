/* ===== Nitidarpana v2 modules: languages · guardrails · what-if · personas · assistant · checklist · desk mode ===== */
(function(){
const $=s=>document.querySelector(s),Q=s=>[...document.querySelectorAll(s)];
/* --- M1: 17 languages (all currency-note languages) + localized status labels --- */
Object.assign(L,{ur:["اردو","ur-IN","صحیح اسکیم تلاش کریں۔ اہلیت جانچیں۔ اعتماد سے درخواست دیں۔","🔍 میری اسکیم تلاش کریں","🎙️ اپنی زبان میں پوچھیں"],ne:["नेपाली","ne-IN","सही योजना खोज्नुहोस्। योग्यता जाँच्नुहोस्। विश्वासका साथ आवेदन दिनुहोस्।","🔍 मेरो योजना खोज्नुहोस्","🎙️ आफ्नै भाषामा सोध्नुहोस्"],sa:["संस्कृतम्","sa-IN","समुचितां योजनां अन्विष्यत। पात्रतां परीक्षत।","🔍 मम योजनां अन्विष्यतु","🎙️ स्वभाषायां पृच्छतु"],ks:["کٲشُر","ks-IN","صحیح سکیم لٔٹھ۔ اہلیت چھان کر۔","🔍 میٲنۍ سکیم لٔٹھ","🎙️ پننہ زبانہ پرٛژھ"],kok:["कोंकणी","kok-IN","योग्य योजना सोदात. पात्रताय तपासात.","🔍 म्हजी योजना सोदात","🎙️ आपल्या भाशेन विचारात"]});
Object.assign(LN,{ur:"Urdu",ne:"Nepali",sa:"Sanskrit",ks:"Kashmiri",kok:"Konkani"});
const ls=$("#lang");Object.keys(L).forEach(k=>{if(![...ls.options].some(o=>o.value==k)){const o=document.createElement("option");o.value=k;o.textContent=L[k][0];ls.append(o)}});
const LB0={...LBL},LB={hi:{ok:"✅ पात्र",maybe:"⚠️ संभवतः पात्र – सत्यापन करें",no:"❌ पात्र नहीं"},kn:{ok:"✅ ಅರ್ಹ",maybe:"⚠️ ಬಹುಶಃ ಅರ್ಹ – ಪರಿಶೀಲಿಸಿ",no:"❌ ಅರ್ಹರಲ್ಲ"}};
const _sl=setLang;setLang=function(k){_sl(k);Object.assign(LBL,LB0,LB[k]||{});if($("#res").children.length)$("#go").click()};

/* --- M2: rule guardrails (Agriculture) --- */
let wasLocked=false;
function guard(){const l=$("#f-land"),o=$("#f-own");if(!l||!o)return;const nl=l.value=="No land";
 if(nl)o.value=LT;else if(wasLocked)o.value="Own land";
 o.disabled=nl;wasLocked=nl;let m=$("#lockmsg");if(!m){m=document.createElement("p");m.id="lockmsg";m.className="meta";o.parentNode.append(m)}
 m.textContent=nl?"🔒 Locked to “Landless / Tenant” because land size is “No land”. Land-backed schemes (PM-KISAN, KCC) will show as not eligible.":""}
$("#form").addEventListener("change",e=>{if(e.target.id=="f-land")guard();if(e.target.closest("#form"))renderWI()});

/* --- M3: What-If trajectory --- */
const getP=()=>{const p={};[...F.common,...F[dom]].forEach(([id])=>{const e=$("#f-"+id);if(e)p[id]=e.value});return p};
let act=new Set();const R={ok:2,maybe:1,no:0},IC={ok:"✅",maybe:"⚠️",no:"❌"};
function renderWI(){let b=$("#wi");if(!b){b=document.createElement("div");b.id="wi";b.className="wi";$("#res").before(b)}
 const p=getP(),q={...p};const ws=W.filter(w=>w.d.split(" ").includes(dom));ws.filter(w=>act.has(w.k)).forEach(w=>w.f(q));
 const rows=S.filter(s=>s.d==dom).map(s=>({s,a:s.f(p),c:s.f(q)})),up=rows.filter(x=>R[x.c[0]]>R[x.a[0]]),dn=rows.filter(x=>R[x.c[0]]<R[x.a[0]]);
 b.innerHTML=`<h3>🔮 What-If: your future trajectory</h3><div class="wp">${ws.map(w=>`<button class="wb" aria-pressed="${act.has(w.k)}" data-w="${w.k}">${w.l}</button>`).join("")}</div>`+
 (act.size?`<div class="wd"><span class="dl up">+${up.length} Scheme${up.length==1?"":"s"} Unlocked</span><span class="dl dn">−${dn.length} Benefit Cliff${dn.length==1?"":"s"} Triggered</span><span class="meta">Before: ${rows.filter(x=>x.a[0]!="no").length} → After: ${rows.filter(x=>x.c[0]!="no").length} schemes match</span></div><ul class="wl">${[...up,...dn].map(x=>`<li><b>${x.s.n}</b>: ${IC[x.a[0]]} → ${IC[x.c[0]]} <span class="meta">— Why: ${x.c[1]}</span></li>`).join("")||"<li class='meta'>No scheme changes for this scenario.</li>"}</ul>`:`<p class="meta">Tap a scenario to compare Before vs After.</p>`)}
document.addEventListener("click",e=>{const w=e.target.closest("[data-w]");if(!w)return;const k=w.dataset.w;if(act.has(k))act.delete(k);else{act.add(k);(W.find(x=>x.k==k).x||"").split(" ").forEach(y=>act.delete(y))}renderWI()});

/* --- M4: persona presets --- */
const P={hlt:{dom:"hlt",v:{state:/^Karnataka/,inc:/^Below/,gender:/^Female/,age:/^Adult/,preg:/^(Y|Yes)/,ration:/^BPL/,ins:/^No/},w:["70"]},robo:{dom:"job",v:{state:/^Karnataka/,inc:/^Below/,gender:/^Female/,age:/^18/,edq:/^Graduate/,deg:/^Engineering/,spec:/robot/i,emp:/^Unemployed/,since:/^Less/,next:/prototype/},w:["su","inc"]},
farm:{dom:"agr",v:{state:/^Karnataka/,inc:/^Below/,gender:/^Male/,land:/^Under 2/,own:/^Own/,irr:/^Rain/,live:/^(Y|Yes)/},w:["nol"]},
rural:{dom:"rur",v:{state:/^Karnataka/,inc:/^Below/,gender:/^Female/,age:/^30/,house:/^Kaccha/,occ:/^Daily/},w:["pk"]}};
function sv(id,re){const e=$("#f-"+id);if(!e)return;const o=[...e.options].find(x=>re.test(x.value));if(o){e.value=o.value;e.dispatchEvent(new Event("change",{bubbles:true}))}}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function loadPreset(k){const c=P[k];setDom(c.dom);await wait(80);Object.entries(c.v).forEach(([i,re])=>sv(i,re));await wait(60);guard();act=new Set(c.w);$("#go").click();renderWI();return c}
const pb=document.createElement("div");pb.className="pers";pb.innerHTML='<b>⚡ One-click demo personas:</b><button class="btn sec2" data-p="robo">👩‍🎓 Robotics Graduate</button><button class="btn sec2" data-p="farm">🌾 Small Farmer</button><button class="btn sec2" data-p="rural">🏘️ Rural Household</button><button class="btn sec2" data-p="hlt">🩺 Expecting Mother</button>';
$("#form").before(pb);pb.onclick=async e=>{const b=e.target.closest("[data-p]");if(b){await loadPreset(b.dataset.p);$("#wi").scrollIntoView({behavior:"smooth",block:"nearest"})}};

/* --- M5: checklist aggregation (links, print, copy) + privacy banner + Assisted Mode --- */
const xk=document.createElement("div");xk.id="ckx";xk.className="card";$("#ck").after(xk);
function renderLinks(){const m=S.filter(s=>s.d==dom).map(s=>({s,r:s.f(getP())})).filter(x=>x.r[0]!="no"),L2=[...new Map(m.filter(x=>/\.(gov|nic)\.in/.test(x.s.u)).map(x=>[x.s.u,x.s.n])).entries()];
 xk.innerHTML=`<h3>🔗 Official portals (.gov.in)</h3><ul>${L2.map(([u,n])=>`<li><a href="${u}" target="_blank" rel="noopener">${n} → ${u.replace(/^https?:\/\//,"")}</a></li>`).join("")||"<li class='meta'>Run the eligibility check first.</li>"}</ul><div class="row nd-no"><button class="btn pri" id="ckp">🖨️ Print list</button><button class="btn sec2" id="ckc">📄 Copy list</button></div>`;
 $("#ckp").onclick=()=>window.print();$("#ckc").onclick=async()=>{const t="Documents:\n"+docsNow.map(d=>"• "+d).join("\n")+"\nPortals:\n"+L2.map(([u,n])=>n+" – "+u).join("\n");try{await navigator.clipboard.writeText(t);$("#ckc").textContent="✔ Copied"}catch(e){prompt("Copy:",t)}}}
$("#go").addEventListener("click",()=>{renderLinks();renderWI()});
const pv=document.createElement("div");pv.className="privacy";pv.innerHTML='<span>🔒 <b>Zero-Aadhaar · Zero-OTP · Offline-first.</b> Nothing you enter leaves this device. Report fraud: <b>1930</b> · <a href="#safety">Fraud Safety</a></span><button class="btn sec2" id="desk" aria-pressed="false">🏛️ Public Service Desk View</button>';
$("#finder .wrap").prepend(pv);
const dk=document.createElement("div");dk.id="deskbar";dk.innerHTML='<b>🏛️ Assisted Mode — Grama One / Citizen Facilitation Centre.</b> Operator guides the citizen; large type, no data stored. <button class="btn pri" id="nextc">➡️ Next citizen (clear session)</button>';pv.after(dk);
$("#desk").onclick=()=>{const on=document.body.classList.toggle("assist");$("#desk").setAttribute("aria-pressed",on)};
$("#nextc").onclick=()=>{act=new Set();docsNow=[];checked={};setDom(dom);$("#log").innerHTML="";add("Namaste! 🙏 I’m Nithi Saathi. Ready for the next citizen.","bot");renderCk();renderLinks();renderWI()};
const _sd=setDom;setDom=function(k){_sd(k);act=new Set();guard();renderWI()};

/* --- M6: Nithi Saathi — profile-aware, multilingual --- */
const T={en:{s:"Matching schemes",d:"Documents to keep ready",w:"Watch-outs (benefit cliffs)",c:"📋 Open my document checklist",cl:"Income above ₹2.5L / ₹8L, a salaried job, or land not in your name can reduce or end benefits.",nf:"Tell me your state, education, land or household details, or tap a persona above, and I’ll match schemes.",ft:"Final approval rests with the department."},
hi:{s:"उपयुक्त योजनाएँ",d:"तैयार रखने वाले दस्तावेज़",w:"सावधानियाँ (लाभ बंद होने के बिंदु)",c:"📋 मेरी दस्तावेज़ सूची खोलें",cl:"₹2.5 लाख / ₹8 लाख से अधिक आय, वेतन वाली नौकरी या ज़मीन आपके नाम न होने पर लाभ घट या बंद हो सकता है।",nf:"अपना राज्य, शिक्षा, ज़मीन या परिवार की जानकारी बताएँ, मैं योजनाएँ मिलाऊँगा।",ft:"अंतिम निर्णय विभाग का है।"},
kn:{s:"ಹೊಂದುವ ಯೋಜನೆಗಳು",d:"ಸಿದ್ಧವಿಡಬೇಕಾದ ದಾಖಲೆಗಳು",w:"ಎಚ್ಚರಿಕೆ (ಸೌಲಭ್ಯ ನಿಲ್ಲುವ ಮಿತಿಗಳು)",c:"📋 ನನ್ನ ದಾಖಲೆ ಪಟ್ಟಿ ತೆರೆಯಿರಿ",cl:"₹2.5 ಲಕ್ಷ / ₹8 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು ಆದಾಯ, ಸಂಬಳದ ಕೆಲಸ ಅಥವಾ ಭೂಮಿ ನಿಮ್ಮ ಹೆಸರಲ್ಲಿ ಇಲ್ಲದಿದ್ದರೆ ಸೌಲಭ್ಯ ಕಡಿಮೆಯಾಗಬಹುದು.",nf:"ನಿಮ್ಮ ರಾಜ್ಯ, ವಿದ್ಯೆ, ಭೂಮಿ ಅಥವಾ ಕುಟುಂಬದ ವಿವರ ತಿಳಿಸಿ.",ft:"ಅಂತಿಮ ನಿರ್ಧಾರ ಇಲಾಖೆಯದು."}};
const I=[["hlt",/health|hospital|pregnan|doctor|medic|insurance|ayushman|स्वास्थ्य|अस्पताल|ಆರೋಗ್ಯ|ಆಸ್ಪತ್ರೆ/i],["robo",/graduat|robot|engineer|startup|prototype|स्नातक|ರೋಬೋ|ಪದವಿ/i],["farm",/farm|kisan|crop|land|किसान|ಭೂಮಿ|ರೈತ/i],["rural",/hous|awas|pension|rural|घर|ಮನೆ/i]];
const sc=n=>/^(0|1)/.test(n);
async function askN(t){if(!t.trim())return;add(t,"me");
 if(/otp|pin|password|fraud|agent|scam|पैसे|ಮೋಸ/i.test(t)){const a="Please be careful: never share OTP, UPI PIN or passwords, and never pay agents for a government benefit. Report fraud on 1930 or cybercrime.gov.in.";setTimeout(()=>{add(a,"bot");speak(a)},300);return}
 const hit=I.find(x=>x[1].test(t)),rise=/income|rise|rises|increase|salary|आय|ಆದಾಯ/i.test(t);
 if(hit&&!rise)await loadPreset(hit[0]);else{$("#go").click();if(rise){act=new Set(["inc"]);renderWI()}}
 const g=lang in T?lang:"en",x=T[g],p=getP(),rs=S.filter(s=>s.d==dom).map(s=>({s,r:s.f(p)})),ok2=rs.filter(y=>y.r[0]!="no");
 if(!ok2.length&&!hit){add(x.nf,"bot");return}
 const cl=rise?(()=>{const q={...p};W[0].f(q);const ch=S.filter(s=>s.d==dom).filter(s=>R[s.f(q)[0]]<R[s.f(p)[0]]).map(s=>s.n);return ch.length?"If income rises: you could lose "+ch.join(", ")+". ":"If income rises: no scheme here changes status, but limits differ by scheme. "})():"";
 let a=`${x.s}: `+ok2.slice(0,4).map(y=>`${y.s.n} (${y.s.b.replace(/^Illustrative: /,"").split(/[.;]/)[0]})`).join("; ")+`.\n${x.d}: ${docsNow.slice(0,7).join(", ")}.\n${x.w}: ${cl}${x.cl} ${x.ft}`;
 if(!(lang in T)&&lang!="en"){try{const sm=await getSample();if(sm)a=(await sm("Translate into "+LN[lang]+", keep scheme names and ₹ amounts, output only the translation:\n"+a)).text}catch(e){}}
 add(a,"bot");const b=document.createElement("button");b.className="btn pri";b.textContent=x.c;b.onclick=()=>{location.hash="checklist"};$("#log").append(b);$("#log").scrollTop=1e9;speak(a)}
ask=askN;
renderWI();
})();
