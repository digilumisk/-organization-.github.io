// ===== テーマ切替（ダーク / ライト） =====
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function getSavedTheme() {
  try { return localStorage.getItem("theme"); } catch { return null; }
}
function saveTheme(t) {
  try { localStorage.setItem("theme", t); } catch { /* 保存できない環境は無視 */ }
}

const initialTheme =
  getSavedTheme() ||
  (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
root.setAttribute("data-theme", initialTheme);

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  saveTheme(next);
});

// ===== モバイルメニュー =====
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "✕" : "☰";
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", false);
    menuBtn.textContent = "☰";
  })
);

// ===== ヘッダーの境界線 =====
const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 10);
});

// ===== タイピングアニメーション =====
const roles = ["Frontend Developer", "UI Designer", "Student Engineer"];
const typingEl = document.getElementById("typing");
let roleIndex = 0, charIndex = 0, deleting = false;

function type() {
  const current = roles[roleIndex];
  typingEl.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(type, 80);
  } else if (!deleting) {
    deleting = true;
    setTimeout(type, 1600);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(type, 40);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, 300);
  }
}
type();

// ===== スクロールで表示（＋スキルバー） =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ===== 現在のセクションをナビでハイライト =====
const sections = document.querySelectorAll("section[id]");
const navLinks = nav.querySelectorAll("a");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) =>
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`)
        );
      }
    });
  },
  { rootMargin: "-50% 0px -50% 0px" }
);
sections.forEach((s) => sectionObserver.observe(s));

// ===== Works フィルター =====
const filterBtns = document.querySelectorAll(".filter");
const cards = document.querySelectorAll("#works-grid .card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const f = btn.dataset.filter;
    cards.forEach((card) => {
      card.classList.toggle("is-hidden", f !== "all" && card.dataset.category !== f);
    });
  });
});

// ===== フッターの年 =====
document.getElementById("year").textContent = new Date().getFullYear();
