import './style.css'

// ============================================================
// ShieldOS — Medium Fidelity Prototype
// ============================================================

const SHIELD_SVG = `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 4L6 11v12c0 11.05 7.68 21.38 18 24 10.32-2.62 18-12.95 18-24V11L24 4z" fill="rgba(0,200,83,0.15)" stroke="#00c853" stroke-width="2"/>
  <path d="M18 24l4 4 8-8" stroke="#00c853" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`

const SHIELD_SVG_SM = `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M16 3L4 8v8c0 7.37 5.12 14.25 12 16 6.88-1.75 12-8.63 12-16V8L16 3z" fill="rgba(0,200,83,0.15)" stroke="#00c853" stroke-width="1.5"/>
  <path d="M12 16l3 3 5-5" stroke="#00c853" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`

// ============================================================
// DOM BOOTSTRAP
// ============================================================
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `

<!-- BOOT SCREEN -->
<div id="screen-boot" class="screen active">
  <div class="boot-logo">
    <div class="boot-shield">${SHIELD_SVG}</div>
    <div class="boot-title"><span>Shield</span>OS</div>
    <div class="boot-subtitle">Secure Business Platform · Kenya Edition</div>
  </div>
  <div class="boot-progress-wrap">
    <div class="boot-progress-bar"><div class="boot-progress-fill" id="boot-fill"></div></div>
    <div class="boot-log" id="boot-log"></div>
  </div>
</div>

<!-- LOGIN SCREEN -->
<div id="screen-login" class="screen">
  <div class="login-card">
    <div class="login-header">
      <div class="login-logo">
        ${SHIELD_SVG_SM}
        <div class="login-logo-text"><span>Shield</span>OS</div>
      </div>
      <div class="login-subtitle">Secure Business Platform</div>
      <div class="login-org">🏢 Nairobi Digital Hub — Workstation 04</div>
    </div>

    <!-- Step indicator -->
    <div class="step-indicator" id="step-indicator">
      <div class="step-dot active" id="step-1"></div>
      <div class="step-line"></div>
      <div class="step-dot" id="step-2"></div>
      <div class="step-line"></div>
      <div class="step-dot" id="step-3"></div>
    </div>

    <div class="login-error" id="login-error">Incorrect credentials. Please try again.</div>

    <!-- Step 1: Credentials -->
    <div id="login-step-1">
      <div class="form-group">
        <label class="form-label">Username</label>
        <input class="form-input" id="input-user" type="text" placeholder="e.g. amina.wanjiku" value="amina.wanjiku" />
      </div>
      <div class="form-group">
        <label class="form-label">Password</label>
        <input class="form-input" id="input-pass" type="password" placeholder="Enter password" value="password123" />
      </div>
      <button class="btn-primary" id="btn-login-1">Continue →</button>
    </div>

    <!-- Step 2: MFA -->
    <div id="login-step-2" style="display:none">
      <div class="form-group">
        <label class="form-label">Two-Factor Authentication Code</label>
        <input class="form-input mono" id="input-otp" type="text" placeholder="000 000" maxlength="7" />
        <div class="mfa-hint">Enter the 6-digit code from your authenticator app</div>
      </div>
      <button class="btn-primary" id="btn-login-2">Verify Identity →</button>
    </div>

    <!-- Step 3: Loading -->
    <div id="login-step-3" style="display:none; text-align:center; padding: 16px 0;">
      <div style="font-size:2rem; margin-bottom:10px;">🔒</div>
      <div style="font-size:0.82rem; color:var(--green); font-weight:500;">Verifying credentials…</div>
      <div style="font-size:0.7rem; color:var(--text-muted); margin-top:4px;">Checking AppArmor profiles · Loading audit daemon</div>
    </div>

    <div class="login-footer">
      <div class="login-footer-text">ShieldOS v2.4.1 · LUKS Encrypted</div>
      <div class="login-security-badge">🛡 KDPA Compliant</div>
    </div>
  </div>
</div>

<!-- DESKTOP SCREEN -->
<div id="screen-desktop" class="screen">
  <div class="wallpaper"></div>

  <!-- LINUX TOP PANEL -->
  <div class="linux-panel">
    <div class="panel-left">
      <button class="panel-activities" id="taskbar-launcher" type="button">Activities</button>
      <div class="panel-workspace">Workspace 1</div>
    </div>
    <div class="panel-center">
      <div class="panel-brand">
        ${SHIELD_SVG_SM}
        <span>SHIELD OS</span>
      </div>
    </div>
    <div class="panel-right">
      <div class="taskbar-status">
        <div class="status-pill secure"><span class="pulse"></span> Protected</div>
        <div class="status-pill warn" id="dns-pill" style="display:none;"><span class="pulse"></span> DNS Alert</div>
      </div>
      <div class="taskbar-clock">
        <div id="clock-time">00:00</div>
        <div class="date" id="clock-date">Mon, Jan 1</div>
      </div>
    </div>
  </div>

  <div class="desktop-area">
    <aside class="desktop-shortcuts" aria-label="Applications">
      <div class="desktop-icons" id="desktop-icons"></div>
    </aside>
  </div>

  <!-- LINUX DOCK -->
  <div class="linux-dock-wrap">
    <div class="linux-dock">
      <div class="dock-pins" id="dock-pins"></div>
      <div class="dock-divider"></div>
      <div class="taskbar-apps dock-running" id="taskbar-apps"></div>
    </div>
  </div>

  <!-- APP LAUNCHER OVERLAY -->
  <div class="launcher-overlay" id="launcher-overlay">
    <div class="launcher-panel">
      <input class="launcher-search" placeholder="🔍  Search apps…" id="launcher-search" />
      <div class="launcher-section-title">Business Apps</div>
      <div class="launcher-grid" id="launcher-grid-biz"></div>
      <div class="launcher-section-title">Security & System</div>
      <div class="launcher-grid" id="launcher-grid-sys"></div>
    </div>
  </div>

  <!-- NOTIFICATION CONTAINER -->
  <div class="notif-container" id="notif-container"></div>

  <!-- WINDOWS MOUNT -->
  <div id="windows-mount"></div>
</div>
`

