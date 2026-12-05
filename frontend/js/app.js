const $=s=>document.querySelector(s);
/* ---------- Languages (hero text translated; speech codes) ---------- */
const L={en:["English","en-IN","Find the right scheme. Check your eligibility. Apply with confidence.","🔍 Find My Scheme","🎙️ Ask in My Language"],
hi:["हिन्दी","hi-IN","सही योजना खोजें। पात्रता जाँचें। भरोसे से आवेदन करें।","🔍 मेरी योजना खोजें","🎙️ अपनी भाषा में पूछें"],
mr:["मराठी","mr-IN","योग्य योजना शोधा. पात्रता तपासा. आत्मविश्वासाने अर्ज करा.","🔍 माझी योजना शोधा","🎙️ माझ्या भाषेत विचारा"],
ta:["தமிழ்","ta-IN","சரியான திட்டத்தைக் கண்டறியுங்கள். தகுதியைச் சரிபாருங்கள். நம்பிக்கையுடன் விண்ணப்பியுங்கள்.","🔍 எனது திட்டத்தைக் கண்டறி","🎙️ என் மொழியில் கேள்"],
te:["తెలుగు","te-IN","సరైన పథకాన్ని కనుగొనండి. అర్హతను తనిఖీ చేయండి. నమ్మకంగా దరఖాస్తు చేయండి.","🔍 నా పథకం కనుగొను","🎙️ నా భాషలో అడగండి"],
kn:["ಕನ್ನಡ","kn-IN","ಸರಿಯಾದ ಯೋಜನೆಯನ್ನು ಹುಡುಕಿ. ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ. ವಿಶ್ವಾಸದಿಂದ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.","🔍 ನನ್ನ ಯೋಜನೆ ಹುಡುಕಿ","🎙️ ನನ್ನ ಭಾಷೆಯಲ್ಲಿ ಕೇಳಿ"],
ml:["മലയാളം","ml-IN","ശരിയായ പദ്ധതി കണ്ടെത്തുക. യോഗ്യത പരിശോധിക്കുക. ആത്മവിശ്വാസത്തോടെ അപേക്ഷിക്കുക.","🔍 എന്റെ പദ്ധതി കണ്ടെത്തുക","🎙️ എന്റെ ഭാഷയിൽ ചോദിക്കുക"],
bn:["বাংলা","bn-IN","সঠিক প্রকল্প খুঁজুন। যোগ্যতা যাচাই করুন। আত্মবিশ্বাসে আবেদন করুন।","🔍 আমার প্রকল্প খুঁজুন","🎙️ আমার ভাষায় জিজ্ঞাসা করুন"],
gu:["ગુજરાતી","gu-IN","સાચી યોજના શોધો. પાત્રતા તપાસો. વિશ્વાસથી અરજી કરો.","🔍 મારી યોજના શોધો","🎙️ મારી ભાષામાં પૂછો"],
pa:["ਪੰਜਾਬੀ","pa-IN","ਸਹੀ ਯੋਜਨਾ ਲੱਭੋ। ਯੋਗਤਾ ਜਾਂਚੋ। ਭਰੋਸੇ ਨਾਲ ਅਰਜ਼ੀ ਦਿਓ।","🔍 ਮੇਰੀ ਯੋਜਨਾ ਲੱਭੋ","🎙️ ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਪੁੱਛੋ"],
or:["ଓଡ଼ିଆ","or-IN","ସଠିକ୍ ଯୋଜନା ଖୋଜନ୍ତୁ। ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ। ଭରସାରେ ଆବେଦନ କରନ୍ତୁ।","🔍 ମୋ ଯୋଜନା ଖୋଜ","🎙️ ମୋ ଭାଷାରେ ପଚାର"],
as:["অসমীয়া","as-IN","সঠিক আঁচনি বিচাৰক। যোগ্যতা পৰীক্ষা কৰক। আত্মবিশ্বাসেৰে আবেদন কৰক।","🔍 মোৰ আঁচনি বিচাৰক","🎙️ মোৰ ভাষাত সোধক"]};
let lang="en";
$("#lang").innerHTML=Object.entries(L).map(([k,v])=>`<option value="${k}">🌐 ${v[0]}</option>`).join("");
/* UI strings: Domains, Finder, Policy DB, Checklist, Assistant, Safety, About, 4 ways, Finder title, Checklist title, Assistant title, Official sources, Check eligibility, Home, Ask */
const UI={en:["Domains","Scheme Finder","Policy Database","Checklist","Assistant","Fraud Safety","About","Four ways we help","Scheme Finder & Eligibility Simulator","Your document checklist","Nithi Saathi — your assistant","Only trust official sources","Check my eligibility","Home","Ask"],
hi:["डोमेन","योजना खोजक","नीति डेटाबेस","चेकलिस्ट","सहायक","धोखाधड़ी से सुरक्षा","हमारे बारे में","हम चार तरह से मदद करते हैं","योजना खोजक और पात्रता सिम्युलेटर","आपकी दस्तावेज़ चेकलिस्ट","Nithi Saathi — आपका सहायक","केवल आधिकारिक स्रोतों पर भरोसा करें","मेरी पात्रता जाँचें","होम","पूछें"],
mr:["डोमेन्स","योजना शोधक","धोरण डेटाबेस","चेकलिस्ट","सहाय्यक","फसवणूक सुरक्षा","आमच्याबद्दल","आम्ही चार प्रकारे मदत करतो","योजना शोधक आणि पात्रता सिम्युलेटर","तुमची कागदपत्र चेकलिस्ट","Nithi Saathi — तुमचा सहाय्यक","फक्त अधिकृत स्रोतांवर विश्वास ठेवा","माझी पात्रता तपासा","मुख्यपृष्ठ","विचारा"],
ta:["துறைகள்","திட்டத் தேடல்","கொள்கைத் தரவுத்தளம்","சரிபார்ப்புப் பட்டியல்","உதவியாளர்","மோசடிப் பாதுகாப்பு","பற்றி","நாங்கள் நான்கு வழிகளில் உதவுகிறோம்","திட்டத் தேடல் & தகுதி சிமுலேட்டர்","உங்கள் ஆவணச் சரிபார்ப்புப் பட்டியல்","Nithi Saathi — உங்கள் உதவியாளர்","அதிகாரப்பூர்வ ஆதாரங்களை மட்டுமே நம்புங்கள்","என் தகுதியைச் சரிபார்","முகப்பு","கேளுங்கள்"],
te:["రంగాలు","పథక శోధన","విధాన డేటాబేస్","చెక్‌లిస్ట్","సహాయకుడు","మోసాల నుండి రక్షణ","గురించి","మేము నాలుగు విధాలుగా సహాయం చేస్తాం","పథక శోధన & అర్హత సిమ్యులేటర్","మీ పత్రాల చెక్‌లిస్ట్","Nithi Saathi — మీ సహాయకుడు","అధికారిక వనరులనే నమ్మండి","నా అర్హతను తనిఖీ చేయండి","హోమ్","అడగండి"],
kn:["ವಿಭಾಗಗಳು","ಯೋಜನೆ ಹುಡುಕಾಟ","ನೀತಿ ದತ್ತಾಂಶ","ಪರಿಶೀಲನಾ ಪಟ್ಟಿ","ಸಹಾಯಕ","ವಂಚನೆ ಸುರಕ್ಷತೆ","ಬಗ್ಗೆ","ನಾವು ನಾಲ್ಕು ರೀತಿಯಲ್ಲಿ ಸಹಾಯ ಮಾಡುತ್ತೇವೆ","ಯೋಜನೆ ಹುಡುಕಾಟ ಮತ್ತು ಅರ್ಹತಾ ಸಿಮ್ಯುಲೇಟರ್","ನಿಮ್ಮ ದಾಖಲೆ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ","Nithi Saathi — ನಿಮ್ಮ ಸಹಾಯಕ","ಅಧಿಕೃತ ಮೂಲಗಳನ್ನು ಮಾತ್ರ ನಂಬಿ","ನನ್ನ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ","ಮುಖಪುಟ","ಕೇಳಿ"],
ml:["മേഖലകൾ","പദ്ധതി തിരയൽ","നയ ഡാറ്റാബേസ്","ചെക്ക്‌ലിസ്റ്റ്","സഹായി","തട്ടിപ്പ് സുരക്ഷ","കുറിച്ച്","ഞങ്ങൾ നാല് വിധത്തിൽ സഹായിക്കുന്നു","പദ്ധതി തിരയലും യോഗ്യതാ സിമുലേറ്ററും","നിങ്ങളുടെ രേഖകളുടെ ചെക്ക്‌ലിസ്റ്റ്","Nithi Saathi — നിങ്ങളുടെ സഹായി","ഔദ്യോഗിക സ്രോതസ്സുകളെ മാത്രം വിശ്വസിക്കുക","എന്റെ യോഗ്യത പരിശോധിക്കുക","ഹോം","ചോദിക്കൂ"],
bn:["ক্ষেত্র","প্রকল্প খোঁজ","নীতি ডেটাবেস","চেকলিস্ট","সহায়ক","প্রতারণা সুরক্ষা","সম্পর্কে","আমরা চার ভাবে সাহায্য করি","প্রকল্প খোঁজ ও যোগ্যতা সিমুলেটর","আপনার নথির চেকলিস্ট","Nithi Saathi — আপনার সহায়ক","শুধু সরকারি উৎসে ভরসা করুন","আমার যোগ্যতা যাচাই করুন","হোম","জিজ্ঞাসা"],
gu:["ક્ષેત્રો","યોજના શોધ","નીતિ ડેટાબેઝ","ચેકલિસ્ટ","સહાયક","છેતરપિંડીથી સુરક્ષા","વિશે","અમે ચાર રીતે મદદ કરીએ છીએ","યોજના શોધ અને પાત્રતા સિમ્યુલેટર","તમારી દસ્તાવેજ ચેકલિસ્ટ","Nithi Saathi — તમારા સહાયક","ફક્ત સત્તાવાર સ્ત્રોતો પર ભરોસો રાખો","મારી પાત્રતા તપાસો","હોમ","પૂછો"],
pa:["ਖੇਤਰ","ਯੋਜਨਾ ਖੋਜ","ਨੀਤੀ ਡਾਟਾਬੇਸ","ਚੈੱਕਲਿਸਟ","ਸਹਾਇਕ","ਧੋਖਾਧੜੀ ਤੋਂ ਸੁਰੱਖਿਆ","ਬਾਰੇ","ਅਸੀਂ ਚਾਰ ਤਰੀਕਿਆਂ ਨਾਲ ਮਦਦ ਕਰਦੇ ਹਾਂ","ਯੋਜਨਾ ਖੋਜ ਅਤੇ ਯੋਗਤਾ ਸਿਮੂਲੇਟਰ","ਤੁਹਾਡੀ ਦਸਤਾਵੇਜ਼ ਚੈੱਕਲਿਸਟ","Nithi Saathi — ਤੁਹਾਡਾ ਸਹਾਇਕ","ਸਿਰਫ਼ ਸਰਕਾਰੀ ਸਰੋਤਾਂ ’ਤੇ ਭਰੋਸਾ ਕਰੋ","ਮੇਰੀ ਯੋਗਤਾ ਜਾਂਚੋ","ਹੋਮ","ਪੁੱਛੋ"],
or:["କ୍ଷେତ୍ର","ଯୋଜନା ସନ୍ଧାନ","ନୀତି ଡାଟାବେସ୍","ଚେକ୍‌ଲିଷ୍ଟ","ସହାୟକ","ଠକେଇ ସୁରକ୍ଷା","ବିଷୟରେ","ଆମେ ଚାରି ପ୍ରକାରେ ସାହାଯ୍ୟ କରୁ","ଯୋଜନା ସନ୍ଧାନ ଓ ଯୋଗ୍ୟତା ସିମୁଲେଟର","ଆପଣଙ୍କ ଦଲିଲ ଚେକ୍‌ଲିଷ୍ଟ","Nithi Saathi — ଆପଣଙ୍କ ସହାୟକ","କେବଳ ସରକାରୀ ସୂତ୍ରକୁ ବିଶ୍ୱାସ କରନ୍ତୁ","ମୋ ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ","ହୋମ","ପଚାର"],
as:["ক্ষেত্ৰ","আঁচনি সন্ধান","নীতি ডেটাবেছ","চেকলিষ্ট","সহায়ক","প্ৰতাৰণা সুৰক্ষা","বিষয়ে","আমি চাৰিটা ধৰণে সহায় কৰোঁ","আঁচনি সন্ধান আৰু যোগ্যতা চিমুলেটৰ","আপোনাৰ নথিৰ চেকলিষ্ট","Nithi Saathi — আপোনাৰ সহায়ক","কেৱল চৰকাৰী উৎসত বিশ্বাস কৰক","মোৰ যোগ্যতা পৰীক্ষা কৰক","ঘৰ","সোধক"]};
function setT(el,t){if(!el)return;const n=el.firstChild;if(n&&n.nodeType===3&&el.children.length)n.nodeValue=t+" ";else if(el.querySelector(":scope>span")&&el.tagName==="A"){el.lastChild.nodeValue=t}else el.textContent=t}
function applyUI(){const u=UI[lang]||UI.en,q=(a,i,pre)=>{const e=document.querySelector(a);if(e)setT(e,(pre||"")+u[i])};
const H={domains:[0,"🧭 "],finder:[1,"🔍 "],policies:[2,"📚 "],checklist:[3,"📋 "],assistant:[4,"🎙️ "],safety:[5,"🛡️ "],about:[6,"ℹ️ "]};
for(const k in H){q('.links a[href="#'+k+'"]',H[k][0]);q('#drawer a[href="#'+k+'"]',H[k][0],H[k][1])}
const B={top:13,finder:1,assistant:14,checklist:3,safety:5};
for(const k in B){const a=document.querySelector('.bn a[href="#'+k+'"]');if(a)a.lastChild.nodeValue=u[B[k]]}
q("#domains h2",7);q("#finder h2",8);q("#policies h2",2);q("#checklist h2",9);q("#assistant h2",10);q("#safety h2",11,"🛡️ ");q("#go",12,"✅ ")}
function setLang(k){lang=k;const v=L[k];document.documentElement.lang=k;$("#h-tag").textContent=v[2];$("#h-b1").textContent=v[3];$("#h-b2").textContent=v[4];localize()}
$("#lang").onchange=e=>setLang(e.target.value);
$("#menu").onclick=()=>{const o=$("#drawer").classList.toggle("open");$("#menu").setAttribute("aria-expanded",o);$("#menu").textContent=o?"✕":"☰"};
$("#drawer").onclick=()=>{$("#drawer").classList.remove("open");$("#menu").textContent="☰"};

