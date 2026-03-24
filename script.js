const enterScreen = document.getElementById("enterScreen");
const enterBtn = document.getElementById("enterBtn");

const viewCounter = document.getElementById("viewCounter");
const liveClock = document.getElementById("liveClock");
const discordStatus = document.getElementById("discordStatus");
const footerStatus = document.getElementById("footerStatus");

const spotifyTrack = document.getElementById("spotifyTrack");


// CLICK + AUTOPLAY
enterBtn.addEventListener("click", () => {
  enterScreen.classList.add("hide");

  setTimeout(() => {
    spotifyTrack.src =
      "https://open.spotify.com/embed/track/6IQnS5jbctbXMd6TOeEYaz?theme=0&autoplay=1";
  }, 300);
});


// VIEWS FAKE
let fakeViews = 12400;

function formatViews(num) {
  return num.toLocaleString("pt-BR");
}

function updateViews() {
  if (Math.random() > 0.2) {
    fakeViews += Math.floor(Math.random() * 5);
    viewCounter.textContent = formatViews(fakeViews);
  }

  setTimeout(updateViews, Math.random() * 3000 + 1500);
}

viewCounter.textContent = formatViews(fakeViews);
updateViews();


// RELÓGIO
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  liveClock.textContent = `${h}:${m}`;
}

updateClock();
setInterval(updateClock, 1000);


// DISCORD FAKE
const discordStates = [
  "Online — ouvindo música",
  "Online — xleoo",
  "Online — no PC agora"
];

let i = 0;

setInterval(() => {
  i = (i + 1) % discordStates.length;
  discordStatus.textContent = discordStates[i];
}, 3500);


// FOOTER
const footerStates = ["site online", "spotify active", "premium profile"];
let f = 0;

setInterval(() => {
  f = (f + 1) % footerStates.length;
  footerStatus.textContent = footerStates[f];
}, 4000);


// PARTICULAS
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  particles = [];
  const amount = Math.min(120, window.innerWidth / 15);

  for (let i = 0; i < amount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2,
      s: Math.random() * 0.5 + 0.1,
      o: Math.random()
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${p.o})`;
    ctx.fill();

    p.y += p.s;

    if (p.y > canvas.height) {
      p.y = -5;
      p.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(animate);
}

window.addEventListener("resize", () => {
  resize();
  createParticles();
});

resize();
createParticles();
animate();