// ============================================================
// BOOT SEQUENCE
// ============================================================
const BOOT_STEPS = [
  { pct: 8,  msg: 'Initializing kernel modules…' },
  { pct: 18, msg: 'Mounting LUKS encrypted root partition…' },
  { pct: 30, msg: 'Starting AppArmor security profiles…' },
  { pct: 44, msg: 'Loading auditd (Kenya Data Protection Act)…' },
  { pct: 55, msg: 'Connecting NextDNS filter (DNS-over-HTTPS)…' },
  { pct: 66, msg: 'Verifying app whitelist integrity…' },
  { pct: 78, msg: 'Starting network firewall (0 open ports)…' },
  { pct: 88, msg: 'Loading user session — ShieldOS Desktop…' },
  { pct: 100, msg: 'System ready. All security checks passed ✓' },
]

function runBoot() {
  const fill = document.getElementById('boot-fill')!
  const log  = document.getElementById('boot-log')!
  let i = 0
  function next() {
    if (i >= BOOT_STEPS.length) {
      setTimeout(goToLogin, 600)
      return
    }
    const step = BOOT_STEPS[i++]
    fill.style.width = step.pct + '%'
    log.textContent = step.msg
    setTimeout(next, i === BOOT_STEPS.length ? 400 : 220)
  }
  setTimeout(next, 500)
}

function goToLogin() {
  document.getElementById('screen-boot')!.classList.remove('active')
  document.getElementById('screen-login')!.classList.add('active')
}

// ============================================================
// LOGIN FLOW
// ============================================================
function setupLogin() {
  const err = document.getElementById('login-error')!
  const s1  = document.getElementById('login-step-1')!
  const s2  = document.getElementById('login-step-2')!
  const s3  = document.getElementById('login-step-3')!

  function setStep(n: number) {
    s1.style.display = n === 1 ? '' : 'none'
    s2.style.display = n === 2 ? '' : 'none'
    s3.style.display = n === 3 ? '' : 'none'
    ;(['step-1','step-2','step-3'] as const).forEach((id, idx) => {
      const dot = document.getElementById(id)!
      dot.className = 'step-dot'
      if (idx + 1 < n) dot.classList.add('done')
      if (idx + 1 === n) dot.classList.add('active')
    })
  }

  document.getElementById('btn-login-1')!.addEventListener('click', () => {
    const u = (document.getElementById('input-user') as HTMLInputElement).value.trim()
    const p = (document.getElementById('input-pass') as HTMLInputElement).value
    if (!u || !p) { err.classList.add('visible'); err.textContent = 'Please enter your credentials.'; return }
    err.classList.remove('visible')
    setStep(2)
  })

  document.getElementById('btn-login-2')!.addEventListener('click', () => {
    const otp = (document.getElementById('input-otp') as HTMLInputElement).value.replace(/\s/g,'')
    if (otp.length < 6) { err.classList.add('visible'); err.textContent = 'Enter the 6-digit OTP code.'; return }
    err.classList.remove('visible')
    setStep(3)
    setTimeout(goToDesktop, 1800)
  })

  // Format OTP input
  document.getElementById('input-otp')!.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement
    const v = el.value.replace(/\D/g,'').slice(0,6)
    el.value = v.length > 3 ? v.slice(0,3) + ' ' + v.slice(3) : v
  })
}

// ============================================================
// APP REGISTRY
// ============================================================
interface AppDef {
  id: string
  name: string
  icon: string
  iconClass: string
  category: 'biz' | 'sys'
  desktopShortcut?: boolean
  open: () => void
}

const openWindows = new Map<string, HTMLElement>()

function goToDesktop() {
  document.getElementById('screen-login')!.classList.remove('active')
  document.getElementById('screen-desktop')!.classList.add('active')
  initDesktop()
}

// ============================================================
// WINDOW MANAGER
// ============================================================
let topZ = 10

function createWindow(id: string, title: string, iconEmoji: string, width: number, height: number, content: string): HTMLElement {
  const existing = openWindows.get(id)
  if (existing) {
    existing.classList.remove('hidden')
    focusWindow(existing)
    return existing
  }

  const w = document.createElement('div')
  w.className = 'window focused'
  w.id = 'win-' + id
  w.style.width = width + 'px'
  w.style.height = height + 'px'

  // Position nicely
  const offset = openWindows.size * 28
  w.style.left = (100 + offset) + 'px'
  w.style.top  = (56 + offset) + 'px'

  w.innerHTML = `
    <div class="window-titlebar" id="tb-${id}">
      <div class="window-controls">
        <div class="wc wc-close" data-win="${id}"></div>
        <div class="wc wc-min"  data-win="${id}"></div>
        <div class="wc wc-max" data-win="${id}"></div>
      </div>
      <div class="window-title">${iconEmoji} &nbsp;${title}</div>
    </div>
    <div class="window-body">${content}</div>
  `

  document.getElementById('windows-mount')!.appendChild(w)
  openWindows.set(id, w)

  // Close button
  w.querySelector('.wc-close')!.addEventListener('click', () => closeWindow(id))
  w.querySelector('.wc-min')!.addEventListener('click', () => { w.classList.add('hidden'); updateTaskbar() })
  w.querySelector('.wc-max')!.addEventListener('click', () => toggleMaximize(w))

  // Focus on click
  w.addEventListener('mousedown', () => focusWindow(w))

  // Drag
  makeDraggable(w, document.getElementById('tb-' + id)!)

  focusWindow(w)
  return w
}

