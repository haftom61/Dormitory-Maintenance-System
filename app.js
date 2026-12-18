/* ============================================================
   app.js — Mekelle University DormCare
   Data + Auth + Tickets + Schedule + UI + i18n + Nav + Slideshow
   ============================================================ */

/* ============ Low-level storage ============ */
const DB = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) {
    localStorage.removeItem(key);
  },
};

/* ============ i18n ============ */
const I18N = {
  en: {
    nav_home: "Home",
    nav_report: "Report Issue",
    nav_schedule: "Schedule",
    nav_emergency: "Emergency",
    nav_profile: "Profile",
    nav_admin: "Admin",
    nav_logout: "Logout",
    nav_login: "Login",
    nav_more: "Quick Links",
    nav_register: "Register",
    status_pending: "Pending",
    status_in_progress: "In Progress",
    status_resolved: "Resolved",
    status_cancelled: "Cancelled",
    urgency_low: "Low",
    urgency_medium: "Medium",
    urgency_high: "High",
    urgency_emergency: "Emergency",
    type_plumbing: "Plumbing",
    type_electrical: "Electrical",
    type_furniture: "Furniture",
    type_bathroom: "Bathroom/Shower",
    type_pest: "Pest Control",
    type_room_change: "Room Change Request",
    type_other: "Other",
    btn_view: "View",
    btn_save: "Save",
    btn_cancel: "Cancel",
    btn_submit: "Submit",
    btn_back: "Back",
    btn_call_now: "Call Now",
    btn_report_new: "Report New Issue",
    btn_view_profile: "View profile",
    btn_emergency_contact: "Emergency Contact",
    form_first_name: "First Name",
    form_last_name: "Last Name",
    form_email: "Email Address",
    form_phone: "Phone Number",
    form_student_id: "Student ID",
    form_major: "Major",
    form_password: "Password",
    form_confirm_password: "Confirm Password",
    form_building: "Building",
    form_room: "Room Number",
    form_issue_type: "Issue Type",
    form_urgency: "Urgency Level",
    form_issue_title: "Issue Title",
    form_description: "Detailed Description",
    form_instructions: "Special Instructions",
    form_photos: "Upload Photos (Optional)",
    form_time_slots: "Best Time to Access",
    section_issue_details: "Issue Details",
    section_location: "Location Information",
    section_additional: "Additional Information",
    heading_personal: "Personal Information",
    heading_dorm: "Dormitory Information",
    heading_notifications: "Notification Preferences",
    heading_ticket_desc: "Description",
    heading_ticket_timeline: "Status Timeline",
    heading_staff_notes: "Staff Notes",
    heading_staff_actions: "Staff Actions",
    heading_quick_links: "Quick Links",
    heading_support: "Support",
    footer_help: "Help Center",
    footer_guide: "Maintenance Guide",
    footer_staff: "Contact Staff",
    footer_feedback: "Feedback",
    footer_status: "System Status",
    chart_buildings: "Tickets by Building",
    chart_status: "Status Distribution",
    chart_weekly: "Tickets per Week",
  },
  ti: {
    nav_home: "መነሻ",
    nav_report: "ጸገም ሓብር",
    nav_schedule: "መደብ",
    nav_emergency: "ህጹጽ",
    nav_profile: "መግለጺ",
    nav_admin: "ኣስተዳዳሪ",
    nav_logout: "ውጻእ",
    nav_login: "እቶ",
    nav_more: "ቅልጡፍ መላግቦ",
    nav_register: "ተመዝገብ",
    status_pending: "ኣብ ትጽቢት",
    status_in_progress: "ኣብ ስራሕ",
    status_resolved: "ተፈቲሑ",
    status_cancelled: "ተሰሪዙ",
    urgency_low: "ትሑት",
    urgency_medium: "ማእከላይ",
    urgency_high: "ልዑል",
    urgency_emergency: "ህጹጽ",
    type_plumbing: "ፓምፕ",
    type_electrical: "ኤለክትሪክ",
    type_furniture: "ፈርኒቸር",
    type_bathroom: "ባዝን/ሻወር",
    type_pest: "ትርፊ ምቁጽጻር",
    type_room_change: "ለውጢ ክፍሊ",
    type_other: "ካልእ",
    btn_view: "ርአ",
    btn_save: "ኣቐምጥ",
    btn_cancel: "ሰርዝ",
    btn_submit: "ኣእቱ",
    btn_back: "ተመለስ",
    btn_call_now: "ሕጂ ደውል",
    btn_report_new: "ሓድሽ ጸገም ሓብር",
    btn_view_profile: "መግለጺ ርአ",
    btn_emergency_contact: "ቁጽሪ ህጹጽ",
    form_first_name: "ቀዳማይ ስም",
    form_last_name: "ናይ መወዳእታ ስም",
    form_email: "ኢመይል",
    form_phone: "ቁጽሪ ተሌፎን",
    form_student_id: "መለለዪ ተማሃራይ",
    form_major: "ዓይነት ትምህርቲ",
    form_password: "መሕለፊ ቃል",
    form_confirm_password: "መሕለፊ ቃል ኣረጋግጽ",
    form_building: "ህንጻ",
    form_room: "ቁጽሪ ክፍሊ",
    form_issue_type: "ዓይነት ጸገም",
    form_urgency: "ደረጃ ህጹጽነት",
    form_issue_title: "ኣርእስቲ ጸገም",
    form_description: "ዝርዝር መግለጺ",
    form_instructions: "ፍሉይ መምርሒ",
    form_photos: "ፎቶ ጽዓን (ኣማራጺ)",
    form_time_slots: "ዝበለጸ ግዜ ምብጻሕ",
    section_issue_details: "ዝርዝር ጸገም",
    section_location: "ቦታ",
    section_additional: "ተወሳኺ ሓበሬታ",
    heading_personal: "ብሕታዊ ሓበሬታ",
    heading_dorm: "ሓበሬታ ዶርም",
    heading_notifications: "ምሕባር መስርሕ",
    heading_ticket_desc: "መግለጺ",
    heading_ticket_timeline: "ሰዓት ተራ",
    heading_staff_notes: "ማስታወሻ ሰራሕተኛ",
    heading_staff_actions: "ተግባር ሰራሕተኛ",
    heading_quick_links: "ቅልጡፍ መላግቦ",
    heading_support: "ደገፍ",
    footer_help: "ማእከል ሓገዝ",
    footer_guide: "መምርሒ ጽገና",
    footer_staff: "ኣትርኹ ሰራሕተኛ",
    footer_feedback: "ምምላስ",
    footer_status: "ኩነታት ስርዓት",
    chart_buildings: "ጸገማት ብህንጻ",
    chart_status: "ኩነታት ጸገማት",
    chart_weekly: "ጸገማት ብሰሙን",
  },
  am: {
    nav_home: "መነሻ",
    nav_report: "ችግር ያመልክቱ",
    nav_schedule: "መርሃ ግብር",
    nav_emergency: "አደጋ",
    nav_profile: "መገለጫ",
    nav_admin: "አስተዳዳሪ",
    nav_logout: "ውጣ",
    nav_login: "ግባ",
    nav_more: "ፈጣን አገናኞች",
    nav_register: "ተመዝገብ",
    status_pending: "በመጠባበቅ ላይ",
    status_in_progress: "በሂደት ላይ",
    status_resolved: "ተፈትቷል",
    status_cancelled: "ተሰርዟል",
    urgency_low: "ዝቅተኛ",
    urgency_medium: "መካከለኛ",
    urgency_high: "ከፍተኛ",
    urgency_emergency: "አደጋ",
    type_plumbing: "ቧንቧ",
    type_electrical: "ኤሌክትሪክ",
    type_furniture: "የቤት ዕቃ",
    type_bathroom: "ባኞ/ሻወር",
    type_pest: "ተባይ መቆጣጠር",
    type_room_change: "የክፍል ለውጥ",
    type_other: "ሌላ",
    btn_view: "ተመልከት",
    btn_save: "አስቀምጥ",
    btn_cancel: "ሰርዝ",
    btn_submit: "አስገባ",
    btn_back: "ተመለስ",
    btn_call_now: "አሁን ደውል",
    btn_report_new: "አዲስ ችግር አመልክት",
    btn_view_profile: "መገለጫ ተመልከት",
    btn_emergency_contact: "የአደጋ ቁጥር",
    form_first_name: "የመጀመሪያ ስም",
    form_last_name: "የአያት ስም",
    form_email: "ኢሜይል",
    form_phone: "የስልክ ቁጥር",
    form_student_id: "የተማሪ መለያ",
    form_major: "ዋና ትምህርት",
    form_password: "የይለፍ ቃል",
    form_confirm_password: "የይለፍ ቃል አረጋግጥ",
    form_building: "ህንጻ",
    form_room: "የክፍል ቁጥር",
    form_issue_type: "የችግር ዓይነት",
    form_urgency: "የአጣዳፊነት ደረጃ",
    form_issue_title: "የችግር ርዕስ",
    form_description: "ዝርዝር መግለጫ",
    form_instructions: "ልዩ መመሪያ",
    form_photos: "ፎቶ ይጫኑ (አማራጭ)",
    form_time_slots: "ለመጎብኘት የተሻለ ጊዜ",
    section_issue_details: "የችግር ዝርዝር",
    section_location: "የቦታ መረጃ",
    section_additional: "ተጨማሪ መረጃ",
    heading_personal: "የግል መረጃ",
    heading_dorm: "የዶርም መረጃ",
    heading_notifications: "የማሳወቂያ ምርጫዎች",
    heading_ticket_desc: "መግለጫ",
    heading_ticket_timeline: "የሁኔታ የጊዜ መስመር",
    heading_staff_notes: "የሰራተኛ ማስታወሻዎች",
    heading_staff_actions: "የሰራተኛ ተግባራት",
    heading_quick_links: "ፈጣን አገናኞች",
    heading_support: "ድጋፍ",
    footer_help: "የእርዳታ ማዕከል",
    footer_guide: "የጥገና መመሪያ",
    footer_staff: "ሰራተኛ ያግኙ",
    footer_feedback: "አስተያየት",
    footer_status: "የስርዓት ሁኔታ",
    chart_buildings: "በህንጻ የተከፋፈሉ ችግሮች",
    chart_status: "የችግር ሁኔታ ስርጭት",
    chart_weekly: "በሳምንት ችግሮች",
  },
};

