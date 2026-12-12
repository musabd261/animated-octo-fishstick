/* =====================================================
   Mobile Banking ERP — app.js
   Dashboard | Case In | Case Out | Access Panel | Profiles
   ===================================================== */

const STORE_KEY = 'mberp_data_v2';
const SESSION_KEY = 'mberp_session';

const PERM_KEYS = ['dashboard', 'cashin', 'cashout', 'access', 'profiles'];
const PERM_LABELS = {
  dashboard: 'Dashboard দেখা',
  cashin: 'ক্যাশ ইন',
  cashout: 'ক্যাশ আউট',
  access: 'Access Panel',
  profiles: 'Profiles'
};

const SERVICES = [
  { name: 'সেন্ড মানি', ico: '💸', color: '#e2136e', page: 'cashin' },
  { name: 'মোবাইল রিচার্জ', ico: '📱', color: '#ff6d00', page: 'cashout' },
  { name: 'ক্যাশ আউট', ico: '🏧', color: '#7b1fa2', page: 'cashout' },
  { name: 'পেমেন্ট', ico: '🛍️', color: '#0f9d58', page: 'cashout' },
  { name: 'অ্যাড মানি', ico: '➕', color: '#0288d1', page: 'cashin' },
  { name: 'পে বিল', ico: '🧾', color: '#f9a825', page: 'cashout' },
  { name: 'সেভিংস', ico: '🏦', color: '#00897b', page: 'dashboard' },
  { name: 'দান', ico: '🎁', color: '#d81b60', page: 'cashout' },
  { name: 'ইনশুরেন্স', ico: '🛡️', color: '#455a64', page: 'dashboard' },
  { name: 'ব্যাংক ট্রান্সফার', ico: '🏛️', color: '#3949ab', page: 'cashout' },
  { name: 'শিক্ষা ফি', ico: '🎓', color: '#6d4c41', page: 'cashout' },
  { name: 'মাইক্রোফাইন্যান্স', ico: '🌾', color: '#2e7d32', page: 'dashboard' },
  { name: 'টোল', ico: '🛣️', color: '#546e7a', page: 'cashout' },
  { name: 'রিকুয়েস্ট মানি', ico: '📩', color: '#c2185b', page: 'cashin' },
  { name: 'রেমিটেন্স', ico: '🌍', color: '#00695c', page: 'cashin' },
  { name: 'প্রোফাইল', ico: '👤', color: '#5e35b1', page: 'profiles' }
];