function focusWindow(w: HTMLElement) {
  document.querySelectorAll('.window').forEach(el => el.classList.remove('focused'))
  w.style.zIndex = String(++topZ)
  w.classList.add('focused')
  updateTaskbar()
}

function closeWindow(id: string) {
  const w = openWindows.get(id)
  if (w) { w.remove(); openWindows.delete(id); updateTaskbar() }
}

function toggleMaximize(w: HTMLElement) {
  if (w.dataset.maximized) {
    w.style.left   = w.dataset.ox!
    w.style.top    = w.dataset.oy!
    w.style.width  = w.dataset.ow!
    w.style.height = w.dataset.oh!
    delete w.dataset.maximized
  } else {
    w.dataset.ox = w.style.left; w.dataset.oy = w.style.top
    w.dataset.ow = w.style.width; w.dataset.oh = w.style.height
    w.dataset.maximized = '1'
    w.style.left = '8px'; w.style.top = 'calc(var(--panel-h) + 8px)'
    w.style.width  = 'calc(100vw - 16px)'
    w.style.height = 'calc(100vh - var(--panel-h) - var(--dock-h) - 16px)'
  }
}

function makeDraggable(win: HTMLElement, handle: HTMLElement) {
  let dx = 0, dy = 0, mx = 0, my = 0
  handle.addEventListener('mousedown', (e) => {
    if ((e.target as HTMLElement).classList.contains('wc')) return
    mx = e.clientX; my = e.clientY
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
  })
  function onMove(e: MouseEvent) {
    dx = mx - e.clientX; dy = my - e.clientY
    mx = e.clientX; my = e.clientY
    win.style.top  = (win.offsetTop  - dy) + 'px'
    win.style.left = (win.offsetLeft - dx) + 'px'
  }
  function onUp() {
    document.removeEventListener('mousemove', onMove)
    document.removeEventListener('mouseup', onUp)
  }
}

function updateTaskbar() {
  const bar = document.getElementById('taskbar-apps')!
  const dock = document.querySelector('.linux-dock')
  bar.innerHTML = ''
  openWindows.forEach((w, id) => {
    const app = APPS.find(a => a.id === id)
    if (!app) return
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'taskbar-app-btn' + (w.classList.contains('hidden') ? ' minimized' : ' active')
    btn.title = app.name
    btn.innerHTML = `<span class="taskbar-app-icon ${app.iconClass}">${app.icon}</span><span class="taskbar-app-label">${app.name}</span><span class="dock-running-dot"></span>`
    btn.addEventListener('click', () => {
      if (w.classList.contains('hidden')) { w.classList.remove('hidden'); focusWindow(w) }
      else if (w.classList.contains('focused')) { w.classList.add('hidden'); updateTaskbar() }
      else focusWindow(w)
    })
    bar.appendChild(btn)
  })
  dock?.classList.toggle('has-running', bar.childElementCount > 0)
  syncDockPins()
}

function syncDockPins() {
  document.querySelectorAll<HTMLElement>('.dock-pin').forEach((pin) => {
    const appId = pin.dataset.appId
    if (!appId) return
    const win = openWindows.get(appId)
    pin.classList.toggle('running', !!win)
    pin.classList.toggle('active', !!win && !win.classList.contains('hidden'))
  })
}

