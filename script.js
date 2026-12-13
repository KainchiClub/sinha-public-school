// Replace with Sinha Public School's official WhatsApp number (with country code 91)
const SCHOOL_WHATSAPP = "919800000000";

const noticesData = [
  {
    date: "13 DEC 2026 • EXAMINATION CELL",
    title: "Winter Term Exam Admit Cards & Fee Clearance Notice",
    desc: "Parents are requested to ensure tuition fees up to November are cleared before collecting Winter Term admit cards."
  },
  {
    date: "10 DEC 2026 • ACADEMIC OFFICE",
    title: "New Session Admissions Open (Nursery to Class IX)",
    desc: "Registration forms for Academic Session 2026–27 are available at the school office and via the online admission enquiry form."
  },
  {
    date: "05 DEC 2026 • CAMPUS HEALTH & SAFETY",
    title: "Winter Uniform & Morning Assembly Schedule",
    desc: "Students must report in neat peach-pink uniform shirt, navy-blue tunic/trousers, school belt, and ID card by 8:45 AM."
  }
];

let feeLedger = [
  { month: "April – June 2026 (Q1)", head: "Admission & Tuition Fee", amount: "₹5,400", receipt: "RCP-1024 (12 Apr)", status: "Paid", ok: true },
  { month: "July – September 2026 (Q2)", head: "Tuition & Lab Fee", amount: "₹5,400", receipt: "RCP-1492 (10 Jul)", status: "Paid", ok: true },
  { month: "October – November 2026", head: "Monthly Tuition Fee", amount: "₹3,600", receipt: "RCP-1830 (08 Nov)", status: "Paid", ok: true },
  { month: "December 2026", head: "Monthly Tuition Fee", amount: "₹1,800", receipt: "Pending", status: "Due", ok: false }
];

const examResults = [
  { subject: "English Literature & Grammar", max: 100, obtained: 89, grade: "A+", remark: "Excellent comprehension" },
  { subject: "Mathematics", max: 100, obtained: 92, grade: "A+", remark: "Strong problem solving" },
  { subject: "General Science", max: 100, obtained: 86, grade: "A", remark: "Very good lab work" },
  { subject: "Social Studies", max: 100, obtained: 85, grade: "A", remark: "Consistent performance" },
  { subject: "Hindi / Sanskrit", max: 100, obtained: 90, grade: "A+", remark: "Neat presentation" }
];

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2200);
}

// Render Notices
function renderNotices() {
  const list = document.getElementById("noticeList");
  if (!list) return;
  list.innerHTML = noticesData
    .map(
      (n) => `
      <article class="notice-item">
        <small>${n.date}</small>
        <strong>${n.title}</strong>
        <p>${n.desc}</p>
      </article>
    `
    )
    .join("");
}

// Render Fee Ledger
function renderFees() {
  const tbody = document.getElementById("feeTableBody");
  if (!tbody) return;
  tbody.innerHTML = feeLedger
    .map(
      (f) => `
      <tr>
        <td><strong>${f.month}</strong></td>
        <td>${f.head}</td>
        <td>${f.amount}</td>
        <td>${f.receipt}</td>
        <td><span class="status-pill ${f.ok ? "ok" : "pending"}">${f.status}</span></td>
      </tr>
    `
    )
    .join("");
}

// Render Results
function renderResults() {
  const tbody = document.getElementById("resultTableBody");
  if (!tbody) return;
  tbody.innerHTML = examResults
    .map(
      (r) => `
      <tr>
        <td><strong>${r.subject}</strong></td>
        <td>${r.max}</td>
        <td>${r.obtained}</td>
        <td><strong>${r.grade}</strong></td>
        <td>${r.remark}</td>
      </tr>
    `
    )
    .join("");
}

// Hero Campus Image Switcher
document.querySelectorAll(".sc-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".sc-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const img = document.getElementById("heroShowcaseImg");
    const cap = document.getElementById("heroShowcaseCaption");
    if (img) {
      img.onerror = function () {
        this.onerror = null;
        this.src = tab.dataset.fallback;
      };
      img.src = tab.dataset.img;
    }
    if (cap) cap.textContent = tab.dataset.caption;
  });
});

// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    mobileNav.classList.toggle("open");
  });
  mobileNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => mobileNav.classList.remove("open"));
  });
}