/* ---------------- Store ---------------- */
function defaultData() {
  return {
    users: [
      {
        id: 'u1', name: 'রাফিকুর রহমান', username: 'admin', pass: 'admin123',
        role: 'এডমিন', status: 'সক্রিয়',
        perms: { dashboard: true, cashin: true, cashout: true, access: true, profiles: true }
      },
      {
        id: 'u2', name: 'সাবরিনা আক্তার', username: 'manager', pass: '123456',
        role: 'ম্যানেজার', status: 'সক্রিয়',
        perms: { dashboard: true, cashin: true, cashout: true, access: false, profiles: true }
      },
      {
        id: 'u3', name: 'জাহিদ হাসান', username: 'agent', pass: '123456',
        role: 'এজেন্ট', status: 'সক্রিয়',
        perms: { dashboard: true, cashin: true, cashout: true, access: false, profiles: false }
      },
      {
        id: 'u4', name: 'মিতু চৌধুরী', username: 'viewer', pass: '123456',
        role: 'ভিউয়ার', status: 'নিষ্ক্রিয়',
        perms: { dashboard: true, cashin: false, cashout: false, access: false, profiles: true }
      }
    ],
    profiles: [
      { id: 'p1', name: 'আব্দুল করিম', phone: '01712345678', nid: '1990123456789', address: 'ধানমন্ডি, ঢাকা', balance: 15400, status: 'সক্রিয়', createdAt: '2025-01-10' },
      { id: 'p2', name: 'রহিমা বেগম', phone: '01898765432', nid: '1985987654321', address: 'আগ্রাবাদ, চট্টগ্রাম', balance: 8250, status: 'সক্রিয়', createdAt: '2025-01-18' },
      { id: 'p3', name: 'সুমন মিয়া', phone: '01911223344', nid: '1995555666777', address: 'জিন্দাবাজার, সিলেট', balance: 4300, status: 'সক্রিয়', createdAt: '2025-02-02' },
      { id: 'p4', name: 'নাসরিন সুলতানা', phone: '01633445566', nid: '1992777888999', address: 'বসুন্ধরা, ঢাকা', balance: 22750, status: 'সক্রিয়', createdAt: '2025-02-14' },
      { id: 'p5', name: 'কামাল উদ্দিন', phone: '01555667788', nid: '1988333444555', address: 'উত্তরা, ঢাকা', balance: 0, status: 'নিষ্ক্রিয়', createdAt: '2025-03-01' }
    ],
    transactions: [
      { id: 't1', type: 'cash-in', account: '01712345678', name: 'আব্দুল করিম', amount: 5000, method: 'ক্যাশ', note: '', date: todayOffset(0), status: 'সফল' },
      { id: 't2', type: 'cash-out', account: '01898765432', name: 'রহিমা বেগম', amount: 2500, method: 'ক্যাশ', note: '', date: todayOffset(0), status: 'সফল' },
      { id: 't3', type: 'cash-in', account: '01911223344', name: 'সুমন মিয়া', amount: 3200, method: 'ব্যাংক ট্রান্সফার', note: '', date: todayOffset(-1), status: 'সফল' },
      { id: 't4', type: 'cash-out', account: '01633445566', name: 'নাসরিন সুলতানা', amount: 1000, method: 'এটিএম', note: '', date: todayOffset(-1), status: 'সফল' },
      { id: 't5', type: 'cash-in', account: '01712345678', name: 'আব্দুল করিম', amount: 7500, method: 'এজেন্ট', note: '', date: todayOffset(-2), status: 'সফল' }
    ]
  };
}

function todayOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      const ok = Array.isArray(data.users) && data.users.length &&
        Array.isArray(data.profiles) && Array.isArray(data.transactions) &&
        data.users.every(u => u.perms && typeof u.username === 'string');
      if (ok) return data;
    }
  } catch (e) { /* corrupted or old data — reset */ }
  const data = defaultData();
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
  return data;
}
function saveData() {
  localStorage.setItem(STORE_KEY, JSON.stringify(DB));
}

let DB = loadData();
let balanceVisible = false;
let editingUserId = null;
let editingProfileId = null;

/* ---------------- Helpers ---------------- */
const $ = (id) => document.getElementById(id);
const uid = (p) => p + Math.random().toString(36).slice(2, 8);
const taka = (n) => '৳ ' + Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2600);
}

function fmtDateTime(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString('bn-BD') + ' ' + d.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' });
}

/* ---------------- Session ---------------- */
function getSession() {
  try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); } catch (e) { return null; }
}
function setSession(user) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ id: user.id, username: user.username }));
}
function clearSession() { sessionStorage.removeItem(SESSION_KEY); }

function currentUser() {
  const s = getSession();
  if (!s) return null;
  return DB.users.find(u => u.id === s.id) || null;
}

/* ---------------- Auth ---------------- */
$('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  $('loginError').textContent = 'ভুল ইউজারনেম বা পাসওয়ার্ড!';
  $('loginError').style.display = 'none';
  const u = $('loginUser').value.trim();
  const p = $('loginPass').value;
  const user = DB.users.find(x => x.username === u && x.pass === p);
  if (!user) { $('loginError').style.display = 'block'; return; }
  if (user.status !== 'সক্রিয়') {
    $('loginError').textContent = 'এই অ্যাকাউন্টটি নিষ্ক্রিয়। এডমিনের সাথে যোগাযোগ করুন।';
    $('loginError').style.display = 'block';
    return;
  }
  setSession(user);
  enterApp();
});

