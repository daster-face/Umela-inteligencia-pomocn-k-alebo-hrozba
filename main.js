// 1. Переключение режима «Pomocník / Hrozba»
const html = document.documentElement;
const slovo = document.getElementById("slovo");
const modeSubtitle = document.getElementById("mode-subtitle");
const btnHelp = document.getElementById("btn-help");
const btnThreat = document.getElementById("btn-threat");
const proBox = document.querySelector(".pro");
const conBox = document.querySelector(".con");

const subtitles = {
  help: "Šetrí čas, vysvetľuje učivo a pomáha v medicíne aj v práci – ak ju používame zodpovedne.",
  threat: "Nepravdivé odpovede, deepfaky a strata súkromia – riziká, na ktoré si musíme dávať pozor."
};

function setMode(mode) {
  const isThreat = mode === "threat";

  html.classList.toggle("threat", isThreat);
  if (slovo) slovo.textContent = isThreat ? "hrozba" : "pomocník";
  if (modeSubtitle) modeSubtitle.textContent = isThreat ? subtitles.threat : subtitles.help;

  if (btnHelp && btnThreat) {
    btnHelp.classList.toggle("active", !isThreat);
    btnThreat.classList.toggle("active", isThreat);
  }

  if (proBox && conBox) {
    proBox.classList.toggle("highlighted", !isThreat);
    conBox.classList.toggle("highlighted", isThreat);
  }
}

if (btnHelp) btnHelp.addEventListener("click", () => setMode("help"));
if (btnThreat) btnThreat.addEventListener("click", () => setMode("threat"));
setMode("help");

// 2. Вкладки «Kde ju používame?» с поддержкой клавиатуры
const tabs = Array.from(document.querySelectorAll(".tab"));
const panels = document.querySelectorAll(".panel");

function activateTab(tab) {
  if (!tab || !tab.dataset.tab) return;
  const targetPanel = document.getElementById(tab.dataset.tab);
  if (!targetPanel) return;

  tabs.forEach((t) => {
    t.classList.remove("active");
    t.setAttribute("aria-selected", "false");
  });
  panels.forEach((p) => p.classList.remove("active"));

  tab.classList.add("active");
  tab.setAttribute("aria-selected", "true");
  targetPanel.classList.add("active");
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));

  tab.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      const next = tabs[(index + 1) % tabs.length];
      next.focus();
      activateTab(next);
    } else if (e.key === "ArrowLeft") {
      const prev = tabs[(index - 1 + tabs.length) % tabs.length];
      prev.focus();
      activateTab(prev);
    }
  });
});

// 3. Прогресс прокрутки и активный пункт навигации
const progress = document.getElementById("progress");
const sections = Array.from(document.querySelectorAll("section[id]"));
const navLinks = Array.from(document.querySelectorAll("nav a"));

function updateScrollUI() {
  const hore = window.scrollY || document.documentElement.scrollTop;
  const vyska = document.documentElement.scrollHeight - document.documentElement.clientHeight;

  if (progress) {
    const percent = vyska > 0 ? Math.min(100, Math.max(0, (hore / vyska) * 100)) : 0;
    progress.style.width = percent + "%";
  }

  let currentId = "";
  sections.forEach((section) => {
    if (vyska > 0 && hore + 160 >= vyska) {
      currentId = section.id;
    } else if (hore >= section.offsetTop - 150) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// 4. Плавное появление секций при скролле
const revealTargets = document.querySelectorAll("section");
revealTargets.forEach((s) => s.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const pozorovatel = new IntersectionObserver(
    (zaznamy, obs) => {
      zaznamy.forEach((z) => {
        if (z.isIntersecting) {
          z.target.classList.add("visible");
          obs.unobserve(z.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealTargets.forEach((s) => pozorovatel.observe(s));
} else {
  revealTargets.forEach((s) => s.classList.add("visible"));
}

// 5. Плавное свечение за курсором
const svetlo = document.getElementById("svetlo");
if (svetlo && window.matchMedia("(hover: hover)").matches) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;

  document.addEventListener(
    "mousemove",
    (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    },
    { passive: true }
  );

  function animateLight() {
    currentX += (mouseX - currentX) * 0.12;
    currentY += (mouseY - currentY) * 0.12;
    svetlo.style.left = currentX + "px";
    svetlo.style.top = currentY + "px";
    requestAnimationFrame(animateLight);
  }

  animateLight();
}