// Parent Portal Modal Open/Close
const portalModal = document.getElementById("portalModal");
const portalBackdrop = document.getElementById("portalBackdrop");

function openPortal() {
  portalModal?.classList.add("open");
  portalModal?.setAttribute("aria-hidden", "false");
  portalBackdrop?.classList.add("open");
  mobileNav?.classList.remove("open");
}

function closePortal() {
  portalModal?.classList.remove("open");
  portalModal?.setAttribute("aria-hidden", "true");
  portalBackdrop?.classList.remove("open");
}

["openPortalBtn", "mobilePortalBtn", "heroPortalBtn", "calendarPortalBtn", "footerPortalBtn"].forEach((id) => {
  document.getElementById(id)?.addEventListener("click", openPortal);
});
document.getElementById("closePortalBtn")?.addEventListener("click", closePortal);
portalBackdrop?.addEventListener("click", closePortal);

// Parent Portal Login (PIN: 1234)
const loginForm = document.getElementById("portalLoginForm");
const loginView = document.getElementById("portalLoginView");
const dashboardView = document.getElementById("portalDashboardView");
const loginError = document.getElementById("loginError");

loginForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const admNo = (document.getElementById("loginAdmNo")?.value || "").trim().toUpperCase() || "SPS-104";
  const pin = (document.getElementById("loginPin")?.value || "").trim();

  if (pin !== "1234") {
    if (loginError) loginError.textContent = "Invalid PIN. Please enter demo PIN 1234.";
    return;
  }

  if (loginError) loginError.textContent = "";
  document.getElementById("stMetaDisplay").textContent = `Admission No: ${admNo} • Father: Mr. Rajesh Kumar • Roll No: 12`;
  loginView?.classList.add("hidden");
  dashboardView?.classList.remove("hidden");
  showToast("Parent Portal Unlocked");
});

document.getElementById("portalLogoutBtn")?.addEventListener("click", () => {
  dashboardView?.classList.add("hidden");
  loginView?.classList.remove("hidden");
  showToast("Logged out of Parent Portal");
});

// Portal Inner Tabs
document.querySelectorAll(".p-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".p-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const target = tab.dataset.ptab;
    document.querySelectorAll(".p-panel").forEach((p) => p.classList.remove("active"));
    document.getElementById(`panel-${target}`)?.classList.add("active");
  });
});

// Admin Demo Actions inside Portal
document.getElementById("markDecPaidBtn")?.addEventListener("click", () => {
  const decRow = feeLedger[feeLedger.length - 1];
  if (decRow && !decRow.ok) {
    decRow.ok = true;
    decRow.status = "Paid";
    decRow.receipt = "RCP-2041 (Today)";
    renderFees();
    document.getElementById("feePaidTotal").textContent = "₹16,200";
    document.getElementById("feeDueTotal").textContent = "₹0";
    showToast("December fee marked as Paid!");
  } else {
    showToast("All dues are already cleared.");
  }
});

document.getElementById("publishNoticeBtn")?.addEventListener("click", () => {
  const input = document.getElementById("newNoticeInput");
  const text = (input?.value || "").trim();
  if (!text) {
    showToast("Please type a notice first");
    return;
  }
  noticesData.unshift({
    date: "JUST NOW • PRINCIPAL OFFICE",
    title: text,
    desc: "Published directly via Sinha Public School Digital Notice Board."
  });
  renderNotices();
  input.value = "";
  showToast("Notice published live on website!");
});

// Admission Enquiry Form -> WhatsApp
document.getElementById("enquiryForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const student = document.getElementById("enqStudent")?.value.trim();
  const studentClass = document.getElementById("enqClass")?.value;
  const phone = document.getElementById("enqPhone")?.value.trim();
  const note = document.getElementById("enqNote")?.value.trim();

  const message =
    `Hello Sinha Public School (Madhubani, Purnia),\n` +
    `New Admission / Parent Enquiry:\n` +
    `• Student Name: ${student}\n` +
    `• Class: ${studentClass}\n` +
    `• Parent Mobile: ${phone}\n` +
    (note ? `• Note: ${note}` : "");

  const status = document.getElementById("enquiryStatus");
  if (status) status.textContent = "Enquiry prepared! Opening WhatsApp...";
  showToast("Opening WhatsApp with enquiry details");

  const waUrl = `https://wa.me/${SCHOOL_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank", "noopener");
});

renderNotices();
renderFees();
renderResults();
