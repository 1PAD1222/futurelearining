const loader = document.getElementById("loader");
window.addEventListener("load", () => setTimeout(() => loader.classList.add("hidden"), 650));

const header = document.getElementById("siteHeader");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
});

menuBtn.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

mobileMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mobileMenu.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting || entry.target.dataset.done) return;
    entry.target.dataset.done = "true";
    const target = Number(entry.target.dataset.target);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 30));
    const timer = setInterval(() => {
      current = Math.min(target, current + step);
      entry.target.textContent = current + (target === 11 ? "+" : "");
      if (current >= target) clearInterval(timer);
    }, 50);
  });
}, { threshold: 0.5 });
document.querySelectorAll(".counter").forEach(el => counterObserver.observe(el));

const navLinks = [...document.querySelectorAll(".desktop-nav a")];
const sections = [...document.querySelectorAll("main section[id]")];
window.addEventListener("scroll", () => {
  const y = window.scrollY + 180;
  let current = "home";
  sections.forEach(section => {
    if (section.offsetTop <= y) current = section.id;
  });
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
});

document.querySelectorAll(".batch-tabs button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".batch-tabs button").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".batch-grid > article").forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const loginModal = document.getElementById("loginModal");
const enrollModal = document.getElementById("enrollModal");
const modalTitle = document.getElementById("modalTitle");
const modalKicker = document.getElementById("modalKicker");
const modalSubtitle = document.getElementById("modalSubtitle");

function openModal(modal) {
  document.querySelectorAll(".modal.open").forEach(item => item.classList.remove("open"));
  modal.classList.add("open");
  document.body.classList.add("modal-open");
  setTimeout(() => modal.querySelector("input, select")?.focus(), 250);
}

function closeModals() {
  document.querySelectorAll(".modal").forEach(modal => modal.classList.remove("open"));
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".login-trigger, .admin-trigger").forEach(button => {
  button.addEventListener("click", () => {
    const admin = button.dataset.login === "admin";
    modalKicker.textContent = admin ? "Administration" : "Student portal";
    modalTitle.textContent = admin ? "Admin access" : "Welcome back";
    modalSubtitle.textContent = admin ? "Secure access for Future Leaders administrators." : "Your classes, notes, and progress — all in one place.";
    openModal(loginModal);
  });
});

document.querySelectorAll(".enroll-trigger").forEach(button => {
  button.addEventListener("click", () => {
    const batch = button.dataset.batch;
    if (batch) {
      const option = [...document.getElementById("batchSelect").options].find(item => item.textContent.startsWith(batch));
      if (option) option.selected = true;
    }
    openModal(enrollModal);
  });
});

document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", closeModals));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModals(); });

const toast = document.getElementById("toast");
function showToast() {
  closeModals();
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast();
});
document.getElementById("enrollForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast();
  event.target.reset();
});
document.querySelectorAll(".notify-trigger").forEach(button => button.addEventListener("click", () => {
  modalKicker.textContent = "Online classroom";
  modalTitle.textContent = "Be first to know";
  modalSubtitle.textContent = "Sign in to receive the online classes launch update.";
  openModal(loginModal);
}));

const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
let particles = [];
let mouse = { x: -1000, y: -1000 };

function resizeCanvas() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  const count = Math.min(75, Math.floor(window.innerWidth / 18));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.22,
    r: Math.random() * 1.3 + 0.4
  }));
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("pointermove", event => { mouse = { x: event.clientX, y: event.clientY }; });
resizeCanvas();

function animateParticles() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
    if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(71,221,247,.55)";
    ctx.fill();
    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const distance = Math.hypot(p.x - q.x, p.y - q.y);
      if (distance < 105) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(54,190,229,${(1 - distance / 105) * .11})`;
        ctx.stroke();
      }
    }
    const mouseDistance = Math.hypot(p.x - mouse.x, p.y - mouse.y);
    if (mouseDistance < 130) {
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(mouse.x, mouse.y);
      ctx.strokeStyle = `rgba(185,239,100,${(1 - mouseDistance / 130) * .2})`;
      ctx.stroke();
    }
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

document.addEventListener("pointermove", event => {
  if (window.innerWidth < 900) return;
  const visual = document.querySelector(".logo-stage");
  const x = (event.clientX / window.innerWidth - .5) * 9;
  const y = (event.clientY / window.innerHeight - .5) * 9;
  visual.style.transform = `translate(${x}px, ${y}px)`;
});
