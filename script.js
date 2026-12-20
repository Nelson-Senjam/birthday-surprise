// EDIT THESE TWO VALUES to personalise your birthday website.
const PERSON_NAME = "Pamii💗";
const SENDER_NAME = "Nelson";

document.querySelectorAll("[data-name]").forEach(el => el.textContent = PERSON_NAME);
document.querySelectorAll("[data-sender]").forEach(el => el.textContent = SENDER_NAME);

const welcome = document.getElementById("welcome");
const experience = document.getElementById("experience");
document.getElementById("openSurprise").addEventListener("click", () => {
  welcome.classList.add("hidden");
  experience.classList.remove("hidden");
  window.scrollTo({top: 0, behavior: "smooth"});
  makeConfetti();
});

document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => document.querySelector(button.dataset.scroll).scrollIntoView({behavior:"smooth"}));
});

function makeConfetti() {
  const holder = document.getElementById("confetti");
  if (holder.children.length) return;
  for (let i=0;i<34;i++) {
    const bit=document.createElement("i");
    bit.style.left=Math.random()*100+"%";
    bit.style.animationDuration=(5+Math.random()*7)+"s";
    bit.style.animationDelay=(Math.random()*5)+"s";
    bit.style.transform=`rotate(${Math.random()*180}deg)`;
    holder.appendChild(bit);
  }
}

// Draw a heart-shaped canopy using SVG. Each heart appears with a small delay.
const svgNS = "http://www.w3.org/2000/svg";
const heartHolder = document.getElementById("treeHearts");
for (let i=0;i<62;i++) {
  const angle = Math.random()*Math.PI*2;
  const radius = Math.sqrt(Math.random())*112;
  const x = 220 + Math.cos(angle)*radius;
  const y = 170 + Math.sin(angle)*radius*.72;
  const heart = document.createElementNS(svgNS,"text");
  heart.setAttribute("x",x);
  heart.setAttribute("y",y);
  heart.setAttribute("text-anchor","middle");
  heart.setAttribute("font-size", 11+Math.random()*10);
  heart.setAttribute("class","tree-heart");
  heart.setAttribute("fill",["#e84f91","#f28ab4","#f7b8cf","#f1c84c","#d95c9c"][i%5]);
  heart.textContent="♥";
  heart.style.animationDelay=(1.4+i*.035)+"s";
  heartHolder.appendChild(heart);
}

document.getElementById("blowCandle").addEventListener("click", () => {
  document.getElementById("flame").classList.add("out");
  document.getElementById("wishMessage").textContent = "May your wish find its way to you. ✨";
  document.getElementById("blowCandle").textContent = "Wish sent with love ♥";
});

document.getElementById("openLetter").addEventListener("click", (event) => {
  event.currentTarget.classList.toggle("open");
  document.getElementById("letter").classList.toggle("hidden");
});

document.getElementById("replay").addEventListener("click", () => {
  experience.classList.add("hidden");
  welcome.classList.remove("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
  document.getElementById("flame").classList.remove("out");
  document.getElementById("wishMessage").textContent="";
  document.getElementById("openLetter").classList.remove("open");
  document.getElementById("letter").classList.add("hidden");
  document.getElementById("blowCandle").textContent="Make a wish & blow out the candle ✨";
});

window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById("progress").style.width = (max > 0 ? window.scrollY/max*100 : 0)+"%";
});