function t(key) {
  const lang = DB.get("mu_lang", "en");
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (val) el.textContent = val;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
    const key = el.getAttribute("data-i18n-placeholder");
    const val = t(key);
    if (val) el.placeholder = val;
  });
}

/* ============ Announcements ============ */
const ANNOUNCEMENTS = [
  {
    id: 1,
    text: "Scheduled water shutdown this Friday 9AM–2PM in Hidase 2.",
    date: "2025-01-20",
    active: true,
  },
];
window.ANNOUNCEMENTS = ANNOUNCEMENTS;

/* ============ Auth ============ */
const Auth = {
  users() {
    return DB.get("mu_users", []);
  },
  saveUsers(list) {
    DB.set("mu_users", list);
  },

  register(user) {
    const users = this.users();
    if (users.find((u) => u.email.toLowerCase() === user.email.toLowerCase()))
      return { ok: false, error: "An account with this email already exists." };
    if (user.id && users.find((u) => u.id === user.id))
      return { ok: false, error: "This Student ID is already registered." };
    const newUser = Object.assign(
      { role: "student", createdAt: Date.now() },
      user,
    );
    users.push(newUser);
    this.saveUsers(users);
    return { ok: true, user: newUser };
  },

  login(email, password) {
    const user = this.users().find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password,
    );
    if (!user) return { ok: false, error: "Invalid email or password." };
    DB.set("mu_session", { id: user.id, email: user.email, role: user.role });
    return { ok: true, user };
  },

  logout() {
    DB.remove("mu_session");
    location.href = "login.html";
  },

  current() {
    const s = DB.get("mu_session", null);
    if (!s) return null;
    return this.users().find((u) => u.id === s.id) || null;
  },

  isLoggedIn() {
    return !!this.current();
  },

  requireLogin() {
    if (!this.isLoggedIn()) {
      const next = encodeURIComponent(
        location.pathname.split("/").pop() + location.search,
      );
      location.href = "login.html?next=" + next;
      return false;
    }
    return true;
  },

  requireStaff() {
    if (!this.requireLogin()) return false;
    const u = this.current();
    if (!u || u.role !== "staff") {
      alert("This page is for maintenance staff only.");
      location.href = "dashboard2.html";
      return false;
    }
    return true;
  },

  update(patch) {
    const s = DB.get("mu_session", null);
    if (!s) return false;
    const users = this.users();
    const i = users.findIndex((u) => u.id === s.id);
    if (i === -1) return false;
    users[i] = Object.assign({}, users[i], patch);
    this.saveUsers(users);
    return true;
  },
};

