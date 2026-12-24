// EDIT YOUR LINKS HERE. An empty "" shows the button as inactive.
const LINKS={LinkedIn:"https://www.linkedin.com/in/souvikdeb2006/",GitHub:"https://github.com/souvikdeb2006",Facebook:"https://www.facebook.com/souvikdeb2006",YouTube:"https://www.youtube.com/@sololife2006","Twitter / X":"https://x.com/SouvikDeb2006",Instagram:"https://www.instagram.com/souvikdeb2006/"};
const PROJECTS=[
{name:"STRANGER CHAT",text:"Anonymous one-to-one text chat with random matching.",tech:["React","TypeScript","Supabase"],url:"https://strangers-by-souvik.onrender.com/"},
{name:"Beyond The Universe",text:"An interactive space journey with puzzles and a final portal.",tech:["HTML","CSS","JavaScript"],url:"https://souvikdeb2006.github.io/beyond-the-universe/"},
{name:"Who Are You Really!",text:"A self-discovery site for exploring choices and curiosity.",tech:["HTML","CSS","JavaScript"],url:"https://souvikdeb2006.github.io/who-are-you-really/"},
{name:"Knowledge Craft Game",text:"A 3D gift box quiz adventure with categories and badges.",tech:["HTML","CSS","JavaScript"],url:"https://souvikdeb2006.github.io/knowledge-craft-game/"},
{name:"Happy Friendship Day",text:"An interactive Friendship Day web project featuring a toggle switch that controls a spotlight beam to reveal your message.",tech:["HTML","CSS","JavaScript"],url:"https://souvikdeb2006.github.io/happy-friendship-day/"}];
const $=s=>document.querySelector(s),safe=u=>/^https?:\/\//.test(u);
const marks={LinkedIn:"fa-linkedin-in",GitHub:"fa-github",Facebook:"fa-facebook-f",YouTube:"fa-youtube","Twitter / X":"fa-x-twitter",Instagram:"fa-instagram"};
for(const[n,u]of Object.entries(LINKS)){const a=document.createElement("a");a.innerHTML="<b></b><span></span>";a.firstChild.innerHTML=`<i class="fa-brands ${marks[n]}" aria-hidden="true"></i>`;a.setAttribute("aria-label",n+" (opens in a new tab)");a.lastChild.textContent=n;if(safe(u)){a.href=u;a.target="_blank";a.rel="noopener"}else a.title="Link not added yet";$("#social").append(a)}
// Sample design slides: replace name, text and art with your real work.
const DESIGNS=[
{name:"Chronex Watch Poster",text:"Product Poster For A Precision Mechanical Timepiece",tech:["Photoshop","Illustrator"],img:"watch-poster.jpg",ar:"1080/1380"},
{name:"Pizza Promo Poster",text:"Promo Poster For a 35%Off Pizza Deal",tech:["Photoshop","Illustrator"],img:"pizza-poster.jpg",ar:"1200/1800"},
{name:"LXS Logo Design",text:"Logo For Life X Souvik",tech:["Illustrator"],img:"lxs-logo.png",ar:"500/500"}, 
  {name:"RichBrew Coffee Ad",text:"Premium Instant Coffee AD For DreamMart Ltd",tech:["Photoshop","Illustrator"],img:"richbrew-coffee-ad.png",ar:"1080/1380"},
{name:"Nike Air Force 1 Campaign",text:"Campaign Poster For The Nike Air Froce 1",tech:["Photoshop","Illustrator"],img:"nike-air-force-1.jpg",ar:"1200/1800"}];
function carousel(root,data){const q=s=>root.querySelector(s),stage=q(".stage"),n=data.length;let cur=0,x0=null,moved=false;
const cards=data.map((p,i)=>{const c=document.createElement("article");c.className="card";c.innerHTML=(p.art||p.img?`<div class="art" style="background:${p.img?`url(${p.img}) center/100% 100% no-repeat`:p.bg}${p.img?`;height:auto;aspect-ratio:${p.ar}`:""}">${p.art||""}</div>`:"")+`<h3 ${p.art||p.img?'style="margin:0"':""}>${p.name}</h3>${p.text?`<p>${p.text}</p>`:""}<div class="pills">${p.tech.map(t=>`<span>${t}</span>`).join("")}</div>`+(safe(p.url||"")?`<a style="color:var(--teal)" href="${p.url}" target="_blank" rel="noopener">Open project</a>`:"");c.onclick=()=>{if(!moved)go(i)};stage.append(c);return c});
function go(i){cur=(i+n)%n;cards.forEach((c,k)=>{let d=(k-cur+n)%n;if(d>n/2)d-=n;const a=Math.abs(d);c.style.transform=`translateX(${d*62}%) translateZ(${-a*170}px) rotateY(${-d*32}deg)`;c.style.opacity=a>1?.25:a?.6:1;c.style.zIndex=10-a});q(".count").textContent=`${cur+1} of ${n}`}
q(".prev").onclick=()=>go(cur-1);q(".next").onclick=()=>go(cur+1);
stage.onkeydown=e=>{if(e.key==="ArrowLeft")go(cur-1);if(e.key==="ArrowRight")go(cur+1)};
stage.onpointerdown=e=>{x0=e.clientX;moved=false};
addEventListener("pointerup",e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>40){moved=true;go(cur-Math.sign(d))}});
addEventListener("pointercancel",()=>x0=null);
go(0)}
document.querySelectorAll(".car").forEach(r=>carousel(r,r.dataset.k==="design"?DESIGNS:PROJECTS));
let ignoreClick=false;
const ids=["home","projects","skills","languages","contact"],angle=i=>-64+i*32,dial=$("#dial"),nav=$("nav"),hub=$("#hub");
for(let a=-90;a<=90;a+=10){const t=document.createElement("span");t.className="tick";t.style.transform=`rotate(${a}deg)`;dial.append(t)}
let active=0;
function mark(k){active=k;links.forEach((a,i)=>a.classList.toggle("on",i===k));$("#hand").style.transform=`rotate(${-angle(k)}deg)`}
const links=ids.map((id,i)=>{const a=document.createElement("a"),r=angle(i)*Math.PI/180;a.href="#"+id;a.textContent=id.toUpperCase();a.draggable=false;a.style.left=100-62*Math.cos(r)+"%";a.style.top=50+38*Math.sin(r)+"%";a.onclick=e=>{e.preventDefault();if(ignoreClick)return;mark(i);$("#"+id).scrollIntoView({behavior:"instant"});set(false)};dial.append(a);return a});
function set(o){nav.classList.toggle("closed",!o);hub.setAttribute("aria-expanded",o);hub.textContent=o?"Close":"Menu"}
hub.onclick=()=>{if(ignoreClick)return;set(nav.classList.contains("closed"))};
addEventListener("click",e=>{if(!nav.contains(e.target))set(false)});
addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
function spy(){let k=0;[["home",0],["projects",1],["design",1],["skills",2],["languages",3],["contact",4]].forEach(([id,i])=>{if($("#"+id).getBoundingClientRect().top<innerHeight*.45)k=i});if(innerHeight+scrollY>=document.body.scrollHeight-4)k=4;mark(k);nav.hidden=k!==0;set(false)}
addEventListener("scroll",spy,{passive:true});spy();