/* ---------- Rules engine (sample data; verify officially) ---------- */
/* ---------- Course → stream → branch (Education) ---------- */
const ENG=["Computer Science (CSE)","Information Science / IT","AI & Machine Learning (AIML)","Data Science","Cyber Security","IoT & Embedded Systems","Robotics & Automation","Electronics & Communication (ECE)","Electrical & Electronics (EEE)","Mechanical","Mechatronics","Civil","Chemical","Aerospace","Automobile","Biotechnology","Industrial / Production","Mining / Petroleum","Agricultural Engineering","Environmental","Marine / Naval","Textile","Other (type your own)"],MED=["MBBS","BDS (Dental)","Nursing","Pharmacy","BAMS / AYUSH","Paramedical","Other (type your own)"],ITI=["Electrician","Fitter","Welder","Mechanic","Plumber","Computer (COPA)","Other (type your own)"],PUS=["PCMB","PCMC (Computer)","PCME (Electronics)","Other"],SCI=["Physics","Chemistry","Maths","Life Sciences","Computer Science","Other"];
const ST={"PU / Class 11 & 12":["Science","Commerce","Arts / Humanities","Vocational"],"Diploma / ITI":["Polytechnic Diploma","ITI Trades","Other"],"Undergraduate":["Engineering / Technology","Medical & Health","Science (B.Sc)","Commerce / Management","Arts / Humanities","Law","Education (B.Ed)","Agriculture","Other"],"Postgraduate":["Engineering (M.Tech)","Medical & Health","Science (M.Sc)","Commerce / MBA","Arts / Humanities","Law","Other"],"Research":["Science","Engineering","Humanities & Social Sciences","Other"],"Skill course":["IT & Digital","Healthcare","Electrician / Technical","Retail & Hospitality","Other"]};
const COM=["B.Com (General)","Accounting & Finance","Banking & Insurance","BBA / Management","MBA — Finance","MBA — Marketing","MBA — HR","MBA — Business Analytics","CA / CMA / CS","Other (type your own)"],ART=["English Literature","Kannada / Regional Language","Hindi","History","Political Science","Economics","Psychology","Sociology","Journalism & Mass Communication","Fine Arts / Design","Other (type your own)"],LAW=["LLB (General)","Corporate Law","Criminal Law","Intellectual Property Law","Other (type your own)"],AGR=["B.Sc Agriculture","Horticulture","Veterinary & Animal Science","Fisheries","Agri-Business","Other (type your own)"],BED=["Primary / Elementary","Secondary — Science","Secondary — Maths","Secondary — Languages","Secondary — Social Science","Other (type your own)"],PUC=["Accountancy, Business Studies, Economics, Statistics","Accountancy, Business Studies, Economics, Computer Science","Other (type your own)"],PUA=["History, Economics, Political Science, Sociology","Economics, Sociology, Psychology, Political Science","Other (type your own)"];
function brOf(c,s){if(/^Engineering|Polytechnic/.test(s))return ENG;if(s=="Medical & Health")return MED;if(s=="ITI Trades")return ITI;if(c=="PU / Class 11 & 12"){if(s=="Science")return PUS;if(s=="Commerce")return PUC;if(s=="Arts / Humanities")return PUA}if(/^Science \(/.test(s))return SCI;if(/^Commerce/.test(s))return COM;if(s=="Arts / Humanities")return ART;if(s=="Law")return LAW;if(s=="Agriculture")return AGR;if(/^Education/.test(s))return BED;return[]}
function fill(id,arr){const s=$("#f-"+id);s.innerHTML=arr.map(x=>`<option>${x}</option>`).join("");s.parentElement.style.display=arr.length?"":"none"}
function paths(p){const P=[["Look for a job","Stay unemployed 180+ days","Yuva Nidhi: ₹3,000/month for up to 2 years, until you get a job"],["Build a robotics / tech prototype","Build a prototype or startup","RGEP: ₹25,000/month for 12 months (up to ₹3 lakh), if cohort rules are met"],["Start a small business","Launch a women-led business","Udyogini: bank-linked loans with category / income-based subsidy"],["Join a company","Take a salaried job","unemployment allowance stops once you start earning"]];
return `<div class="why"><b>🔀 What if you choose a different path?</b><ul class="adv">${P.map(x=>`<li${x[0]==p.next?' style="font-weight:800"':""}><b>${x[1]}</b> → ${x[2]}${x[0]==p.next?" ⬅ your choice":""}</li>`).join("")}</ul></div>`}
/* recognise a typed branch */
const AL=[[/mechatron/,"Mechatronics"],[/robot/,"Robotics & Automation"],[/aiml|artificial|machine ?learn|\bai\b|\bml\b|deep ?learn/,"AI & Machine Learning (AIML)"],[/data ?sci|big ?data|analytic/,"Data Science"],[/cyber|infosec|security/,"Cyber Security"],[/iot|internet of things|embedded/,"IoT & Embedded Systems"],[/cse|computer|software/,"Computer Science (CSE)"],[/\bit\b|information/,"Information Science / IT"],[/eee|electrical/,"Electrical & Electronics (EEE)"],[/ece|electronic|communicat|vlsi/,"Electronics & Communication (ECE)"],[/mech|thermal/,"Mechanical"],[/civil|structur|construct/,"Civil"],[/chem/,"Chemical"],[/aero|aviation|space/,"Aerospace"],[/industr|production|manufactur/,"Industrial / Production"],[/auto/,"Automobile"],[/bio ?tech|biomed|genetic|bioinfo/,"Biotechnology"],[/mining|petrol|\boil\b/,"Mining / Petroleum"],[/agri/,"Agricultural Engineering"],[/environ/,"Environmental"],[/marine|naval|ship/,"Marine / Naval"],[/textile/,"Textile"]];
function recog(t){t=t.toLowerCase().trim();const m=t&&AL.find(a=>a[0].test(t));return m?m[1]:""}
function ownOn(){const b=$("#f-branch")||$("#f-spec"),s=$("#f-stream")||$("#f-deg");if(!b)return false;const hid=b.parentElement.style.display=="none";return hid?/^Other/.test(s.value):/^Other/.test(b.value)}
function mkOwn(el){const l=document.createElement("label");l.id="own";l.style.display="none";l.innerHTML='Type your own field / branch<input id="f-own" class="txt" type="text" maxlength="60" placeholder="e.g. AIML, Robotics" autocomplete="off"><span class="meta" id="own-note" aria-live="polite"></span>';el.parentElement.after(l);$("#f-own").oninput=ownNote}
function jobBr(){fill("spec",brOf("Undergraduate",$("#f-deg").value));ownShow()}
function jobInit(){mkOwn($("#f-spec"));$("#f-deg").onchange=jobBr;$("#f-spec").onchange=ownShow;jobBr()}
function ownShow(){const o=$("#own");if(o)o.style.display=ownOn()?"":"none"}
function ownNote(){const v=$("#f-own").value.trim(),r=recog(v);$("#own-note").textContent=!v?"":r?"✅ Recognised as: "+r:"📝 Noted “"+v+"”. We’ll match general schemes — please verify your branch rules."}
function eduBr(){fill("branch",brOf($("#f-course").value,$("#f-stream").value));ownShow()}
function eduDeps(){fill("stream",ST[$("#f-course").value]||[]);eduBr()}
function eduInit(){const l=document.createElement("label");l.id="own";l.style.display="none";l.innerHTML='Type your own field / branch<input id="f-own" class="txt" type="text" maxlength="60" placeholder="e.g. AIML, Robotics" autocomplete="off"><span class="meta" id="own-note" aria-live="polite"></span>';$("#f-branch").parentElement.after(l);$("#f-own").oninput=ownNote;$("#f-course").onchange=eduDeps;$("#f-stream").onchange=eduBr;$("#f-branch").onchange=ownShow;eduDeps()}
/* ---------- Simulator UI ---------- */
let dom="edu",docsNow=[],checked={};
$("#tabs").innerHTML=Object.entries(D).map(([k,v])=>`<button class="tab" role="tab" data-t="${k}">${v}</button>`).join("");
function setDom(k){dom=k;document.querySelectorAll(".tab").forEach(t=>t.setAttribute("aria-selected",t.dataset.t==k));
 $("#form").innerHTML=[...F.common,...F[k]].map(([id,lb,o])=>`<label>${lb}<select id="f-${id}">${o.map(x=>`<option>${x}</option>`).join("")}</select></label>`).join("");$("#res").innerHTML="";if(k=="edu")eduInit();if(k=="job")jobInit()}
document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>setDom(t.dataset.t));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>{setDom(b.dataset.go);location.hash="finder"}));
const LBL={ok:"✅ Eligible",maybe:"⚠️ Likely eligible – needs verification",no:"❌ Not eligible"};
$("#go").onclick=()=>{const p={};[...F.common,...F[dom]].forEach(([id])=>p[id]=$("#f-"+id).value);if((dom=="edu"||dom=="job")&&ownOn()){const v=$("#f-own").value.trim();if(v){const r=recog(v)||v;if(dom=="edu")p.branch=r;else p.spec=r}}
 const rs=S.filter(s=>s.d==dom).map(s=>({s,r:s.f(p)})).sort((a,b)=>"ok maybe no".indexOf(a.r[0])-"ok maybe no".indexOf(b.r[0]));
 docsNow=[...new Set(rs.filter(x=>x.r[0]!="no").flatMap(x=>x.s.docs))];checked={};
 const m=rs.filter(x=>x.r[0]!="no").length;
 $("#res").innerHTML=`<h3>${m} of ${rs.length} schemes match you</h3>`+(dom=="edu"?`<p class="meta">Based on: ${[p.course,p.stream,p.branch].filter(Boolean).join(" → ")}</p>`:"")+(dom=="job"?`<p class="meta">Based on: ${[p.deg,p.spec].filter(Boolean).join(" → ")}</p>`:"")+(dom=="job"&&p.state=="Karnataka"?paths(p):"")+(dom=="edu"&&p.state=="Karnataka"&&/^(Under|Post)/.test(p.course)?`<div class="fix">🎓 Graduating soon? Open the <b>Jobs</b> tab for Karnataka options like Yuva Nidhi, RGEP and Udyogini.</div>`:"")+rs.map(({s,r})=>`<article class="r s-${r[0]} rv"><span class="st">${LBL[r[0]]}</span><h4>${s.n}</h4><p>${r[1]}</p>${r[0]!="no"?`<p><b>Estimated benefit:</b> ${s.b}</p><div class="why"><b>💡 Why take it:</b><ul class="adv">${((A[s.n]||{}).w||[]).map(x=>`<li>${x}</li>`).join("")}</ul></div><p class="meta">Documents: ${s.docs.join(", ")}</p><div class="row"><button class="btn sec2" style="min-height:44px;font-size:15px" data-sch="${s.n}">Full details</button><a class="btn ind" style="min-height:44px;font-size:15px" href="${s.u}" target="_blank" rel="noopener">Official link ↗</a></div>`:`<div class="fix">🛠️ <b>What you can do instead:</b> ${(A[s.n]||{}).fix||"Check the other schemes listed for your domain."}</div>`}</article>`).join("")+
 `<div class="note">Nitidarpana provides guidance based on the information you enter. Final eligibility and benefits are decided by the concerned government department. Benefit figures are illustrative.</div><div class="row"><a class="btn pri" href="#checklist">📋 See my document checklist</a></div>`;
 renderCk();reveal();};
