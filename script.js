/* =========================================================
   Awais Khan — Portfolio interactions
   ========================================================= */

const projects = [
  {
    id: "personal-soc-lab",
    title: "Personal SOC Lab — Splunk",
    category: "SIEM / SECURITY OPERATIONS",
    art: "dark",
    kind: "SOC LAB",
    artTitle: "Signals<br>&amp; logs"
  },
  {
    id: "linux-audit",
    title: "Linux Security Baseline Audit",
    category: "LINUX SECURITY / HARDENING",
    art: "olive",
    kind: "LINUX AUDIT",
    artTitle: "System<br>baseline"
  },
  {
    id: "pcap-webshell",
    title: "Web Shell Attack — Network Traffic Analysis",
    category: "NETWORK FORENSICS / PCAP",
    art: "pale",
    kind: "PCAP ANALYSIS",
    artTitle: "Packet<br>evidence"
  },
  {
    id: "cyber-threat-awareness",
    title: "Cyber Threat Awareness",
    category: "SECURITY AWARENESS / WEB",
    art: "sand",
    kind: "AWARENESS",
    artTitle: "Stay<br>aware."
  },
  {
    id: "soc-learning-platform",
    title: "SOC Lab — Learning Website",
    category: "CYBERSECURITY EDUCATION / COMING SOON",
    art: "olive",
    kind: "IN DEVELOPMENT",
    artTitle: "Coming<br>Soon"
  }
];

function artDetails(project) {
  if (project.id === "soc-learning-platform") {
    return `<ol class="soon-list"><li>Fundamentals</li><li>Hands-on practicals</li><li>Company infrastructure &amp; departments</li></ol>`;
  }
  if (project.id === "personal-soc-lab") {
    return `
      <div class="mock-terminal">
        <div class="term-bar"><i></i><i></i><i></i><span>splunk · ubuntu</span></div>
        <div class="term-body">
          <p><b>splunk@ubuntu</b> <span class="prompt">$</span> index=windows</p>
          <p class="dim">EventCode=4625</p>
          <p>stats count by user</p>
          <p class="status">▸ investigation in progress</p>
        </div>
      </div>`;
  }
  if (project.id === "linux-audit") {
    return `
      <div class="audit-card">
        <div class="audit-row"><i>✓</i>Accounts &amp; groups<span>review</span></div>
        <div class="audit-row"><i>✓</i>Permissions<span>check</span></div>
        <div class="audit-row"><i>✓</i>Services &amp; updates<span>review</span></div>
        <div class="audit-row"><i>✓</i>UFW firewall<span>harden</span></div>
        <div class="audit-row"><i>✓</i>Kernel settings<span>check</span></div>
      </div>`;
  }
  if (project.id === "pcap-webshell") {
    const bars = [32, 58, 44, 86, 52, 71, 36, 95, 61, 42, 78, 55, 30, 88, 64, 48, 73, 39]
      .map((h, i) => `<i style="height:${h}%;animation-delay:${(i * -0.17).toFixed(2)}s"></i>`)
      .join("");
    return `
      <div class="packet-line"></div>
      <div class="packet-visual">${bars}</div>
      <span class="packet-scan"></span>
      <span class="packet-label">TCP / HTTP / DNS</span>`;
  }
  if (project.id === "cyber-threat-awareness") {
    return `
      <div class="aware-ring"></div>
      <div class="aware-eye"></div>
      <p class="aware-tagline">Recognise threats.<br>Build safer habits.</p>`;
  }
  return "";
}

function artMarkup(project) {
  return `
    <div class="work-art art-${project.art}">
      <span class="art-code">${project.kind} / FIELD NOTES</span>
      <div class="art-inner">${artDetails(project)}</div>
      <span class="art-arrow" aria-hidden="true">↗</span>
      <span class="art-name" aria-hidden="true">${project.artTitle}</span>
    </div>`;
}

function renderProjects() {
  const grid = document.querySelector("#projectGrid");
  if (!grid) return;
  grid.innerHTML = projects
    .map((project, index) => `
      <a class="work-card reveal" style="--delay:${(index % 2) * 90}ms" href="detail.html?type=project&amp;id=${project.id}">
        ${artMarkup(project)}
        <div class="work-info">
          <div>
            <h3>${project.title}</h3>
            <p class="work-cat">${project.category}</p>
          </div>
          <span class="work-index">0${index + 1} / 0${projects.length}</span>
        </div>
      </a>`)
    .join("");
}

renderProjects();

/* ---------- Basic setup ---------- */
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const currentYear = new Date().getFullYear();
document.querySelectorAll("#year, #yearTop").forEach((node) => { node.textContent = currentYear; });