$('logoutBtn').addEventListener('click', (e) => {
  e.preventDefault();
  clearSession();
  $('app').style.display = 'none';
  $('loginScreen').style.display = 'flex';
});

function enterApp() {
  const user = currentUser();
  if (!user) return;
  $('loginScreen').style.display = 'none';
  $('app').style.display = 'flex';
  $('topbarUserName').textContent = user.name;
  $('topbarAvatar').textContent = user.name.charAt(0);
  $('dashUserName').textContent = user.name;
  $('dashUserRole').textContent = user.role;
  applyPermissions(user);
  route();
}

/* ---------------- Permissions ---------------- */
function applyPermissions(user) {
  document.querySelectorAll('.nav-item[data-page]').forEach(link => {
    const page = link.dataset.page;
    link.style.display = user.perms[page] ? 'flex' : 'none';
  });
}

/* ---------------- Router ---------------- */
const PAGE_TITLES = {
  dashboard: 'Dashboard',
  cashin: 'Case In — ক্যাশ ইন',
  cashout: 'Case Out — ক্যাশ আউট',
  access: 'Access Panel',
  profiles: 'Profiles'
};

function route() {
  const user = currentUser();
  if (!user) return;
  let page = (location.hash || '#dashboard').replace('#', '');
  if (!PAGE_TITLES[page]) page = 'dashboard';
  if (!user.perms[page]) page = 'dashboard';

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  $('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-item[data-page]').forEach(l =>
    l.classList.toggle('active', l.dataset.page === page));
  $('pageTitle').textContent = PAGE_TITLES[page];
  $('sidebar').classList.remove('open');

  if (page === 'dashboard') renderDashboard();
  if (page === 'cashin') renderCashIn();
  if (page === 'cashout') renderCashOut();
  if (page === 'access') renderAccess();
  if (page === 'profiles') renderProfiles();
}
window.addEventListener('hashchange', route);

$('hamburger').addEventListener('click', () => $('sidebar').classList.toggle('open'));

/* ---------------- Dashboard ---------------- */
function walletBalance() {
  return DB.profiles.reduce((s, p) => s + Number(p.balance || 0), 0);
}

function renderDashboard() {
  const today = todayOffset(0);
  const todayTx = DB.transactions.filter(t => t.date === today);
  const cashInSum = todayTx.filter(t => t.type === 'cash-in').reduce((s, t) => s + t.amount, 0);
  const cashOutSum = todayTx.filter(t => t.type === 'cash-out').reduce((s, t) => s + t.amount, 0);

  $('statCashIn').textContent = taka(cashInSum);
  $('statCashOut').textContent = taka(cashOutSum);
  $('statTx').textContent = DB.transactions.length;
  $('statCust').textContent = DB.profiles.filter(p => p.status === 'সক্রিয়').length;

  $('balanceToggle').textContent = balanceVisible ? '🙈 ব্যালেন্স লুকান' : '👁 ব্যালেন্স দেখুন';
  $('dashBalance').textContent = balanceVisible ? taka(walletBalance()) : '৳ ••••••';

  $('serviceGrid').innerHTML = SERVICES.map(s => `
    <a class="service" href="#${s.page}">
      <div class="service-ico" style="background:${s.color}">${s.ico}</div>
      <span>${s.name}</span>
    </a>`).join('');

  const recent = [...DB.transactions].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 6);
  $('recentTxBody').innerHTML = recent.length ? recent.map(t => `
    <tr>
      <td>${fmtDateTime(t.createdAt || t.date)}</td>
      <td>${esc(t.name)}</td>
      <td><span class="badge ${t.type === 'cash-in' ? 'green' : 'red'}">${t.type === 'cash-in' ? 'ক্যাশ ইন' : 'ক্যাশ আউট'}</span></td>
      <td class="${t.type === 'cash-in' ? 'amount-in' : 'amount-out'}">${t.type === 'cash-in' ? '+' : '−'} ${taka(t.amount)}</td>
      <td><span class="badge green">${esc(t.status)}</span></td>
    </tr>`).join('') : '<tr><td colspan="5" style="text-align:center;color:var(--muted)">কোনো লেনদেন নেই</td></tr>';
}