/* ============ Tickets ============ */
const Tickets = {
  all() {
    return DB.get("mu_tickets", []);
  },
  save(list) {
    DB.set("mu_tickets", list);
  },

  nextId() {
    const year = new Date().getFullYear();
    const list = this.all();
    let max = 0;
    list.forEach((tk) => {
      const m = /^MU-(\d{4})-(\d+)$/.exec(tk.id || "");
      if (m && m[1] === String(year)) max = Math.max(max, parseInt(m[2], 10));
    });
    return "MU-" + year + "-" + String(max + 1).padStart(4, "0");
  },

  add(ticket) {
    const list = this.all();
    const now = Date.now();
    const tObj = {
      id: ticket.id || this.nextId(),
      userId: ticket.userId,
      type: ticket.type,
      urgency: ticket.urgency,
      title: ticket.title,
      description: ticket.description,
      building: ticket.building,
      room: ticket.room,
      specificLocation: ticket.specificLocation || "",
      photos: ticket.photos || [],
      timeSlots: ticket.timeSlots || [],
      instructions: ticket.instructions || "",
      status: "pending",
      staffNotes: [],
      createdAt: now,
      updatedAt: now,
      history: [{ status: "pending", at: now, note: "Request submitted" }],
    };
    list.unshift(tObj);
    this.save(list);
    return tObj;
  },

  byId(id) {
    return this.all().find((tk) => tk.id === id) || null;
  },
  byUser(uid) {
    return this.all().filter((tk) => tk.userId === uid);
  },

  updateStatus(id, status, note) {
    const list = this.all();
    const i = list.findIndex((tk) => tk.id === id);
    if (i === -1) return null;
    const now = Date.now();
    list[i].status = status;
    list[i].updatedAt = now;
    list[i].history = list[i].history || [];
    list[i].history.push({
      status: status,
      at: now,
      note: note || "Status changed to " + status,
    });
    this.save(list);
    return list[i];
  },

  addNote(id, note) {
    const list = this.all();
    const i = list.findIndex((tk) => tk.id === id);
    if (i === -1) return null;
    const now = Date.now();
    list[i].staffNotes = list[i].staffNotes || [];
    list[i].staffNotes.push({ at: now, note: note });
    list[i].updatedAt = now;
    this.save(list);
    return list[i];
  },

  findDuplicate(opts) {
    return (
      this.all().find(
        (tk) =>
          tk.building === opts.building &&
          tk.room === opts.room &&
          tk.type === opts.type &&
          tk.userId === opts.userId &&
          (tk.status === "pending" || tk.status === "in-progress"),
      ) || null
    );
  },

  statsFor(userId) {
    const list = userId ? this.byUser(userId) : this.all();
    const pending = list.filter((tk) => tk.status === "pending").length;
    const inProgress = list.filter((tk) => tk.status === "in-progress").length;
    const resolved = list.filter((tk) => tk.status === "resolved").length;
    const cancelled = list.filter((tk) => tk.status === "cancelled").length;

    const resolvedList = list.filter((tk) => tk.status === "resolved");
    let totalMs = 0,
      withProgress = 0;
    resolvedList.forEach((tk) => {
      const hist = tk.history || [];
      const firstProgress = hist.find((h) => h.status === "in-progress");
      if (firstProgress) {
        totalMs += firstProgress.at - tk.createdAt;
        withProgress++;
      }
    });
    const avgResponseHours = withProgress
      ? Math.round(totalMs / withProgress / 3600000)
      : null;

    return {
      total: list.length,
      pending,
      inProgress,
      resolved,
      cancelled,
      avgResponseHours,
    };
  },
};

