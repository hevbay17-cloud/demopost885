(() => {
const cfg = window.DEMOPOST_CONFIG || {};
const ready = cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && !cfg.SUPABASE_URL.includes("YOUR-");
const client = ready && window.supabase ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;
const $ = id => document.getElementById(id);
let mode = "login", currentUser = null, drafts = [];
const authView=$("authView"), appView=$("appView"), msg=$("authMessage");
function toast(s){const t=$("toast");t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function setMode(m){mode=m;document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===m));$("authSubmit").innerHTML=m==="login"?'Sign in <span>→</span>':'Create account <span>→</span>';msg.textContent=""}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.tab)));
$("authForm").addEventListener("submit",async e=>{e.preventDefault();if(!client){msg.textContent="Setup needed: add Supabase URL and anon key in config.js.";return}
const email=$("email").value.trim(), password=$("password").value;
$("authSubmit").disabled=true;
try{if(mode==="signup"){const {error}=await client.auth.signUp({email,password,options:{emailRedirectTo:location.origin}});if(error)throw error;msg.textContent="Account created. Check your email to verify, then sign in."}
else{const {data,error}=await client.auth.signInWithPassword({email,password});if(error)throw error;currentUser=data.user;await showApp()}}
catch(err){msg.textContent=err.message||"Could not continue."}finally{$("authSubmit").disabled=false}});
$("logoutBtn").onclick=async()=>{if(client)await client.auth.signOut();currentUser=null;appView.classList.add("hidden");authView.classList.remove("hidden");$("logoutBtn").classList.add("hidden")};
async function showApp(){authView.classList.add("hidden");appView.classList.remove("hidden");$("logoutBtn").classList.remove("hidden");await loadDrafts();render("overview")}
async function loadDrafts(){if(!client||!currentUser)return;const {data,error}=await client.from("posts").select("*").eq("user_id",currentUser.id).order("created_at",{ascending:false});if(!error)drafts=data||[]}
function render(page){document.querySelectorAll(".nav").forEach(b=>b.classList.toggle("active",b.dataset.page===page));const titles={overview:"Good day 👋",posts:"Your posts",calendar:"Content calendar",inbox:"Auto Reply",channels:"Social channels",plans:"Membership",settings:"Settings"};$("pageTitle").textContent=titles[page]||"Workspace";const c=$("pageContent");
if(page==="overview"){c.innerHTML=`<div class="stats"><div class="stat"><small>Total drafts</small><strong>${drafts.length}</strong><span>Saved in your workspace</span></div><div class="stat"><small>Scheduled posts</small><strong>0</strong><span>Publishing integration pending</span></div><div class="stat"><small>Connected channels</small><strong>0</strong><span>Connect a social account</span></div></div><div class="section-head"><h3>Recent drafts</h3><button class="ghost" data-go="posts">View all</button></div><div class="panel">${draftList(4)}</div>`}
else if(page==="posts"){c.innerHTML=`<div class="section-head"><h3>Draft library</h3><button class="primary" id="inlineNew">＋ New post</button></div><div class="panel">${draftList(100)}</div>`;$("inlineNew").onclick=openModal}
else if(page==="calendar"){c.innerHTML=`<div class="panel"><div class="empty"><div class="big">▦</div><b>Your content calendar</b><p>Schedule planning will appear here. Connect an approved publishing API to enable automatic publishing.</p></div></div>`}
else if(page==="channels"){c.innerHTML=`<div class="panel"><div class="empty"><div class="big">◎</div><b>No social channels connected</b><p>Facebook and Instagram connection requires a Meta Developer App, OAuth setup and approved permissions.</p><button class="outline" id="metaInfo">View setup requirements</button></div></div>`;$("metaInfo").onclick=()=>toast("See README_KM.md → Meta integration")}
else if(page==="inbox"){c.innerHTML=`<div class="panel"><div class="empty"><div class="big">✉</div><b>Auto Reply — setup required</b><p>Comment automation needs approved Meta permissions, webhook configuration and tested reply rules.</p></div></div>`}
else if(page==="plans"){c.innerHTML=`<div class="stats"><div class="stat"><small>STARTER</small><strong>$0</strong><span>Draft management</span></div><div class="stat"><small>PRO</small><strong>Coming soon</strong><span>Pricing and billing not connected</span></div><div class="stat"><small>BUSINESS</small><strong>Coming soon</strong><span>Team tools planned</span></div></div><div class="panel" style="margin-top:16px"><p class="muted">Payment processing is not active. Add a payment provider and configure server-side verification before accepting payments.</p></div>`}
else{c.innerHTML=`<div class="panel"><b>Account settings</b><p class="muted">Signed in as ${escapeHtml(currentUser?.email||"")}</p><p class="tiny">Manage email verification and password from your Supabase account settings.</p></div>`}
c.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>render(b.dataset.go))}
function draftList(n){if(!drafts.length)return `<div class="empty"><div class="big">✧</div><b>No drafts yet</b><p>Create your first post to start building your content library.</p></div>`;return drafts.slice(0,n).map(p=>`<div class="post-row"><div><b>${escapeHtml(p.title||"Untitled post")}</b><small>${escapeHtml((p.body||"").slice(0,90))} · ${new Date(p.created_at).toLocaleDateString()}</small></div><span class="pill">Draft</span></div>`).join("")}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function openModal(){$("modal").classList.remove("hidden")}
function closeModal(){$("modal").classList.add("hidden")}
$("newPostBtn").onclick=openModal;$("closeModal").onclick=closeModal;$("cancelPost").onclick=closeModal;
$("saveDraft").onclick=async()=>{const title=$("postTitle").value.trim(),body=$("postBody").value.trim();if(!title&&!body){toast("Add a title or caption first.");return}if(!client||!currentUser){toast("Please configure Supabase and sign in.");return}
const {error}=await client.from("posts").insert({user_id:currentUser.id,title:title||"Untitled post",body,status:"draft"});if(error){toast(error.message);return}$("postTitle").value="";$("postBody").value="";closeModal();await loadDrafts();render("posts");toast("Draft saved successfully.")};
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>render(b.dataset.page));
if(client){client.auth.getSession().then(async({data})=>{if(data.session){currentUser=data.session.user;await showApp()}})}
})();