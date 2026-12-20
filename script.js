const DEFAULT_DATA = {
  name:"Saifullah", title:"BSCS Student", email:"saifullahd355@gmail.com", github:"saifullah355-oss", linkedin:"",
  location:"Islamabad, Pakistan", availability:"OPEN TO LEARNING & OPPORTUNITIES",
  intro:"Curious mind. Future builder. Exploring the world of computer science, one line of code at a time.",
  about:"I'm Saifullah, a BSCS student with a growing passion for technology and problem-solving. I'm building my foundation in programming and web development, and I enjoy turning what I learn into practical projects.",
  focus:"Currently exploring C++ & web development",
  contactText:"I'm always happy to connect, learn from others and explore interesting opportunities.",
  skills:[
    {name:"C++",category:"Programming",level:35,symbol:"C+"},
    {name:"HTML5",category:"Web development",level:45,symbol:"<>"},
    {name:"CSS3",category:"Web development",level:35,symbol:"✳"},
    {name:"JavaScript",category:"Web development",level:20,symbol:"JS"},
    {name:"OOP",category:"Core concepts",level:25,symbol:"{}"},
    {name:"Problem Solving",category:"Core concepts",level:30,symbol:"⌘"}
  ],
  projects:[
    {name:"Personal Portfolio",description:"A futuristic personal website to introduce myself, share my skills and document my development journey.",tags:"HTML, CSS, JavaScript",demo:"",code:"",glyph:"⌘"},
    {name:"Hospital Triage Queue Prototype",description:"An Excel-based academic prototype for organizing emergency patient information, priority scores and room availability.",tags:"Excel, Formulas, Data organization",demo:"",code:"",glyph:"＋"}
  ],
  journey:[
    {date:"2026 — PRESENT",title:"BS Computer Science",description:"Studying computer science and developing a foundation in programming, mathematics and computing concepts."},
    {date:"CURRENT FOCUS",title:"Programming & Web Development",description:"Practicing C++, object-oriented programming, HTML, CSS and JavaScript through hands-on tasks and projects."}
  ]
};
let data = loadData();
let adminAuthenticated = false;
function loadData(){try{return {...DEFAULT_DATA,...JSON.parse(localStorage.getItem("saifullahPortfolio")||"{}")}}catch(e){return structuredClone(DEFAULT_DATA)}}
async function saveData(){
 localStorage.setItem("saifullahPortfolio",JSON.stringify(data));render();
 const status=document.getElementById("saveStatus");if(status)status.textContent="● Saving securely to your live site…";
 try{const response=await fetch("/.netlify/functions/portfolio-data",{method:"PUT",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
 if(response.status===401){adminAuthenticated=false;closeAdmin();showToast("Your session expired. Sign in again.");return;}
 if(!response.ok)throw new Error("Save failed");if(status)status.textContent="● Published changes saved online";showToast("Your portfolio has been updated online");
 }catch(err){if(status)status.textContent="● Saved in this browser only — online save failed";showToast("Online save failed. Check your Netlify deployment.");}
}
async function loadPublishedData(){try{const response=await fetch("/.netlify/functions/portfolio-data",{cache:"no-store"});if(response.ok){const published=await response.json();if(published&&typeof published==="object"){data={...DEFAULT_DATA,...published};localStorage.setItem("saifullahPortfolio",JSON.stringify(data));}}}catch(err){}render();}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function cleanUrl(v){if(!v)return "";let s=v.trim();if(!/^https?:\/\//i.test(s))s="https://"+s;try{return new URL(s).href}catch(e){return ""}}
function render(){
 const put=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v};
 put("brandName",data.name.toUpperCase());put("footerName",data.name.toUpperCase());put("heroName",data.name);put("heroTitle",data.title);put("heroIntro",data.intro);put("aboutText",data.about);put("heroFocus",data.focus);put("availability",data.availability);put("contactText",data.contactText);put("emailText",data.email);put("githubText",data.github.replace(/^https?:\/\/(www\.)?github\.com\//,"").replace(/\/$/,""));put("linkedinText",data.linkedin?"LinkedIn profile":"Connect with me");
 document.title=data.name+" | "+data.title;
 const email=document.getElementById("emailLink");email.href=data.email?"mailto:"+data.email:"#";email.hidden=!data.email;
 const gh=document.getElementById("githubLink"),ghUrl=cleanUrl(data.github.startsWith("http")?data.github:"github.com/"+data.github);gh.href=ghUrl||"#";gh.hidden=!ghUrl;
 const li=document.getElementById("linkedinLink"),liUrl=cleanUrl(data.linkedin);li.href=liUrl||"#";li.hidden=!liUrl;
 document.getElementById("skillsGrid").innerHTML=data.skills.length?data.skills.map(s=>`<article class="skill-card"><div class="skill-symbol">${esc(s.symbol||"✳")}</div><h3>${esc(s.name)}</h3><p>${esc(s.category||"SKILL")}</p><div class="skill-level"><span style="width:${Math.max(0,Math.min(100,Number(s.level)||0))}%"></span></div></article>`).join(""):'<div class="empty-state">Your skills will appear here. Open Edit site to add some.</div>';
 document.getElementById("projectsGrid").innerHTML=data.projects.length?data.projects.map((p,i)=>`<article class="project-card"><div class="project-visual"><span class="project-number">PROJECT / ${String(i+1).padStart(2,"0")}</span><span class="project-glyph">${esc(p.glyph||"✳")}</span></div><div class="project-body"><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><div class="tags">${(p.tags||"").split(",").map(t=>t.trim()).filter(Boolean).map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div><div class="project-links">${p.demo?`<a href="${esc(cleanUrl(p.demo))}" target="_blank" rel="noreferrer">LIVE DEMO ↗</a>`:""}${p.code?`<a href="${esc(cleanUrl(p.code))}" target="_blank" rel="noreferrer">SOURCE CODE ↗</a>`:""}</div></div></article>`).join(""):'<div class="empty-state">No projects added yet. Open Edit site to add your first project.</div>';
 document.getElementById("projectCount").textContent=String(data.projects.length).padStart(2,"0")+" PROJECTS";
 document.getElementById("timeline").innerHTML=data.journey.length?data.journey.map(j=>`<article class="timeline-item"><span class="timeline-date">${esc(j.date)}</span><h3>${esc(j.title)}</h3><p>${esc(j.description)}</p></article>`).join(""):'<div class="empty-state">Add your education and milestones using Edit site.</div>';
}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2200)}
function openAdmin(){if(!adminAuthenticated){document.getElementById("loginDialog").showModal();document.getElementById("adminPassword").focus();return;}document.getElementById("adminOverlay").classList.add("open");document.getElementById("adminOverlay").setAttribute("aria-hidden","false");fillProfile();renderEditors()}
function closeAdmin(){document.getElementById("adminOverlay").classList.remove("open");document.getElementById("adminOverlay").setAttribute("aria-hidden","true")}
function fillProfile(){document.querySelectorAll("[data-field]").forEach(el=>el.value=data[el.dataset.field]??"")}
function collectProfile(){document.querySelectorAll("[data-field]").forEach(el=>data[el.dataset.field]=el.value.trim());saveData()}
function renderEditors(){renderSkillEditor();renderProjectEditor();renderJourneyEditor()}
function editorInput(label,value,field,wide=false,type="text"){return `<label class="${wide?"wide":""}">${label}<input type="${type}" data-edit="${field}" value="${esc(value??"")}"></label>`}
function editorArea(label,value,field){return `<label class="wide">${label}<textarea data-edit="${field}" rows="3">${esc(value??"")}</textarea></label>`}
function renderSkillEditor(){const root=document.getElementById("skillEditor");root.innerHTML=data.skills.map((s,i)=>`<div class="edit-item" data-index="${i}"><div class="edit-item-head"><strong>SKILL ${String(i+1).padStart(2,"0")}</strong><button class="remove-btn" data-remove="skill" data-index="${i}">REMOVE ×</button></div><div class="item-fields">${editorInput("Skill name",s.name,"name")}${editorInput("Category",s.category,"category")}${editorInput("Symbol / short label",s.symbol,"symbol")}${editorInput("Level (0–100)",s.level,"level")}</div></div>`).join("")||'<p class="admin-note">No skills yet. Add one above.</p>'}
function renderProjectEditor(){const root=document.getElementById("projectEditor");root.innerHTML=data.projects.map((p,i)=>`<div class="edit-item" data-index="${i}"><div class="edit-item-head"><strong>PROJECT ${String(i+1).padStart(2,"0")}</strong><button class="remove-btn" data-remove="project" data-index="${i}">REMOVE ×</button></div><div class="item-fields">${editorInput("Project name",p.name,"name",true)}${editorArea("Description",p.description,"description")}${editorInput("Tags (comma separated)",p.tags,"tags",true)}${editorInput("Live demo URL (optional)",p.demo,"demo")}${editorInput("Source code URL (optional)",p.code,"code")}${editorInput("Card symbol",p.glyph,"glyph")}</div></div>`).join("")||'<p class="admin-note">No projects yet. Add your first project above.</p>'}
function renderJourneyEditor(){const root=document.getElementById("journeyEditor");root.innerHTML=data.journey.map((j,i)=>`<div class="edit-item" data-index="${i}"><div class="edit-item-head"><strong>MILESTONE ${String(i+1).padStart(2,"0")}</strong><button class="remove-btn" data-remove="journey" data-index="${i}">REMOVE ×</button></div><div class="item-fields">${editorInput("Date / period",j.date,"date")}${editorInput("Title",j.title,"title")}${editorArea("Description",j.description,"description")}</div></div>`).join("")||'<p class="admin-note">No milestones yet. Add one above.</p>'}
function updateEditor(kind){const map={skill:["skills","skillEditor"],project:["projects","projectEditor"],journey:["journey","journeyEditor"]};const [key,id]=map[kind];document.querySelectorAll(`#${id} .edit-item`).forEach(card=>{const i=Number(card.dataset.index);card.querySelectorAll("[data-edit]").forEach(el=>{let val=el.value;if(el.dataset.edit==="level")val=Math.max(0,Math.min(100,Number(val)||0));data[key][i][el.dataset.edit]=val})});saveData()}
document.getElementById("adminOpen").addEventListener("click",openAdmin);
document.getElementById("loginForm").addEventListener("submit",async e=>{e.preventDefault();const input=document.getElementById("adminPassword"),msg=document.getElementById("loginMessage"),btn=document.getElementById("loginSubmit");btn.disabled=true;msg.textContent="Checking credentials…";try{const response=await fetch("/.netlify/functions/admin-login",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:input.value})});const result=await response.json();if(!response.ok)throw new Error(result.error||"Login failed.");adminAuthenticated=true;input.value="";msg.textContent="";document.getElementById("loginDialog").close();openAdmin()}catch(err){msg.textContent=err.message;input.select()}finally{btn.disabled=false}});
document.getElementById("loginCancel").addEventListener("click",()=>{document.getElementById("loginDialog").close();document.getElementById("adminPassword").value="";document.getElementById("loginMessage").textContent=""});
document.getElementById("adminLogout").addEventListener("click",async()=>{try{await fetch("/.netlify/functions/admin-logout",{method:"POST",credentials:"same-origin"})}finally{adminAuthenticated=false;closeAdmin();showToast("You have signed out securely.")}});document.getElementById("adminClose").addEventListener("click",closeAdmin);document.getElementById("doneEditing").addEventListener("click",()=>{collectProfile();closeAdmin()});
document.getElementById("adminOverlay").addEventListener("click",e=>{if(e.target.id==="adminOverlay")closeAdmin()});
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b===btn));document.querySelectorAll(".tab-panel").forEach(p=>p.classList.toggle("active",p.id===btn.dataset.tab));if(btn.dataset.tab==="profile")fillProfile()}));
document.querySelectorAll("[data-field]").forEach(el=>el.addEventListener("change",collectProfile));
document.getElementById("skillEditor").addEventListener("change",()=>updateEditor("skill"));document.getElementById("projectEditor").addEventListener("change",()=>updateEditor("project"));document.getElementById("journeyEditor").addEventListener("change",()=>updateEditor("journey"));
document.addEventListener("click",e=>{const r=e.target.closest("[data-remove]");if(!r)return;const k={skill:"skills",project:"projects",journey:"journey"}[r.dataset.remove];data[k].splice(Number(r.dataset.index),1);saveData();renderEditors()});
document.getElementById("addSkill").addEventListener("click",()=>{data.skills.push({name:"New skill",category:"Category",level:10,symbol:"✳"});saveData();renderEditors()});
document.getElementById("addProject").addEventListener("click",()=>{data.projects.push({name:"New project",description:"Write a short description of what you built and what you learned.",tags:"HTML, CSS",demo:"",code:"",glyph:"✳"});saveData();renderEditors()});
document.getElementById("addJourney").addEventListener("click",()=>{data.journey.push({date:"YEAR / PERIOD",title:"New milestone",description:"Describe this achievement, course or learning goal."});saveData();renderEditors()});
document.getElementById("themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("saifullahTheme",document.body.classList.contains("light")?"light":"dark")});
if(localStorage.getItem("saifullahTheme")==="light")document.body.classList.add("light");
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("exportData").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="saifullah-portfolio-backup.json";a.click();URL.revokeObjectURL(a.href);showToast("Backup exported")});
document.getElementById("importData").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const incoming=JSON.parse(await f.text());data={...DEFAULT_DATA,...incoming};saveData();fillProfile();renderEditors();showToast("Backup imported")}catch(err){showToast("That JSON file could not be imported")}e.target.value=""});
document.getElementById("resetData").addEventListener("click",()=>{if(confirm("Reset all portfolio content to the starter version? This cannot be undone unless you exported a backup.")){data=structuredClone(DEFAULT_DATA);saveData();fillProfile();renderEditors()}});
document.getElementById("year").textContent=new Date().getFullYear();render();loadPublishedData();
