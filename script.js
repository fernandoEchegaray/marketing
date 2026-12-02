const CONFIG = {
  whatsapp: "56999999999"
};

function waLink(message) {
  return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(message);
}

// Asignar enlaces de WhatsApp
document.querySelectorAll("[data-wa]").forEach(function (el) {
  el.setAttribute("href", waLink(el.getAttribute("data-wa")));
  el.setAttribute("target", "_blank");
  el.setAttribute("rel", "noopener");
});

// Navbar scroll
const navbar = document.getElementById("navbar");
function onScroll() {
  if (window.scrollY > 40) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
}
window.addEventListener("scroll", onScroll);
onScroll();

// Menú móvil
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", function () {
  menuToggle.classList.toggle("active");
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("open");
  });
});

// Año dinámico
document.getElementById("year").textContent = new Date().getFullYear();

// Formulario -> WhatsApp
const form = document.getElementById("contactForm");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();
  const text =
    "Hola Fernando Echegaray 👋\n" +
    "Nombre: " + name + "\n" +
    "Teléfono: " + phone + "\n" +
    "Necesito: " + message;
  window.open(waLink(text), "_blank", "noopener");
});

// Cuenta regresiva (7 días desde la primera visita)
const countdown = document.getElementById("countdown");
const DEADLINE_KEY = "fe_promo_deadline";
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
let deadline = Number(localStorage.getItem(DEADLINE_KEY));
if (!deadline || deadline < Date.now()) {
  deadline = Date.now() + SEVEN_DAYS;
  localStorage.setItem(DEADLINE_KEY, deadline);
}

function pad(n) { return String(n).padStart(2, "0"); }

function tick() {
  const diff = deadline - Date.now();
  if (diff <= 0) {
    countdown.innerHTML = "<p>¡La promoción ha finalizado! Escríbenos por WhatsApp.</p>";
    clearInterval(timer);
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById("cd-days").textContent = pad(d);
  document.getElementById("cd-hours").textContent = pad(h);
  document.getElementById("cd-mins").textContent = pad(m);
  document.getElementById("cd-secs").textContent = pad(s);
}
const timer = setInterval(tick, 1000);
tick();

// Animación reveal al hacer scroll
const revealTargets = document.querySelectorAll(
  ".card, .price-card, .folio, .step, .section-head, .side-card"
);
revealTargets.forEach(function (el) { el.classList.add("reveal"); });

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealTargets.forEach(function (el) { observer.observe(el); });