$('balanceToggle').addEventListener('click', () => {
  balanceVisible = !balanceVisible;
  renderDashboard();
});

/* ---------------- Cash In ---------------- */
$('cashInForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const account = $('ciAccount').value.trim();
  const name = $('ciName').value.trim();
  const amount = Number($('ciAmount').value);
  if (!account || !name || !(amount > 0)) return;

  DB.transactions.push({
    id: uid('t'), type: 'cash-in', account, name, amount,
    method: $('ciMethod').value, note: $('ciNote').value.trim(),
    date: todayOffset(0), createdAt: new Date().toISOString(), status: 'সফল'
  });

  const profile = DB.profiles.find(p => p.phone === account);
  if (profile) profile.balance = Number(profile.balance || 0) + amount;

  saveData();
  e.target.reset();
  toast('✅ ক্যাশ ইন সফল হয়েছে — ' + taka(amount));
  renderCashIn();
});

function renderCashIn() {
  const list = DB.transactions.filter(t => t.type === 'cash-in')
    .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  $('cashInBody').innerHTML = list.length ? list.map(t => `
    <tr>
      <td>${fmtDateTime(t.createdAt || t.date)}</td>
      <td>${esc(t.name)}</td>
      <td>${esc(t.account)}</td>
      <td class="amount-in">+ ${taka(t.amount)}</td>
      <td>${esc(t.method)}</td>
      <td><button class="btn-icon" onclick="delTx('${t.id}')" title="মুছুন">🗑</button></td>
    </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;color:var(--muted)">কোনো ক্যাশ ইন লেনদেন নেই</td></tr>';
}

/* ---------------- Cash Out ---------------- */
$('cashOutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const account = $('coAccount').value.trim();
  const name = $('coName').value.trim();
  const amount = Number($('coAmount').value);
  if (!account || !name || !(amount > 0)) return;

  const profile = DB.profiles.find(p => p.phone === account);
  if (profile && Number(profile.balance || 0) < amount) {
    toast('⚠️ গ্রাহকের পর্যাপ্ত ব্যালেন্স নেই!');
    return;
  }

  DB.transactions.push({
    id: uid('t'), type: 'cash-out', account, name, amount,
    method: $('coMethod').value, note: $('coNote').value.trim(),
    date: todayOffset(0), createdAt: new Date().toISOString(), status: 'সফল'
  });

  if (profile) profile.balance = Number(profile.balance || 0) - amount;

  saveData();
  e.target.reset();
  toast('✅ ক্যাশ আউট সফল হয়েছে — ' + taka(amount));
  renderCashOut();
});

function renderCashOut() {
  const list = DB.transactions.filter(t => t.type === 'cash-out')
    .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  $('cashOutBody').innerHTML = list.length ? list.map(t => `
    <tr>
      <td>${fmtDateTime(t.createdAt || t.date)}</td>
      <td>${esc(t.name)}</td>
      <td>${esc(t.account)}</td>
      <td class="amount-out">− ${taka(t.amount)}</td>
      <td>${esc(t.method)}</td>
      <td><button class="btn-icon" onclick="delTx('${t.id}')" title="মুছুন">🗑</button></td>
    </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;color:var(--muted)">কোনো ক্যাশ আউট লেনদেন নেই</td></tr>';
}

window.delTx = function (id) {
  if (!confirm('এই লেনদেনটি মুছে ফেলবেন?')) return;
  DB.transactions = DB.transactions.filter(t => t.id !== id);
  saveData();
  toast('লেনদেন মুছে ফেলা হয়েছে');
  route();
};

/* ---------------- Access Panel ---------------- */
$('addUserBtn').addEventListener('click', () => openUserModal(null));

$('userModalClose').addEventListener('click', () => $('userModal').classList.remove('open'));

function openUserModal(user) {
  editingUserId = user ? user.id : null;
  $('userModalTitle').textContent = user ? 'ইউজার এডিট করুন' : 'নতুন ইউজার';
  $('uName').value = user ? user.name : '';
  $('uUsername').value = user ? user.username : '';
  $('uPass').value = user ? user.pass : '123456';
  $('uRole').value = user ? user.role : 'এজেন্ট';
  $('uStatus').value = user ? user.status : 'সক্রিয়';
  $('uPerms').innerHTML = PERM_KEYS.map(k => `
    <label><input type="checkbox" id="perm_${k}" ${(!user || user.perms[k]) ? 'checked' : ''}> ${PERM_LABELS[k]}</label>
  `).join('');
  $('userModal').classList.add('open');
}

$('userForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const perms = {};
  PERM_KEYS.forEach(k => perms[k] = $('perm_' + k).checked);

  if (editingUserId) {
    const u = DB.users.find(x => x.id === editingUserId);
    u.name = $('uName').value.trim();
    u.username = $('uUsername').value.trim();
    u.pass = $('uPass').value;
    u.role = $('uRole').value;
    u.status = $('uStatus').value;
    u.perms = perms;
    toast('✅ ইউজার আপডেট হয়েছে');
  } else {
    if (DB.users.some(u => u.username === $('uUsername').value.trim())) {
      toast('⚠️ এই ইউজারনেম আগে থেকেই আছে!');
      return;
    }
    DB.users.push({
      id: uid('u'), name: $('uName').value.trim(), username: $('uUsername').value.trim(),
      pass: $('uPass').value, role: $('uRole').value, status: $('uStatus').value, perms
    });
    toast('✅ নতুন ইউজার তৈরি হয়েছে');
  }
  saveData();
  $('userModal').classList.remove('open');
  renderAccess();
});

