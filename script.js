document.querySelector(".ab").src=document.querySelector(".photo img").src;
const roles=["Research Assistant","Monitoring and Evaluation","Data Analyst","Policy Planning"];
const ty=document.getElementById("ty");let r=0,c=0,d=false;
function tick(){const w=roles[r];c+=d?-1:1;ty.textContent=w.slice(0,c);
let t=d?35:70;if(!d&&c===w.length){d=true;t=1600}else if(d&&c===0){d=false;r=(r+1)%roles.length;t=300}setTimeout(tick,t)}
if(matchMedia("(prefers-reduced-motion:reduce)").matches){ty.textContent=roles[0]}else tick();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));
const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,n=+el.dataset.n;let i=0;
const s=setInterval(()=>{el.textContent=++i;if(i>=n)clearInterval(s)},110);so.unobserve(el)}),{threshold:.6});
document.querySelectorAll("[data-n]").forEach(e=>so.observe(e));
document.querySelector(".ct .btns").after(document.querySelector(".hero .soc").cloneNode(true));
