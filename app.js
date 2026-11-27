const medicines = [
{id:1,name:"Paracetamol",brand:"Generic example",ingredient:"Paracetamol",strength:"500 mg",form:"Tablet",route:"Oral",category:"Pain and fever",price:12,pack:"10 tablets",emoji:"💊",color:"#fff0d9",info:"Commonly used for temporary relief of pain and fever.",precautions:"Taking too much paracetamol can cause serious liver damage. Check other medicines for the same ingredient."},
{id:2,name:"Paracetamol",brand:"Generic example",ingredient:"Paracetamol",strength:"650 mg",form:"Tablet",route:"Oral",category:"Pain and fever",price:18,pack:"10 tablets",emoji:"💊",color:"#ffe9d9",info:"Commonly used for temporary relief of pain and fever.",precautions:"Check the active ingredient on all medicines. Excessive use can seriously harm the liver."},
{id:3,name:"Paracetamol Suspension",brand:"Generic example",ingredient:"Paracetamol",strength:"250 mg / 5 mL",form:"Suspension",route:"Oral",category:"Pain and fever",price:48,pack:"60 mL bottle",emoji:"🧴",color:"#e5f3ff",info:"A liquid formulation containing paracetamol.",precautions:"Shake only if the label instructs. Use the supplied measuring device and seek professional advice."},
{id:4,name:"Cetirizine",brand:"Generic example",ingredient:"Cetirizine",strength:"10 mg",form:"Tablet",route:"Oral",category:"Allergy",price:15,pack:"10 tablets",emoji:"💊",color:"#e9eaff",info:"An antihistamine commonly used for allergy symptoms.",precautions:"May cause drowsiness in some people. Check suitability with a healthcare professional."},
{id:5,name:"Cetirizine Syrup",brand:"Generic example",ingredient:"Cetirizine",strength:"5 mg / 5 mL",form:"Syrup",route:"Oral",category:"Allergy",price:55,pack:"60 mL bottle",emoji:"🧴",color:"#fce8f4",info:"A liquid antihistamine formulation.",precautions:"Check the label and ask a pharmacist about age-specific suitability."},
{id:6,name:"Omeprazole",brand:"Generic example",ingredient:"Omeprazole",strength:"20 mg",form:"Capsule",route:"Oral",category:"Digestive health",price:28,pack:"10 capsules",emoji:"💊",color:"#e6f6ed",info:"Reduces stomach acid production.",precautions:"Seek professional advice for persistent symptoms or if taking other medicines."},
{id:7,name:"ORS",brand:"Generic example",ingredient:"Oral rehydration salts",strength:"Standard sachet",form:"Powder",route:"Oral",category:"Rehydration",price:22,pack:"1 sachet",emoji:"🥤",color:"#e3f8f6",info:"Used to prepare an oral rehydration solution.",precautions:"Mix with exactly the amount of clean water stated on the sachet. Do not guess proportions."},
{id:8,name:"Normal Saline",brand:"Generic example",ingredient:"Sodium chloride",strength:"0.9%",form:"IV infusion",route:"Intravenous",category:"IV fluids",price:45,pack:"500 mL bottle",emoji:"💧",color:"#e4f2ff",info:"A sterile sodium chloride solution used in clinical settings.",precautions:"For administration by trained healthcare professionals according to clinical instructions."},
{id:9,name:"Dextrose",brand:"Generic example",ingredient:"Dextrose",strength:"5%",form:"IV infusion",route:"Intravenous",category:"IV fluids",price:52,pack:"500 mL bottle",emoji:"💧",color:"#fff2d9",info:"A glucose-containing intravenous solution used in clinical settings.",precautions:"Requires clinical assessment and professional administration."},
{id:10,name:"Ringer's Lactate",brand:"Generic example",ingredient:"Electrolyte solution",strength:"Standard formulation",form:"IV infusion",route:"Intravenous",category:"IV fluids",price:65,pack:"500 mL bottle",emoji:"💧",color:"#e6f5ef",info:"An electrolyte solution used in clinical settings.",precautions:"Requires professional assessment and administration."},
{id:11,name:"Ceftriaxone",brand:"Generic example",ingredient:"Ceftriaxone",strength:"1 g",form:"Injection",route:"Injection",category:"Antibiotic",price:95,pack:"1 vial",emoji:"💉",color:"#f0eaff",info:"A prescription antibiotic used for certain bacterial infections.",precautions:"Prescription medicine. Must be used only under qualified medical supervision."},
{id:12,name:"Pantoprazole",brand:"Generic example",ingredient:"Pantoprazole",strength:"40 mg",form:"Injection",route:"Injection",category:"Digestive health",price:80,pack:"1 vial",emoji:"💉",color:"#e7efff",info:"A medicine that reduces stomach acid, available in injectable form.",precautions:"Prescription and professional administration may be required."},
{id:13,name:"Insulin",brand:"Generic example",ingredient:"Human insulin",strength:"100 IU/mL",form:"Injection",route:"Subcutaneous injection",category:"Diabetes care",price:180,pack:"Sample vial",emoji:"💉",color:"#fce9e8",info:"A hormone medicine used in diabetes care.",precautions:"Different insulin types and concentrations are not interchangeable without professional guidance. Storage matters."},
{id:14,name:"Povidone-Iodine",brand:"Generic example",ingredient:"Povidone-iodine",strength:"5%",form:"Solution",route:"Topical",category:"Antiseptic",price:65,pack:"100 mL bottle",emoji:"🧴",color:"#fff0e1",info:"An antiseptic preparation for certain external uses.",precautions:"For external use as labelled. Check allergies and product instructions."},
{id:15,name:"Diclofenac",brand:"Generic example",ingredient:"Diclofenac",strength:"1%",form:"Gel",route:"Topical",category:"Pain relief",price:85,pack:"30 g tube",emoji:"🧴",color:"#e5f4ff",info:"A topical anti-inflammatory medicine.",precautions:"Use only as directed on the product label. Avoid contact with eyes and broken skin."},
{id:16,name:"Clotrimazole",brand:"Generic example",ingredient:"Clotrimazole",strength:"1%",form:"Cream",route:"Topical",category:"Antifungal",price:42,pack:"15 g tube",emoji:"🧴",color:"#f7eaff",info:"An antifungal medicine for certain fungal skin conditions.",precautions:"Follow the product label and consult a professional if symptoms persist."},
{id:17,name:"Salbutamol",brand:"Generic example",ingredient:"Salbutamol",strength:"100 mcg / dose",form:"Inhaler",route:"Inhalation",category:"Respiratory",price:160,pack:"200 doses",emoji:"🌬️",color:"#e3f7f4",info:"A bronchodilator used in respiratory conditions.",precautions:"Use according to a clinician's instructions. Seek urgent care for severe breathing difficulty."},
{id:18,name:"Budesonide",brand:"Generic example",ingredient:"Budesonide",strength:"0.5 mg / 2 mL",form:"Respule",route:"Inhalation",category:"Respiratory",price:110,pack:"5 respules",emoji:"🌬️",color:"#e9efff",info:"An inhaled corticosteroid used in certain respiratory conditions.",precautions:"Use only as prescribed. Follow device and mouth-rinsing instructions from your clinician."},
{id:19,name:"Metformin",brand:"Generic example",ingredient:"Metformin",strength:"500 mg",form:"Tablet",route:"Oral",category:"Diabetes care",price:14,pack:"10 tablets",emoji:"💊",color:"#e7f5e9",info:"A medicine used in the management of type 2 diabetes.",precautions:"Prescription medicine. Suitability depends on individual health and kidney function."},
{id:20,name:"Ibuprofen",brand:"Generic example",ingredient:"Ibuprofen",strength:"200 mg",form:"Tablet",route:"Oral",category:"Pain and fever",price:20,pack:"10 tablets",emoji:"💊",color:"#fff0e5",info:"A non-steroidal anti-inflammatory medicine used for pain and fever.",precautions:"May not be suitable for people with certain stomach, kidney or other health conditions."},
{id:21,name:"Azithromycin",brand:"Generic example",ingredient:"Azithromycin",strength:"500 mg",form:"Tablet",route:"Oral",category:"Antibiotic",price:65,pack:"3 tablets",emoji:"💊",color:"#f0eaff",info:"A prescription antibiotic used for certain bacterial infections.",precautions:"Use only when prescribed by a qualified healthcare professional."},
{id:22,name:"Amoxicillin",brand:"Generic example",ingredient:"Amoxicillin",strength:"250 mg / 5 mL",form:"Suspension",route:"Oral",category:"Antibiotic",price:75,pack:"60 mL bottle",emoji:"🧴",color:"#e5f4ff",info:"A prescription penicillin antibiotic.",precautions:"Prescription medicine. Allergy history and correct preparation matter."},
{id:23,name:"Vitamin C",brand:"Generic example",ingredient:"Ascorbic acid",strength:"500 mg",form:"Tablet",route:"Oral",category:"Supplement",price:30,pack:"10 tablets",emoji:"🍊",color:"#fff1d8",info:"A vitamin C supplement.",precautions:"Supplements are not a substitute for a balanced diet or medical care."},
{id:24,name:"Mupirocin",brand:"Generic example",ingredient:"Mupirocin",strength:"2%",form:"Ointment",route:"Topical",category:"Antibiotic",price:90,pack:"5 g tube",emoji:"🧴",color:"#fce8ed",info:"A topical antibiotic used for certain bacterial skin infections.",precautions:"Use only as directed by a healthcare professional."}
];