/* ---------- Smooth inertial scroll ---------- */
let lenis = null;
if (window.Lenis) {
  lenis = new Lenis({
    lerp: 0.055,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.15,
    syncTouch: false,
    syncTouchLerp: 0.085,
    touchInertiaMultiplier: 22,
    gestureOrientation: "vertical"
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

/* ---------- Header, progress, statement and portrait motion ---------- */
const header = document.querySelector("#siteHeader");
const progressBar = document.querySelector("#progressBar");
const statement = document.querySelector("#statementText");
let statementWords = [];
let motionTick = false;

if (statement) {
  statement.innerHTML = statement.textContent
    .trim()
    .split(/\s+/)
    .map((word) => `<span class="word">${word}</span>`)
    .join(" ");
  statementWords = [...statement.querySelectorAll(".word")];
}

function updateOnScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const viewport = window.innerHeight;

  if (header) header.classList.toggle("is-scrolled", scrollTop > 24);

  if (progressBar) {
    const maxScroll = document.documentElement.scrollHeight - viewport;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
    progressBar.style.width = `${(progress * 100).toFixed(2)}%`;
  }

  if (statementWords.length) {
    const rect = statement.getBoundingClientRect();
    const start = viewport * 0.82;
    const span = rect.height + viewport * 0.32;
    const amount = Math.min(1, Math.max(0, (start - rect.top) / span));
    const litCount = Math.round(amount * statementWords.length);
    statementWords.forEach((word, index) => word.classList.toggle("lit", index < litCount));
  }

  motionTick = false;
}

function requestMotionUpdate() {
  if (!motionTick) {
    motionTick = true;
    requestAnimationFrame(updateOnScroll);
  }
}

window.addEventListener("scroll", requestMotionUpdate, { passive: true });
window.addEventListener("resize", requestMotionUpdate);
if (lenis) lenis.on("scroll", requestMotionUpdate);
updateOnScroll();

/* ---------- Reveal elements as they enter ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    document.documentElement.classList.add("hero-ready");
    document.querySelectorAll(".hero .reveal").forEach((element) => element.classList.add("in"));
  });
});

/* ---------- Menu overlay ---------- */
const menuButton = document.querySelector("#menuButton");
const menuPanel = document.querySelector("#menuPanel");
const menuHeader = document.querySelector("#siteHeader");
let lastFocusedElement = null;

function openMenu() {
  if (!menuPanel || !menuButton) return;
  lastFocusedElement = document.activeElement;
  document.body.classList.add("menu-open");
  menuPanel.setAttribute("aria-hidden", "false");
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", "Close menu");
  const firstLink = menuPanel.querySelector("a");
  if (firstLink) setTimeout(() => firstLink.focus({ preventScroll: true }), 120);
}

function closeMenu(restoreFocus = true) {
  if (!menuPanel || !menuButton) return;
  const wasOpen = document.body.classList.contains("menu-open");
  document.body.classList.remove("menu-open");
  menuPanel.setAttribute("aria-hidden", "true");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  if (wasOpen && restoreFocus && lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus({ preventScroll: true });
  }
}

if (menuButton && menuPanel) {
  menuButton.addEventListener("click", () => {
    if (document.body.classList.contains("menu-open")) closeMenu();
    else openMenu();
  });

  document.addEventListener("pointerdown", (event) => {
    if (!document.body.classList.contains("menu-open")) return;
    if (menuHeader && menuHeader.contains(event.target)) return;
    closeMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("menu-open")) closeMenu();
  });
}

/* ---------- Smooth anchor navigation ---------- */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    closeMenu(false);

    if (lenis) {
      lenis.scrollTo(target, { offset: -14, duration: 1.4, easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", href);
    }
  });
});

/* ---------- Card: moves, grows and turns grey to red ---------- */
(() => {
  const $ = (id) => document.getElementById(id);
  const card = $("flipCard"), inner = $("flipInner"), a = $("slotStart"), b = $("slotEnd");
  if (!card || !inner || !a || !b) return;
  const main = card.parentElement;
  const mix = (x, y, t) => x + (y - x) * t;
  let p = null, last = performance.now();
  function frame(now) {
    const m = main.getBoundingClientRect();
    const s = a.getBoundingClientRect();
    const e = b.getBoundingClientRect();
    // Finished when the landing spot is centred on screen.
    const finish = e.top + window.scrollY + e.height / 2 - window.innerHeight / 2;
    const target = Math.min(1, Math.max(0, window.scrollY / Math.max(1, finish)));
    p = p === null ? target : p + (target - p) * (1 - Math.exp(-(now - last) / 80));
    last = now;
    const t = p * p * (3 - 2 * p);
    card.style.visibility = "visible";
    card.style.width = `${e.width}px`;
    card.style.height = `${e.height}px`;
    const cx = mix(s.left + s.width / 2, e.left + e.width / 2, t) - m.left;
    const cy = mix(s.top + s.height / 2, e.top + e.height / 2, t) - m.top;
    card.style.transform = `translate3d(${cx - e.width / 2}px, ${cy - e.height / 2}px, 0) scale(${mix(s.width / e.width, 1, t)})`;
    inner.style.transform = `rotateY(${180 * t}deg)`;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* ---------- Fade out before opening another page ---------- */
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || link.target === "_blank") return;
  if (!/(index|detail)\.html/.test(link.getAttribute("href"))) return;
  if (link.hash && link.pathname === location.pathname) return;
  event.preventDefault();
  document.body.classList.add("leaving");
  setTimeout(() => { location.href = link.href; }, 300);
});
window.addEventListener("pageshow", () => document.body.classList.remove("leaving"));
