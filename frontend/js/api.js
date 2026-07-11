// js/api.js — CineVerdex API Client
const API_BASE = 'http://localhost:5000/api';

/* ─── Token Helpers ─────────────────────────────────────── */
const getToken  = ()        => localStorage.getItem('cv_token');
const getUser   = ()        => JSON.parse(localStorage.getItem('cv_user') || 'null');
const setAuth   = (t, u)    => { localStorage.setItem('cv_token', t); localStorage.setItem('cv_user', JSON.stringify(u)); };
const clearAuth = ()        => { localStorage.removeItem('cv_token'); localStorage.removeItem('cv_user'); };
const isLoggedIn= ()        => !!getToken();
const isAdmin   = ()        => getUser()?.role === 'admin';

/* ─── Core Fetch ────────────────────────────────────────── */
async function apiFetch(endpoint, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
  const data = await res.json().catch(() => ({ success: false, message: 'Invalid response' }));

  if (res.status === 401 || res.status === 403) {
    if (endpoint !== '/auth/login' && endpoint !== '/auth/admin/login') {
      clearAuth();
      window.location.href = '/frontend/login.html';
    }
  }
  return { ok: res.ok, status: res.status, ...data };
}

/* ─── Auth ──────────────────────────────────────────────── */
const Auth = {
  register:   (d)  => apiFetch('/auth/register',    { method: 'POST', body: JSON.stringify(d) }),
  login:      (d)  => apiFetch('/auth/login',        { method: 'POST', body: JSON.stringify(d) }),
  adminLogin: (d)  => apiFetch('/auth/admin/login',  { method: 'POST', body: JSON.stringify(d) }),
  logout:     ()   => { clearAuth(); window.location.href = '/frontend/index.html'; }
};

/* ─── Movies ────────────────────────────────────────────── */
const Movies = {
  list:     (p = {}) => apiFetch('/movies?' + new URLSearchParams(p)),
  trending: ()       => apiFetch('/movies/trending'),
  featured: ()       => apiFetch('/movies/featured'),
  get:      (id)     => apiFetch(`/movies/${id}`),
  create:   (d)      => apiFetch('/movies',    { method: 'POST',   body: JSON.stringify(d) }),
  update:   (id, d)  => apiFetch(`/movies/${id}`, { method: 'PUT', body: JSON.stringify(d) }),
  delete:   (id)     => apiFetch(`/movies/${id}`, { method: 'DELETE' }),
};

/* ─── TV Shows ──────────────────────────────────────────── */
const Shows = {
  list:   (p = {}) => apiFetch('/tvshows?' + new URLSearchParams(p)),
  get:    (id)     => apiFetch(`/tvshows/${id}`),
  create: (d)      => apiFetch('/tvshows',      { method: 'POST',   body: JSON.stringify(d) }),
  update: (id, d)  => apiFetch(`/tvshows/${id}`, { method: 'PUT',   body: JSON.stringify(d) }),
  delete: (id)     => apiFetch(`/tvshows/${id}`, { method: 'DELETE' }),
};

/* ─── Reviews ───────────────────────────────────────────── */
const Reviews = {
  create: (d)  => apiFetch('/reviews',    { method: 'POST',   body: JSON.stringify(d) }),
  delete: (id) => apiFetch(`/reviews/${id}`, { method: 'DELETE' }),
};

/* ─── Watchlist ─────────────────────────────────────────── */
const Watchlist = {
  get:          ()         => apiFetch('/watchlist'),
  add:          (d)        => apiFetch('/watchlist',     { method: 'POST',  body: JSON.stringify(d) }),
  updateStatus: (id, s)    => apiFetch(`/watchlist/${id}`, { method: 'PATCH', body: JSON.stringify({ watch_status: s }) }),
  remove:       (id)       => apiFetch(`/watchlist/${id}`, { method: 'DELETE' }),
};