const $ = id => document.getElementById(id);
let currentResults = medicines.slice();
let selectedMedicine = medicines[0];
let saved = JSON.parse(localStorage.getItem("medvoiceSaved") || "[]");

function showTab(tab){
 document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===tab));
 document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
 if(tab==="catalogue") renderAllCatalogue();
 if(tab==="saved") renderSaved();
 if(tab==="compare") setupCompare();
 window.scrollTo({top:0,behavior:"smooth"});
}

function card(m){
 return `<article class="medicine-card">
 <div class="medicine-art" style="background:${m.color}">${m.emoji}</div>
 <span class="eyebrow">${m.category}</span><h3>${m.name}</h3>
 <p class="strength">${m.strength} · ${m.form}</p><p>${m.ingredient} · ${m.route}</p>
 <div class="card-bottom"><span class="price">₹${m.price} <small>sample</small></span>
 <div class="card-actions"><button class="small-btn" onclick="saveMedicine(${m.id})">♡ Save</button><button class="small-btn" onclick="selectMedicine(${m.id})">View →</button></div></div></article>`;
}

function renderResults(list){
 currentResults=list;
 $("count").textContent=list.length+" catalogue match(es)";
 $("catalogueResults").innerHTML=list.length?list.map(card).join(""):'<div class="passport"><strong>No catalogue entry found.</strong><p class="muted">MedVoice does not guess a match. Try another spelling or ingredient, or add verified catalogue data.</p></div>';
}

