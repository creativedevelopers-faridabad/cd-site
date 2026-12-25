/* =========================================================
   Creative Developers — site interactions
   ========================================================= */

// ---- CONFIG -------------------------------------------------
// Paste the Google Apps Script Web App URL here (see README.md
// for the step-by-step setup). Until you do, the form will show
// a friendly error instead of failing silently.
const SHEET_ENDPOINT_URL = "https://script.google.com/macros/s/AKfycbyiI3a9hCeDJeokqiBaPHNKh64NFUidISWS4RvNclSFeuxhNqcaiCX8Vg0A4MIB_V9jkQ/exec";
// --------------------------------------------------------------

document.getElementById("year").textContent = new Date().getFullYear();

// ---- Courses grid ----
const courses = [
  ["Language", "C", "Programming fundamentals & logic building"],
  ["Language", "C++", "OOP concepts and problem solving"],
  ["Backend", "Java", "Core & advanced Java for enterprise apps"],
  ["Backend", "Python", "Scripting, automation & app development"],
  ["Backend", "PHP & MySQL", "Server-side apps with relational data"],
  ["Frontend", "HTML5", "Semantic, modern web markup"],
  ["Frontend", "CSS3", "Responsive, production-grade styling"],
  ["Frontend", "JavaScript", "Core language behind every web app"],
  ["Backend", "Node.js", "JavaScript on the server"],
  ["Frontend", "React.js", "Component-driven user interfaces"],
  ["Backend", "Express.js", "Fast, minimal Node.js APIs"],
  ["Database", "MongoDB", "NoSQL data for modern web apps"],
  ["Office", "MS-Office", "Word, Excel & PowerPoint essentials"],
  ["Data", "Advanced Excel", "Formulas, dashboards & automation"],
  ["Database", "SQL", "Querying & managing relational data"],
  ["Data", "PowerBI", "Business intelligence & reporting"],
  ["Backend", "JSP & Servlet", "Java-based dynamic web pages"],
  ["Frontend", "BootStrap", "Rapid responsive UI building"],
  ["Marketing", "Digital Marketing", "SEO, ads & social media growth"],
];

const grid = document.getElementById("courseGrid");
const featured = grid && grid.dataset.featured ? grid.dataset.featured.split(",") : null;
const shown = featured ? courses.filter((c) => featured.includes(c[1])) : courses;
if (grid) grid.innerHTML = shown.map(([tag, name, desc]) => `
  <div class="course-card">
    <span class="tag">${tag}</span>
    <h4>${name}</h4>
    <p>${desc}</p>
  </div>
`).join("");

// ---- Hero terminal typing animation ----
const lines = [
  'student.skills.push("MERN"); ',
  'student.skills.push("Java"); ',
  'student.skills.push("Python"); ',
  'student.skills.push("Power BI"); ',
  'student.placed = true; ✅',
];
const typedEl = document.getElementById("typedLine");
let li = 0, ci = 0, deleting = false;

function typeLoop() {
  const current = lines[li];
  if (!deleting) {
    ci++;
    typedEl.textContent = current.slice(0, ci);
    if (ci === current.length) {
      deleting = true;
      setTimeout(typeLoop, li === lines.length - 1 ? 1800 : 1100);
      return;
    }
  } else {
    ci--;
    typedEl.textContent = current.slice(0, ci);
    if (ci === 0) {
      deleting = false;
      li = (li + 1) % lines.length;
    }
  }
  setTimeout(typeLoop, deleting ? 22 : 38);
}
if (typedEl) typeLoop();

// ---- Mobile nav toggle ----
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
    navLinks.style.cssText += "display:flex;position:absolute;top:76px;left:0;right:0;background:#fff;flex-direction:column;padding:20px 28px;gap:18px;border-bottom:1px solid #E3E4E6;";
  });
}

