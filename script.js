/* ===== CONFIG: buradan düzenleyin ===== */
// Konferans başlangıç tarihi ve saati (yerel saat). Placeholder değerdir.
const CONFERENCE_START = new Date("2027-01-01T09:00:00");

/* ===== ÇEVİRİLER ===== */
const T = {
  tr: {
    skip: "İçeriğe geç", menu: "MENÜ",
    nav_home: "Ana Sayfa", nav_about: "Hakkımızda", nav_committees: "Komiteler",
    nav_schedule: "Program", nav_apply: "Başvuru", nav_contact: "İletişim",
    hero_edition: "Üçüncü Dönem Konferansı", hero_date: "[Tarih]", hero_venue: "[Mekan]",
    hero_desc: "Konferans açıklaması buraya gelecek.", hero_cta: "Başvur",
    countdown_title: "Konferansa kalan süre",
    cd_days: "Gün", cd_hours: "Saat", cd_minutes: "Dakika", cd_seconds: "Saniye",
    cd_over: "Konferans başladı!",
    about_title: "Hakkımızda", about_text: "Bu bölüme konferansınızın kısa bir tanıtımını yazabilirsiniz.",
    stat_delegates: "Delege", stat_committees: "Komite", stat_years: "Yıl",
    committees_title: "Komiteler", committee_desc: "Komite açıklaması.",
    schedule_title: "Program", day1: "1. Gün", day2: "2. Gün", day3: "3. Gün",
    apply_title: "Başvuru", apply_text: "Rolünüzü seçin ve başvurunuzu tamamlayın.",
    role_delegate: "Delege", role_delegate_desc: "Bir ülkeyi temsil edin ve komite tartışmalarına katılın.",
    role_chair: "Başkanlık Kurulu", role_chair_desc: "Komiteleri yönetin ve tartışmaların verimli ilerlemesini sağlayın.",
    role_school: "Okul Heyeti", role_school_desc: "Okulunuz veya kulübünüzle birlikte katılın.",
    contact_title: "İletişim", contact_email_label: "E-posta",
    contact_location_label: "Konum", contact_social_label: "Sosyal Medya",
    form_name: "Ad Soyad", form_email: "E-posta", form_message: "Mesajınız", form_send: "Gönder",
    form_sent: "Mesajınız alındı. Teşekkürler!", form_invalid: "Lütfen tüm alanları doldurun.",
    footer_text: "PLACEHOLDER MUN · Model United Nations Konferansı",
    schedule: [
      { time: "[00:00]", title: "Kayıt" },
      { time: "[00:00]", title: "Açılış Töreni" },
      { time: "[00:00]", title: "Oturum I" },
      { time: "[00:00]", title: "Kapanış" }
    ]
  },
  en: {
    skip: "Skip to content", menu: "MENU",
    nav_home: "Home", nav_about: "About", nav_committees: "Committees",
    nav_schedule: "Schedule", nav_apply: "Apply", nav_contact: "Contact",
    hero_edition: "Third Official Session", hero_date: "[Date]", hero_venue: "[Venue]",
    hero_desc: "Conference description goes here.", hero_cta: "Apply",
    countdown_title: "Time left until the conference",
    cd_days: "Days", cd_hours: "Hours", cd_minutes: "Minutes", cd_seconds: "Seconds",
    cd_over: "The conference has started!",
    about_title: "About Us", about_text: "Write a short introduction to your conference here.",
    stat_delegates: "Delegates", stat_committees: "Committees", stat_years: "Years",
    committees_title: "Committees", committee_desc: "Committee description.",
    schedule_title: "Schedule", day1: "Day 1", day2: "Day 2", day3: "Day 3",
    apply_title: "Applications", apply_text: "Choose your role and complete your application.",
    role_delegate: "Delegate", role_delegate_desc: "Represent a country and take part in committee debates.",
    role_chair: "Chairboard", role_chair_desc: "Guide committee sessions and support constructive debate.",
    role_school: "Delegation", role_school_desc: "Take part together with your school or MUN club.",
    contact_title: "Contact", contact_email_label: "Email",
    contact_location_label: "Location", contact_social_label: "Social Media",
    form_name: "Full Name", form_email: "Email", form_message: "Your Message", form_send: "Send",
    form_sent: "Your message has been received. Thank you!", form_invalid: "Please fill in all fields.",
    footer_text: "PLACEHOLDER MUN · Model United Nations Conference",
    schedule: [
      { time: "[00:00]", title: "Registration" },
      { time: "[00:00]", title: "Opening Ceremony" },
      { time: "[00:00]", title: "Session I" },
      { time: "[00:00]", title: "Closing" }
    ]
  }
};