// ============================================================
// APP CONTENT BUILDERS
// ============================================================
function buildSecurityDashboard(): string {
  return `<div class="sec-dashboard">
    <div class="sec-header">
      <div class="sec-header-left">
        <div class="sec-title">Security Overview</div>
        <div class="sec-subtitle">Real-time threat monitoring · Powered by ShieldOS Engine</div>
      </div>
      <div class="threat-score">
        <div class="threat-score-val">98</div>
        <div class="threat-score-label">Security Score</div>
      </div>
    </div>

    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-icon">🚫</div>
        <div class="stat-val green">1,247</div>
        <div class="stat-lbl">Threats Blocked Today</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🌐</div>
        <div class="stat-val green">ON</div>
        <div class="stat-lbl">NextDNS Filter</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🔒</div>
        <div class="stat-val blue">Active</div>
        <div class="stat-lbl">LUKS Encryption</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">⚠️</div>
        <div class="stat-val amber">2</div>
        <div class="stat-lbl">Pending Updates</div>
      </div>
    </div>

    <div class="sec-section">
      <div class="sec-section-title">Protection Controls</div>
      <div class="toggle-row">
        <div class="toggle-info">
          <div class="toggle-name">AppArmor Profiles</div>
          <div class="toggle-desc">Browser & Office suite are sandboxed</div>
        </div>
        <div class="toggle-switch" onclick="this.classList.toggle('off')"></div>
      </div>
      <div class="toggle-row">
        <div class="toggle-info">
          <div class="toggle-name">DNS-over-HTTPS (NextDNS)</div>
          <div class="toggle-desc">Encrypts DNS · Blocks phishing domains</div>
        </div>
        <div class="toggle-switch" onclick="this.classList.toggle('off')"></div>
      </div>
      <div class="toggle-row">
        <div class="toggle-info">
          <div class="toggle-name">App Whitelisting</div>
          <div class="toggle-desc">Only approved business apps can execute</div>
        </div>
        <div class="toggle-switch" onclick="this.classList.toggle('off')"></div>
      </div>
      <div class="toggle-row">
        <div class="toggle-info">
          <div class="toggle-name">Audit Logging (auditd)</div>
          <div class="toggle-desc">KDPA-compliant file access tracking</div>
        </div>
        <div class="toggle-switch" onclick="this.classList.toggle('off')"></div>
      </div>
    </div>

    <div class="sec-section">
      <div class="sec-section-title">Recent Threat Log</div>
      <div class="threat-list">
        <div class="threat-item">
          <div class="threat-badge blocked">BLOCKED</div>
          <div>AI Phishing email — fake KRA tax refund (M-Pesa lure)</div>
          <div class="threat-time">09:14</div>
        </div>
        <div class="threat-item">
          <div class="threat-badge blocked">BLOCKED</div>
          <div>Malicious DNS query — known C2 server blacklisted</div>
          <div class="threat-time">08:53</div>
        </div>
        <div class="threat-item">
          <div class="threat-badge quarantine">QUARANTINE</div>
          <div>Suspicious macro in .docx attachment from unknown sender</div>
          <div class="threat-time">08:31</div>
        </div>
        <div class="threat-item">
          <div class="threat-badge blocked">BLOCKED</div>
          <div>Unauthorised app execution attempt — ransomware signature</div>
          <div class="threat-time">07:48</div>
        </div>
      </div>
    </div>
  </div>`
}

function buildFileVault(): string {
  return `<div class="vault-app">
    <div class="vault-banner">
      <div class="vault-banner-icon">🔐</div>
      <div class="vault-banner-text">
        <h3>ShieldVault — Encrypted Storage</h3>
        <p>AES-256 encrypted containers · Compatible with VeraCrypt · KDPA compliant</p>
      </div>
    </div>

    <div class="sec-section-title">My Containers</div>
    <div class="vault-containers">
      <div class="vault-item unlocked">
        <div class="vault-icon-wrap">📊</div>
        <div class="vault-info">
          <div class="vault-name">KRA Tax Records 2024–25</div>
          <div class="vault-meta">AES-256 · 1.2 GB · Last accessed: Today 09:30</div>
        </div>
        <div class="vault-status-dot"></div>
        <div class="vault-action-btn">Lock</div>
      </div>
      <div class="vault-item locked">
        <div class="vault-icon-wrap">📱</div>
        <div class="vault-info">
          <div class="vault-name">M-Pesa Transaction Archive</div>
          <div class="vault-meta">AES-256 · 340 MB · Last accessed: Yesterday</div>
        </div>
        <div class="vault-status-dot"></div>
        <div class="vault-action-btn" id="vault-unlock-btn">Unlock</div>
      </div>
      <div class="vault-item locked">
        <div class="vault-icon-wrap">👥</div>
        <div class="vault-info">
          <div class="vault-name">Employee Personal Data</div>
          <div class="vault-meta">AES-256 · 780 MB · KDPA Data Category A</div>
        </div>
        <div class="vault-status-dot"></div>
        <div class="vault-action-btn">Unlock</div>
      </div>
      <div class="vault-item locked">
        <div class="vault-icon-wrap">🏦</div>
        <div class="vault-info">
          <div class="vault-name">Client Financial Records</div>
          <div class="vault-meta">AES-256 · 2.1 GB · Encrypted 14 Mar 2026</div>
        </div>
        <div class="vault-status-dot"></div>
        <div class="vault-action-btn">Unlock</div>
      </div>
    </div>

    <div class="vault-unlock-form" id="vault-unlock-form">
      <div class="vault-unlock-title">🔑 Unlock: M-Pesa Transaction Archive</div>
      <div class="form-group" style="margin-bottom:0">
        <label class="form-label">Container Password</label>
        <input class="form-input" type="password" placeholder="Enter container passphrase" />
      </div>
      <div class="btn-row">
        <button class="btn-sec" onclick="document.getElementById('vault-unlock-form').classList.remove('visible')">Cancel</button>
        <button class="btn-sec primary">Unlock Container</button>
      </div>
    </div>

    <div class="sec-section-title" style="margin-top:4px">Storage Usage</div>
    <div class="progress-bar-wrap">
      <div class="progress-label"><span>Vault Storage</span><span>4.4 GB / 50 GB</span></div>
      <div class="prog-bar"><div class="prog-fill" style="width:8.8%"></div></div>
    </div>
    <div class="progress-bar-wrap">
      <div class="progress-label"><span>External Backup Drive</span><span>11.2 GB / 500 GB</span></div>
      <div class="prog-bar"><div class="prog-fill" style="width:2.2%"></div></div>
    </div>
  </div>`
}