function renderCk(){$("#ck").innerHTML=docsNow.length?docsNow.map((d,i)=>`<li><label><input type="checkbox" data-i="${i}" ${checked[i]?"checked":""}> ${d}</label></li>`).join(""):"<li class='meta'>Run the eligibility check to generate your list.</li>";
 const c=Object.values(checked).filter(Boolean).length,t=docsNow.length;$("#pbar").style.width=t?c/t*100+"%":"0";$("#pmeta").textContent=t?`${c} of ${t} documents ready`:"No schemes checked yet.";
 $("#wa").href="https://wa.me/?text="+encodeURIComponent("My document checklist (Nitidarpana):\n"+docsNow.map(d=>"• "+d).join("\n")+"\nVerify on official sites only.")}
$("#ck").onchange=e=>{checked[e.target.dataset.i]=e.target.checked;renderCk()};
function speak(t){if(!("speechSynthesis"in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=L[lang][1];speechSynthesis.speak(u)}
$("#listen").onclick=()=>speak(docsNow.length?"Documents you need: "+docsNow.join(", "):"Please run the eligibility check first.");

/* ---------- Featured ---------- */
$("#feat").innerHTML=[0,3,7,11,14,13].map(i=>S[i]).map(s=>`<article class="card"><span class="badge">${D[s.d]}</span><h3 style="font-size:20px">${s.n}</h3><p style="margin:0;font-size:15.5px">${s.b}</p><p class="meta" style="margin:0"><b>Who:</b> ${s.e}</p><span class="badge off">✔ Official source</span><span class="meta">Sample data · confirm on official site</span><div class="row"><button class="btn pri" data-go="${s.d}">Check Eligibility</button><button class="btn sec2" data-sch="${s.n}">View Details</button></div></article>`).join("");
document.querySelectorAll("#feat [data-go]").forEach(b=>b.onclick=()=>{setDom(b.dataset.go);location.hash="finder"});

/* ---------- Assistant (rule-based demo) ---------- */
const add=(t,c)=>{const d=document.createElement("div");d.className="m "+c;d.textContent=t;$("#log").append(d);$("#log").scrollTop=1e9};
function ask(t){if(!t.trim())return;add(t,"me");const r=(KB.find(k=>k[0].test(t))||[0,"I can help with scholarships, jobs, farming and rural schemes. Tell me about yourself, for example: “I am a farmer with 2 acres.”"])[1];const a=r+" I can’t guarantee approval — final decisions rest with the department.";setTimeout(()=>{add(a,"bot");speak(a)},350)}
add("Namaste! 🙏 I’m Nithi Saathi. Ask me about scholarships, jobs, farming or rural schemes — by typing or speaking.","bot");
$("#send").onclick=()=>{ask($("#q").value);$("#q").value=""};$("#q").onkeydown=e=>{if(e.key=="Enter")$("#send").click()};
$("#mic").onclick=()=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){add("Voice input isn’t supported in this browser. Please type your question.","bot");return}
 const r=new R();r.lang=L[lang][1];r.onresult=e=>ask(e.results[0][0].transcript);r.start()};