/* ─── Notifications ─────────────────────────────────────── */
const Notifications = {
  get:     ()   => apiFetch('/notifications'),
  readAll: ()   => apiFetch('/notifications/read-all', { method: 'PATCH' }),
  read:    (id) => apiFetch(`/notifications/${id}/read`, { method: 'PATCH' }),
};

/* ─── Recommendations ───────────────────────────────────── */
const Recommendations = {
  get:   ()  => apiFetch('/recommendations'),
  daily: ()  => apiFetch('/recommendations/daily'),
};

/* ─── User ──────────────────────────────────────────────── */
const User = {
  profile:        ()     => apiFetch('/users/profile'),
  updateProfile:  (d)    => apiFetch('/users/profile',   { method: 'PUT',  body: JSON.stringify(d) }),
  updateInterests:(ids)  => apiFetch('/users/interests', { method: 'POST', body: JSON.stringify({ genre_ids: ids }) }),
};

/* ─── Genres ────────────────────────────────────────────── */
const Genres = {
  list: () => apiFetch('/genres'),
};

/* ─── Admin ─────────────────────────────────────────────── */
const Admin = {
  stats:        ()        => apiFetch('/admin/stats'),
  users:        (p = {})  => apiFetch('/admin/users?' + new URLSearchParams(p)),
  updateStatus: (id, s)   => apiFetch(`/admin/users/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status: s }) }),
  genres:       ()        => apiFetch('/admin/genres'),
  addGenre:     (name)    => apiFetch('/admin/genres', { method: 'POST', body: JSON.stringify({ genre_name: name }) }),
  actors:       ()        => apiFetch('/admin/actors'),
  addActor:     (d)       => apiFetch('/admin/actors', { method: 'POST', body: JSON.stringify(d) }),
  directors:    ()        => apiFetch('/admin/directors'),
  addDirector:  (d)       => apiFetch('/admin/directors', { method: 'POST', body: JSON.stringify(d) }),
  notifyAll:    (d)       => apiFetch('/admin/notify-all', { method: 'POST', body: JSON.stringify(d) }),
};

/* ─── Helpers ───────────────────────────────────────────── */
function formatRuntime(min) {
  if (!min) return '—';
  const h = Math.floor(min / 60), m = min % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function formatMoney(n) {
  if (!n) return '—';
  if (n >= 1e9) return '$' + (n / 1e9).toFixed(1) + 'B';
  if (n >= 1e6) return '$' + (n / 1e6).toFixed(0) + 'M';
  return '$' + n.toLocaleString();
}

function formatDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function formatYear(d) {
  if (!d) return '—';
  return new Date(d).getFullYear();
}

function ratingStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '⯨' : '') + '☆'.repeat(empty);
}

function imgFallback(el, fallback = 'https://via.placeholder.com/300x450/141414/C9A84C?text=No+Image') {
  el.onerror = () => { el.src = fallback; el.onerror = null; };
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days  = Math.floor(hours / 24);
  if (days > 7)  return formatDate(dateStr);
  if (days > 0)  return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (mins > 0)  return `${mins}m ago`;
  return 'Just now';
}

/* ─── Toast ─────────────────────────────────────────────── */
function showToast(msg, type = 'info', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', info: '🎬' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="icon">${icons[type]}</span><span class="msg">${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(30px)'; toast.style.transition = '0.4s'; setTimeout(() => toast.remove(), 400); }, duration);
}

/* ─── Auth Guard ────────────────────────────────────────── */
function requireAuth() {
  if (!isLoggedIn()) {
    sessionStorage.setItem('cv_redirect', window.location.href);
    window.location.href = '/frontend/login.html';
    return false;
  }
  return true;
}

function requireAdmin() {
  if (!isLoggedIn() || !isAdmin()) {
    window.location.href = '/frontend/login.html';
    return false;
  }
  return true;
}

/* ─── Build Navbar ──────────────────────────────────────── */
function buildNav(activePage = '') {
  const user = getUser();
  const navEl = document.getElementById('navbar');
  if (!navEl) return;

  const links = [
    { href: '/frontend/index.html',   label: 'Home'     },
    { href: '/frontend/movies.html',  label: 'Movies'   },
    { href: '/frontend/tvshows.html', label: 'TV Shows' },
    { href: '/frontend/watchlist.html', label: 'Watchlist' },
  ];

  const linksHTML = links.map(l =>
    `<li><a href="${l.href}" class="${l.label.toLowerCase().replace(' ','') === activePage ? 'active' : ''}">${l.label}</a></li>`
  ).join('');

  const userHTML = user
    ? `<button class="notif-btn" onclick="toggleNotifPanel()" id="notif-btn" title="Notifications">
         🔔 <span class="notif-badge hidden" id="notif-badge">0</span>
       </button>
       <div class="nav-user" tabindex="0">
         <img src="${user.profile_picture || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + user.username}" alt="">
         <span class="nav-user-name">${user.full_name || user.username}</span>
         ▾
         <div class="user-dropdown">
           <a href="/frontend/profile.html">👤 My Profile</a>
           <a href="/frontend/watchlist.html">📋 Watchlist</a>
           ${isAdmin() ? '<a href="/frontend/admin/dashboard.html">⚙️ Admin Panel</a>' : ''}
           <div class="divider"></div>
           <button onclick="Auth.logout()">🚪 Sign Out</button>
         </div>
       </div>`
    : `<a href="/frontend/login.html"    class="btn-outline-gold">Sign In</a>
       <a href="/frontend/register.html" class="btn btn-gold btn-sm">Join Free</a>`;

  navEl.innerHTML = `
    <a href="/frontend/index.html" class="nav-logo">CINE<span>VERDEX</span></a>
    <ul class="nav-links">${linksHTML}</ul>
    <div class="nav-search">
      <input type="text" placeholder="Search movies, shows..." id="global-search" autocomplete="off">
      <span class="nav-search-icon">🔍</span>
    </div>
    <div class="nav-actions">${userHTML}</div>
  `;

  // ── Pre-create notification panel in DOM immediately ──
  // This MUST happen before loadNotifCount() so renderNotifPanel() finds it
  if (user) {
    let panel = document.getElementById('notif-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'notif-panel';
      panel.className = 'notif-panel';
      panel.innerHTML = `
        <div class="notif-panel-header">
          <h3>🔔 Notifications</h3>
          <button class="btn-outline-gold btn-sm" onclick="Notifications.readAll().then(loadNotifCount)">Mark all read</button>
        </div>
        <div class="notif-list" id="notif-list-inner">
          <div style="padding:2rem;text-align:center"><div class="spinner" style="width:24px;height:24px;margin:0 auto"></div></div>
        </div>`;
      document.body.appendChild(panel);
    }
  }

  // Scroll effect
  window.addEventListener('scroll', () => {
    navEl.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Global search
  const searchInput = document.getElementById('global-search');
  if (searchInput) {
    let t;
    searchInput.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const q = searchInput.value.trim();
        if (q.length > 1) window.location.href = `/frontend/movies.html?search=${encodeURIComponent(q)}`;
      }, 700);
    });
  }

  // Load notifications count + pre-fill panel
  if (user) loadNotifCount();
}

async function loadNotifCount() {
  try {
    const res = await Notifications.get();
    if (res.success) {
      // Update badge
      const badge = document.getElementById('notif-badge');
      if (badge) {
        badge.textContent = res.unread;
        badge.classList.toggle('hidden', res.unread === 0);
      }
      // Render panel content (panel already exists in DOM)
      renderNotifPanel(res.data);
    }
  } catch(e) {
    console.warn('Notifications fetch failed:', e);
  }
}

async function toggleNotifPanel() {
  const panel = document.getElementById('notif-panel');
  if (!panel) return;

  const isOpening = !panel.classList.contains('open');
  panel.classList.toggle('open');

  // Refresh content every time panel is opened
  if (isOpening) {
    try {
      const res = await Notifications.get();
      if (res.success) {
        const badge = document.getElementById('notif-badge');
        if (badge) {
          badge.textContent = res.unread;
          badge.classList.toggle('hidden', res.unread === 0);
        }
        renderNotifPanel(res.data);
      }
    } catch(e) {
      console.warn('Failed to refresh notifications:', e);
    }
  }
}

function renderNotifPanel(notifs = []) {
  // Find or create the panel
  let panel = document.getElementById('notif-panel');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'notif-panel';
    panel.className = 'notif-panel';
    document.body.appendChild(panel);
  }

  const listHTML = notifs.length === 0
    ? `<div style="padding:2.5rem 1rem;text-align:center">
         <div style="font-size:3rem;margin-bottom:.75rem">🔔</div>
         <p style="color:var(--muted);font-size:.85rem;margin:0">No notifications yet.</p>
         <p style="color:var(--muted-2);font-size:.78rem;margin:.4rem 0 0">Daily picks arrive every morning!</p>
       </div>`
    : notifs.map(n => `
        <div class="notif-item ${n.is_read ? '' : 'unread'}"
             onclick="markNotifRead(${n.notif_id}, this)${n.movie_id ? `;window.location.href='/frontend/movie-detail.html?id=${n.movie_id}'` : ''}">
          <div style="flex-shrink:0">
            ${n.movie_poster
              ? `<img src="${n.movie_poster}" alt=""
                      style="width:44px;height:60px;object-fit:cover;border-radius:4px"
                      onerror="this.style.display='none'">`
              : `<div style="width:44px;height:60px;background:var(--surface-3);border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:1.4rem">🎬</div>`}
          </div>
          <div class="notif-item-content" style="flex:1;min-width:0">
            <p style="margin:0;font-size:.82rem;color:var(--white-2);line-height:1.4">${n.message}</p>
            <span style="font-size:.72rem;color:var(--muted)">${timeAgo(n.created_at)}</span>
            ${!n.is_read ? '<span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--gold);margin-left:6px;vertical-align:middle"></span>' : ''}
          </div>
        </div>`).join('');

  panel.innerHTML = `
    <div class="notif-panel-header">
      <h3 style="font-size:1rem;color:var(--gold)">🔔 Notifications</h3>
      <button class="btn-outline-gold btn-sm" style="font-size:.72rem;padding:.3rem .8rem"
              onclick="Notifications.readAll().then(loadNotifCount);
                       document.querySelectorAll('.notif-item').forEach(el=>{el.classList.remove('unread')});
                       document.getElementById('notif-badge')?.classList.add('hidden')">
        Mark all read
      </button>
    </div>
    <div class="notif-list" id="notif-list-inner">${listHTML}</div>`;
}

function markNotifRead(id, el) {
  Notifications.read(id).then(() => {
    el.classList.remove('unread');
    el.querySelector('span[style*="background:var(--gold)"]')?.remove();
    loadNotifCount();
  });
}

/* Close notif panel on outside click */
document.addEventListener('click', e => {
  const panel = document.getElementById('notif-panel');
  const btn   = document.getElementById('notif-btn');
  if (panel && !panel.contains(e.target) && btn && !btn.contains(e.target)) {
    panel.classList.remove('open');
  }
});

/* ─── Build Footer ───────────────────────────────────────── */
function buildFooter() {
  const el = document.getElementById('footer');
  if (!el) return;
  el.innerHTML = `
    <div class="footer-grid">
      <div class="footer-brand">
        <h3>CINEVERDEX</h3>
        <p>Your ultimate cinematic universe. Discover, track, and celebrate the art of film and television.</p>
      </div>
      <div class="footer-col">
        <h4>Discover</h4>
        <a href="/frontend/movies.html">Movies</a>
        <a href="/frontend/tvshows.html">TV Shows</a>
        <a href="/frontend/movies.html?sort=avg_rating">Top Rated</a>
        <a href="/frontend/movies.html?sort=release_date">New Releases</a>
      </div>
      <div class="footer-col">
        <h4>Account</h4>
        <a href="/frontend/profile.html">Profile</a>
        <a href="/frontend/watchlist.html">Watchlist</a>
        <a href="/frontend/login.html">Sign In</a>
        <a href="/frontend/register.html">Register</a>
      </div>
      <div class="footer-col">
        <h4>CineVerdex</h4>
        <a href="#">About Us</a>
        <a href="#">Contact</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${new Date().getFullYear()} CineVerdex. All rights reserved.</span>
      <span>Made with ❤️ for cinema lovers</span>
    </div>`;
}

/* ─── Movie Card HTML ────────────────────────────────────── */
function movieCardHTML(m, type = 'movie') {
  const id       = type === 'movie' ? m.movie_id : m.show_id;
  const detailUrl = type === 'movie'
    ? `/frontend/movie-detail.html?id=${id}`
    : `/frontend/show-detail.html?id=${id}`;
  const poster   = m.poster_url || 'https://via.placeholder.com/300x450/141414/C9A84C?text=No+Poster';
  const rating   = parseFloat(m.avg_rating || 0).toFixed(1);
  const year     = m.release_date ? new Date(m.release_date).getFullYear()
                 : m.first_air_date ? new Date(m.first_air_date).getFullYear() : '';
  const runtime  = m.runtime ? formatRuntime(m.runtime) : m.total_seasons ? `${m.total_seasons}S` : '';
  const synopsis = (m.synopsis || '').slice(0, 150) + (m.synopsis?.length > 150 ? '…' : '');
  const genres   = (m.genres || '').split(', ').slice(0, 2).map(g =>
    `<span class="genre-tag">${g}</span>`).join('');

  return `
    <div class="movie-card" onclick="window.location.href='${detailUrl}'">
      <img class="movie-card-poster" src="${poster}" alt="${m.title}"
           onerror="this.src='https://via.placeholder.com/300x450/141414/C9A84C?text=${encodeURIComponent(m.title)}'">
      <div class="movie-card-overlay">
        <div class="movie-card-rating">⭐ ${rating} <span style="color:var(--muted);font-weight:400">(${(m.total_votes||0).toLocaleString()})</span></div>
        <div class="movie-card-title">${m.title}</div>
        <div class="movie-card-meta">${year ? `<span>${year}</span><span>·</span>` : ''}<span>${runtime}</span></div>
        <p class="movie-card-desc">${synopsis || 'No description available.'}</p>
        <div style="display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.6rem">${genres}</div>
        <div class="movie-card-actions">
          <a href="${detailUrl}" class="card-action-btn primary" onclick="event.stopPropagation()">▶ Details</a>
          ${isLoggedIn() ? `<button class="card-action-btn secondary" onclick="event.stopPropagation();addToWatchlist(${id},'${type}')">+ List</button>` : ''}
        </div>
      </div>
      <div class="movie-card-info">
        <div class="title">${m.title}</div>
        <div class="rating">⭐ ${rating}</div>
      </div>
    </div>`;
}

async function addToWatchlist(id, type) {
  if (!requireAuth()) return;
  const payload = type === 'movie' ? { movie_id: id } : { show_id: id };
  const res = await Watchlist.add(payload);
  showToast(res.success ? '✅ Added to watchlist!' : res.message, res.success ? 'success' : 'error');
}

/* ─── Genres fetch & cache ───────────────────────────────── */
let _genres = null;
async function getGenres() {
  if (_genres) return _genres;
  const res = await Genres.list();
  _genres = res.success ? res.data : [];
  return _genres;
}