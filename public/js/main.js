/* ═══════════════════════════════════════════════
   main.js — Shared utilities, Navbar, Toast, Auth
═══════════════════════════════════════════════ */

const API_BASE = '/api';

// ── Auth helpers ─────────────────────────────
const Auth = {
  getToken: () => localStorage.getItem('cc_token'),
  getUser:  () => JSON.parse(localStorage.getItem('cc_user') || 'null'),
  isLoggedIn: () => !!localStorage.getItem('cc_token'),
  isAdmin: () => {
    const u = Auth.getUser();
    return u && u.role === 'admin';
  },
  save: (token, user) => {
    localStorage.setItem('cc_token', token);
    localStorage.setItem('cc_user', JSON.stringify(user));
  },
  logout: () => {
    localStorage.removeItem('cc_token');
    localStorage.removeItem('cc_user');
    window.location.href = '/';
  }
};

// ── API helper ────────────────────────────────
async function apiRequest(method, endpoint, body = null, auth = false) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) headers['Authorization'] = `Bearer ${Auth.getToken()}`;
  const opts = { method, headers };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(API_BASE + endpoint, opts);
  const data = await res.json();
  return { ok: res.ok, status: res.status, data };
}

// ── Toast notifications ───────────────────────
function showToast(message, type = 'info', duration = 4000) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;
  toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ── Dynamic Navbar ────────────────────────────
function renderNavbar(activePage = '') {
  const user = Auth.getUser();
  const loggedIn = Auth.isLoggedIn();

  const navHTML = `
  <nav class="navbar navbar-expand-lg">
    <div class="container">
      <a class="navbar-brand" href="/">
        <div class="brand-icon"><i class="bi bi-shield-fill-exclamation"></i></div>
        <div>
          <span>CyberCrime Portal</span>
          <span class="brand-sub">GOVERNMENT OF INDIA</span>
        </div>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navMenu">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
          <li class="nav-item">
            <a class="nav-link ${activePage==='home'?'active':''}" href="/">Home</a>
          </li>
          ${loggedIn ? `
          <li class="nav-item">
            <a class="nav-link ${activePage==='complaint'?'active':''}" href="/complaint">File Complaint</a>
          </li>
          <li class="nav-item">
            <a class="nav-link ${activePage==='dashboard'?'active':''}" href="/dashboard">Dashboard</a>
          </li>
          ` : ''}
          ${!loggedIn ? `
          <li class="nav-item ms-lg-2">
            <a class="btn-outline-custom" href="/login" style="font-size:0.9rem; padding: 0.45rem 1.2rem;">Login</a>
          </li>
          <li class="nav-item ms-lg-2">
            <a class="btn-primary-custom" href="/register" style="font-size:0.9rem; padding: 0.45rem 1.2rem;">Register</a>
          </li>
          ` : `
          <li class="nav-item ms-lg-3">
            <div class="d-flex align-items-center gap-2">
              <span style="color:var(--text-muted); font-size:0.85rem;">
                <i class="bi bi-person-circle me-1"></i>${user.fullName.split(' ')[0]}
              </span>
              <button onclick="Auth.logout()" class="btn-outline-custom" style="font-size:0.85rem; padding:0.35rem 1rem;">Logout</button>
            </div>
          </li>
          `}
        </ul>
      </div>
    </div>
  </nav>`;

  const placeholder = document.getElementById('navbar-placeholder');
  if (placeholder) placeholder.innerHTML = navHTML;
}

// ── Dynamic Footer ────────────────────────────
function renderFooter() {
  const html = `
  <footer>
    <div class="container">
      <div class="row gy-3">
        <div class="col-md-4">
          <div class="d-flex align-items-center gap-2 mb-2">
            <div class="brand-icon" style="width:32px;height:32px;font-size:0.9rem;background:linear-gradient(135deg,#e63946,#c1121f);border-radius:7px;display:flex;align-items:center;justify-content:center;">
              <i class="bi bi-shield-fill-exclamation" style="color:white;"></i>
            </div>
            <span style="font-family:'Rajdhani',sans-serif;font-weight:700;color:white;">CyberCrime Portal</span>
          </div>
          <p style="font-size:0.8rem;line-height:1.6;">National Cybercrime Reporting Portal — Government of India initiative to combat cybercrime.</p>
        </div>
        <div class="col-md-4">
          <h6 style="font-family:'Rajdhani',sans-serif;color:white;margin-bottom:0.8rem;">Quick Links</h6>
          <div class="d-flex flex-column gap-1">
            <a href="/">Home</a>
            <a href="/complaint">File Complaint</a>
            <a href="/dashboard">Dashboard</a>
          </div>
        </div>
        <div class="col-md-4">
          <h6 style="font-family:'Rajdhani',sans-serif;color:white;margin-bottom:0.8rem;">Helpline</h6>
          <p style="font-size:0.8rem;">National Cyber Helpline: <strong style="color:var(--accent-red);">1930</strong></p>
          <p style="font-size:0.8rem;">Email: <a href="mailto:cybercrime@gov.in">cybercrime@gov.in</a></p>
        </div>
      </div>
      <hr style="border-color:var(--border);margin:1.5rem 0 1rem;">
      <p class="text-center" style="font-size:0.75rem;">© ${new Date().getFullYear()} Cyber Crime Portal — Government of India. Minor Project Demonstration.</p>
    </div>
  </footer>`;
  const placeholder = document.getElementById('footer-placeholder');
  if (placeholder) placeholder.innerHTML = html;
}

// ── Password strength checker ─────────────────
function checkPasswordStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const classes = ['', 'strength-weak', 'strength-fair', 'strength-good', 'strength-strong'];
  const widths  = ['0%', '25%', '50%', '75%', '100%'];
  return { score, label: labels[score], className: classes[score], width: widths[score] };
}

// ── Form validation helpers ───────────────────
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}

function setFieldValid(inputEl, feedbackEl, msg = '') {
  inputEl.classList.remove('is-invalid');
  inputEl.classList.add('is-valid');
  if (feedbackEl) feedbackEl.textContent = msg;
}

function setFieldInvalid(inputEl, feedbackEl, msg) {
  inputEl.classList.remove('is-valid');
  inputEl.classList.add('is-invalid');
  if (feedbackEl) feedbackEl.textContent = msg;
}

function clearField(inputEl) {
  inputEl.classList.remove('is-invalid', 'is-valid');
}

// ── Button loading state ──────────────────────
function setButtonLoading(btn, loading) {
  if (loading) {
    btn.disabled = true;
    btn.dataset.origText = btn.innerHTML;
    btn.innerHTML = `<span class="spinner-sm"></span> Please wait...`;
  } else {
    btn.disabled = false;
    btn.innerHTML = btn.dataset.origText || btn.innerHTML;
  }
}

// ── Format date ───────────────────────────────
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

// ── Redirect if not logged in ─────────────────
function requireAuth() {
  if (!Auth.isLoggedIn()) {
    showToast('Please login to continue.', 'error');
    setTimeout(() => window.location.href = '/login', 1500);
    return false;
  }
  return true;
}

// ── Init on DOMContentLoaded ──────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderNavbar();
  renderFooter();
});