// ---- Enquiry form submission -> Google Sheets ----
const form = document.getElementById("enquiryForm");
const status = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/;
const todayISO = new Date().toISOString().slice(0, 10);
document.querySelectorAll('input[type="email"]').forEach((i) => { i.pattern = "[^@\\s]+@[^@\\s]+\\.[A-Za-z]{2,}"; i.title = "Enter a valid email address, like name@example.com"; });
document.querySelectorAll('input[data-min="today"]').forEach((i) => { i.min = todayISO; });
const sd = document.getElementById("sdate"), ed = document.getElementById("edate");
if (sd && ed) sd.addEventListener("change", () => { ed.min = sd.value || todayISO; });

function validateForm(f) {
  const email = f.querySelector('[name="Email"]');
  if (email && !EMAIL_RE.test(email.value.trim())) return "Please enter a valid email address.";
  const consent = f.querySelector('[name="Consent"]');
  if (consent && !consent.checked) return "Please accept the privacy policy to continue.";
  if (sd && ed && ed.value && sd.value && ed.value < sd.value) return "The end date cannot be before the start date.";
  return "";
}

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.className = "form-status";
  status.textContent = "";
  const problem = validateForm(form);
  if (problem) { status.className = "form-status err"; status.textContent = problem; return; }

  if (SHEET_ENDPOINT_URL.includes("PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE")) {
    status.className = "form-status err";
    status.textContent = "Form isn't connected to Google Sheets yet — see README.md for the 5-minute setup.";
    return;
  }

  const data = Object.fromEntries(new FormData(form).entries());
  if (data.website) return;
  data["Source Page"] = location.pathname.split("/").pop() || "index.html";
  data["Submitted At"] = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting...";

  try {
    await fetch(SHEET_ENDPOINT_URL, {
      method: "POST",
      mode: "no-cors", // Apps Script web apps don't return CORS headers to fetch
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data),
    });
    // no-cors gives an opaque response, so we optimistically assume success
    status.className = "form-status ok";
    status.textContent = "Thanks! Your enquiry has been received — we'll reach out shortly.";
    form.reset();
  } catch (err) {
    status.className = "form-status err";
    status.textContent = "Something went wrong. Please call/WhatsApp us at 92667 41889 instead.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Submit enquiry";
  }
});

const q=document.getElementById("q"),cat=document.getElementById("cat");
if(q){const f=()=>document.querySelectorAll(".item").forEach(i=>i.hidden=!(i.textContent.toLowerCase().includes(q.value.toLowerCase())&&(!cat.value||i.dataset.c===cat.value)));q.oninput=cat.onchange=f;}

/* Cookie consent (Google tag runs in denied mode until accepted) */
(function cdConsent() {
  const KEY = "cd_cookie_consent";
  const set = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const apply = (v) => { const s = v === "granted" ? "granted" : "denied"; if (window.gtag) gtag("consent", "update", { ad_storage: s, analytics_storage: s, ad_user_data: s, ad_personalization: s }); };
  function show() {
    if (document.getElementById("cookieBanner")) return;
    const b = document.createElement("div");
    b.id = "cookieBanner"; b.className = "cookie-banner"; b.setAttribute("role", "dialog"); b.setAttribute("aria-label", "Cookie consent");
    b.innerHTML = '<p>We use Google analytics and advertising cookies to understand how the site is used. You can accept or reject them. See our <a href="privacy-policy.html"><u>privacy policy</u></a>.</p><div><button class="btn btn-primary" data-c="granted">Accept</button> <button class="btn btn-outline" data-c="denied">Reject</button></div>';
    b.addEventListener("click", (e) => { const v = e.target.dataset && e.target.dataset.c; if (!v) return; set(v); apply(v); b.remove(); });
    document.body.appendChild(b);
  }
  const saved = get();
  if (saved) apply(saved); else show();
  document.querySelectorAll("[data-cookie-settings]").forEach((el) => el.addEventListener("click", (e) => { e.preventDefault(); show(); }));
})();