// ---- Touch / pen: drag a finger over the menu to highlight items, lift to go (mouse keeps hover + click) ----
let hl=null,tracking=false,openedByHub=false;
const pick=(x,y)=>{const el=document.elementFromPoint(x,y),a=el&&el.closest?el.closest("#dial a"):null;return links.includes(a)?a:null};
function light(a){if(hl===a)return;links.forEach(l=>l.classList.toggle("hl",l===a));hl=a}
dial.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse")return;tracking=true;light(pick(e.clientX,e.clientY))});
hub.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse")return;if(nav.classList.contains("closed")){set(true);openedByHub=true}tracking=true});
addEventListener("pointermove",e=>{if(tracking)light(pick(e.clientX,e.clientY))});
function endTouch(e,cancelled){
  if(!tracking)return;tracking=false;
  const a=hl;light(null);
  if(a||openedByHub){ignoreClick=true;setTimeout(()=>ignoreClick=false,450)}
  openedByHub=false;
  if(a&&!cancelled){const i=links.indexOf(a);mark(i);$("#"+ids[i]).scrollIntoView({behavior:"instant"});set(false)}
}
addEventListener("pointerup",e=>endTouch(e,false));
addEventListener("pointercancel",e=>endTouch(e,true));
addEventListener("blur",()=>{tracking=false;light(null)});

// ---- Clean reload: always start fresh at Home, never restore a half-finished state ----
if("scrollRestoration"in history)history.scrollRestoration="manual";
if(!location.hash)scrollTo(0,0);
addEventListener("pageshow",e=>{if(e.persisted)location.reload()});
spy();