/* ============ Schedule events ============ */
const Schedule = {
  all() {
    return DB.get("mu_schedule", []);
  },
  save(list) {
    DB.set("mu_schedule", list);
  },

  nextId() {
    const list = this.all();
    let max = 0;
    list.forEach((ev) => {
      const m = /^SCH-(\d+)$/.exec(ev.id || "");
      if (m) max = Math.max(max, parseInt(m[1], 10));
    });
    return "SCH-" + String(max + 1).padStart(4, "0");
  },

  add(ev) {
    const list = this.all();
    const event = {
      id: ev.id || this.nextId(),
      title: ev.title,
      description: ev.description || "",
      building: ev.building || "All Buildings",
      type: ev.type || "routine",
      date: ev.date || "",
      timeWindow: ev.timeWindow || "",
      crew: ev.crew || "",
      status: ev.status || "scheduled",
      notes: ev.notes || "",
      createdAt: Date.now(),
    };
    list.push(event);
    list.sort((a, b) => (a.date || "").localeCompare(b.date || ""));
    this.save(list);
    return event;
  },

  update(id, patch) {
    const list = this.all();
    const i = list.findIndex((e) => e.id === id);
    if (i === -1) return null;
    list[i] = Object.assign({}, list[i], patch);
    this.save(list);
    return list[i];
  },

  remove(id) {
    this.save(this.all().filter((e) => e.id !== id));
    return true;
  },
};