function buildBackupManager(): string {
  return `<div class="backup-app">
    <div class="backup-status">
      <div class="backup-status-icon">✅</div>
      <div class="backup-status-info">
        <h3>All backups up to date</h3>
        <p>Last automated backup: Today at 03:00 AM (Restic)</p>
        <div class="detail">Next scheduled: Tomorrow 03:00 · Target: USB Drive + Local NAS</div>
      </div>
    </div>

    <div class="sec-section-title">Recent Backup Snapshots</div>
    <div class="backup-list">
      <div class="backup-entry">
        <div class="backup-entry-icon">💾</div>
        <div class="backup-entry-name">Full System Snapshot</div>
        <div class="backup-entry-size">4.2 GB</div>
        <div class="backup-entry-date">Today 03:00</div>
        <div class="backup-entry-badge complete">Complete</div>
        <div class="backup-entry-badge encrypted">Encrypted</div>
      </div>
      <div class="backup-entry">
        <div class="backup-entry-icon">📁</div>
        <div class="backup-entry-name">Business Documents</div>
        <div class="backup-entry-size">820 MB</div>
        <div class="backup-entry-date">Yesterday 03:00</div>
        <div class="backup-entry-badge complete">Complete</div>
        <div class="backup-entry-badge encrypted">Encrypted</div>
      </div>
      <div class="backup-entry">
        <div class="backup-entry-icon">🔐</div>
        <div class="backup-entry-name">Vault Containers</div>
        <div class="backup-entry-size">4.4 GB</div>
        <div class="backup-entry-date">14 Mar 2026</div>
        <div class="backup-entry-badge complete">Complete</div>
        <div class="backup-entry-badge encrypted">Encrypted</div>
      </div>
      <div class="backup-entry">
        <div class="backup-entry-icon">⚙️</div>
        <div class="backup-entry-name">System Config &amp; AppArmor Profiles</div>
        <div class="backup-entry-size">12 MB</div>
        <div class="backup-entry-date">13 Mar 2026</div>
        <div class="backup-entry-badge complete">Complete</div>
        <div class="backup-entry-badge encrypted">Encrypted</div>
      </div>
    </div>

    <div class="sec-section-title">Backup Destinations</div>
    <div class="toggle-row">
      <div class="toggle-info">
        <div class="toggle-name">USB External Drive (SanDisk 500GB)</div>
        <div class="toggle-desc">Connected · 11.2 GB used · Power-safe journaling enabled</div>
      </div>
      <div class="toggle-switch" onclick="this.classList.toggle('off')"></div>
    </div>
    <div class="toggle-row">
      <div class="toggle-info">
        <div class="toggle-name">Local NAS (192.168.1.100)</div>
        <div class="toggle-desc">Reachable · AES-256 in transit</div>
      </div>
      <div class="toggle-switch" onclick="this.classList.toggle('off')"></div>
    </div>

    <div class="btn-row" style="margin-top:4px">
      <button class="btn-sec" onclick="startBackupDemo(this)">▶ Run Backup Now</button>
      <button class="btn-sec">📋 View Full History</button>
      <button class="btn-sec">🔄 Restore from Snapshot</button>
    </div>
  </div>`
}

function buildSystemMonitor(): string {
  const cpuData = [22,35,28,45,38,52,40,47,55,48,62,70,58,44,38]
  const ramData = [60,61,62,63,64,64,65,65,66,67,67,68,68,69,70]

  const cpuBars = cpuData.map(v =>
    `<div class="chart-bar" style="height:${v}%;background:rgba(0,200,83,${0.3+v/150})"></div>`
  ).join('')
  const ramBars = ramData.map(v =>
    `<div class="chart-bar" style="height:${v}%;background:rgba(68,138,255,${0.3+v/200})"></div>`
  ).join('')

  return `<div class="sysmon-app">
    <div class="sysmon-grid">
      <div class="sysmon-card">
        <div class="sysmon-card-header">
          <div class="sysmon-card-title">CPU Usage</div>
          <div class="sysmon-card-val" style="color:var(--green)">38%</div>
        </div>
        <div class="mini-chart">${cpuBars}</div>
        <div style="font-size:0.68rem;color:var(--text-muted)">Intel Core i5-4590 · 4 cores · 3.30 GHz</div>
      </div>
      <div class="sysmon-card">
        <div class="sysmon-card-header">
          <div class="sysmon-card-title">Memory</div>
          <div class="sysmon-card-val" style="color:var(--blue)">2.8 GB</div>
        </div>
        <div class="mini-chart">${ramBars}</div>
        <div style="font-size:0.68rem;color:var(--text-muted)">4 GB DDR3 · 70% used · Swap: 0 MB</div>
      </div>
      <div class="sysmon-card">
        <div class="sysmon-card-header">
          <div class="sysmon-card-title">Storage</div>
          <div class="sysmon-card-val" style="color:var(--teal)">23 GB</div>
        </div>
        <div class="progress-bar-wrap" style="margin-top:4px">
          <div class="progress-label"><span>System /</span><span>23 / 120 GB</span></div>
          <div class="prog-bar" style="height:8px"><div class="prog-fill" style="width:19%"></div></div>
        </div>
        <div style="font-size:0.68rem;color:var(--text-muted);margin-top:4px">Read-only root · HDD 500GB · ext4</div>
      </div>
      <div class="sysmon-card">
        <div class="sysmon-card-header">
          <div class="sysmon-card-title">Network</div>
          <div class="sysmon-card-val" style="color:var(--amber)">↑ 2.1 KB/s</div>
        </div>
        <div style="font-size:0.72rem;color:var(--text-secondary);margin-top:2px">↓ 14.3 KB/s</div>
        <div style="font-size:0.68rem;color:var(--text-muted);margin-top:6px">Firewall: ACTIVE · Open ports: 0<br>VPN: Connected (Nairobi-01)</div>
      </div>
    </div>

    <div class="sec-section-title">Running Processes</div>
    <div class="process-list">
      <div class="process-row">
        <div class="process-name">shieldd (Security Daemon)</div>
        <div class="process-cpu" style="color:var(--green)">0.2%</div>
        <div class="process-mem">48 MB</div>
      </div>
      <div class="process-row">
        <div class="process-name">librewolf (Hardened Browser)</div>
        <div class="process-cpu" style="color:var(--green)">3.1%</div>
        <div class="process-mem">312 MB</div>
      </div>
      <div class="process-row">
        <div class="process-name">soffice.bin (LibreOffice Calc)</div>
        <div class="process-cpu" style="color:var(--green)">1.4%</div>
        <div class="process-mem">180 MB</div>
      </div>
      <div class="process-row">
        <div class="process-name">auditd (Audit Logger)</div>
        <div class="process-cpu" style="color:var(--green)">0.1%</div>
        <div class="process-mem">12 MB</div>
      </div>
      <div class="process-row">
        <div class="process-name">nextdns (DNS Filter)</div>
        <div class="process-cpu" style="color:var(--green)">0.3%</div>
        <div class="process-mem">22 MB</div>
      </div>
      <div class="process-row">
        <div class="process-name">restic (Backup Agent)</div>
        <div class="process-cpu" style="color:var(--text-muted)">0.0%</div>
        <div class="process-mem">8 MB</div>
      </div>
    </div>
  </div>`
}