window.editUser = function (id) {
  openUserModal(DB.users.find(u => u.id === id));
};

window.delUser = function (id) {
  if (id === getSession().id) { toast('⚠️ নিজের অ্যাকাউন্ট মোছা যাবে না!'); return; }
  if (!confirm('এই ইউজারকে মুছে ফেলবেন?')) return;
  DB.users = DB.users.filter(u => u.id !== id);
  saveData();
  toast('ইউজার মুছে ফেলা হয়েছে');
  renderAccess();
};

window.toggleUserStatus = function (id) {
  const u = DB.users.find(x => x.id === id);
  u.status = u.status === 'সক্রিয়' ? 'নিষ্ক্রিয়' : 'সক্রিয়';
  saveData();
  renderAccess();
};

const ROLE_BADGE = { 'এডমিন': 'pink', 'ম্যানেজার': 'purple', 'এজেন্ট': 'orange', 'ভিউয়ার': 'gray' };

function renderAccess() {
  $('usersBody').innerHTML = DB.users.map(u => `
    <tr>
      <td><b>${esc(u.name)}</b></td>
      <td>${esc(u.username)}</td>
      <td><span class="badge ${ROLE_BADGE[u.role] || 'gray'}">${esc(u.role)}</span></td>
      <td><span class="badge ${u.status === 'সক্রিয়' ? 'green' : 'red'}">${esc(u.status)}</span></td>
      <td>${PERM_KEYS.filter(k => u.perms[k]).length}/${PERM_KEYS.length}</td>
      <td>
        <button class="btn-icon" onclick="toggleUserStatus('${u.id}')" title="স্ট্যাটাস পরিবর্তন">🔄</button>
        <button class="btn-icon" onclick="editUser('${u.id}')" title="এডিট">✏️</button>
        <button class="btn-icon" onclick="delUser('${u.id}')" title="মুছুন">🗑</button>
      </td>
    </tr>`).join('');

  $('permGrid').innerHTML = DB.users.map(u => `
    <div class="perm-role">
      <h4>${esc(u.name)} <span class="badge ${ROLE_BADGE[u.role] || 'gray'}">${esc(u.role)}</span></h4>
      <div class="perm-list">
        ${PERM_KEYS.map(k => `<span class="badge ${u.perms[k] ? 'green' : 'gray'}">${PERM_LABELS[k]}</span>`).join('')}
      </div>
    </div>`).join('');
}