/* Seed the 4 default events once */
(function seedSchedule() {
  if (DB.get("mu_seeded_schedule", false)) return;
  if (Schedule.all().length > 0) {
    DB.set("mu_seeded_schedule", true);
    return;
  }

  [
    {
      title: "Emergency Electrical Repair",
      description:
        "Hidase 2 - Complete 3rd floors power system inspection and repair",
      building: "Hidase 2",
      type: "repair",
      date: "2025-01-20",
      timeWindow: "2:00 PM - 5:00 PM",
      crew: "Electrical Team",
      status: "urgent",
    },
    {
      title: "Quarterly Water Supply Inspection",
      description: "Comprehensive Water Supply system check and testing",
      building: "All Buildings",
      type: "inspection",
      date: "2025-01-18",
      timeWindow: "9:00 AM - 4:00 PM",
      crew: "Safety Inspection Team",
      status: "in-progress",
    },
    {
      title: "Cleaning Maintenance",
      description: "Daily cleaning of all buildings",
      building: "All Buildings",
      type: "routine",
      date: "2025-01-22",
      timeWindow: "8:00 AM - 12:00 PM",
      crew: "Cleaning Team",
      status: "scheduled",
    },
    {
      title: "Plumbing System Flush",
      description: "Seasonal plumbing maintenance and pipe flushing",
      building: "All Buildings",
      type: "repair",
      date: "2025-01-25",
      timeWindow: "10:00 AM - 3:00 PM",
      crew: "Plumbing Team",
      status: "scheduled",
      notes: "Water will be temporarily shut off during this period",
    },
  ].forEach((ev) => Schedule.add(ev));

  DB.set("mu_seeded_schedule", true);
})();

/* ============ UI ============ */
const UI = {
  toast(message, type) {
    type = type || "success";
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }
    const el = document.createElement("div");
    el.className = "toast toast-" + type;
    el.textContent = message;
    container.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => {
      el.classList.remove("show");
      setTimeout(() => el.remove(), 300);
    }, 3200);
  },

  timeAgo(ts) {
    const diff = Date.now() - ts;
    const min = Math.floor(diff / 60000);
    if (min < 1) return "just now";
    if (min < 60) return min + " min ago";
    const h = Math.floor(min / 60);
    if (h < 24) return h + " hour" + (h > 1 ? "s" : "") + " ago";
    const d = Math.floor(h / 24);
    if (d < 30) return d + " day" + (d > 1 ? "s" : "") + " ago";
    return new Date(ts).toLocaleDateString();
  },

  formatDate(ts) {
    return new Date(ts).toLocaleString();
  },

  escape(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  },

  formatStatus(s) {
    return t("status_" + s.replace("-", "_"));
  },
  formatUrgency(u) {
    return t("urgency_" + u);
  },
  formatType(ty) {
    return t("type_" + ty.replace("-", "_"));
  },

  async compressImage(file, maxWidth, quality) {
    maxWidth = maxWidth || 800;
    quality = quality || 0.7;
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas
          .getContext("2d")
          .drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  },
};