function buildBrowser(): string {
  return `<div class="browser-app" style="height:400px">
    <div class="browser-bar">
      <div class="browser-nav-btn">←</div>
      <div class="browser-nav-btn">→</div>
      <div class="browser-nav-btn">↻</div>
      <div class="browser-url">
        <span class="browser-ssl">🔒</span>
        <span class="browser-url-text">phishing-example-blocked.net</span>
        <span class="browser-shield-badge">🛡 14 trackers blocked</span>
      </div>
    </div>
    <div class="browser-content">
      <div class="browser-blocked">
        <div class="blocked-icon">🚫</div>
        <div class="blocked-title">Site Blocked by ShieldOS</div>
        <div class="blocked-reason">
          This website has been identified as a <strong>phishing site</strong> targeting Kenyan businesses with fake KRA tax refund pages. Access is blocked by NextDNS to protect your organisation.
        </div>
        <div class="blocked-meta">Threat: AI_PHISHING_KRA_LURE · DNS Category: MALICIOUS · Block #1,247 today</div>
      </div>
    </div>
  </div>`
}

function buildLibreOffice(): string {
  return `<div style="padding:20px; display:flex; flex-direction:column; gap:14px">
    <div style="font-size:0.9rem;font-weight:600">LibreOffice Business Suite</div>
    <div style="font-size:0.72rem;color:var(--text-muted)">Offline-first · No cloud dependency · Auto-save enabled every 2 min</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:4px">
      ${[
        ['📝','Writer','Word Processor'],
        ['📊','Calc','Spreadsheets'],
        ['📊','Impress','Presentations'],
        ['🗄️','Base','Database'],
        ['📐','Draw','Diagrams'],
        ['📐','Math','Formula Editor'],
      ].map(([icon,name,desc]) => `
        <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:14px;cursor:pointer;text-align:center;transition:border-color 0.2s" onmouseenter="this.style.borderColor='var(--border-light)'" onmouseleave="this.style.borderColor='var(--border)'">
          <div style="font-size:28px;margin-bottom:6px">${icon}</div>
          <div style="font-size:0.82rem;font-weight:500">${name}</div>
          <div style="font-size:0.65rem;color:var(--text-muted)">${desc}</div>
        </div>
      `).join('')}
    </div>
    <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;font-size:0.75rem">
      <div style="font-weight:500;margin-bottom:6px">Recent Files</div>
      ${[
        ['📊','Q1_2026_Financials.ods','Modified today'],
        ['📝','Client_Contract_Mwangi.odt','Modified 2 days ago'],
        ['📊','Inventory_March2026.ods','Modified 3 days ago'],
      ].map(([icon,name,date]) => `
        <div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid rgba(42,58,85,0.4);cursor:pointer">
          <span>${icon}</span>
          <span style="flex:1;color:var(--text-secondary)">${name}</span>
          <span style="color:var(--text-muted);font-size:0.68rem">${date}</span>
        </div>
      `).join('')}
    </div>
  </div>`
}