/* ---------------- Profiles ---------------- */
$('addProfileBtn').addEventListener('click', () => openProfileModal(null));
$('profileModalClose').addEventListener('click', () => $('profileModal').classList.remove('open'));
$('profSearch').addEventListener('input', renderProfiles);

function openProfileModal(p) {
  editingProfileId = p ? p.id : null;
  $('profileModalTitle').textContent = p ? 'প্রোফাইল এডিট করুন' : 'নতুন গ্রাহক প্রোফাইল';
  $('pName').value = p ? p.name : '';
  $('pPhone').value = p ? p.phone : '';
  $('pNid').value = p ? p.nid : '';
  $('pAddress').value = p ? p.address : '';
  $('pBalance').value = p ? p.balance : 0;
  $('pStatus').value = p ? p.status : 'সক্রিয়';
  $('profileModal').classList.add('open');
}

$('profileForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = {
    name: $('pName').value.trim(),
    phone: $('pPhone').value.trim(),
    nid: $('pNid').value.trim(),
    address: $('pAddress').value.trim(),
    balance: Number($('pBalance').value) || 0,
    status: $('pStatus').value
  };

  if (editingProfileId) {
    Object.assign(DB.profiles.find(p => p.id === editingProfileId), data);
    toast('✅ প্রোফাইল আপডেট হয়েছে');
  } else {
    if (DB.profiles.some(p => p.phone === data.phone)) {
      toast('⚠️ এই নম্বরে প্রোফাইল আগেই আছে!');
      return;
    }
    DB.profiles.push({ id: uid('p'), ...data, createdAt: todayOffset(0) });
    toast('✅ নতুন প্রোফাইল তৈরি হয়েছে');
  }
  saveData();
  $('profileModal').classList.remove('open');
  renderProfiles();
});

window.editProfile = function (id) {
  openProfileModal(DB.profiles.find(p => p.id === id));
};

window.delProfile = function (id) {
  if (!confirm('এই প্রোফাইলটি মুছে ফেলবেন?')) return;
  DB.profiles = DB.profiles.filter(p => p.id !== id);
  saveData();
  toast('প্রোফাইল মুছে ফেলা হয়েছে');
  renderProfiles();
};

function renderProfiles() {
  const q = $('profSearch').value.trim().toLowerCase();
  const list = DB.profiles.filter(p =>
    !q || p.name.toLowerCase().includes(q) || p.phone.includes(q));
  $('profCount').textContent = DB.profiles.length;

  $('profilesBody').innerHTML = list.length ? list.map(p => `
    <tr>
      <td><b>${esc(p.name)}</b></td>
      <td>${esc(p.phone)}</td>
      <td>${esc(p.nid) || '—'}</td>
      <td class="amount-in">${taka(p.balance)}</td>
      <td><span class="badge ${p.status === 'সক্রিয়' ? 'green' : 'red'}">${esc(p.status)}</span></td>
      <td>${esc(p.createdAt)}</td>
      <td>
        <button class="btn-icon" onclick="editProfile('${p.id}')" title="এডিট">✏️</button>
        <button class="btn-icon" onclick="delProfile('${p.id}')" title="মুছুন">🗑</button>
      </td>
    </tr>`).join('') : '<tr><td colspan="7" style="text-align:center;color:var(--muted)">কোনো প্রোফাইল পাওয়া যায়নি</td></tr>';
}

/* ---------------- Modal backdrop & mobile sidebar close ---------------- */
document.querySelectorAll('.modal').forEach(m => {
  m.addEventListener('click', (e) => {
    if (e.target === m) m.classList.remove('open');
  });
});

document.addEventListener('click', (e) => {
  const sb = $('sidebar');
  if (sb.classList.contains('open') &&
      !sb.contains(e.target) &&
      !$('hamburger').contains(e.target)) {
    sb.classList.remove('open');
  }
});

/* ---------------- Init ---------------- */
if (getSession()) {
  enterApp();
} else {
  $('loginScreen').style.display = 'flex';
}