/* ============ Seed default staff ============ */
(function seedStaff() {
  if (DB.get("mu_seeded_staff", false)) return;
  const users = Auth.users();
  if (!users.find((u) => u.role === "staff")) {
    users.push({
      id: "STAFF001",
      firstName: "Maintenance",
      lastName: "Admin",
      email: "admin@mu.edu.et",
      password: "admin123",
      phone: "+251900000000",
      role: "staff",
      major: "",
      building: "",
      room: "",
      floor: "",
      roomType: "",
      createdAt: Date.now(),
    });
    Auth.saveUsers(users);
  }
  DB.set("mu_seeded_staff", true);
})();

/* ============ Init page chrome ============ */
function initApp() {
  const body = document.body;

  /* 1. Auth guards */
  if (body.dataset.requiresStaff === "true") {
    Auth.requireStaff();
  } else if (body.dataset.requiresAuth === "true") {
    Auth.requireLogin();
  }

  const session = Auth.current();
  const header = document.querySelector(".header");
  const navEl = document.querySelector(".nav");

  /* 2. Build desktop mega-menu + mobile drawer actions */
  if (header && navEl) {
    const reportLink = navEl.querySelector(
      '.nav-link[href="reportissue.html"]',
    );
    if (reportLink) reportLink.classList.add("nav-link-cta-original");

    const moreWrap = document.createElement("div");
    moreWrap.className = "nav-more-wrap";
    moreWrap.innerHTML =
      '<button type="button" class="nav-more-btn" id="navMoreBtn" aria-expanded="false">' +
      '<span class="nav-icon">✦</span>' +
      '<span data-i18n="nav_more">Quick Links</span>' +
      '<span class="nav-chevron" aria-hidden="true">▾</span>' +
      "</button>" +
      '<div class="mobile-submenu" id="mobileSubmenu">' +
      '<a href="tickets.html" class="mobile-sub-link">📋 My Tickets</a>' +
      '<a href="schedule.html" class="mobile-sub-link">📅 Maintenance Schedule</a>' +
      '<a href="emergency.html" class="mobile-sub-link">🚨 Emergency Contacts</a>' +
      '<a href="profile.html" class="mobile-sub-link">👤 Profile &amp; Dorm Info</a>' +
      '<a href="tickets.html" class="mobile-sub-link">🧾 Request History</a>' +
      '<a href="#" class="mobile-sub-link">🔧 System Status</a>' +
      "</div>";
    navEl.appendChild(moreWrap);

    let megaMenu = document.getElementById("megaMenu");
    if (!megaMenu) {
      megaMenu = document.createElement("div");
      megaMenu.id = "megaMenu";
      megaMenu.className = "mega-menu";
      const adminCell =
        session && session.role === "staff"
          ? '<a href="admin.html" class="mega-cell">' +
            '<div class="mega-icon">🛠️</div>' +
            '<div class="mega-text"><strong>Staff Queue</strong><span>Manage and resolve campus maintenance tickets</span></div>' +
            "</a>"
          : '<a href="tickets.html" class="mega-cell">' +
            '<div class="mega-icon">📋</div>' +
            '<div class="mega-text"><strong>My Tickets</strong><span>Track all your submitted maintenance requests</span></div>' +
            "</a>";

      megaMenu.innerHTML =
        '<div class="mega-grid">' +
        '<a href="tickets.html" class="mega-cell">' +
        '<div class="mega-icon">📋</div>' +
        '<div class="mega-text"><strong>My Tickets</strong><span>View and filter all your maintenance requests</span></div>' +
        "</a>" +
        '<a href="schedule.html" class="mega-cell">' +
        '<div class="mega-icon">📅</div>' +
        '<div class="mega-text"><strong>Maintenance Schedule</strong><span>Upcoming repairs and building inspections</span></div>' +
        "</a>" +
        '<a href="emergency.html" class="mega-cell">' +
        '<div class="mega-icon">🚨</div>' +
        '<div class="mega-text"><strong>Emergency Contacts</strong><span>24/7 urgent medical, plumbing &amp; electrical help</span></div>' +
        "</a>" +
        '<a href="profile.html" class="mega-cell">' +
        '<div class="mega-icon">👤</div>' +
        '<div class="mega-text"><strong>Profile &amp; Dorm Info</strong><span>Manage personal details and room placement</span></div>' +
        "</a>" +
        adminCell +
        '<a href="reportissue.html" class="mega-cell">' +
        '<div class="mega-icon">📝</div>' +
        '<div class="mega-text"><strong>Report an Issue</strong><span>Submission tips, photos &amp; response times</span></div>' +
        "</a>" +
        "</div>";
      header.appendChild(megaMenu);
    }

    const moreBtn = document.getElementById("navMoreBtn");
    const mobileSubmenu = document.getElementById("mobileSubmenu");

    function closeMega() {
      megaMenu.classList.remove("open");
      if (moreBtn) {
        moreBtn.classList.remove("open");
        moreBtn.setAttribute("aria-expanded", "false");
      }
      if (mobileSubmenu) mobileSubmenu.classList.remove("open");
    }

    if (moreBtn) {
      moreBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        const isMobile = window.matchMedia("(max-width: 768px)").matches;
        if (isMobile) {
          mobileSubmenu.classList.toggle("open");
          moreBtn.classList.toggle("open");
        } else {
          megaMenu.classList.toggle("open");
          const open = megaMenu.classList.contains("open");
          moreBtn.classList.toggle("open", open);
          moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
        }
      });
    }

    document.addEventListener("click", function (e) {
      if (!header.contains(e.target)) closeMega();
    });

    /* Right-side spacer */
    const spacer = document.createElement("span");
    spacer.className = "nav-spacer";
    navEl.appendChild(spacer);

    /* Language switcher */
    const langWrap = document.createElement("div");
    langWrap.className = "lang-switcher-wrap";
    langWrap.innerHTML =
      '<span class="lang-globe" aria-hidden="true">🌐</span>' +
      '<select class="lang-switcher" aria-label="Language">' +
      '<option value="en">EN</option>' +
      '<option value="ti">ትግ</option>' +
      '<option value="am">አማ</option>' +
      "</select>";
    navEl.appendChild(langWrap);

    const sel = langWrap.querySelector(".lang-switcher");
    sel.value = DB.get("mu_lang", "en");
    sel.addEventListener("change", function () {
      DB.set("mu_lang", sel.value);
      location.reload();
    });

    if (session && session.role === "staff") {
      const adminLink = document.createElement("a");
      adminLink.href = "admin.html";
      adminLink.className = "nav-link nav-admin-link";
      adminLink.innerHTML =
        '<span class="nav-icon">🛠️</span><span data-i18n="nav_admin">Admin</span>';
      navEl.appendChild(adminLink);
    }

    if (session) {
      const logoutBtn = document.createElement("button");
      logoutBtn.type = "button";
      logoutBtn.className = "nav-logout-btn";
      logoutBtn.innerHTML = '<span data-i18n="nav_logout">Logout</span>';
      logoutBtn.addEventListener("click", function () {
        const h = document.getElementById("hamburger");
        const n = document.getElementById("nav");
        const o = document.getElementById("navOverlay");
        if (h) {
          h.classList.remove("active");
          h.setAttribute("aria-expanded", "false");
        }
        if (n) n.classList.remove("active");
        if (o) o.classList.remove("active");
        if (confirm("Log out?")) Auth.logout();
      });
      navEl.appendChild(logoutBtn);

      const cta = document.createElement("a");
      cta.href = "reportissue.html";
      cta.className = "nav-cta-btn";
      cta.innerHTML = '<span data-i18n="nav_report">Report Issue</span>';
      navEl.appendChild(cta);
    } else {
      const loginBtn = document.createElement("a");
      loginBtn.href = "login.html";
      loginBtn.className = "nav-logout-btn";
      loginBtn.innerHTML = '<span data-i18n="nav_login">Login</span>';
      navEl.appendChild(loginBtn);

      const cta = document.createElement("a");
      cta.href = "register.html";
      cta.className = "nav-cta-btn";
      cta.innerHTML = '<span data-i18n="nav_register">Register</span>';
      navEl.appendChild(cta);
    }
  }

  /* 3. Hamburger + right-side mobile drawer + ESC */
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");
  const navOverlay = document.getElementById("navOverlay");

  function closeMenu() {
    if (hamburger) {
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
    }
    if (nav) nav.classList.remove("active");
    if (navOverlay) navOverlay.classList.remove("active");
    const mm = document.getElementById("megaMenu");
    if (mm) mm.classList.remove("open");
  }

  if (hamburger && nav && navOverlay) {
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      nav.classList.toggle("active");
      navOverlay.classList.toggle("active");
      hamburger.setAttribute(
        "aria-expanded",
        nav.classList.contains("active") ? "true" : "false",
      );
    });
    navOverlay.addEventListener("click", closeMenu);
    nav
      .querySelectorAll("a.nav-link, a.nav-cta-btn, a.mobile-sub-link")
      .forEach(function (link) {
        link.addEventListener("click", closeMenu);
      });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (nav.classList.contains("active")) closeMenu();
        const mm = document.getElementById("megaMenu");
        if (mm) mm.classList.remove("open");
      }
    });
  }

  /* 4. Highlight current page in nav */
  let currentPage = window.location.pathname.split("/").pop();
  if (!currentPage) currentPage = "dashboard2.html";
  document.querySelectorAll(".nav .nav-link").forEach(function (link) {
    const href = (link.getAttribute("href") || "")
      .split("/")
      .pop()
      .split("?")[0];
    if (href === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else if (href !== "#") {
      link.classList.remove("active");
    }
  });

  /* 5. Modern slideshow */
  (function initSlideshow() {
    const container = document.querySelector(".slideshow-container");
    if (!container) return;
    const slides = container.querySelectorAll(".slide");
    const indicators = container.querySelectorAll(".indicator");
    const prevBtn = container.querySelector(".slide-nav.prev");
    const nextBtn = container.querySelector(".slide-nav.next");
    const slideCount = slides.length;
    if (slideCount === 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const INTERVAL = 5000;
    let currentSlide = 0;
    let timer = null;
    let isPaused = false;

    function showSlide(n) {
      slides.forEach(function (s) {
        s.classList.remove("active");
      });
      indicators.forEach(function (ind) {
        ind.classList.remove("active");
        ind.setAttribute("aria-selected", "false");
      });
      currentSlide = (n + slideCount) % slideCount;
      slides[currentSlide].classList.add("active");
      if (indicators[currentSlide]) {
        indicators[currentSlide].classList.add("active");
        indicators[currentSlide].setAttribute("aria-selected", "true");
      }
    }

    function start() {
      if (prefersReducedMotion) return;
      stop();
      timer = setInterval(function () {
        showSlide(currentSlide + 1);
      }, INTERVAL);
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function manualGo(n) {
      showSlide(n);
      if (!isPaused) start();
    }

    indicators.forEach(function (ind, idx) {
      ind.addEventListener("click", function () {
        manualGo(idx);
      });
    });

    if (prevBtn)
      prevBtn.addEventListener("click", function () {
        manualGo(currentSlide - 1);
      });
    if (nextBtn)
      nextBtn.addEventListener("click", function () {
        manualGo(currentSlide + 1);
      });

    container.addEventListener("mouseenter", function () {
      isPaused = true;
      stop();
    });
    container.addEventListener("mouseleave", function () {
      isPaused = false;
      start();
    });
    container.addEventListener("focusin", function () {
      isPaused = true;
      stop();
    });
    container.addEventListener("focusout", function (e) {
      if (!container.contains(e.relatedTarget)) {
        isPaused = false;
        start();
      }
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else if (!isPaused) start();
    });

    container.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        manualGo(currentSlide - 1);
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        manualGo(currentSlide + 1);
      }
    });

    let touchStartX = 0;
    container.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true },
    );
    container.addEventListener(
      "touchend",
      function (e) {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
          manualGo(diff > 0 ? currentSlide + 1 : currentSlide - 1);
        }
      },
      { passive: true },
    );

    start();
  })();

  /* 6. Apply translations */
  applyI18n();

  /* 7. Register service worker */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker
        .register("service-worker.js")
        .catch(function () {});
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

window.DB = DB;
window.Auth = Auth;
window.Tickets = Tickets;
window.Schedule = Schedule;
window.UI = UI;
window.t = t;
window.I18N = I18N;
window.applyI18n = applyI18n;
