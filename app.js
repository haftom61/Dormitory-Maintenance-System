/* ============================================================
   app.js — shared across all pages
   Data layer (localStorage) + Auth + Tickets + UI helpers
   ============================================================ */

/* ---------- Low-level storage ---------- */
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

/* ---------- Auth ---------- */
const Auth = {
  users() {
    return DB.get("mu_users", []);
  },
  saveUsers(list) {
    DB.set("mu_users", list);
  },

  register(user) {
    const users = this.users();
    if (users.find((u) => u.email.toLowerCase() === user.email.toLowerCase())) {
      return { ok: false, error: "An account with this email already exists." };
    }
    if (user.studentId && users.find((u) => u.id === user.studentId)) {
      return { ok: false, error: "This Student ID is already registered." };
    }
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

/* ---------- Tickets ---------- */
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
    list.forEach((t) => {
      const m = /^MU-(\d{4})-(\d+)$/.exec(t.id || "");
      if (m && m[1] === String(year)) max = Math.max(max, parseInt(m[2], 10));
    });
    return "MU-" + year + "-" + String(max + 1).padStart(4, "0");
  },

  add(ticket) {
    const list = this.all();
    const now = Date.now();
    const t = {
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
    list.unshift(t);
    this.save(list);
    return t;
  },

  byId(id) {
    return this.all().find((t) => t.id === id) || null;
  },
  byUser(uid) {
    return this.all().filter((t) => t.userId === uid);
  },

  updateStatus(id, status, note) {
    const list = this.all();
    const i = list.findIndex((t) => t.id === id);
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
    const i = list.findIndex((t) => t.id === id);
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
        (t) =>
          t.building === opts.building &&
          t.room === opts.room &&
          t.type === opts.type &&
          t.userId === opts.userId &&
          (t.status === "pending" || t.status === "in-progress"),
      ) || null
    );
  },

  statsFor(userId) {
    const list = userId ? this.byUser(userId) : this.all();
    const pending = list.filter((t) => t.status === "pending").length;
    const inProgress = list.filter((t) => t.status === "in-progress").length;
    const resolved = list.filter((t) => t.status === "resolved").length;
    const cancelled = list.filter((t) => t.status === "cancelled").length;

    const resolvedList = list.filter((t) => t.status === "resolved");
    let totalMs = 0;
    let withProgress = 0;
    resolvedList.forEach((t) => {
      const hist = t.history || [];
      const firstProgress = hist.find((h) => h.status === "in-progress");
      if (firstProgress) {
        totalMs += firstProgress.at - t.createdAt;
        withProgress++;
      }
    });
    const avgResponseHours = withProgress
      ? Math.round(totalMs / withProgress / (1000 * 60 * 60))
      : null;

    return {
      total: list.length,
      pending: pending,
      inProgress: inProgress,
      resolved: resolved,
      cancelled: cancelled,
      avgResponseHours: avgResponseHours,
    };
  },
};

/* ---------- UI helpers ---------- */
const UI = {
  toast(message, type) {
    type = type || "success";
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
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
    const map = {
      pending: "Pending",
      "in-progress": "In Progress",
      resolved: "Resolved",
      cancelled: "Cancelled",
    };
    return map[s] || s;
  },

  formatUrgency(u) {
    const map = {
      low: "Low",
      medium: "Medium",
      high: "High",
      emergency: "Emergency",
    };
    return map[u] || u;
  },

  formatType(t) {
    const map = {
      plumbing: "Plumbing",
      electrical: "Electrical",
      furniture: "Furniture",
      bathroom: "Bathroom/Shower",
      pest: "Pest Control",
      "room-change": "Room Change Request",
      other: "Other",
    };
    return map[t] || t;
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

/* ---------- Seed default staff account (runs once) ---------- */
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

/* ---------- Shared page chrome ---------- */
function initApp() {
  const body = document.body;

  /* 1. Auth guard (declared via body data-* attributes) */
  if (body.dataset.requiresStaff === "true") {
    Auth.requireStaff();
  } else if (body.dataset.requiresAuth === "true") {
    Auth.requireLogin();
  }

  /* 2. Inject Admin + Logout links into the nav */
  const navEl = document.querySelector(".nav");
  const session = Auth.current();
  if (navEl && session) {
    if (session.role === "staff") {
      const adminLink = document.createElement("a");
      adminLink.href = "admin.html";
      adminLink.className = "nav-link";
      adminLink.innerHTML = '<span class="nav-icon">🛠️</span>Admin';
      navEl.appendChild(adminLink);
    }
    const logoutLink = document.createElement("a");
    logoutLink.href = "#";
    logoutLink.className = "nav-link logout-link";
    logoutLink.innerHTML = '<span class="nav-icon">🚪</span>Logout';
    logoutLink.addEventListener("click", function (e) {
      e.preventDefault();
      const h = document.getElementById("hamburger");
      const n = document.getElementById("nav");
      const o = document.getElementById("navOverlay");
      if (h) h.classList.remove("active");
      if (n) n.classList.remove("active");
      if (o) o.classList.remove("active");
      if (confirm("Log out?")) Auth.logout();
    });
    navEl.appendChild(logoutLink);
  }

  /* 3. Hamburger menu */
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");
  const navOverlay = document.getElementById("navOverlay");
  if (hamburger && nav && navOverlay) {
    function toggleMenu() {
      hamburger.classList.toggle("active");
      nav.classList.toggle("active");
      navOverlay.classList.toggle("active");
      hamburger.setAttribute(
        "aria-expanded",
        nav.classList.contains("active") ? "true" : "false",
      );
    }
    hamburger.addEventListener("click", toggleMenu);
    navOverlay.addEventListener("click", toggleMenu);
    document.querySelectorAll(".nav .nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        nav.classList.remove("active");
        navOverlay.classList.remove("active");
      });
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

  /* 5. Slideshow (only on pages that have it) */
  const slides = document.querySelectorAll(".slide");
  const indicators = document.querySelectorAll(".indicator");
  if (slides.length > 0) {
    let currentSlide = 0;
    const slideCount = slides.length;
    function showSlide(n) {
      slides.forEach((s) => s.classList.remove("active"));
      indicators.forEach((i) => i.classList.remove("active"));
      currentSlide = (n + slideCount) % slideCount;
      slides[currentSlide].classList.add("active");
      if (indicators[currentSlide])
        indicators[currentSlide].classList.add("active");
    }
    setInterval(function () {
      showSlide(currentSlide + 1);
    }, 5000);
    indicators.forEach(function (indicator, index) {
      indicator.addEventListener("click", function () {
        showSlide(index);
      });
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

/* Expose globally so page-specific scripts can use them */
window.DB = DB;
window.Auth = Auth;
window.Tickets = Tickets;
window.UI = UI;