let currentLang = "tr";
let currentDay = 0;

/* ===== DİL ===== */
function setLanguage(lang) {
  if (!T[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (typeof T[lang][key] === "string") el.textContent = T[lang][key];
  });

  document.querySelectorAll(".flag-btn").forEach(btn => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });

  renderTimeline();
  updateCountdown();
  localStorage.setItem("lang", lang);
};

/* ===== PROGRAM ===== */
var renderTimeline = function () {
  const list = document.getElementById("timeline");
  const items = T[currentLang].schedule;
  list.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement("li");
    const time = document.createElement("time");
    time.textContent = `${item.time}  ·  ${currentDay + 1}. ${currentLang === "tr" ? "Gün" : "Day"}`;
    const title = document.createElement("span");
    title.textContent = item.title;
    li.append(time, title);
    list.appendChild(li);
  });
}

document.querySelectorAll(".tabs [role='tab']").forEach(tab => {
  tab.addEventListener("click", () => {
    currentDay = Number(tab.dataset.tab);
    document.querySelectorAll(".tabs [role='tab']").forEach(t =>
      t.setAttribute("aria-selected", String(t === tab)));
    renderTimeline();
  });
});

/* ===== GERİ SAYIM ===== */
function updateCountdown() {
  const status = document.querySelector(".countdown-status");
  const diff = CONFERENCE_START - new Date();
  const set = (k, v) => {
    const el = document.querySelector(`[data-cd="${k}"]`);
    if (el) el.textContent = String(v).padStart(2, "0");
  };

  if (diff <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(k => set(k, 0));
    status.textContent = T[currentLang].cd_over;
    return;
  }
  const s = Math.floor(diff / 1000);
  set("days", Math.floor(s / 86400));
  set("hours", Math.floor((s % 86400) / 3600));
  set("minutes", Math.floor((s % 3600) / 60));
  set("seconds", s % 60);
  status.textContent = "";
}
setInterval(updateCountdown, 1000);

/* ===== FORM ===== */
document.getElementById("contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target;
  const status = document.getElementById("form-status");
  if (!form.checkValidity()) {
    status.textContent = T[currentLang].form_invalid;
    return;
  }
  // Placeholder: gerçek gönderim için bir backend veya form servisi bağlayın.
  status.textContent = T[currentLang].form_sent;
  form.reset();
});

/* ===== MOBİL MENÜ ===== */
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

/* ===== BAŞLAT ===== */
document.querySelectorAll(".flag-btn").forEach(btn =>
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));

const saved = localStorage.getItem("lang");
setLanguage(saved && T[saved] ? saved : "tr");

/* ===== TEMA ===== */
const themeBtn = document.getElementById("theme-toggle");
function currentTheme() {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr) return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.setAttribute("aria-label", theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç");
  localStorage.setItem("theme", theme);
}
themeBtn.addEventListener("click", () => {
  applyTheme(currentTheme() === "dark" ? "light" : "dark");
});

/* ===== KAYDIRMA ANİMASYONLARI ===== */
function setupReveal() {
  const targets = [
    ...document.querySelectorAll(".section, .countdown, .site-footer"),
    ...document.querySelectorAll(".card, .stat, .contact-info li, .timeline li")
  ];
  // Aynı grup içindeki kartlara kademeli gecikme
  document.querySelectorAll(".cards, .stats, .contact-info, .timeline").forEach(group => {
    [...group.children].forEach((child, i) => {
      child.style.setProperty("--d", `${Math.min(i, 6) * 90}ms`);
    });
  });
  targets.forEach(el => el.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  targets.forEach(el => { if (!el.classList.contains("in")) io.observe(el); });
}
setupReveal();

// Program sekmesi değişince yeni öğeleri de göster
const origRender = renderTimeline;
renderTimeline = function () {
  origRender();
  const items = document.querySelectorAll("#timeline li");
  items.forEach((li, i) => {
    li.classList.add("reveal");
    li.style.setProperty("--d", `${i * 90}ms`);
    requestAnimationFrame(() => setTimeout(() => li.classList.add("in"), 30));
  });
};
renderTimeline();