function search(){
 const q=$("query").value.trim().toLowerCase();
 if(!q){renderResults(medicines);return;}
 const terms=q.split(/[\s,]+/).filter(Boolean);
 const scored=medicines.map(m=>{
  const text=[m.name,m.ingredient,m.strength,m.form,m.route,m.category,m.brand].join(" ").toLowerCase();
  let score=0;
  if(m.name.toLowerCase()===q||m.ingredient.toLowerCase()===q)score+=12;
  if(text.includes(q))score+=8;
  terms.forEach(t=>{if(m.name.toLowerCase().includes(t))score+=4;if(m.ingredient.toLowerCase().includes(t))score+=4;if(m.strength.toLowerCase().includes(t))score+=3;if(m.form.toLowerCase().includes(t))score+=2;if(m.route.toLowerCase().includes(t))score+=1;});
  return {m,score};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
 const best=scored.length?scored[0].score:0;
 const matches=scored.filter(x=>x.score>=Math.max(2,best-4)).map(x=>x.m);
 renderResults(matches);
 if(matches.length)selectMedicine(matches[0].id);
}

function selectMedicine(id){
 const m=medicines.find(x=>x.id===id);if(!m)return;
 selectedMedicine=m;
 $("passport").innerHTML=`<span class="eyebrow">CATALOGUE MATCH · SAMPLE ENTRY</span><h3>${m.emoji} ${m.name}</h3><p class="muted">Brand: ${m.brand}</p>
 <div class="passport-grid">
 <div class="passport-field"><small>Active ingredient</small><strong>${m.ingredient}</strong></div>
 <div class="passport-field"><small>Strength / concentration</small><strong>${m.strength}</strong></div>
 <div class="passport-field"><small>Dosage form</small><strong>${m.form}</strong></div>
 <div class="passport-field"><small>Route</small><strong>${m.route}</strong></div>
 <div class="passport-field"><small>Category</small><strong>${m.category}</strong></div>
 <div class="passport-field"><small>Pack / sample price</small><strong>${m.pack} · ₹${m.price}</strong></div></div>
 <div class="passport-note"><strong>General information:</strong> ${m.info}<br><br><strong>Precautions:</strong> ${m.precautions}<br><br><strong>Match explanation:</strong> This catalogue entry matches the displayed ingredient, strength and form. This is not a clinical suitability or interchangeability recommendation.</div>
 <div class="passport-actions"><button class="small-btn" onclick="saveMedicine(${m.id})">♡ Save medicine</button><button class="small-btn" onclick="readAloud(${m.id})">🔊 Read aloud</button><button class="small-btn" onclick="compareWith(${m.id})">⇄ Compare</button></div>`;
 document.querySelector(".passport-section").scrollIntoView({behavior:"smooth",block:"nearest"});
}

function saveMedicine(id){
 if(!saved.includes(id))saved.push(id);
 localStorage.setItem("medvoiceSaved",JSON.stringify(saved));
 renderSaved();
}
function renderSaved(){
 const list=medicines.filter(m=>saved.includes(m.id));
 $("savedList").innerHTML=list.length?list.map(card).join(""):'<div class="passport"><strong>No saved medicines yet.</strong><p class="muted">Use the Save button on a catalogue card to keep it here.</p></div>';
}
function renderAllCatalogue(){
 const q=($("catalogueFilter").value||"").toLowerCase();
 const form=$("formFilter").value;
 const list=medicines.filter(m=>(!form||m.form===form)&&(!q||[m.name,m.ingredient,m.strength,m.form,m.category].join(" ").toLowerCase().includes(q)));
 $("allCatalogue").innerHTML=list.map(card).join("")||'<p class="muted">No entries match this filter.</p>';
}
function setupCompare(){
 const options=medicines.map(m=>`<option value="${m.id}">${m.name} — ${m.strength} ${m.form}</option>`).join("");
 $("compareA").innerHTML=options;$("compareB").innerHTML=options;
 if(!$("compareA").dataset.ready){$("compareA").value="1";$("compareB").value="2";$("compareA").addEventListener("change",renderCompare);$("compareB").addEventListener("change",renderCompare);$("compareA").dataset.ready="1";}
 renderCompare();
}
function renderCompare(){
 const a=medicines.find(m=>m.id===Number($("compareA").value));const b=medicines.find(m=>m.id===Number($("compareB").value));
 if(!a||!b)return;
 const fields=[["Ingredient","ingredient"],["Strength","strength"],["Dosage form","form"],["Route","route"],["Category","category"],["Pack size","pack"],["Illustrative price","price"]];
 $("comparison").innerHTML=`<table><thead><tr><th>Detail</th><th>${a.name}</th><th>${b.name}</th></tr></thead><tbody>${fields.map(([label,key])=>`<tr><td>${label}</td><td>${key==="price"?"₹"+a[key]:a[key]}</td><td>${key==="price"?"₹"+b[key]:b[key]}</td></tr>`).join("")}</tbody></table><p class="small-note">Prices are illustrative sample values only. Different strengths, formulations and routes must not be assumed interchangeable.</p>`;
}
function compareWith(id){showTab("compare");$("compareA").value=String(id);renderCompare();}
function readAloud(id){
 const m=medicines.find(x=>x.id===id);if(!m||!("speechSynthesis"in window)){alert("Read aloud is not supported in this browser.");return;}
 speechSynthesis.cancel();const msg=new SpeechSynthesisUtterance(`${m.name}. Ingredient ${m.ingredient}. Strength ${m.strength}. Form ${m.form}. General information: ${m.info}. Precautions: ${m.precautions}`);
 const lang=$("language").value;if(lang.startsWith("Hindi"))msg.lang="hi-IN";else if(lang.startsWith("Kannada"))msg.lang="kn-IN";else if(lang.startsWith("Tamil"))msg.lang="ta-IN";else if(lang.startsWith("Telugu"))msg.lang="te-IN";else msg.lang="en-IN";
 speechSynthesis.speak(msg);
}
function editDistance(a, b) {
 const rows = Array.from({length: a.length + 1}, (_, i) => [i]);
 for (let j = 1; j <= b.length; j++) rows[0][j] = j;
 for (let i = 1; i <= a.length; i++) {
  for (let j = 1; j <= b.length; j++) {
   const cost = a[i - 1] === b[j - 1] ? 0 : 1;
   rows[i][j] = Math.min(
    rows[i - 1][j] + 1,
    rows[i][j - 1] + 1,
    rows[i - 1][j - 1] + cost
   );
  }
 }
 return rows[a.length][b.length];
}

function textSimilarity(a, b) {
 const left = a.toLowerCase().replace(/[^a-z0-9]/g, "");
 const right = b.toLowerCase().replace(/[^a-z0-9]/g, "");
 if (!left || !right) return 0;
 return Math.round((1 - editDistance(left, right) / Math.max(left.length, right.length)) * 100);
}

function trustCheck() {
 const q = $("trustName").value.trim();
 const result = $("trustResult");
 if (!q) {
  result.textContent = "Enter a product name to check.";
  return;
 }

 const matches = medicines.map(m => {
  const nameScore = textSimilarity(q, m.name);
  const ingredientScore = textSimilarity(q, m.ingredient);
  return {medicine: m, score: Math.max(nameScore, ingredientScore)};
 }).filter(item => item.score >= 35)
   .sort((a, b) => b.score - a.score)
   .slice(0, 5);

 if (!matches.length) {
  result.innerHTML = "<strong>No close text match in this sample catalogue.</strong><p>This does not establish that a product is genuine or safe. Check official manufacturer information.</p>";
  return;
 }

 const items = matches.map(item =>
  `<li><strong>${item.medicine.name}</strong> — ${item.score}% text similarity<br><span>${item.medicine.ingredient} · ${item.medicine.strength} · ${item.medicine.form}</span></li>`
 ).join("");

 result.innerHTML = `<strong>Review suggested — possible catalogue name similarities</strong><ul>${items}</ul><p>Scores indicate spelling similarity only. They do not measure medicine equivalence, safety or authenticity. Ask a qualified pharmacist to verify the product and its official details.</p>`;
}

function updatePackagingChecklist() {
 const checks = [...document.querySelectorAll(".pack-check")];
 const completed = checks.filter(check => check.checked).length;
 const status = $("checklistStatus");
 if (status) status.textContent = `${completed} of ${checks.length} details reviewed.`;
}
function voiceSearch(){
 const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SpeechRecognition){$("voiceStatus").textContent="Voice recognition is unavailable in this browser. Please type your search.";return;}
 const rec=new SpeechRecognition();rec.lang="en-IN";rec.interimResults=false;rec.maxAlternatives=1;
 $("voiceStatus").textContent="Listening… speak a medicine name.";
 rec.onresult=e=>{$("query").value=e.results[0][0].transcript;$("voiceStatus").textContent="Voice captured. Review the words, then press Search.";};
 rec.onerror=()=>{$("voiceStatus").textContent="Could not capture voice. Please try typing instead.";};
 rec.onend=()=>{if($("voiceStatus").textContent==="Listening… speak a medicine name.")$("voiceStatus").textContent="Voice search ended. You can type your search.";};
 rec.start();
}

$("search").addEventListener("click",search);
$("query").addEventListener("keydown",e=>{if(e.key==="Enter")search();});
$("mic").addEventListener("click",voiceSearch);
document.querySelectorAll(".example").forEach(b=>b.addEventListener("click",()=>{$("query").value=b.textContent;search();}));
$("catalogueFilter").addEventListener("input",renderAllCatalogue);
$("formFilter").addEventListener("change",renderAllCatalogue);
$("trustButton").addEventListener("click",trustCheck);
document.querySelectorAll(".pack-check").forEach(check => check.addEventListener("change", updatePackagingChecklist));
$("trustName").addEventListener("keydown",e=>{if(e.key==="Enter")trustCheck();});
$("packagePhoto").addEventListener("change", e => {
 const file = e.target.files[0];
 if (!file) return;

 if (!file.type.startsWith("image/")) {
  alert("Please select an image file.");
  return;
 }

 const reader = new FileReader();
 reader.onload = event => {
  $("photoPreview").src = event.target.result;
  $("photoPreview").classList.remove("hidden");
  $("reviewPhotoButton").classList.remove("hidden");
 };
 reader.readAsDataURL(file);
});

$("reviewPhotoButton").addEventListener("click", () => {
 $("checklistStatus").textContent =
  "Photo uploaded. Review each packaging detail manually.";
 document.querySelector(".review-checklist").scrollIntoView({
  behavior: "smooth",
  block: "center"
 });
});
renderResults(medicines);
selectMedicine(1);
renderAllCatalogue();
renderSaved();