/* ---------- Policy Database (Batch 1) ---------- */
(function(){const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const J=[...new Set(PDB.map(r=>r[0]))],Dm=[...new Set(PDB.map(r=>r[1]))];
$("#pj").innerHTML='<option value="">All jurisdictions</option>'+J.map(x=>`<option>${esc(x)}</option>`).join("");
$("#pd").innerHTML='<option value="">All domains</option>'+Dm.map(x=>`<option>${esc(x)}</option>`).join("");
function draw(){const j=$("#pj").value,d=$("#pd").value,q=$("#pq").value.trim().toLowerCase();
const r=PDB.filter(x=>(!j||x[0]==j)&&(!d||x[1]==d)&&(!q||x.join(" ").toLowerCase().includes(q)));
$("#pc").textContent=r.length+" of "+PDB.length+" schemes shown";
$("#pl").innerHTML=r.map(x=>`<article class="pdb-c"><div class="tg"><span>${esc(x[0])}</span><span>${esc(x[1])}</span></div><h3>${esc(x[2])}</h3><dl><dt>Benefit</dt><dd>${esc(x[3])}</dd><dt>Eligibility &amp; triggers</dt><dd>${esc(x[4])}</dd><dt>Budget / outlay</dt><dd>${esc(x[5])}</dd><dt>Official portal / dept.</dt><dd>${esc(x[6])}</dd></dl></article>`).join("")||"<p>No schemes match. Try clearing a filter.</p>"}
["#pj","#pd"].forEach(i=>$(i).onchange=draw);$("#pq").oninput=draw;draw()})();

