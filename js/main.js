const svcs=[
 ["Image consultant","Personal image guidance so how you look matches who you are.","M12 8a4 4 0 100 .1M4 40c0-10 8-16 20-16s20 6 20 16"],
 ["Wardrobe expert","Edit, organise and build a wardrobe you can actually wear.","M6 14h36M24 14V8M10 14l-4 26h36l-4-26"],
 ["Fashion stylist","Outfits styled for work, events and everyday.","M16 6l-8 8 6 4v24h20V18l6-4-8-8c-2 4-4 5-8 5s-6-1-8-5z"],
 ["Beauty consultation","Make-up and product advice that suits your skin tone.","M20 40V22h8v18M18 22V12l6-6 6 6v10M10 40h28"],
 ["Aesthetics","Polished, fresh looks for your best features.","M24 6l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"],
 ["Personal branding","A consistent look that makes you memorable.","M8 12h32v24H8zM8 20h32M16 28h10"],
 ["Style curation","Accessories, scents and finishing touches picked for you.","M18 6h12v8H18zM14 14h20v28H14zM24 22v12"],
 ["Life coaching","Build confidence from the inside as well as the outside.","M24 6c-6 8-6 14 0 22 6-8 6-14 0-22zM8 30c8 0 12 4 16 12 4-8 8-12 16-12"]
];
document.getElementById("services").innerHTML=svcs.map(s=>`<article class="card"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="${s[2]}"/></svg><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join("");

const menu=document.getElementById("menu"),mb=document.getElementById("menuBtn");
mb.addEventListener("click",()=>{const o=menu.classList.toggle("open");mb.setAttribute("aria-expanded",o)});
menu.addEventListener("click",e=>{if(e.target.tagName==="A"){menu.classList.remove("open");mb.setAttribute("aria-expanded",false)}});

const boxes=[...document.querySelectorAll('input[name=svc]')],totalEl=document.getElementById("total");
function calc(){let lo=0,hi=0;boxes.forEach(b=>{if(b.checked){const p=+b.dataset.price;lo+=p;hi+=+(b.dataset.max||p)}});
  totalEl.textContent="Estimated total: "+(lo===hi?"R"+lo:"R"+lo+" – R"+hi)+(boxes.some(b=>b.checked&&b.dataset.price==="0")?" + quoted items":"")}
boxes.forEach(b=>b.addEventListener("change",calc));
document.querySelectorAll("[data-pick]").forEach(a=>a.addEventListener("click",()=>{boxes.forEach(b=>{if(b.value===a.dataset.pick){b.checked=true}});calc()}));
document.getElementById("date").min=new Date().toISOString().split("T")[0];

document.getElementById("form").addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("name").value.trim(),err=document.getElementById("err");
  const chosen=boxes.filter(b=>b.checked).map(b=>b.value);
  if(!name){err.textContent="Please enter your name.";return}
  if(!chosen.length){err.textContent="Please choose at least one service.";return}
  err.textContent="";
  const d=document.getElementById("date").value,a=document.getElementById("area").value.trim(),n=document.getElementById("notes").value.trim();
  const msg=`Hello Vabi’s Signature, I’d like to book.\nName: ${name}\nServices: ${chosen.join(", ")}\n${totalEl.textContent}`+(d?`\nDate: ${d}`:"")+(a?`\nArea: ${a}`:"")+(n?`\nNotes: ${n}`:"");
  window.open("https://wa.me/27781071599?text="+encodeURIComponent(msg),"_blank","noopener");
});
document.getElementById("yr").textContent=new Date().getFullYear();


// Wig Section SlideShow

const slides = document.querySelectorAll('.slide');
const slider = document.querySelector('#slider');

let current = 0, timer, paused = false;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((s, i) =>
    s.classList.toggle('active', i === current)
  );
}

function start() {
  clearInterval(timer);
  if (!paused) timer = setInterval(() => {
    showSlide(current + 1);
  }, 3000);
}

slides.forEach((slide, i) => {
  slide.addEventListener('click', () => {
    showSlide(i);
    paused = true;
    start();
  });
});

slider.addEventListener('mouseenter', () => {
  paused = true;
  clearInterval(timer);
});

slider.addEventListener('mouseleave', () => {
  paused = false;
  start();
});

slider.addEventListener('touchstart', () => {
  paused = true;
  clearInterval(timer);
}, { passive: true });

slider.addEventListener('touchend', () => {
  setTimeout(() => {
    paused = false;
    start();
  }, 3000);
}, { passive: true });

start();