// ============================================================
// APPS REGISTRY
// ============================================================
const APPS: AppDef[] = [
  {
    id: 'security', name: 'Security Dashboard', icon: '🛡️', iconClass: 'icon-green',
    category: 'sys', desktopShortcut: true,
    open: () => createWindow('security', 'Security Dashboard', '🛡️', 700, 600, buildSecurityDashboard())
  },
  {
    id: 'vault', name: 'File Vault', icon: '🔐', iconClass: 'icon-blue',
    category: 'biz', desktopShortcut: true,
    open: () => {
      const w = createWindow('vault', 'ShieldVault — Encrypted Storage', '🔐', 580, 580, buildFileVault())
      // Wire unlock button after DOM insert
      setTimeout(() => {
        document.getElementById('vault-unlock-btn')?.addEventListener('click', () => {
          document.getElementById('vault-unlock-form')?.classList.toggle('visible')
        })
      }, 50)
      return w
    }
  },
  {
    id: 'backup', name: 'Backup Manager', icon: '💾', iconClass: 'icon-teal',
    category: 'sys', desktopShortcut: true,
    open: () => createWindow('backup', 'Backup Manager', '💾', 560, 560, buildBackupManager())
  },
  {
    id: 'sysmon', name: 'System Monitor', icon: '📈', iconClass: 'icon-amber',
    category: 'sys', desktopShortcut: false,
    open: () => createWindow('sysmon', 'System Monitor', '📈', 600, 520, buildSystemMonitor())
  },
  {
    id: 'browser', name: 'LibreWolf Browser', icon: '🌐', iconClass: 'icon-blue',
    category: 'biz', desktopShortcut: true,
    open: () => createWindow('browser', 'LibreWolf — Hardened Browser', '🌐', 640, 480, buildBrowser())
  },
  {
    id: 'office', name: 'LibreOffice', icon: '📝', iconClass: 'icon-amber',
    category: 'biz', desktopShortcut: true,
    open: () => createWindow('office', 'LibreOffice Business Suite', '📝', 560, 480, buildLibreOffice())
  },
  {
    id: 'terminal', name: 'Terminal', icon: '⌨️', iconClass: 'icon-gray',
    category: 'sys', desktopShortcut: false,
    open: () => createWindow('terminal', 'Terminal (Restricted)', '⌨️', 520, 380, buildTerminal())
  },
  {
    id: 'settings', name: 'Settings', icon: '⚙️', iconClass: 'icon-gray',
    category: 'sys', desktopShortcut: false,
    open: () => createWindow('settings', 'System Settings', '⚙️', 520, 440, buildSettings())
  },
]

function buildTerminal(): string {
  return `<div style="padding:0;background:#0a0e14;height:380px;font-family:var(--mono);font-size:0.78rem;display:flex;flex-direction:column">
    <div style="padding:12px 16px;flex:1;overflow-y:auto;color:#00c853;line-height:1.7">
      <div style="color:var(--text-muted)">ShieldOS Restricted Shell v2.4.1 · AppArmor: ENFORCING</div>
      <div style="color:var(--text-muted);margin-bottom:8px">Type 'help' for allowed commands.</div>
      <div><span style="color:#448aff">amina@shieldos</span><span style="color:var(--text-muted)">:~$</span> uname -a</div>
      <div style="color:var(--text-secondary)">Linux shieldos 6.6.21-hardened #1 SMP PREEMPT x86_64 GNU/Linux</div>
      <div><span style="color:#448aff">amina@shieldos</span><span style="color:var(--text-muted)">:~$</span> shieldos status</div>
      <div style="color:#00c853">✓ AppArmor:    enforcing (14 profiles loaded)</div>
      <div style="color:#00c853">✓ Firewall:    active (0 open ports)</div>
      <div style="color:#00c853">✓ LUKS:        encrypted (AES-XTS-256)</div>
      <div style="color:#00c853">✓ DNS Filter:  NextDNS active</div>
      <div style="color:#00c853">✓ Audit Log:   running (KDPA mode)</div>
      <div style="color:var(--amber)">⚠ Updates:    2 security patches pending</div>
      <div style="margin-top:4px"><span style="color:#448aff">amina@shieldos</span><span style="color:var(--text-muted)">:~$</span> <span style="animation:pulse 1s infinite">█</span></div>
    </div>
  </div>`
}

function buildSettings(): string {
  return `<div style="padding:20px;display:flex;flex-direction:column;gap:14px">
    <div style="font-size:0.9rem;font-weight:600">System Settings</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      ${[
        ['👤','User Accounts','Manage login & 2FA'],
        ['🌐','Network & VPN','Wi-Fi, firewall rules'],
        ['🔒','Privacy & Security','AppArmor, audit logs'],
        ['💾','Storage & Vault','Encryption containers'],
        ['🖨️','Devices','Printers, scanners'],
        ['⚡','Power','Auto-save on power loss'],
        ['🌍','Language','Swahili / English / French'],
        ['🔄','Updates','2 security patches ready'],
      ].map(([icon,name,desc]) => `
        <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:12px;cursor:pointer;display:flex;align-items:center;gap:10px;transition:border-color 0.2s" onmouseenter="this.style.borderColor='var(--border-light)'" onmouseleave="this.style.borderColor='var(--border)'">
          <span style="font-size:20px">${icon}</span>
          <div>
            <div style="font-size:0.8rem;font-weight:500">${name}</div>
            <div style="font-size:0.65rem;color:var(--text-muted)">${desc}</div>
          </div>
        </div>
      `).join('')}
    </div>
    <div style="background:rgba(0,200,83,0.06);border:1px solid rgba(0,200,83,0.15);border-radius:var(--radius);padding:12px;font-size:0.75rem">
      <div style="font-weight:500;color:var(--green);margin-bottom:4px">ShieldOS v2.4.1 — Kenya Edition</div>
      <div style="color:var(--text-muted)">Base: Debian 12 Bookworm · Kernel: 6.6.21-hardened · DE: LXQt 1.4</div>
      <div style="color:var(--text-muted)">Licensed under GPL v3 · KDPA Compliant · Built for Kenyan SMEs</div>
    </div>
  </div>`
}