/* ---------- Full-page translation: static dictionaries (hi, kn) + live translation for the rest ---------- */
const TRS={"hi":{"Education":"शिक्षा","Jobs":"नौकरी","Farming":"खेती","Rural":"ग्रामीण","State":"राज्य","Family income":"पारिवारिक आय","Gender":"लिंग","Category":"श्रेणी","Class / course":"कक्षा / कोर्स","Stream / Field":"स्ट्रीम / क्षेत्र","Branch / Specialisation":"शाखा / विशेषज्ञता","Academic %%":"शैक्षणिक %%","Age":"आयु","Degree / field":"डिग्री / क्षेत्र","Specialisation / branch":"विशेषज्ञता / शाखा","Status":"स्थिति","Time since graduation":"स्नातक के बाद का समय","Next step you’re considering":"अगला कदम जो आप सोच रहे हैं","Land size":"भूमि का आकार","Land type":"भूमि का प्रकार","Irrigation":"सिंचाई","Livestock":"पशुधन","Housing":"आवास","Occupation":"व्यवसाय","Below ₹2.5 lakh":"₹2.5 लाख से कम","₹2.5–8 lakh":"₹2.5–8 लाख","Above ₹8 lakh":"₹8 लाख से अधिक","General":"सामान्य","Female":"महिला","Male":"पुरुष","Other":"अन्य","School (up to 10th)":"स्कूल (10वीं तक)","PU / Class 11 & 12":"PU / कक्षा 11 व 12","Diploma / ITI":"डिप्लोमा / ITI","Undergraduate":"स्नातक","Postgraduate":"स्नातकोत्तर","Research":"शोध","Skill course":"कौशल कोर्स","Above 60%%":"60%% से अधिक","50–60%%":"50–60%%","Below 50%%":"50%% से कम","Above 45":"45 से अधिक","Below 10th":"10वीं से कम","10th pass":"10वीं पास","12th pass":"12वीं पास","Graduate":"स्नातक","Engineering / Technology":"इंजीनियरिंग / प्रौद्योगिकी","Medical & Health":"चिकित्सा और स्वास्थ्य","Science (B.Sc)":"विज्ञान (B.Sc)","Commerce / Management":"वाणिज्य / प्रबंधन","Arts / Humanities":"कला / मानविकी","Law":"कानून","Education (B.Ed)":"शिक्षा (B.Ed)","Agriculture":"कृषि","Unemployed":"बेरोज़गार","Working":"कार्यरत","Student":"छात्र","Still studying":"अभी पढ़ाई कर रहा/रही","Less than 6 months":"6 महीने से कम","6 months or more":"6 महीने या अधिक","Look for a job":"नौकरी खोजें","Build a robotics / tech prototype":"रोबोटिक्स / टेक प्रोटोटाइप बनाएँ","Start a small business":"छोटा व्यवसाय शुरू करें","Join a company":"किसी कंपनी से जुड़ें","No land":"कोई भूमि नहीं","Under 2 acres":"2 एकड़ से कम","2–5 acres":"2–5 एकड़","Above 5 acres":"5 एकड़ से अधिक","Own land":"अपनी भूमि","Landless / Tenant":"किरायेदार / पट्टे पर","Rain-fed":"वर्षा-आधारित","Irrigated":"सिंचित","Yes":"हाँ","No":"नहीं","Below 30":"30 से कम","Kaccha house":"कच्चा घर","Pucca house":"पक्का घर","No house":"घर नहीं","Daily-wage worker":"दैनिक मज़दूर","Farmer":"किसान","SHG member":"SHG सदस्य","Andhra Pradesh":"आंध्र प्रदेश","Assam":"असम","Bihar":"बिहार","Gujarat":"गुजरात","Karnataka":"कर्नाटक","Kerala":"केरल","Maharashtra":"महाराष्ट्र","Odisha":"ओडिशा","Punjab":"पंजाब","Tamil Nadu":"तमिलनाडु","Telangana":"तेलंगाना","Uttar Pradesh":"उत्तर प्रदेश","West Bengal":"पश्चिम बंगाल"},"kn":{"Education":"ಶಿಕ್ಷಣ","Jobs":"ಉದ್ಯೋಗ","Farming":"ಕೃಷಿ","Rural":"ಗ್ರಾಮೀಣ","State":"ರಾಜ್ಯ","Family income":"ಕುಟುಂಬದ ಆದಾಯ","Gender":"ಲಿಂಗ","Category":"ವರ್ಗ","Class / course":"ತರಗತಿ / ಕೋರ್ಸ್","Stream / Field":"ಸ್ಟ್ರೀಮ್ / ಕ್ಷೇತ್ರ","Branch / Specialisation":"ಶಾಖೆ / ವಿಶೇಷತೆ","Academic %%":"ಶೈಕ್ಷಣಿಕ %%","Age":"ವಯಸ್ಸು","Degree / field":"ಪದವಿ / ಕ್ಷೇತ್ರ","Specialisation / branch":"ವಿಶೇಷತೆ / ಶಾಖೆ","Status":"ಸ್ಥಿತಿ","Time since graduation":"ಪದವಿ ನಂತರದ ಅವಧಿ","Next step you’re considering":"ನೀವು ಯೋಚಿಸುತ್ತಿರುವ ಮುಂದಿನ ಹೆಜ್ಜೆ","Land size":"ಭೂಮಿಯ ಗಾತ್ರ","Land type":"ಭೂಮಿಯ ಪ್ರಕಾರ","Irrigation":"ನೀರಾವರಿ","Livestock":"ಜಾನುವಾರು","Housing":"ವಸತಿ","Occupation":"ವೃತ್ತಿ","Below ₹2.5 lakh":"₹2.5 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ","₹2.5–8 lakh":"₹2.5–8 ಲಕ್ಷ","Above ₹8 lakh":"₹8 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು","General":"ಸಾಮಾನ್ಯ","Female":"ಮಹಿಳೆ","Male":"ಪುರುಷ","Other":"ಇತರೆ","School (up to 10th)":"ಶಾಲೆ (10ನೇ ತರಗತಿವರೆಗೆ)","PU / Class 11 & 12":"ಪಿಯು / 11 ಮತ್ತು 12ನೇ ತರಗತಿ","Diploma / ITI":"ಡಿಪ್ಲೊಮಾ / ITI","Undergraduate":"ಪದವಿ","Postgraduate":"ಸ್ನಾತಕೋತ್ತರ","Research":"ಸಂಶೋಧನೆ","Skill course":"ಕೌಶಲ್ಯ ಕೋರ್ಸ್","Above 60%%":"60%%ಕ್ಕಿಂತ ಹೆಚ್ಚು","50–60%%":"50–60%%","Below 50%%":"50%%ಕ್ಕಿಂತ ಕಡಿಮೆ","Above 45":"45ಕ್ಕಿಂತ ಹೆಚ್ಚು","Below 10th":"10ನೇ ತರಗತಿಗಿಂತ ಕಡಿಮೆ","10th pass":"10ನೇ ತರಗತಿ ಪಾಸ್","12th pass":"12ನೇ ತರಗತಿ ಪಾಸ್","Graduate":"ಪದವೀಧರ","Engineering / Technology":"ಎಂಜಿನಿಯರಿಂಗ್ / ತಂತ್ರಜ್ಞಾನ","Medical & Health":"ವೈದ್ಯಕೀಯ ಮತ್ತು ಆರೋಗ್ಯ","Science (B.Sc)":"ವಿಜ್ಞಾನ (B.Sc)","Commerce / Management":"ವಾಣಿಜ್ಯ / ನಿರ್ವಹಣೆ","Arts / Humanities":"ಕಲೆ / ಮಾನವಿಕ","Law":"ಕಾನೂನು","Education (B.Ed)":"ಶಿಕ್ಷಣ (B.Ed)","Agriculture":"ಕೃಷಿ","Unemployed":"ನಿರುದ್ಯೋಗಿ","Working":"ಉದ್ಯೋಗದಲ್ಲಿ","Student":"ವಿದ್ಯಾರ್ಥಿ","Still studying":"ಇನ್ನೂ ಓದುತ್ತಿದ್ದೇನೆ","Less than 6 months":"6 ತಿಂಗಳಿಗಿಂತ ಕಡಿಮೆ","6 months or more":"6 ತಿಂಗಳು ಅಥವಾ ಹೆಚ್ಚು","Look for a job":"ಉದ್ಯೋಗ ಹುಡುಕಿ","Build a robotics / tech prototype":"ರೋಬೋಟಿಕ್ಸ್ / ಟೆಕ್ ಮಾದರಿ ನಿರ್ಮಿಸಿ","Start a small business":"ಸಣ್ಣ ವ್ಯಾಪಾರ ಆರಂಭಿಸಿ","Join a company":"ಕಂಪನಿಗೆ ಸೇರಿ","No land":"ಭೂಮಿ ಇಲ್ಲ","Under 2 acres":"2 ಎಕರೆಗಿಂತ ಕಡಿಮೆ","2–5 acres":"2–5 ಎಕರೆ","Above 5 acres":"5 ಎಕರೆಗಿಂತ ಹೆಚ್ಚು","Own land":"ಸ್ವಂತ ಭೂಮಿ","Landless / Tenant":"ಗೇಣಿ / ಗುತ್ತಿಗೆ","Rain-fed":"ಮಳೆಯಾಶ್ರಿತ","Irrigated":"ನೀರಾವರಿ ಇರುವ","Yes":"ಹೌದು","No":"ಇಲ್ಲ","Below 30":"30ಕ್ಕಿಂತ ಕಡಿಮೆ","Kaccha house":"ಕಚ್ಚಾ ಮನೆ","Pucca house":"ಪಕ್ಕಾ ಮನೆ","No house":"ಮನೆ ಇಲ್ಲ","Daily-wage worker":"ದಿನಗೂಲಿ ಕಾರ್ಮಿಕ","Farmer":"ರೈತ","SHG member":"ಸ್ವಸಹಾಯ ಸಂಘದ ಸದಸ್ಯ","Andhra Pradesh":"ಆಂಧ್ರ ಪ್ರದೇಶ","Assam":"ಅಸ್ಸಾಂ","Bihar":"ಬಿಹಾರ","Gujarat":"ಗುಜರಾತ್","Karnataka":"ಕರ್ನಾಟಕ","Kerala":"ಕೇರಳ","Maharashtra":"ಮಹಾರಾಷ್ಟ್ರ","Odisha":"ಒಡಿಶಾ","Punjab":"ಪಂಜಾಬ್","Tamil Nadu":"ತಮಿಳುನಾಡು","Telangana":"ತೆಲಂಗಾಣ","Uttar Pradesh":"ಉತ್ತರ ಪ್ರದೇಶ","West Bengal":"ಪಶ್ಚಿಮ ಬಂಗಾಳ"}};
const LN={hi:"Hindi",mr:"Marathi",ta:"Tamil",te:"Telugu",kn:"Kannada",ml:"Malayalam",bn:"Bengali",gu:"Gujarati",pa:"Punjabi",or:"Odia",as:"Assamese"};
const DC={},O=new Map();let SMP,busy=false,again=false;
function dictFor(k){if(!DC[k]){DC[k]=Object.assign({},TRS[k]||{});if(UI[k])UI.en.forEach((e,i)=>DC[k][e]=UI[k][i])}return DC[k]}
/* Local fallback translator (used when not running inside claude.ai, e.g. VS Code / Live Server): free Google endpoint, results cached in localStorage */
function localSample(){const GT="https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=en&tl=";
const keep=/₹\s?[\d,.]+(?:\s?(?:lakh|crore))?|https?:\/\/\S+|\b[A-Z]{2,}(?:[-\/][A-Z0-9]+)*\b/g;
const one=async(t,tl)=>{const m=[];const x=t.replace(keep,s=>{m.push(s);return"ZZ"+(m.length-1)+"ZZ"});
const r=await fetch(GT+tl+"&q="+encodeURIComponent(x));if(!r.ok)throw{code:"offline"};
const j=await r.json();let o=j[0].map(p=>p[0]).join("");
for(let i=0;i<m.length;i++){const re=new RegExp("ZZ\\s*"+i+"\\s*ZZ","i");if(!re.test(o))return t;o=o.replace(re,m[i])}
return o.trim()||t};
return async p=>{const nl=p.indexOf("\n"),arr=JSON.parse(p.slice(nl+1)),k=Object.keys(LN).find(c=>p.slice(0,nl).includes(LN[c]));if(!k)throw{code:"offline"};
let C={};try{C=JSON.parse(localStorage.getItem("nd_"+k)||"{}")}catch(e){}
const out=new Array(arr.length);let i=0;
const w=async()=>{while(i<arr.length){const j=i++,s=arr[j];if(C[s]){out[j]=C[s];continue}try{out[j]=await one(s,k);C[s]=out[j]}catch(e){throw{code:"offline"}}}};
try{await Promise.all([w(),w(),w(),w(),w(),w()])}finally{try{localStorage.setItem("nd_"+k,JSON.stringify(C))}catch(e){}}
return{text:JSON.stringify(out)}}}
async function getSample(){if(SMP!==undefined)return SMP;try{SMP=(window.claude&&await claude.use("sample"))||null}catch(e){SMP=null}if(!SMP)SMP=localSample();return SMP}
const SK="script,style,textarea,noscript,[data-notr]";
function sp(s){const m=s.match(/^([\s\p{Extended_Pictographic}\uFE0F\u200d→]*)([\s\S]*?)([\s→]*)$/u);return [m[1],m[2],m[3]]}
function note(t){let e=$("#trs");if(!e){e=document.createElement("div");e.id="trs";e.setAttribute("role","status");e.style.cssText="position:fixed;bottom:92px;left:50%;transform:translateX(-50%);background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:999px;padding:8px 16px;font:600 14px inherit;box-shadow:var(--sh);z-index:70;display:none;max-width:90vw;text-align:center";document.body.appendChild(e)}e.textContent=t;e.style.display=t?"block":"none"}
function textNodes(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(n){const p=n.parentElement;if(!p||p.closest(SK))return 3;const s=p.closest("main>section");if(s&&!s.classList.contains("on"))return 3;return /\p{L}/u.test(O.has(n)?O.get(n):n.nodeValue)?1:3}});const a=[];while(w.nextNode())a.push(w.currentNode);return a}
async function localize(){if(busy){again=true;return}busy=true;
try{for(const n of [...O.keys()])if(!n.isConnected)O.delete(n);
document.querySelectorAll("option:not([value])").forEach(o=>o.setAttribute("value",o.textContent));
if(lang=="en"){for(const [n,o] of O)n.nodeValue=o;note("");return}
const my=lang,d=dictFor(my),ns=textNodes();ns.forEach(n=>{if(!O.has(n))O.set(n,n.nodeValue)});
const put=()=>ns.forEach(n=>{if(!n.isConnected)return;const o=O.get(n),[l,c,t]=sp(o),x=d[c];n.nodeValue=x!=null?l+x+t:o});
put();const miss=[...new Set(ns.map(n=>sp(O.get(n))[1]).filter(c=>c&&!(c in d)&&/\p{L}/u.test(c)))];
if(!miss.length){note("");return}
const S=await getSample();if(!S){note("Live translation isn’t available here — showing English for the rest");setTimeout(()=>note(""),4000);return}
note("Translating…");
for(let i=0;i<miss.length;i+=40){if(lang!=my)return;const ch=miss.slice(i,i+40);
try{const r=await S("Translate these UI strings from English to "+LN[my]+" for an Indian government-scheme app. Keep numbers, ₹ amounts, scheme names, acronyms (PM-KISAN, PMAY, NSP, ITI, SHG, etc.) and URLs unchanged. Return ONLY a JSON array of strings, same length and order, no commentary.\n"+JSON.stringify(ch));
const a=JSON.parse(r.text.slice(r.text.indexOf("["),r.text.lastIndexOf("]")+1));if(a.length==ch.length)ch.forEach((c,j)=>d[c]=String(a[j]));put()}
catch(e){if(e&&(e.code=="not_granted"||e.code=="rate_limited"||e.code=="offline")){note("Live translation unavailable ("+e.code.replace("_"," ")+")");setTimeout(()=>note(""),4000);return}}}
note("")}
finally{busy=false;if(again){again=false;setTimeout(localize,50)}}}
let lt;new MutationObserver(()=>{if(lang=="en")return;clearTimeout(lt);lt=setTimeout(localize,150)}).observe(document.querySelector("main"),{childList:true,subtree:true});
addEventListener("hashchange",()=>setTimeout(localize,80));
/* ---------- Page router: each nav item is its own page with a slide transition ---------- */
const V=["home","finder","policies","checklist","assistant","safety","about"],M={top:"home",domains:"home",finder:"finder",policies:"policies",checklist:"checklist",assistant:"assistant",safety:"safety",about:"about"};
let cur=null;
function route(){const h=location.hash.slice(1),v=M[h]||"home",main=$("main");
 if(v!==cur){main.classList.toggle("bck",cur!==null&&V.indexOf(v)<V.indexOf(cur));
  document.querySelectorAll("main>section").forEach(s=>s.classList.toggle("on",s.dataset.v==v));
  cur=v;window.scrollTo({top:0,behavior:"instant"});main.setAttribute("tabindex","-1");main.focus({preventScroll:true})}
 if(h=="domains")$("#domains").scrollIntoView();
 document.querySelectorAll(".links a,.bn a").forEach(a=>{const t=a.getAttribute("href").slice(1);if(t!="domains"&&M[t]==v)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")})}
addEventListener("hashchange",route);
/* swipe left/right to change page */
function dots(){$("#dots").innerHTML=V.map(x=>`<i${x==cur?' class="on"':""}></i>`).join("")}
addEventListener("hashchange",dots);
let sx=0,sy=0,sk=false;
addEventListener("touchstart",e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;sk=e.touches.length>1||!!e.target.closest("input,select,textarea,#log,#drawer")},{passive:true});
addEventListener("touchend",e=>{if(sk)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.8){const i=V.indexOf(cur)+(dx<0?1:-1);if(i>=0&&i<V.length)location.hash=V[i]=="home"?"top":V[i]}},{passive:true});
/* ---------- Motion: reveal, pop-forward modal, tilt, progress ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
function reveal(){document.querySelectorAll(".rv:not(.in)").forEach((e,i)=>{e.style.setProperty("--d",(i%4)*.09+"s");io.observe(e)})}
let opener=null;
function openM(n){const s=S.find(x=>x.n==n);if(!s)return;const a=A[n]||{w:[]};opener=document.activeElement;
 $("#mbox").innerHTML=`<span class="badge">${D[s.d]}</span><h3 id="mt" style="font-size:26px;margin:10px 0">${s.n}</h3><p><b>Estimated benefit:</b> ${s.b}</p><p><b>Who can apply:</b> ${s.e}</p><div class="why"><b>💡 Why take it:</b><ul class="adv">${(a.w||[]).map(x=>`<li>${x}</li>`).join("")}</ul></div><p><b>📄 Documents:</b> ${s.docs.join(", ")}</p><div class="note">Sample information — confirm with the concerned department before applying.</div><div class="row" style="margin-top:16px"><a class="btn pri" href="${s.u}" target="_blank" rel="noopener">Official site ↗</a><button class="btn sec2" id="mx">← Back</button></div>`;
 $("#modal").classList.add("on");document.body.style.overflow="hidden";$("#mx").onclick=closeM;$("#mbox").focus()}
function closeM(){$("#modal").classList.remove("on");document.body.style.overflow="";if(opener)opener.focus()}
$("#modal").addEventListener("click",e=>{if(e.target.id=="modal")closeM()});
addEventListener("keydown",e=>{if(e.key=="Escape")closeM()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-sch]");if(b)openM(b.dataset.sch)});
document.querySelectorAll(".dom").forEach(c=>{c.addEventListener("pointermove",e=>{if(e.pointerType!="mouse")return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`});c.addEventListener("pointerleave",()=>c.style.transform="")});
addEventListener("scroll",()=>{const h=document.documentElement;$("#prog").style.width=h.scrollTop/((h.scrollHeight-h.clientHeight)||1)*100+"%"},{passive:true});
document.querySelectorAll(".dom,.step,.card").forEach(e=>e.classList.add("rv"));reveal();
setDom("edu");renderCk();route();dots();
