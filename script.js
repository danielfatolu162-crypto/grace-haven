// EDIT THESE
const CHURCH_EMAIL = "hello@yourchurch.org";
const SERVICE_HOUR = 8; // Sunday service start (24-hour clock)

const nav = document.querySelector(".nav");
const menuBtn = document.querySelector(".menu-btn");

// Mobile menu
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.querySelectorAll("#menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));

// Solid navigation after scrolling
const onScroll = () => nav.classList.toggle("solid", window.scrollY > 40);
window.addEventListener("scroll", onScroll);
onScroll();

// Countdown to next Sunday (visitor's local time)
function tick() {
  const now = new Date();
  const next = new Date(now);
  next.setDate(now.getDate() + ((7 - now.getDay()) % 7));
  next.setHours(SERVICE_HOUR, 0, 0, 0);
  if (next <= now) next.setDate(next.getDate() + 7);
  const s = Math.floor((next - now) / 1000);
  document.getElementById("timer").textContent =
    `${Math.floor(s / 86400)}d ${Math.floor(s / 3600) % 24}h ${Math.floor(s / 60) % 60}m ${s % 60}s`;
}
tick();
setInterval(tick, 1000);

// Show a video only once the file exists and loads
document.querySelectorAll("video").forEach(video => {
  const show = () => video.classList.add("ready");
  if (video.readyState >= 1) show();
  else video.addEventListener("loadedmetadata", show);
});

// Contact form opens the visitor's email app
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const body = `${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`;
  location.href = `mailto:${CHURCH_EMAIL}?subject=Website message&body=${encodeURIComponent(body)}`;
  document.getElementById("status").textContent = "Your email app should open. Press send there to finish.";
});

document.getElementById("year").textContent = new Date().getFullYear();

// Draw the stained-glass rose window in the hero
const colors = ["#e8b548", "#c2386b", "#3fa7c9", "#7b5cd6"];
let glass = "";
[[24, 190, 18], [12, 130, 26], [8, 70, 22]].forEach(([count, length, width]) => {
  for (let i = 0; i < count; i++) {
    glass += `<path d="M0 0 Q${width} ${-length * 0.7} 0 ${-length} Q${-width} ${-length * 0.7} 0 0Z" transform="rotate(${i * 360 / count})" fill="${colors[i % 4]}" fill-opacity=".45" stroke="#e8b548"/>`;
  }
});
document.querySelector(".rose").innerHTML = glass + '<circle r="196" fill="none" stroke="#e8b548" stroke-width="3"/>';

// Rotating Bible verses (King James Version)
const verses = [
  ["Come unto me, all ye that labour and are heavy laden, and I will give you rest.", "Matthew 11:28"],
  ["The Lord is my shepherd; I shall not want.", "Psalm 23:1"],
  ["I can do all things through Christ which strengtheneth me.", "Philippians 4:13"]
];
let v = 0;
setInterval(() => {
  const quote = document.getElementById("verse");
  quote.style.opacity = 0;
  setTimeout(() => {
    v = (v + 1) % verses.length;
    quote.textContent = `“${verses[v][0]}”`;
    document.getElementById("ref").textContent = verses[v][1];
    quote.style.opacity = 1;
  }, 500);
}, 7000);

// Gallery lightbox
const box = document.getElementById("lightbox");
document.querySelectorAll(".gallery .slot").forEach(item => item.addEventListener("click", () => {
  const img = item.querySelector("img");
  if (!img) return;
  box.querySelector("img").src = img.src;
  box.querySelector("img").alt = img.alt;
  box.showModal();
}));