// ============================================================
// DESKTOP INIT
// ============================================================
function initDesktop() {
  buildDesktopIcons()
  buildDockPins()
  updateTaskbar()
  buildLauncher()
  startClock()
  setupLauncherToggle()
  scheduleNotifications()
}

function buildDesktopIcons() {
  const container = document.getElementById('desktop-icons')!
  container.innerHTML = ''
  APPS.filter(a => a.desktopShortcut).forEach(app => {
    const el = document.createElement('div')
    el.className = 'desktop-icon'
    el.innerHTML = `
      <div class="desktop-icon-img ${app.iconClass}">${app.icon}</div>
      <div class="desktop-icon-label">${app.name}</div>
    `
    el.addEventListener('dblclick', () => app.open())
    el.addEventListener('click', () => {
      document.querySelectorAll('.desktop-icon').forEach(d => (d as HTMLElement).style.background = '')
      el.style.background = 'rgba(255,255,255,0.1)'
    })
    container.appendChild(el)
  })
}

function buildDockPins() {
  const container = document.getElementById('dock-pins')!
  container.innerHTML = ''
  const pinnedOrder = ['browser', 'vault', 'security', 'backup', 'office']

  pinnedOrder.forEach((id) => {
    const app = APPS.find(a => a.id === id)
    if (!app) return
    const pin = document.createElement('button')
    pin.type = 'button'
    pin.className = 'dock-pin'
    pin.dataset.appId = app.id
    pin.title = app.name
    pin.innerHTML = `<span class="dock-pin-icon ${app.iconClass}">${app.icon}</span>`
    pin.addEventListener('click', () => app.open())
    container.appendChild(pin)
  })

  syncDockPins()
}

function buildLauncher() {
  const bizGrid = document.getElementById('launcher-grid-biz')!
  const sysGrid = document.getElementById('launcher-grid-sys')!
  APPS.forEach(app => {
    const el = document.createElement('div')
    el.className = 'launcher-app'
    el.innerHTML = `
      <div class="launcher-app-icon ${app.iconClass}">${app.icon}</div>
      <div class="launcher-app-name">${app.name}</div>
    `
    el.addEventListener('click', () => {
      app.open()
      closeLauncher()
    })
    ;(app.category === 'biz' ? bizGrid : sysGrid).appendChild(el)
  })
}

function setupLauncherToggle() {
  document.getElementById('taskbar-launcher')!.addEventListener('click', () => {
    const overlay = document.getElementById('launcher-overlay')!
    overlay.classList.toggle('visible')
    if (overlay.classList.contains('visible')) {
      setTimeout(() => document.getElementById('launcher-search')?.focus(), 50)
    }
  })

  document.getElementById('launcher-overlay')!.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).id === 'launcher-overlay') closeLauncher()
  })

  // Search filter
  document.getElementById('launcher-search')!.addEventListener('input', (e) => {
    const q = (e.target as HTMLInputElement).value.toLowerCase()
    document.querySelectorAll('.launcher-app').forEach((el) => {
      const name = el.querySelector('.launcher-app-name')!.textContent?.toLowerCase() || ''
      ;(el as HTMLElement).style.display = name.includes(q) ? '' : 'none'
    })
  })
}

function closeLauncher() {
  document.getElementById('launcher-overlay')!.classList.remove('visible')
}

// ============================================================
// CLOCK
// ============================================================
function startClock() {
  function update() {
    const now = new Date()
    const hh = now.getHours().toString().padStart(2,'0')
    const mm = now.getMinutes().toString().padStart(2,'0')
    const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    document.getElementById('clock-time')!.textContent = `${hh}:${mm}`
    document.getElementById('clock-date')!.textContent = `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`
  }
  update()
  setInterval(update, 10000)
}

// ============================================================
// NOTIFICATIONS
// ============================================================
function showNotif(title: string, body: string, type: 'info'|'warn'|'alert' = 'info') {
  const container = document.getElementById('notif-container')!
  const now = new Date()
  const time = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`

  const el = document.createElement('div')
  el.className = 'notif' + (type === 'warn' ? ' warn' : type === 'alert' ? ' alert' : '')
  el.innerHTML = `
    <div class="notif-header">
      <div class="notif-title">${title}</div>
      <div class="notif-time">${time}</div>
    </div>
    <div class="notif-body">${body}</div>
  `
  container.appendChild(el)
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.5s'; setTimeout(() => el.remove(), 500) }, 5000)
}

function scheduleNotifications() {
  setTimeout(() => showNotif('🛡 Threat Blocked', 'AI phishing attempt detected and blocked — fake KRA domain query dropped by NextDNS.', 'info'), 3000)
  setTimeout(() => showNotif('⚠️ Security Update Available', '2 critical kernel patches ready. Schedule install tonight.', 'warn'), 9000)
  setTimeout(() => showNotif('💾 Backup Complete', 'Daily backup finished: 4.2 GB encrypted and written to USB drive.', 'info'), 16000)
}

// ============================================================
// GLOBAL HELPER (used by backup button inline)
// ============================================================
;(window as unknown as Record<string,unknown>)['startBackupDemo'] = function(btn: HTMLButtonElement) {
  btn.textContent = '⏳ Backing up…'
  btn.disabled = true
  setTimeout(() => {
    btn.textContent = '✅ Backup Complete'
    showNotif('💾 Backup Finished', 'Manual backup: 4.2 GB encrypted and written to USB drive + NAS.', 'info')
  }, 2500)
}

// ============================================================
// KICKOFF
// ============================================================
setupLogin()
runBoot()
