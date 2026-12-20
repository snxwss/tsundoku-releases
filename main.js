const { app, BrowserWindow, ipcMain, dialog, Menu, Tray, nativeImage, shell, protocol, net, screen } = require('electron');
const path   = require('path');
const fs     = require('fs');
const crypto = require('crypto');
const zlib = require('zlib');
const { spawn, execFile } = require('child_process');

// Tsundoku was built for Windows; Linux support is layered on top. Every Linux
// code path is gated on this flag so the Windows build keeps running exactly the
// same code it always has.
const IS_WIN = process.platform === 'win32';

// Windows recomputes the per-monitor DPI scale factor on window restore/move,
// and Chromium sometimes fails to relayout content to match — leaving the UI
// rendered oversized/undersized until a manual resize (a long-standing Electron/
// Windows bug). Forcing a fixed scale factor sidesteps the recompute entirely;
// the app's own Zoom setting (Settings → Appearance) already covers user-driven
// scaling, so OS-level DPI scaling isn't needed on top of it.
// Windows-only: Linux doesn't have this bug, and forcing 1x there would make the
// UI tiny on HiDPI displays.
if (IS_WIN) {
  app.commandLine.appendSwitch('high-dpi-support', '1');
  app.commandLine.appendSwitch('force-device-scale-factor', '1');
}

// ── Taskbar icon (pure Node.js, no native deps) ───────────────────────────────
// Renders the yellow tsundoku tile with a dark "積" glyph, returns a PNG buffer.
function makeIconPng(S) {
  const R = Math.round(S * 0.18); // corner radius
  // CRC32 table
  const ct = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    ct[i] = c;
  }
  const crc32 = buf => {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < buf.length; i++) c = ct[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  };
  const chunk = (type, data) => {
    const tb = Buffer.from(type, 'ascii');
    const lb = Buffer.allocUnsafe(4); lb.writeUInt32BE(data.length, 0);
    const cb = Buffer.allocUnsafe(4); cb.writeUInt32BE(crc32(Buffer.concat([tb, data])), 0);
    return Buffer.concat([lb, tb, data, cb]);
  };
  // Helper: is (x,y) inside the rounded-rect tile?
  const inTile = (x, y) => {
    const cx = Math.max(R, Math.min(S - 1 - R, x));
    const cy = Math.max(R, Math.min(S - 1 - R, y));
    return (x - cx) ** 2 + (y - cy) ** 2 <= R * R;
  };
  // Draw a "stack of books" mark (tsundoku = a pile of unread books):
  // three offset horizontal bars, varying widths, to read as a book pile.
  const ink = (x, y) => {
    const u = S / 16;                 // grid unit (0..16)
    const gx = x / u, gy = y / u;
    const book = (cy, x0, x1, h = 0.95) => gy >= cy - h && gy <= cy + h && gx >= x0 && gx <= x1;
    if (book(11.0, 3.4, 12.6)) return true; // bottom — widest
    if (book(8.2,  4.4, 13.0)) return true; // middle — shifted right
    if (book(5.4,  3.0, 11.2)) return true; // top — shifted left
    return false;
  };
  const raw = Buffer.alloc(S * (S * 4 + 1));
  for (let y = 0; y < S; y++) {
    raw[y * (S * 4 + 1)] = 0; // filter None
    for (let x = 0; x < S; x++) {
      const idx = y * (S * 4 + 1) + 1 + x * 4;
      if (!inTile(x, y)) { raw[idx] = raw[idx+1] = raw[idx+2] = raw[idx+3] = 0; continue; }
      if (ink(x, y)) {
        raw[idx] = 0x2d; raw[idx+1] = 0x3a; raw[idx+2] = 0x2a; raw[idx+3] = 0xFF; // dark glyph
      } else {
        raw[idx] = 0xF5; raw[idx+1] = 0xC8; raw[idx+2] = 0x42; raw[idx+3] = 0xFF; // yellow
      }
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(S, 0); ihdr.writeUInt32BE(S, 4);
  ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// Wrap a 256×256 PNG in an .ico container (Windows prefers .ico for taskbar).
function makeIcoBuffer(pngBuffer) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);   // reserved
  header.writeUInt16LE(1, 2);   // type: 1 = icon
  header.writeUInt16LE(1, 4);   // image count
  const entry = Buffer.alloc(16);
  entry.writeUInt8(0, 0);                       // width  (0 ⇒ 256)
  entry.writeUInt8(0, 1);                       // height (0 ⇒ 256)
  entry.writeUInt8(0, 2);                       // palette
  entry.writeUInt8(0, 3);                       // reserved
  entry.writeUInt16LE(1, 4);                    // color planes
  entry.writeUInt16LE(32, 6);                   // bits per pixel
  entry.writeUInt32LE(pngBuffer.length, 8);     // image size
  entry.writeUInt32LE(22, 12);                  // offset (6 + 16)
  return Buffer.concat([header, entry, pngBuffer]);
}

// Build (once) an .ico on disk and return { iconPath, nativeImg }.
let _iconCache = null;
function getAppIcon() {
  if (_iconCache) return _iconCache;
  if (!IS_WIN) {
    // Electron only decodes .ico on Windows, so Linux uses the PNG.
    try {
      const png = path.join(__dirname, 'build', 'icon.png');
      const hasPng = fs.existsSync(png);
      _iconCache = {
        iconPath: hasPng ? png : null,
        nativeImg: hasPng ? nativeImage.createFromPath(png) : nativeImage.createFromBuffer(makeIconPng(256)),
      };
    } catch { _iconCache = { iconPath: null, nativeImg: null }; }
    return _iconCache;
  }
  try {
    // Prefer the bundled kanji .ico (used for the packaged build) if present.
    const bundled = path.join(__dirname, 'build', 'icon.ico');
    if (fs.existsSync(bundled)) {
      _iconCache = { iconPath: bundled, nativeImg: nativeImage.createFromPath(bundled) };
      return _iconCache;
    }
    // Otherwise generate the pure-JS book-stack fallback at runtime.
    const png256 = makeIconPng(256);
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    const icoPath = path.join(DATA_DIR, 'tsundoku.ico');
    fs.writeFileSync(icoPath, makeIcoBuffer(png256));
    _iconCache = { iconPath: icoPath, nativeImg: nativeImage.createFromBuffer(png256) };
  } catch { _iconCache = { iconPath: null, nativeImg: null }; }
  return _iconCache;
}

// ── Running VN process tracker ────────────────────────────────────────────────
const runningVNs = new Map(); // id → { proc, startTime }  (app-launched, for Stop)

// ── Automatic playtime via process detection ──────────────────────────────────
// While Tsundoku runs (incl. background/tray), poll the OS process list and match
// against library exe filenames. Works no matter HOW the game was launched
// (Steam, desktop, Start menu) — you never have to launch through Tsundoku.
const autoTracking  = new Map(); // id → last tick timestamp (ms)
const sessionStarts = new Map(); // id → session start timestamp (ms)
const seenPidTrees  = new Map(); // id → Set(pid) of the exe's process family last seen alive.
                                  // Many VN installers ship a bootstrapper exe that launches the
                                  // real game as a CHILD process and then exits itself — matching
                                  // only the recorded exe's own path loses the game the moment the
                                  // bootstrapper quits, even though play continues. Once we've
                                  // matched the recorded exe, we keep following its descendant
                                  // processes (Windows retains each process's parent PID even
                                  // after the parent itself has exited), so tracking survives the
                                  // handoff and only truly ends when the whole family is gone.
const launchTimes   = new Map(); // id → when WE launched it (ms); lets the poller
                                // backfill the gap before the process appears
let pollTimer = null;
const POLL_INTERVAL_MS = 5000;  // how often we scan running processes
// Cap a single tick's accrual so a sleep/hibernate (where the timestamp jumps far
// ahead while a game is still "running") can't dump fake playtime. ~2 polls of
// slack absorbs normal scheduling jitter; anything beyond is treated as a sleep gap.
const MAX_TICK_SECONDS = 12;

// Match by FULL executable path (not just basename) — many VN engines ship a
// generically-named exe (e.g. many doujin/kirikiri titles literally reuse names
// like "game.exe"), so basename-only matching can cross-wire two different
// library entries, or keep tracking as "running" because of an unrelated
// process that happens to share a name. Uses PowerShell Get-CimInstance
// Win32_Process (exposes ExecutablePath AND ParentProcessId — Get-Process/
// tasklist only give the name) so we can also follow a bootstrapper exe's
// child processes once it hands off and exits (see seenPidTrees above).
let pollInFlight = false; // re-entrancy guard: burst-polling after launch can fire
                           // faster than a prior poll's PowerShell call returns; without
                           // this, two overlapping polls each read the same last-tick
                           // timestamp and independently credit the same real-time
                           // window to playtime, double-counting seconds.
// Comparison key for an exe path. Windows paths are case-insensitive; Linux paths
// aren't, so there two files differing only in case are different games.
function exePathKey(p) {
  const n = path.normalize(p);
  return IS_WIN ? n.toLowerCase() : n;
}

// Linux: the Steam install folder a game lives in (…/steamapps/common/<Game>),
// resolved through symlinks, or null for non-Steam paths. Cached per path.
const steamDirCache = new Map();
function steamInstallDir(exePath) {
  if (IS_WIN || !exePath) return null;
  if (steamDirCache.has(exePath)) return steamDirCache.get(exePath);
  let dir = null;
  const marker = '/steamapps/common/';
  const i = exePath.indexOf(marker);
  if (i !== -1) {
    const game = exePath.slice(i + marker.length).split('/')[0];
    if (game) {
      dir = exePath.slice(0, i + marker.length) + game;
      try { dir = fs.realpathSync(dir); } catch {}
    }
  }
  steamDirCache.set(exePath, dir);
  return dir;
}

// Lists running processes as { pid, ppid, path }. Windows asks Win32_Process via
// PowerShell (unchanged); Linux reads /proc directly.
function listProcesses(cb) {
  if (!IS_WIN) {
    let procs = [];
    try { procs = listProcessesLinux(); } catch {}
    cb(null, procs);
    return;
  }
  const psCmd = 'Get-CimInstance Win32_Process | ForEach-Object { "$($_.ProcessId)|$($_.ParentProcessId)|$($_.ExecutablePath)" }';
  execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', psCmd], { windowsHide: true, maxBuffer: 16 * 1024 * 1024 }, (err, stdout) => {
    if (err) return cb(err);
    const procs = [];
    for (const line of stdout.split(/\r?\n/)) {
      const first = line.indexOf('|');
      const second = line.indexOf('|', first + 1);
      if (first === -1 || second === -1) continue;
      procs.push({
        pid:  parseInt(line.slice(0, first), 10),
        ppid: parseInt(line.slice(first + 1, second), 10),
        path: line.slice(second + 1).trim(),
      });
    }
    cb(null, procs);
  });
}

// ── Linux process discovery ──────────────────────────────────────────────────
// VNs on Linux almost always run through Wine or Proton. There /proc/<pid>/exe
// points at the Wine loader rather than the game, but the game's own path is still
// in its command line — as a Windows path (Z:\home\...\game.exe) or, for a freshly
// started `wine /path/game.exe`, as the Unix path. Both are translated back to the
// real Unix path so they match the library's exe_path.
const wineDriveCache = new Map(); // "<prefix>|<drive>" → resolved Unix dir

function wineDriveRoot(prefix, drive) {
  const key = `${prefix}|${drive}`;
  if (wineDriveCache.has(key)) return wineDriveCache.get(key);
  let root = null;
  try { root = fs.realpathSync(path.join(prefix, 'dosdevices', `${drive}:`)); } catch {}
  if (!root && drive === 'z') root = '/'; // Wine's default Z: mapping
  wineDriveCache.set(key, root);
  return root;
}

function winePathToUnix(winPath, pid) {
  const m = /^([a-zA-Z]):[\\/](.*)$/.exec(winPath);
  if (!m) return null;
  let prefix = path.join(app.getPath('home'), '.wine');
  try {
    const env = fs.readFileSync(`/proc/${pid}/environ`, 'utf8').split('\0');
    const wp = env.find(v => v.startsWith('WINEPREFIX='));
    if (wp) prefix = wp.slice('WINEPREFIX='.length);
  } catch {}
  const root = wineDriveRoot(prefix, m[1].toLowerCase());
  return root ? path.join(root, m[2].replace(/\\/g, '/')) : null;
}

function wineGamePath(pid) {
  let args;
  try { args = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').split('\0').filter(Boolean); } catch { return null; }
  if (!args.length) return null;
  // argv[0] is the game once Wine has started it; argv[1] while it's still `wine game.exe`.
  const cands = [args[0]];
  if (args[1] && /wine/i.test(path.basename(args[0]))) cands.push(args[1]);
  for (const a of cands) {
    if (!/\.exe$/i.test(a)) continue;
    if (a.startsWith('/')) return a;
    const unix = winePathToUnix(a, pid);
    if (unix) return unix;
  }
  return null;
}

// Linux: pids of every process Steam launched for an app — Steam sets SteamAppId
// (and SteamGameId) in the environment of the game and all its Proton helpers.
// Only processes of the current user are readable, which is exactly what's wanted.
function pidsForSteamApp(appId) {
  const pids = [];
  const want = [`SteamAppId=${appId}`, `SteamGameId=${appId}`];
  let names = [];
  try { names = fs.readdirSync('/proc'); } catch { return pids; }
  for (const name of names) {
    if (!/^\d+$/.test(name)) continue;
    let env;
    try { env = fs.readFileSync(`/proc/${name}/environ`, 'utf8').split('\0'); } catch { continue; }
    if (env.some(v => want.includes(v))) pids.push(parseInt(name, 10));
  }
  return pids;
}

function listProcessesLinux() {
  const procs = [];
  for (const name of fs.readdirSync('/proc')) {
    if (!/^\d+$/.test(name)) continue;
    let ppid;
    try {
      const stat = fs.readFileSync(`/proc/${name}/stat`, 'utf8');
      // The command name can contain spaces and parentheses; the fields after the
      // LAST ')' are fixed: state, then ppid.
      ppid = parseInt(stat.slice(stat.lastIndexOf(')') + 2).split(' ')[1], 10) || 0;
    } catch { continue; } // process exited mid-scan
    let exe = '';
    try { exe = fs.readlinkSync(`/proc/${name}/exe`).replace(/ \(deleted\)$/, ''); } catch {}
    let p = wineGamePath(name) || exe;
    try { if (p) p = fs.realpathSync(p); } catch {}
    procs.push({ pid: parseInt(name, 10), ppid, path: p });
  }
  return procs;
}

function pollRunningGames() {
  if (pollInFlight) return;
  pollInFlight = true;
  listProcesses((err, procs) => {
    pollInFlight = false;
    if (err) return;
    const pidToPpid = new Map();
    const pathToPids = new Map(); // normalized lowercased exe path → Set(pid)
    for (const { pid, ppid, path: p } of procs) {
      if (!pid) continue;
      pidToPpid.set(pid, ppid);
      if (p) {
        const norm = exePathKey(p);
        if (!pathToPids.has(norm)) pathToPids.set(norm, new Set());
        pathToPids.get(norm).add(pid);
      }
    }
    const allPids = [...pidToPpid.keys()];
    function isDescendantOf(pid, rootPids) {
      let cur = pid;
      for (let depth = 0; depth < 16; depth++) {
        if (rootPids.has(cur)) return true;
        const parent = pidToPpid.get(cur);
        if (parent === undefined || parent === cur) return false;
        cur = parent;
      }
      return false;
    }

    const store = readStore();
    // full exe_path(lower) → id for every library game with a known exe
    const idx = new Map();
    for (const e of Object.values(store)) {
      if (!(e.library && e.exe_path)) continue;
      let exe = e.exe_path;
      if (!IS_WIN) { try { exe = fs.realpathSync(exe); } catch {} } // /proc paths are resolved
      idx.set(exePathKey(exe), e.id);
    }
    // Linux + Steam: match any process running from the game's install folder,
    // not just the one recorded exe. Steam can swap a game between its Windows
    // (Proton) and native Linux builds, deleting the recorded .exe and installing
    // a differently named binary; bootstrappers and renamed exes are covered too.
    // Steam's own helpers (reaper, pressure-vessel, Proton, wineserver) live
    // outside the game folder, so they never count.
    const dirPids = new Map(); // id → Set(pid)
    if (!IS_WIN) {
      const dirs = [];
      for (const e of Object.values(store)) {
        if (!(e.library && e.exe_path)) continue;
        const d = steamInstallDir(e.exe_path);
        if (d) dirs.push([d + '/', e.id]);
      }
      if (dirs.length) {
        for (const { pid, path: p } of procs) {
          if (!pid || !p) continue;
          for (const [prefix, id] of dirs) {
            if (!p.startsWith(prefix)) continue;
            if (!dirPids.has(id)) dirPids.set(id, new Set());
            dirPids.get(id).add(pid);
          }
        }
      }
    }
    const now = Date.now();
    let changed = false;
    // Resolve this tick's live process family per id: direct exe-path matches,
    // plus any currently-alive process descended from last tick's family (so a
    // bootstrapper that already exited doesn't drop tracking of the game it spawned).
    const liveThisTick = new Map(); // id → Set(pid)
    for (const [exePath, id] of idx) {
      let direct = pathToPids.get(exePath);
      if (dirPids.has(id)) direct = new Set([...(direct || []), ...dirPids.get(id)]);
      const family = direct ? new Set(direct) : new Set();
      const prevFamily = seenPidTrees.get(id);
      if (prevFamily && prevFamily.size) {
        for (const pid of allPids) {
          if (family.has(pid)) continue;
          if (isDescendantOf(pid, prevFamily)) family.add(pid);
        }
      }
      if (family.size) { seenPidTrees.set(id, family); liveThisTick.set(id, family); }
      else seenPidTrees.delete(id);
      if (family.size || (prevFamily && prevFamily.size)) {
        const e = store[id];
        debugLog(`poll id=${id} title="${e && e.title}" exe="${exePath}" directMatches=${direct ? direct.size : 0} prevFamily=${prevFamily ? prevFamily.size : 0} resolvedFamily=${family.size} pids=[${[...family].join(',')}]`);
      }
    }
    // Accrue time for running games (incrementally, so a crash loses ≤ one tick).
    for (const [, id] of idx) {
      if (!liveThisTick.has(id)) continue;
      const e = store[id];
      if (!e) continue;
      if (!autoTracking.has(id)) {
        // Backfill the gap between when the user hit play and the process first
        // showing up (Steam/engine boot is a few seconds). Only trust a recent
        // launch, and cap it so a stale launch can't inject a big chunk.
        const lt = launchTimes.get(id);
        launchTimes.delete(id);
        let gap = (lt && now - lt < 300000) ? Math.round((now - lt) / 1000) : 0;
        if (gap > MAX_TICK_SECONDS) gap = MAX_TICK_SECONDS;
        if (gap > 0) { e.playtime_seconds = (e.playtime_seconds || 0) + gap; e.last_played = now; changed = true; }
        autoTracking.set(id, now);
        sessionStarts.set(id, now);
        if (e.status === 'unplayed' || e.status === 'paused') { e.status = 'reading'; changed = true; }
        if (!e.started_at) { e.started_at = now; changed = true; }
        if (win && !win.isDestroyed()) win.webContents.send('vn-started', id);
      } else {
        let delta = Math.round((now - autoTracking.get(id)) / 1000);
        if (delta > MAX_TICK_SECONDS) delta = MAX_TICK_SECONDS; // ignore sleep gaps
        if (delta > 0) { e.playtime_seconds = (e.playtime_seconds || 0) + delta; e.last_played = now; changed = true; }
        autoTracking.set(id, now);
      }
    }
    // Detect stops.
    for (const id of [...autoTracking.keys()]) {
      if (!liveThisTick.has(id)) {
        debugLog(`STOP-DETECTED id=${id} title="${store[id] && store[id].title}"`);
        finalizeVnStop(id, store[id], now);
      }
    }
    if (changed) writeStore(store);
  });
}

// Ends local tracking for `id` and logs the session — used both when the poller
// notices the process is gone AND when the user hits Stop, so the UI reflects
// "stopped" immediately instead of waiting up to POLL_INTERVAL_MS for the next
// tasklist confirmation (which can lag or, if matching is ever wrong, never come).
function finalizeVnStop(id, entry, now) {
  const startMs = sessionStarts.get(id);
  autoTracking.delete(id);
  sessionStarts.delete(id);
  seenPidTrees.delete(id);
  if (startMs) {
    const durationSeconds = Math.round((now - startMs) / 1000);
    if (durationSeconds >= 1800) { // only log sessions >= 30 min
      try {
        const s = readSettings();
        const sessions = s.sessions || [];
        sessions.push({
          vnId: id,
          vnTitle: (entry && entry.title) || id,
          startedAt: startMs,
          endedAt: now,
          durationSeconds,
        });
        // keep last 100 sessions
        s.sessions = sessions.slice(-100);
        writeSettings(s);
      } catch (_) {}
    }
  }
  if (win && !win.isDestroyed()) win.webContents.send('vn-stopped', id);
}

function applyAutoStart(enabled) {
  if (!IS_WIN) { applyAutoStartLinux(enabled); return; }
  try { app.setLoginItemSettings({ openAtLogin: !!enabled, args: ['--hidden'] }); } catch {}
}

// Linux: put Tsundoku in the desktop's app menu. An AppImage doesn't do this on
// its own. Rewritten on every launch because auto-update renames the AppImage
// (its file name carries the version), which would otherwise break the entry.
const LINUX_APPS_DIR = () => path.join(process.env.XDG_DATA_HOME || path.join(app.getPath('home'), '.local', 'share'), 'applications');
const LINUX_ICON_PATH = () => path.join(process.env.XDG_DATA_HOME || path.join(app.getPath('home'), '.local', 'share'), 'icons', 'hicolor', '256x256', 'apps', 'tsundoku.png');
function installDesktopEntryLinux() {
  if (IS_WIN || !process.env.APPIMAGE) return; // only for the real AppImage, not dev runs
  try {
    const icon = LINUX_ICON_PATH();
    const src = path.join(__dirname, 'build', 'icon.png');
    fs.mkdirSync(path.dirname(icon), { recursive: true });
    if (fs.existsSync(src)) fs.copyFileSync(src, icon);
    fs.mkdirSync(LINUX_APPS_DIR(), { recursive: true });
    fs.writeFileSync(path.join(LINUX_APPS_DIR(), 'tsundoku.desktop'), [
      '[Desktop Entry]', 'Type=Application', 'Name=Tsundoku',
      'Comment=Visual novel library manager and launcher',
      `Exec="${process.env.APPIMAGE}" %U`, `Icon=${icon}`,
      'Terminal=false', 'Categories=Game;', '',
    ].join('\n'));
  } catch {}
}
function removeDesktopEntryLinux() {
  try { fs.unlinkSync(path.join(LINUX_APPS_DIR(), 'tsundoku.desktop')); } catch {}
  try { fs.unlinkSync(LINUX_ICON_PATH()); } catch {}
}

// Electron's login-item API does nothing on Linux; the freedesktop equivalent is a
// .desktop file in ~/.config/autostart.
function applyAutoStartLinux(enabled) {
  try {
    const dir = path.join(process.env.XDG_CONFIG_HOME || path.join(app.getPath('home'), '.config'), 'autostart');
    const file = path.join(dir, 'tsundoku.desktop');
    if (!enabled || !app.isPackaged) { try { fs.unlinkSync(file); } catch {} return; }
    const exe = process.env.APPIMAGE || process.execPath; // the AppImage itself, not its temp mount
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(file, [
      '[Desktop Entry]', 'Type=Application', 'Name=Tsundoku',
      `Exec="${exe}" --hidden`, 'Terminal=false', 'X-GNOME-Autostart-enabled=true', '',
    ].join('\n'));
  } catch {}
}

// ── Auto-update ────────────────────────────────────────────────────────────────
// Only runs in the installed (electron-builder) build; silently no-ops in dev or
// packager builds (no update feed present). Downloads in the background and also
// reports progress to the Settings → About page so it isn't a silent black box.
let autoUpdaterRef = null;
// state: unsupported | idle | checking | available | downloading | ready | current | error
let updateState = { state: app.isPackaged ? 'idle' : 'unsupported', version: null, percent: 0, error: null };

function setUpdateState(patch) {
  updateState = { ...updateState, ...patch };
  try { if (win && !win.isDestroyed()) win.webContents.send('update-status', updateState); } catch {}
}

function initAutoUpdate() {
  if (!app.isPackaged) return;
  if (autoUpdaterRef) return; // already set up — a second init would check twice
  let autoUpdater;
  try { ({ autoUpdater } = require('electron-updater')); } catch { setUpdateState({ state: 'unsupported' }); return; }
  autoUpdaterRef = autoUpdater;
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  // Accept whatever the "latest" release points to, even a lower version — lets us
  // roll back (e.g. an accidental high version) without clients getting stuck.
  autoUpdater.allowDowngrade = true;
  // "-beta" versions are just a naming choice, not a separate opt-in channel —
  // existing installs (on a non-prerelease version) should still auto-update to
  // them normally instead of silently stalling on the last stable tag.
  autoUpdater.allowPrerelease = true;
  // electron-updater derives the update channel from the *current* app version's
  // prerelease tag (e.g. a running "-beta" build would look for beta.yml instead
  // of latest.yml). Pin it to 'latest' so every install always reads the same
  // manifest, matching release.mjs which always publishes as latest.yml.
  autoUpdater.channel = 'latest';
  autoUpdater.on('checking-for-update', () => setUpdateState({ state: 'checking', error: null }));
  autoUpdater.on('update-available',     (info) => setUpdateState({ state: 'available', version: info && info.version, percent: 0 }));
  autoUpdater.on('update-not-available', ()     => setUpdateState({ state: 'current', percent: 0 }));
  autoUpdater.on('download-progress',    (p)    => setUpdateState({ state: 'downloading', percent: Math.round((p && p.percent) || 0) }));
  autoUpdater.on('update-downloaded', (info) => {
    // No modal — the About page surfaces a "Restart & install" button, and the
    // update also installs automatically on next quit (autoInstallOnAppQuit).
    setUpdateState({ state: 'ready', version: info && info.version, percent: 100 });
  });
  autoUpdater.on('error', (err) => setUpdateState({ state: 'error', error: err && err.message ? String(err.message).split('\n')[0] : 'update failed' }));
  try { autoUpdater.checkForUpdates(); } catch {}
}

// Manual "Check for updates" from the About page.
ipcMain.handle('get-update-state', () => updateState);
ipcMain.handle('check-for-updates', () => {
  if (!app.isPackaged) return { ...updateState, state: 'unsupported' };
  if (!autoUpdaterRef) { initAutoUpdate(); return updateState; }
  setUpdateState({ state: 'checking', error: null });
  try { autoUpdaterRef.checkForUpdates(); } catch (e) { setUpdateState({ state: 'error', error: 'check failed' }); }
  return updateState;
});
ipcMain.handle('quit-and-install', () => {
  if (autoUpdaterRef) { isQuitting = true; try { autoUpdaterRef.quitAndInstall(); } catch {} }
  return true;
});

// Kill default menu immediately
Menu.setApplicationMenu(null);

// Pin the data directory to a FIXED, machine-independent path. It used to live
// under %APPDATA%\Tsundoku\vn-launcher, but that embeds the Windows username
// (C:\Users\<name>\AppData\…) so the path differed on every PC. ProgramData is the
// same on every Windows install (C:\ProgramData), so the location is now identical
// everywhere and contains no per-user path. migrateToFixedDataDir() copies an
// existing AppData library here on first launch so nobody loses data.
const OLD_DATA_DIR  = path.join(app.getPath('appData'), 'Tsundoku', 'vn-launcher');
// Linux has no ProgramData; it uses the XDG data dir (~/.local/share/Tsundoku).
const DATA_DIR      = IS_WIN
  ? path.join(process.env.ProgramData || 'C:\\ProgramData', 'Tsundoku')
  : path.join(process.env.XDG_DATA_HOME || path.join(app.getPath('home'), '.local', 'share'), 'Tsundoku');
const DB_PATH       = path.join(DATA_DIR, 'entries.json');
const SETTINGS_PATH = path.join(DATA_DIR, 'settings.json');
const COVERS_DIR    = path.join(DATA_DIR, 'covers');
const CHARS_DIR     = path.join(DATA_DIR, 'chars'); // character LIST metadata (json), not the portrait images themselves
const CHAR_IMG_DIR  = path.join(DATA_DIR, 'char-images'); // cached character portrait image files
const SHOTS_DIR     = path.join(DATA_DIR, 'screenshots'); // cached screenshot image files
const DETAIL_DIR    = path.join(DATA_DIR, 'details'); // screenshot list + store links (the metadata naming those images)
const DEBUG_LOG_PATH = path.join(DATA_DIR, 'process-debug.log');

// Diagnostic log for the process-detection poller (launch, poll ticks, stop
// detection, force-stop). Capped and rewritten from scratch above ~2MB so it
// never grows unbounded — this is meant to be turned on briefly to capture one
// repro, not run forever.
function debugLog(line) {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    // Rotate at 1MB, keeping one previous file, so a repro isn't wiped mid-capture.
    if (fs.existsSync(DEBUG_LOG_PATH) && fs.statSync(DEBUG_LOG_PATH).size > 1024 * 1024) {
      try { fs.renameSync(DEBUG_LOG_PATH, DEBUG_LOG_PATH + '.old'); } catch { fs.writeFileSync(DEBUG_LOG_PATH, ''); }
    }
    fs.appendFileSync(DEBUG_LOG_PATH, `[${new Date().toISOString()}] ${line}\n`);
  } catch {}
}

// cover:// / charimg:// / shot:// schemes must be registered before app is ready
protocol.registerSchemesAsPrivileged([
  { scheme: 'cover',  privileges: { bypassCSP: true, supportFetchAPI: true } },
  { scheme: 'charimg', privileges: { bypassCSP: true, supportFetchAPI: true } },
  { scheme: 'shot',   privileges: { bypassCSP: true, supportFetchAPI: true } },
]);

// Per-machine launch paths (exe_path) live HERE, in a local-only file under
// %LOCALAPPDATA% — deliberately OUTSIDE the synced DATA_DIR. A game can be installed
// at a different path on each PC, so install paths must never travel with the synced
// library: Syncthing keeps entries.json (status/playtime/ratings) identical across
// machines, while each PC keeps its own exe paths here and they survive every sync.
// Linux keeps these machine-local paths in the XDG state dir (~/.local/state/Tsundoku).
const LOCAL_DIR    = IS_WIN
  ? path.join(process.env.LOCALAPPDATA || path.join(app.getPath('home'), 'AppData', 'Local'), 'Tsundoku')
  : path.join(process.env.XDG_STATE_HOME || path.join(app.getPath('home'), '.local', 'state'), 'Tsundoku');
const PATHS_PATH   = path.join(LOCAL_DIR, 'exe-paths.json'); // { [vnId]: exePath }

function readExePaths() {
  try { return JSON.parse(fs.readFileSync(PATHS_PATH, 'utf8')); } catch { return {}; }
}
function writeExePaths(map) {
  try {
    if (!fs.existsSync(LOCAL_DIR)) fs.mkdirSync(LOCAL_DIR, { recursive: true });
    const tmp = PATHS_PATH + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(map, null, 2), 'utf8');
    fs.renameSync(tmp, PATHS_PATH);
  } catch {}
}

// ── Settings ──────────────────────────────────────────────────────────────────
const SETTINGS_DEFAULTS = {
  palette:          'banana', // without an explicit default, a fresh profile applied no pal-* class at all and fell through to the base unstyled .app2 colors (not one of the real palette options)
  scanDir:          null,    // legacy single dir (migrated into scanDirs)
  scanDirs:         [],      // multiple folders scanned for VN executables
  nsfwHide:         false,   // legacy (unused; superseded by nsfwHideLibrary)
  nsfwHideLibrary:  false,   // hide 18+ in Home/Library/Wishlist
  nsfwBlur:         false,   // legacy (split into the two below)
  nsfwBlurLibrary:  false,   // blur 18+ covers in Home/Library/Wishlist
  nsfwBlurBrowse:   true,    // blur 18+ covers in Browse/Search (on by default)
  nsfwBlurLibraryImages: false, // blur 18+ character art/screenshots in the detail modal, opened from Home/Library/Wishlist
  nsfwBlurBrowseImages:  true,  // blur 18+ character art/screenshots in the detail modal, opened from Browse/Search
  browseNsfwFilter: true,    // hide 18+ in Browse lists (search still shows all)
  extremeContentWarnings: true, // hide extreme-tagged titles from Browse/Search entirely
  extremeContentShowWarning: true, // when shown (the above is off): blur covers + require an explicit "Proceed" before opening
  zoom:             100,
  showExcluded:     false,
  minimizeOnClose:  true,    // close button hides to tray instead of quitting
  startWithWindows: false,   // launch hidden in the tray at Windows login
  syncFolder:   null, // path to shared sync folder (Google Drive / Dropbox / etc.)
  lastSyncAt:   null, // timestamp of last successful sync (UI display)
  syncOptions: { library: true, hidden: true, preferences: true, appearance: true, history: true },
  privacyLockEnabled: false, // require unlocking before viewing the Private wishlist
  privacyPinHash:     null,  // optional PIN (sha256), null = unlock is a single click, no PIN required
  privacyUnlockMins:  0,     // 0 = stay unlocked until Tsundoku is closed; else re-lock after N minutes
};

function readSettings() {
  if (!fs.existsSync(SETTINGS_PATH)) return { ...SETTINGS_DEFAULTS };
  try {
    const loaded = JSON.parse(fs.readFileSync(SETTINGS_PATH, 'utf8'));
    // Migrate the old single blur toggle → both per-context toggles.
    if (loaded.nsfwBlur && loaded.nsfwBlurLibrary === undefined && loaded.nsfwBlurBrowse === undefined) {
      loaded.nsfwBlurLibrary = true;
      loaded.nsfwBlurBrowse  = true;
    }
    // Migrate the old single scanDir → scanDirs array.
    if ((!Array.isArray(loaded.scanDirs) || !loaded.scanDirs.length) && loaded.scanDir) {
      loaded.scanDirs = [loaded.scanDir];
    }
    // Rename sand palette → coffee.
    if (loaded.palette === 'sand') loaded.palette = 'coffee';
    // Remove blocked tags from the user's hidden-tags list.
    if (Array.isArray(loaded.hiddenTags)) {
      const before = loaded.hiddenTags.length;
      loaded.hiddenTags = loaded.hiddenTags.filter(t => !BLOCKED_TAG_IDS.has(String(t?.id || '').trim()));
      if (loaded.hiddenTags.length !== before) writeJsonAtomic(SETTINGS_PATH, loaded);
    }
    return { ...SETTINGS_DEFAULTS, ...loaded };
  } catch { return { ...SETTINGS_DEFAULTS }; }
}

// Atomic JSON write: write to a temp file then rename, so a crash/kill mid-write
// can never leave a half-written (corrupt) file that would wipe data on next read.
function writeJsonAtomic(file, data) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = file + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, file);
}

function writeSettings(s) {
  writeJsonAtomic(SETTINGS_PATH, s);
}

// ── Shared-folder sync (Google Drive / Dropbox / etc.) ────────────────────────
const SYNC_FILENAME = 'tsundoku-sync.json';

const SYNC_PREF_KEYS = [
  'cardSize', 'zoom',
  'titleLang', 'nsfwHideLibrary', 'nsfwBlurLibrary', 'nsfwBlurBrowse',
  'nsfwBlurLibraryImages', 'nsfwBlurBrowseImages', 'browseNsfwFilter',
  'extremeContentWarnings', 'extremeContentShowWarning',
  'showExcluded', 'minimizeOnClose', 'importPriority',
  // "Sync from VNDB" account: changing it on one PC carries over to the others
  // (last change wins, like every preference). The token travels only inside the
  // user's own sync folder — backups still never include it.
  'vndbUsername', 'vndbToken',
  'uiLang',
];
const SYNC_APPEARANCE_KEYS = ['palette', 'themeMode', 'autoLight', 'autoDark', 'autoSource'];

function getSyncOpts(s) {
  return { library: true, hidden: true, preferences: true, appearance: true, history: true, ...(s.syncOptions || {}) };
}

function buildSyncPayload() {
  const s = readSettings();
  const opts = getSyncOpts(s);
  const entries = opts.library ? Object.values(readStore()) : [];
  const syncSettings = {};
  if (opts.preferences) {
    for (const k of SYNC_PREF_KEYS) if (s[k] !== undefined) syncSettings[k] = s[k];
    if (s.preferencesAt !== undefined) syncSettings.preferencesAt = s.preferencesAt;
  }
  if (opts.appearance) {
    for (const k of SYNC_APPEARANCE_KEYS) if (s[k] !== undefined) syncSettings[k] = s[k];
    if (s.paletteAt !== undefined) syncSettings.paletteAt = s.paletteAt;
  }
  if (opts.library) {
    if (s.collections   !== undefined) syncSettings.collections   = s.collections;
  }
  if (opts.hidden) {
    if (s.hiddenTags !== undefined) syncSettings.hiddenTags = s.hiddenTags;
  }
  if (opts.history) {
    if (s.sessions     !== undefined) syncSettings.sessions     = s.sessions;
    if (s.achievements !== undefined) syncSettings.achievements = s.achievements;
  }
  return { version: 1, updatedAt: Date.now(), entries, settings: syncSettings };
}

// triggerSync: false when called after reading the sync file (avoids writing back what we just read)
function mergeFromPayload(payload, { triggerSync = true } = {}) {
  if (!payload) throw new Error('Invalid sync payload');
  const opts = getSyncOpts(readSettings());
  let added = 0, updated = 0;

  if (opts.library && Array.isArray(payload.entries)) {
    const store = readStore();
    for (const imp of payload.entries) {
      if (!imp || !imp.id) continue;
      const local = store[imp.id];
      if (!local) {
        // Skip entries that were removed on the remote and never existed locally.
        if (!imp.library && !imp.wishlist && !imp.wishlistPrivate) continue;
        const entry = { ...imp, exe_path: null, added_at: imp.added_at || Date.now() };
        if (!opts.hidden) delete entry.excluded;
        store[imp.id] = entry;
        added++;
      } else {
        // Last-write-wins for library/wishlist using timestamps so removals propagate.
        const impLibAt  = imp.library_at  || 0;
        const impWishAt = imp.wishlist_at || 0;
        const locLibAt  = local.library_at  || 0;
        const locWishAt = local.wishlist_at || 0;
        if (impLibAt > locLibAt) { local.library = !!imp.library; local.library_at = impLibAt; }
        else if (!impLibAt)      { local.library = local.library || !!imp.library; }
        if (impWishAt > locWishAt) {
          local.wishlist = !!imp.wishlist;
          local.wishlistPrivate = !!imp.wishlistPrivate;
          local.wishlist_at = impWishAt;
        } else if (!impWishAt) {
          local.wishlist = local.wishlist || !!imp.wishlist;
          local.wishlistPrivate = local.wishlistPrivate || !!imp.wishlistPrivate;
        }
        const impStatAt = imp.status_at || 0;
        const locStatAt = local.status_at || 0;
        const deliberate = ['finished', 'dropped', 'paused'];
        if (imp.status && impStatAt > locStatAt) { local.status = imp.status; local.status_at = impStatAt; }
        else if (imp.status && !impStatAt) {
          if (!local.status || local.status === 'unplayed' ||
              (deliberate.includes(imp.status) && !deliberate.includes(local.status || '')))
            local.status = imp.status;
        }
        local.playtime_seconds = Math.max(local.playtime_seconds || 0, imp.playtime_seconds || 0);
        const plays = [local.last_played, imp.last_played].filter(v => v != null);
        local.last_played = plays.length ? plays.reduce((a, b) => (a > b ? a : b)) : null;
        const starts = [local.started_at, imp.started_at].filter(v => v != null);
        if (starts.length) local.started_at = Math.min(...starts);
        if (local.finished_at == null && imp.finished_at != null) local.finished_at = imp.finished_at;
        if (imp.excluded && opts.hidden) local.excluded = true;
        if (imp.rating != null && local.rating == null) local.rating = imp.rating;
        for (const k of ['title', 'alttitle', 'image', 'description', 'released', 'developer', 'length_minutes', 'nsfw']) {
          if ((local[k] == null || local[k] === '') && imp[k] != null) local[k] = imp[k];
        }
        updated++;
      }
    }
    writeStore(store, { sync: triggerSync });
  }

  let settingsApplied = false;
  if (payload.settings && typeof payload.settings === 'object') {
    const imp = payload.settings;
    const local = readSettings();
    if (opts.preferences) {
      const impPrefAt = imp.preferencesAt || 0;
      const locPrefAt = local.preferencesAt || 0;
      if (impPrefAt > locPrefAt) {
        for (const k of SYNC_PREF_KEYS) {
          if (imp[k] !== undefined) local[k] = imp[k];
        }
        local.preferencesAt = impPrefAt;
        settingsApplied = true;
      }
    }
    if (opts.appearance) {
      const impPalAt = imp.paletteAt || 0;
      const locPalAt = local.paletteAt || 0;
      if (impPalAt > locPalAt) {
        for (const k of SYNC_APPEARANCE_KEYS) {
          if (imp[k] !== undefined) local[k] = imp[k];
        }
        local.paletteAt = impPalAt;
        settingsApplied = true;
      }
    }
    if (opts.history) {
      if (Array.isArray(imp.sessions) && imp.sessions.length) {
        const merged = Array.isArray(local.sessions) ? local.sessions.slice() : [];
        const seen = new Set(merged.map(s => `${s.vnId}|${s.endedAt}`));
        for (const s of imp.sessions) {
          const key = `${s.vnId}|${s.endedAt}`;
          if (!seen.has(key)) { merged.push(s); seen.add(key); }
        }
        merged.sort((a, b) => (a.endedAt || 0) - (b.endedAt || 0));
        local.sessions = merged;
        settingsApplied = true;
      }
      if (imp.achievements && typeof imp.achievements === 'object') {
        const merged = { ...(local.achievements || {}) };
        for (const [id, v] of Object.entries(imp.achievements)) {
          if (!merged[id]) merged[id] = v;
          else if (v?.unlockedAt && merged[id]?.unlockedAt)
            merged[id] = { ...merged[id], unlockedAt: Math.min(merged[id].unlockedAt, v.unlockedAt) };
        }
        local.achievements = merged;
        settingsApplied = true;
      }
    }
    if (opts.hidden) {
      if (Array.isArray(imp.hiddenTags) && imp.hiddenTags.length) {
        const merged = Array.isArray(local.hiddenTags) ? local.hiddenTags.slice() : [];
        const seen = new Set(merged.map(t => t && t.id));
        for (const t of imp.hiddenTags) if (t && t.id && !seen.has(t.id)) { merged.push(t); seen.add(t.id); }
        local.hiddenTags = merged;
        settingsApplied = true;
      }
    }
    if (opts.library) {
      if (Array.isArray(imp.collections) && imp.collections.length) {
        const merged = Array.isArray(local.collections) ? local.collections.slice() : [];
        const byId = new Map(merged.map(c => [c.id, c]));
        for (const c of imp.collections) {
          if (!c || !c.id) continue;
          const ex = byId.get(c.id);
          if (!ex) { merged.push(c); byId.set(c.id, c); }
          else ex.vnIds = [...new Set([...(ex.vnIds || []), ...(c.vnIds || [])])];
        }
        local.collections = merged;
        settingsApplied = true;
      }
    }
    if (settingsApplied) writeSettings(local);
  }
  return { added, updated, settingsApplied };
}

// ms since our last sync-file write — used to ignore the watcher echo from our own writes
let _lastSyncWriteAt = 0;
const SYNC_WRITE_ECHO_GUARD_MS = 3000;

function writeSyncFile() {
  const s = readSettings();
  if (!s.syncFolder) return;
  const p = path.join(s.syncFolder, SYNC_FILENAME);
  try {
    const payload = buildSyncPayload();
    fs.writeFileSync(p, JSON.stringify(payload));
    _lastSyncWriteAt = Date.now();
    const ns = readSettings();
    ns.lastSyncAt = Date.now();
    writeSettings(ns);
    if (win && !win.isDestroyed()) win.webContents.send('sync-status', { ok: true, at: ns.lastSyncAt });
  } catch (err) {
    if (win && !win.isDestroyed()) win.webContents.send('sync-status', { ok: false, error: err.message });
  }
}

let _syncWriteDebounce = null;
function scheduleSyncWrite() {
  const s = readSettings();
  if (!s.syncFolder) return;
  clearTimeout(_syncWriteDebounce);
  _syncWriteDebounce = setTimeout(writeSyncFile, 3000);
}

let _syncReadDebounce = null;
function onSyncFileChanged() {
  clearTimeout(_syncReadDebounce);
  _syncReadDebounce = setTimeout(mergeSyncFile, 1000);
}

function mergeSyncFile() {
  // Ignore the file change if it was caused by our own write
  if (Date.now() - _lastSyncWriteAt < SYNC_WRITE_ECHO_GUARD_MS) return;
  const s = readSettings();
  if (!s.syncFolder) return;
  const p = path.join(s.syncFolder, SYNC_FILENAME);
  try {
    if (!fs.existsSync(p)) return;
    const payload = JSON.parse(fs.readFileSync(p, 'utf8'));
    // triggerSync: false so writeStore doesn't schedule a write-back of what we just read
    mergeFromPayload(payload, { triggerSync: false });
    const ns = readSettings();
    ns.lastSyncAt = Date.now();
    writeSettings(ns);
    if (win && !win.isDestroyed()) {
      win.webContents.send('entries-changed');
      win.webContents.send('sync-status', { ok: true, at: ns.lastSyncAt });
    }
  } catch (err) {
    if (win && !win.isDestroyed()) win.webContents.send('sync-status', { ok: false, error: err.message });
  }
}

let syncFolderWatcher = null;
function watchSyncFolder(folder) {
  if (syncFolderWatcher) { try { syncFolderWatcher.close(); } catch {} syncFolderWatcher = null; }
  if (!folder) return;
  try {
    syncFolderWatcher = fs.watch(folder, { persistent: false }, (_event, filename) => {
      if (filename === SYNC_FILENAME) onSyncFileChanged();
    });
  } catch {}
}

function initSync() {
  const s = readSettings();
  if (!s.syncFolder) return;
  const p = path.join(s.syncFolder, SYNC_FILENAME);
  // Merge whatever is in the sync file (other device's data), then write our combined state
  if (fs.existsSync(p)) {
    try {
      const payload = JSON.parse(fs.readFileSync(p, 'utf8'));
      mergeFromPayload(payload, { triggerSync: false });
    } catch {}
  }
  writeSyncFile(); // write combined state so other devices see our data
  watchSyncFolder(s.syncFolder);
}

// ── Store ─────────────────────────────────────────────────────────────────────
function readStore() {
  if (!fs.existsSync(DB_PATH)) return {};
  let store;
  try { store = JSON.parse(fs.readFileSync(DB_PATH, 'utf8')); }
  catch {
    // Corrupt file: preserve a backup for recovery rather than silently wiping it.
    try { fs.copyFileSync(DB_PATH, DB_PATH + '.corrupt-' + Date.now()); } catch {}
    return {};
  }
  for (const e of Object.values(store)) {
    if (e.library === undefined) e.library = !!(e.owned || e.readlist);
    delete e.owned; delete e.readlist;
  }
  // Purge any titles carrying completely unacceptable tags.
  let purged = false;
  for (const id of Object.keys(store)) {
    if (isBlockedVn(store[id])) { delete store[id]; purged = true; }
  }
  if (purged) writeJsonAtomic(DB_PATH, store);

  // Overlay THIS machine's launch paths from the local-only file. The synced
  // entries.json carries no exe paths, so this is always the source of truth for
  // where a game lives on this PC (regardless of what another PC synced over).
  const localPaths = readExePaths();
  for (const [id, e] of Object.entries(store)) e.exe_path = localPaths[id] || null;
  return store;
}

function writeStore(store, { sync = true } = {}) {
  // Peel machine-specific launch paths off into the local-only file and keep them
  // OUT of the synced entries.json.
  const localPaths = readExePaths();
  let pathsChanged = false;
  const synced = {};
  for (const [id, e] of Object.entries(store)) {
    const p = e.exe_path || null;
    if (p !== (localPaths[id] || null)) {
      if (p) localPaths[id] = p; else delete localPaths[id];
      pathsChanged = true;
    }
    const { exe_path, ...rest } = e; // strip exe_path from the synced copy
    synced[id] = rest;
  }
  if (pathsChanged) writeExePaths(localPaths);
  writeJsonAtomic(DB_PATH, synced);
  if (sync) scheduleSyncWrite();
}

function ensureEntry(store, meta) {
  if (!store[meta.id]) {
    store[meta.id] = {
      id:               meta.id,
      title:            meta.title,
      title_en:         meta.title_en ?? null,
      title_ja:         meta.title_ja ?? null,
      title_orig:       meta.title_orig ?? meta.title ?? null,
      alttitle:         meta.alttitle ?? null,
      image:            meta.image ?? null,
      description:      meta.description ?? null,
      rating:           meta.rating ?? null,
      nsfw:             meta.nsfw ?? false,
      released:         meta.released ?? null,
      developer:        meta.developer ?? null,
      length_minutes:   meta.length_minutes ?? null,
      length:           meta.length         ?? null,
      library:          false,
      exe_path:         null,
      status:           'unplayed',
      wishlist:         false,
      wishlistPrivate:  false,
      excluded:         false,
      playtime_seconds: 0,
      last_played:      null,
      started_at:       null,
      finished_at:      null,
      added_at:         Date.now(),
    };
  } else {
    const e = store[meta.id];
    if (meta.title)     e.title       = meta.title;
    if (meta.title_en   !== undefined) e.title_en   = meta.title_en;
    if (meta.title_ja   !== undefined) e.title_ja   = meta.title_ja;
    if (meta.title_orig != null)       e.title_orig = meta.title_orig;
    if (meta.alttitle !== undefined) e.alttitle = meta.alttitle || null;
    if (meta.image)     e.image       = meta.image;
    if (meta.description) e.description = meta.description;
    if (meta.rating   != null) e.rating   = meta.rating;
    if (meta.nsfw     != null) e.nsfw     = meta.nsfw;
    if (meta.released != null) e.released = meta.released;
    if (meta.developer)        e.developer = meta.developer;
    if (meta.length_minutes != null) e.length_minutes = meta.length_minutes;
  }
  return store[meta.id];
}

// One-time migration: earlier builds saved under %APPDATA%\vn-launcher before the
// app was renamed to "Tsundoku". Merge any old library/progress into the current
// store so renaming never loses data. Prefers the higher playtime / real status.
// Move an existing AppData library to the new fixed ProgramData location. Runs
// before any store read. If the new dir already has entries.json we've migrated
// (or it's a fresh install) — do nothing. Files are copied, not moved, so the old
// AppData copy stays as a fallback and nothing is destroyed.
function migrateToFixedDataDir() {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    if (OLD_DATA_DIR === DATA_DIR) return;
    if (fs.existsSync(DB_PATH)) return;            // already populated here
    if (!fs.existsSync(OLD_DATA_DIR)) return;      // nothing to bring over
    for (const name of fs.readdirSync(OLD_DATA_DIR)) {
      const src = path.join(OLD_DATA_DIR, name);
      const dst = path.join(DATA_DIR, name);
      try { if (fs.statSync(src).isFile() && !fs.existsSync(dst)) fs.copyFileSync(src, dst); } catch {}
    }
  } catch {}
}

// One-time: lift machine-specific launch paths out of the synced entries.json into
// the local-only exe-paths.json. Guarded by that file's existence so it runs once.
// Only adopts a path that actually EXISTS on this machine — so a library synced from
// another PC doesn't inherit that PC's (wrong) install locations; those just show as
// "Locate on device" until the user points them at the local copy once.
function migrateExePathsLocal() {
  try {
    if (fs.existsSync(PATHS_PATH)) return;          // already split out
    if (!fs.existsSync(DB_PATH)) { writeExePaths({}); return; }
    let raw; try { raw = JSON.parse(fs.readFileSync(DB_PATH, 'utf8')); } catch { return; }
    const localPaths = {};
    let strippedAny = false;
    for (const e of Object.values(raw)) {
      if (e && e.exe_path) {
        if (fs.existsSync(e.exe_path)) localPaths[e.id] = e.exe_path;
        delete e.exe_path;
        strippedAny = true;
      }
    }
    writeExePaths(localPaths);
    if (strippedAny) writeJsonAtomic(DB_PATH, raw);
  } catch {}
}

function migrateLegacyStore() {
  try {
    const flag = path.join(DATA_DIR, '.migrated-v2');
    if (fs.existsSync(flag)) return;
    // Every place older builds may have written, due to app-name resolution.
    const candidates = [
      path.join(app.getPath('appData'), 'vn-launcher', 'vn-launcher', 'entries.json'),
      path.join(app.getPath('appData'), 'Electron',    'vn-launcher', 'entries.json'),
    ];
    const cur = readStore();
    let merged = false;
    for (const legacyDb of candidates) {
      if (!fs.existsSync(legacyDb) || legacyDb === DB_PATH) continue;
      let legacy; try { legacy = JSON.parse(fs.readFileSync(legacyDb, 'utf8')); } catch { continue; }
      for (const [id, le] of Object.entries(legacy)) {
        const ce = cur[id];
        if (!ce) { cur[id] = le; merged = true; continue; }
        if ((le.playtime_seconds || 0) > (ce.playtime_seconds || 0)) { ce.playtime_seconds = le.playtime_seconds; merged = true; }
        if ((le.last_played || 0) > (ce.last_played || 0)) { ce.last_played = le.last_played; merged = true; }
        if (le.library  && !ce.library)  { ce.library = true; merged = true; }
        if (le.wishlist && !ce.wishlist) { ce.wishlist = true; merged = true; }
        if ((!ce.status || ce.status === 'unplayed') && le.status && le.status !== 'unplayed') { ce.status = le.status; merged = true; }
        if (!ce.exe_path && le.exe_path) { ce.exe_path = le.exe_path; merged = true; }
      }
    }
    if (merged) writeStore(cur);
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(flag, new Date().toISOString());
  } catch {}
}

// One-time repair: earlier scans used a "largest exe wins" heuristic that could
// pick a helper exe (e.g. UnityCrashHandler64.exe is bigger than the game in some
// Unity titles). That broke playtime detection — the poller watched the wrong
// process name. Re-point any library entry whose stored exe is now flagged as junk
// to the real main exe in the same folder. pickMainExe() is hoisted (declared
// below) so it's available here at runtime.
function repairJunkExePaths() {
  try {
    const flag = path.join(DATA_DIR, '.exe-repaired-v1');
    if (fs.existsSync(flag)) return;
    const store = readStore();
    let changed = false;
    for (const e of Object.values(store)) {
      if (!e.library || !e.exe_path) continue;
      if (!EXE_JUNK.test(path.basename(e.exe_path))) continue;
      const better = pickMainExe(path.dirname(e.exe_path));
      if (better && better.toLowerCase() !== e.exe_path.toLowerCase()) {
        e.exe_path = better; changed = true;
      }
    }
    if (changed) writeStore(store);
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(flag, new Date().toISOString());
  } catch {}
}

// Write where this instance is actually reading/writing — so the exact build +
// path in use can be verified (this is what diagnosed the "two datasets" issue).
function writeRuntimeDebug() {
  // Dev builds only. Installed builds used to leave this (and icon-debug.png) in
  // the synced data folder, where sync tools then produced conflict copies of them.
  if (app.isPackaged) {
    try {
      for (const f of fs.readdirSync(DATA_DIR)) {
        if (/^(runtime-debug|icon-debug)(\.sync-conflict-[^.]*)?\.(json|png)$/i.test(f)) {
          try { fs.unlinkSync(path.join(DATA_DIR, f)); } catch {}
        }
      }
    } catch {}
    return;
  }
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(path.join(DATA_DIR, 'runtime-debug.json'), JSON.stringify({
      time:     new Date().toISOString(),
      execPath: process.execPath,
      appName:  app.getName(),
      dataDir:  DATA_DIR,
      argv:     process.argv,
    }, null, 2));
  } catch {}
}

function pruneIfOrphan(store, id) {
  const e = store[id];
  // Keep entries that have playtime history, are hidden, or carry a sync timestamp
  // (library_at/wishlist_at) so the removal propagates to other devices on next pull.
  if (e && !e.library && !e.wishlist && !e.wishlistPrivate && !e.hidden && !e.playtime_seconds && !e.last_played && !e.library_at && !e.wishlist_at) {
    delete store[id];
  }
}

// If an exe lives under a Steam library (…\steamapps\common\<game>\…), find its
// Steam appid from the appmanifest, so we can launch it through Steam (launching
// the exe directly is usually blocked / relaunches via Steam anyway).
// Linux: absolute path of an executable on $PATH, or null.
function findOnPath(bin) {
  for (const dir of (process.env.PATH || '').split(path.delimiter)) {
    if (!dir) continue;
    const full = path.join(dir, bin);
    try { fs.accessSync(full, fs.constants.X_OK); return full; } catch {}
  }
  return null;
}

function findSteamAppId(exePath) {
  try {
    const marker = `${path.sep}steamapps${path.sep}common${path.sep}`;
    const i = exePath.toLowerCase().indexOf(marker.toLowerCase());
    if (i === -1) return null;
    const steamappsDir = exePath.slice(0, i) + `${path.sep}steamapps`;
    const installDir = exePath.slice(i + marker.length).split(path.sep)[0];
    if (!installDir) return null;
    for (const f of fs.readdirSync(steamappsDir)) {
      if (!/^appmanifest_\d+\.acf$/i.test(f)) continue;
      const txt = fs.readFileSync(path.join(steamappsDir, f), 'utf8');
      const inst = txt.match(/"installdir"\s+"([^"]+)"/i);
      if (inst && inst[1].toLowerCase() === installDir.toLowerCase()) {
        const id = txt.match(/"appid"\s+"(\d+)"/i);
        if (id) return id[1];
      }
    }
  } catch {}
  return null;
}

// ── Window + Tray ─────────────────────────────────────────────────────────────
let win;
let tray = null;
let isQuitting = false;

function showWindow() {
  if (!win || win.isDestroyed()) { createWindow(); return; }
  if (win.isMinimized()) win.restore();
  win.show();
  win.focus();
  // Re-read the store in case data changed while hidden (e.g. game playtime).
  try { win.webContents.send('window-shown'); } catch {}
}

// Strings shown by the main process itself (tray menu, native dialogs). The
// renderer's own text is translated by renderer/i18n.js.
const MAIN_JA = {
  'Quit': '終了', 'Cancel': 'キャンセル', 'Quit Tsundoku': 'Tsundoku を終了', 'Open Tsundoku': 'Tsundoku を開く',
  'Quit Tsundoku completely?': 'Tsundoku を完全に終了しますか？',
  'It will stop running in the background, and any game currently being tracked will no longer have its playtime recorded.':
    'バックグラウンドでの実行が止まり、記録中のゲームのプレイ時間は記録されなくなります。',
  'Select a folder that contains your VN folders': 'VN のフォルダが入っているフォルダを選択',
  'Select VN Executable': 'VN の実行ファイルを選択',
  'Export Tsundoku library': 'Tsundoku ライブラリをエクスポート',
  'Import Tsundoku library': 'Tsundoku ライブラリをインポート',
};
function mt(text) {
  try { return (readSettings().uiLang === 'ja' && MAIN_JA[text]) || text; } catch { return text; }
}

function quitFromTray() {
  const choice = dialog.showMessageBoxSync({
    type: 'question',
    buttons: [mt('Quit'), mt('Cancel')],
    defaultId: 0,
    cancelId: 1,
    title: mt('Quit Tsundoku'),
    message: mt('Quit Tsundoku completely?'),
    detail: mt('It will stop running in the background, and any game currently being tracked will no longer have its playtime recorded.'),
  });
  if (choice === 0) { isQuitting = true; app.quit(); }
}

function buildTrayMenu() {
  if (!tray) return;
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: mt('Open Tsundoku'), click: showWindow },
    { type: 'separator' },
    { label: mt('Quit Tsundoku'), click: quitFromTray },
  ]));
}

function createTray() {
  try {
    const { iconPath, nativeImg } = getAppIcon();
    tray = new Tray(iconPath || nativeImg);
    tray.setToolTip('Tsundoku');
    buildTrayMenu();
    tray.on('click', showWindow);
    tray.on('double-click', showWindow);
  } catch {}
}

function createWindow() {
  const { iconPath, nativeImg } = getAppIcon();
  const startHidden = process.argv.includes('--hidden'); // auto-start → run in tray
  win = new BrowserWindow({
    width: 1200, height: 800, minWidth: 900, minHeight: 600,
    frame: false,
    title: 'Tsundoku',
    show: !startHidden,
    backgroundColor: '#141714',
    ...(iconPath ? { icon: iconPath } : (nativeImg ? { icon: nativeImg } : {})),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
    },
  });
  // Set both forms; Windows taskbar honours one of them depending on version.
  try { if (iconPath) win.setIcon(iconPath); else if (nativeImg) win.setIcon(nativeImg); } catch {}
  // Keep the OS window title as "Tsundoku" (don't inherit document title changes to "Electron").
  win.on('page-title-updated', e => { e.preventDefault(); win.setTitle('Tsundoku'); });
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  win.webContents.once('did-finish-load', () => { try { win.setTitle('Tsundoku'); } catch {} });

  // F12 / Ctrl+Shift+I toggles DevTools. There's no app menu (frameless custom
  // window), so Electron's default accelerator for this never gets registered —
  // wire it manually so the console is reachable for bug reports.
  win.webContents.on('before-input-event', (_e, input) => {
    if (input.type !== 'keyDown') return;
    const isF12 = input.key === 'F12';
    const isCtrlShiftI = input.control && input.shift && input.key.toLowerCase() === 'i';
    if (isF12 || isCtrlShiftI) win.webContents.toggleDevTools();
  });

  // Tell renderer when maximize state changes
  win.on('maximize',   () => win.webContents.send('win-maximized', true));
  win.on('unmaximize', () => win.webContents.send('win-maximized', false));

  // Windows sometimes fails to recompute the correct DPI scale factor when a
  // window is restored from minimized (or moved to a monitor with a different
  // scale), leaving content rendered oversized until a manual resize. Nudging
  // the size by 1px and back forces Chromium to redo DPI-aware layout —
  // reapplying the zoom factor alone is a no-op since it hasn't changed.
  const nudgeRelayout = () => {
    try {
      if (!win || win.isDestroyed() || win.isMinimized()) return;
      const [w, h] = win.getSize();
      win.setSize(w + 1, h);
      win.setSize(w, h);
    } catch {}
  };
  win.on('restore', nudgeRelayout);
  let lastScaleFactor = null;
  win.on('moved', () => {
    try {
      const sf = screen.getDisplayMatching(win.getBounds()).scaleFactor;
      if (lastScaleFactor !== null && sf !== lastScaleFactor) nudgeRelayout();
      lastScaleFactor = sf;
    } catch {}
  });

  // Close button → hide to tray (keep running) unless really quitting or the
  // "minimize on close" setting is off.
  win.on('close', (e) => {
    if (isQuitting) return;
    let minimize = true;
    try { minimize = readSettings().minimizeOnClose !== false; } catch {}
    if (minimize) { e.preventDefault(); win.hide(); }
  });
}

// Prevent a second copy from running — two instances share the same data file
// and would clobber each other's writes (lost progress).
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    // Linux desktops often have no tray, so a window hidden by close-to-tray has no
    // way back except launching the app again — which has to actually show it.
    if (!IS_WIN) { showWindow(); return; }
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });

  app.whenReady().then(() => {
    // cover:// — serve cached cover images from disk; fetch + cache on first view.
    fs.mkdirSync(COVERS_DIR, { recursive: true });
    protocol.handle('cover', async (request) => {
      const u   = new URL(request.url);
      const id  = u.hostname;
      const src = u.searchParams.get('src');
      const cached = path.join(COVERS_DIR, id);
      if (fs.existsSync(cached)) {
        return new Response(fs.readFileSync(cached), { headers: { 'Content-Type': 'image/jpeg' } });
      }
      if (!src) return new Response(null, { status: 404 });
      try {
        // A hard timeout so a single slow/stalled image can't hang forever — without
        // this, a bad connection to the CDN would just leave that cover blank
        // indefinitely instead of failing and letting a later retry succeed.
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 12000);
        let res;
        try { res = await net.fetch(decodeURIComponent(src), { signal: ctrl.signal }); }
        finally { clearTimeout(t); }
        if (!res.ok) return new Response(null, { status: res.status });
        const buf = Buffer.from(await res.arrayBuffer());
        try { fs.writeFileSync(cached, buf); } catch {}
        return new Response(buf, { headers: { 'Content-Type': res.headers.get('content-type') || 'image/jpeg' } });
      } catch { return new Response(null, { status: 502 }); }
    });

    // charimg:// / shot:// — same caching pattern as cover://, for character
    // portraits and screenshots. Unlike covers there's no natural short id to key
    // the cache file on, so the (hashed) source URL is the key instead. Only used
    // for titles in your Library/Wishlist (see renderer's imgUrlCached) — Browse
    // stays on the raw remote URL so casually looking at titles you don't own
    // doesn't grow the cache unbounded.
    const cachedImageHandler = dir => async (request) => {
      const u = new URL(request.url);
      const src = u.searchParams.get('src');
      if (!src) return new Response(null, { status: 404 });
      const decoded = decodeURIComponent(src);
      const key = crypto.createHash('sha1').update(decoded).digest('hex');
      const cached = path.join(dir, key);
      if (fs.existsSync(cached)) {
        return new Response(fs.readFileSync(cached), { headers: { 'Content-Type': 'image/jpeg' } });
      }
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 12000);
        let res;
        try { res = await net.fetch(decoded, { signal: ctrl.signal }); }
        finally { clearTimeout(t); }
        if (!res.ok) return new Response(null, { status: res.status });
        const buf = Buffer.from(await res.arrayBuffer());
        try { fs.writeFileSync(cached, buf); } catch {}
        return new Response(buf, { headers: { 'Content-Type': res.headers.get('content-type') || 'image/jpeg' } });
      } catch { return new Response(null, { status: 502 }); }
    };
    fs.mkdirSync(CHAR_IMG_DIR, { recursive: true });
    fs.mkdirSync(SHOTS_DIR, { recursive: true });
    protocol.handle('charimg', cachedImageHandler(CHAR_IMG_DIR));
    protocol.handle('shot', cachedImageHandler(SHOTS_DIR));

    // Distinct AppUserModelID so Windows shows OUR icon, not electron.exe's, in dev.
    try { app.setAppUserModelId('com.tsundoku.launcher'); } catch {}
    migrateToFixedDataDir();
    migrateExePathsLocal();
    migrateLegacyStore();
    repairJunkExePaths();
    writeRuntimeDebug();
    applyAutoStart(readSettings().startWithWindows);
    installDesktopEntryLinux();
    createWindow();
    createTray();
    watchDataDir();
    initSync();
    // Begin automatic playtime detection.
    pollRunningGames();
    pollTimer = setInterval(pollRunningGames, POLL_INTERVAL_MS);
    // Fill in missing offline data (characters/screenshots) for owned titles, well
    // after launch so it never competes with the first screen the user looks at.
    setTimeout(warmOfflineCache, 20000);
    // Check for updates (installed build only).
    initAutoUpdate();
  });
  app.on('before-quit', () => { isQuitting = true; });
  app.on('activate', () => showWindow());
  // Fires only when the window is truly closed (not when hidden to tray), so the
  // "minimize on close" case never reaches here — it just quits as expected.
  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}

// ── Syncthing / external file watcher ────────────────────────────────────────
// Watches entries.json for changes made outside the app (e.g. Syncthing sync).
// Debounced so rapid successive writes only fire one reload.
let _syncDebounce = null;
let dataWatcher = null;
function watchDataDir() {
  try {
    dataWatcher = fs.watch(DATA_DIR, (event, filename) => {
      if (filename !== 'entries.json') return;
      clearTimeout(_syncDebounce);
      _syncDebounce = setTimeout(() => {
        if (win && !win.isDestroyed()) win.webContents.send('entries-changed');
      }, 600);
    });
    // Swallow watcher errors (e.g. EPERM when the data folder is removed during an
    // uninstall-with-delete-data) so they don't crash the main process.
    dataWatcher.on('error', () => {});
  } catch {}
}

// ── Window Controls IPC ───────────────────────────────────────────────────────
ipcMain.on('win-minimize', () => win?.minimize());
ipcMain.on('win-maximize', () => win?.isMaximized() ? win.unmaximize() : win.maximize());
ipcMain.on('win-close',    () => win?.close());
ipcMain.handle('win-is-maximized', () => win?.isMaximized() || false);
ipcMain.handle('win-set-icon', (_e, dataUrl) => {
  try {
    const img = nativeImage.createFromDataURL(dataUrl);
    if (win && !img.isEmpty()) {
      win.setIcon(img);
      // Dump what we actually set, so the icon can be inspected off-screen (dev only).
      if (!app.isPackaged) { try { fs.writeFileSync(path.join(DATA_DIR, 'icon-debug.png'), img.toPNG()); } catch {} }
    }
  } catch {}
});

// Open an external URL in the user's default browser.
ipcMain.handle('open-external', (_e, url) => {
  try {
    if (typeof url === 'string' && /^https?:\/\//i.test(url)) shell.openExternal(url);
  } catch {}
  return true;
});
ipcMain.handle('get-version', () => {
  // Display-only formatting: "1.5.0-beta" -> "Beta 1.5.0". The underlying
  // package.json version stays valid semver for the build/update pipeline.
  const m = app.getVersion().match(/^(.*)-beta(\.\d+)?$/i);
  const display = m ? `Beta ${m[1]}${m[2] || ''}` : app.getVersion();
  return display + (app.isPackaged ? '' : ' dev');
});
ipcMain.handle('get-install-path', () => path.dirname(app.getPath('exe')));
ipcMain.handle('get-data-path', () => DATA_DIR);
// Open a local folder in the OS file manager (highlights it).
ipcMain.handle('open-path', (_e, p) => {
  try { if (typeof p === 'string' && fs.existsSync(p)) shell.openPath(p); } catch {}
  return true;
});
ipcMain.handle('uninstall-app', (_e, deleteData) => {
  if (!IS_WIN) {
    // Linux: the AppImage is the whole install. Deleting it while it runs is safe —
    // the mounted image stays readable until the app exits. No file locks here, so
    // the data can be removed in-process instead of via a post-exit script.
    try { clearInterval(pollTimer); pollTimer = null; } catch {}
    try { dataWatcher?.close(); dataWatcher = null; } catch {}
    applyAutoStartLinux(false);
    removeDesktopEntryLinux();
    if (process.env.APPIMAGE) { try { fs.unlinkSync(process.env.APPIMAGE); } catch {} }
    if (deleteData) {
      for (const d of [DATA_DIR, LOCAL_DIR, path.join(app.getPath('appData'), 'Tsundoku')]) {
        try { fs.rmSync(d, { recursive: true, force: true }); } catch {}
      }
    }
    setTimeout(() => app.quit(), 300);
    return true;
  }
  // The NSIS uninstaller only removes the installed program (deleteAppDataOnUninstall
  // is false). The library lives in C:\ProgramData\Tsundoku, which the installer never
  // created, so it's never touched by the uninstaller.
  const uninstallerPath = path.join(path.dirname(app.getPath('exe')), 'Uninstall Tsundoku.exe');
  try { spawn(uninstallerPath, [], { detached: true, stdio: 'ignore' }).unref(); } catch {}
  // When the user opts in, wipe the data folders AFTER this app exits (deleting
  // in-process raced the OS releasing the data-folder watch handle — rmSync threw
  // EPERM/EBUSY, swallowed, so the wipe silently failed). We run it via a hidden
  // VBScript through wscript.exe: wscript has no console window, and Run(…, 0, …)
  // launches the delete with a hidden window — so nothing flashes on screen (a plain
  // detached cmd.exe shows a console even with windowsHide). The script sleeps ~2s for
  // the app to fully exit, removes the folders, then deletes itself.
  //
  // Must wipe EVERY location the app can restore from, or a reinstall resurrects the
  // library: the current ProgramData store, the per-PC exe-paths, the %APPDATA%\Tsundoku
  // copy left as a fallback by the 1.3.26 migration, and the two pre-rename legacy dirs
  // that migrateLegacyStore() still merges from.
  if (deleteData) {
    try { clearInterval(pollTimer); pollTimer = null; } catch {}
    try { dataWatcher?.close(); dataWatcher = null; } catch {}
    try {
      const appData = app.getPath('appData');
      const wipe = [
        DATA_DIR,                                            // C:\ProgramData\Tsundoku (current)
        LOCAL_DIR,                                           // %LOCALAPPDATA%\Tsundoku (exe paths)
        path.join(appData, 'Tsundoku'),                     // %APPDATA%\Tsundoku (1.3.26 fallback + chromium userData)
        path.join(appData, 'vn-launcher'),                  // legacy (pre-rename)
        path.join(appData, 'Electron', 'vn-launcher'),      // legacy (electron default name)
      ];
      const vbsPath = path.join(app.getPath('temp'), `tsundoku-wipe-${Date.now()}.vbs`);
      const del = wipe.map(d => `rmdir /s /q ""${d}""`).join(' & ');
      const vbs = [
        'Set s = CreateObject("WScript.Shell")',
        'WScript.Sleep 2000',
        `s.Run "cmd /c ${del}", 0, True`,
        `s.Run "cmd /c del ""${vbsPath}""", 0, False`,
      ].join('\r\n');
      fs.writeFileSync(vbsPath, vbs);
      spawn('wscript.exe', [vbsPath], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
    } catch {}
  }
  setTimeout(() => app.quit(), 300);
});

// Reset appearance/behavior preferences to defaults. Keeps the library, reading
// stats and config (scan folders, collections, VNDB account, blocked tags).
ipcMain.handle('restore-default-settings', () => {
  const KEEP = ['sessions', 'deletedSessions', 'achievements', 'achSeenCount', 'collections',
    'scanDirs', 'scanDir', 'hiddenTags', 'dismissedScans', 'vndbUsername', 'vndbToken',
    'syncFolder', 'syncOptions', 'lastSyncAt',
    'privacyLockEnabled', 'privacyPinHash', 'privacyUnlockMins'];
  const cur = readSettings();
  const next = { ...SETTINGS_DEFAULTS };
  for (const k of KEEP) if (cur[k] !== undefined) next[k] = cur[k];
  writeSettings(next);
  applyAutoStart(next.startWithWindows);
  return true;
});

// Wipe the library + reading stats so the app is empty and can be rebuilt from a
// backup file. Backup files are never touched (they live wherever you exported them).
// Settings/preferences are kept and the app stays installed.
ipcMain.handle('wipe-library-data', () => {
  try { writeStore({}); } catch {}
  try { if (fs.existsSync(PATHS_PATH)) fs.unlinkSync(PATHS_PATH); } catch {}
  try {
    const s = readSettings();
    s.sessions = [];
    s.achievements = {};
    s.achSeenCount = 0;
    writeSettings(s);
  } catch {}
  return true;
});

// ── Wishlist release alerts ────────────────────────────────────────────────────
// Fetches all official English releases for the given VNDB IDs.
// Returns { vnId: [{id, title, released, patch}] }.
ipcMain.handle('wishlist-get-releases', async (_e, vnIds) => {
  if (!vnIds || !vnIds.length) return {};
  const out = {};
  const BATCH = 20;
  for (let i = 0; i < vnIds.length; i += BATCH) {
    const chunk = vnIds.slice(i, i + BATCH);
    try {
      const vnFilter = chunk.length === 1
        ? ['vn', '=', chunk[0]]
        : ['or', ...chunk.map(id => ['vn', '=', id])];
      let data;
      try {
        data = await vndbFetch('release', {
          filters: ['and', ['lang', '=', 'en'], ['official', '=', true], vnFilter],
          fields: 'id,title,released,patch,vns.id',
          results: 100,
        }, { priority: PRI.LOW });
      } catch { continue; }
      for (const rel of (data.results || [])) {
        for (const vn of (rel.vns || [])) {
          if (!vnIds.includes(vn.id)) continue;
          if (!out[vn.id]) out[vn.id] = [];
          out[vn.id].push({ id: rel.id, title: rel.title, released: rel.released, patch: !!rel.patch });
        }
      }
    } catch {}
  }
  return out;
});

// ── VNDB request queue ────────────────────────────────────────────────────────
// VNDB rate-limits hard (429) and bills by query execution time, so bursts of
// concurrent calls (browse infinite-scroll + background backfill + modal opens)
// blow past its budget. Serialize ALL VNDB calls through one queue with a minimum
// spacing; higher-priority (user-initiated) requests jump ahead of low-priority
// background work (backfill, release checks).
// Adaptive spacing: run fast normally, automatically slow down if VNDB starts
// throttling (429), then recover. This keeps things snappy without bursting.
// A few requests run concurrently so a single slow one can't block the rest — the
// old single-flight design meant one stalled call froze browse, characters AND
// steam at once. Background work (backfill) is capped to one slot so it never
// starves what the user is actively looking at. A small launch gap (which grows on
// 429 and recovers when healthy) keeps us from bursting past VNDB's rate limit.
const VNDB_GAP_MIN = 160;
const VNDB_GAP_MAX = 600;
let vndbGap = VNDB_GAP_MIN;
const PRI = { HIGH: 2, NORMAL: 1, LOW: 0 };
const VNDB_MAX_CONCURRENT = 4;
const VNDB_MAX_LOW = 1;          // at most one background request in flight
const vndbQueue = [];
let vndbActive = 0;
let vndbActiveLow = 0;
let vndbLastAt = 0;

function vndbEnqueue(run, priority = PRI.NORMAL) {
  return new Promise((resolve, reject) => {
    const item = { run, resolve, reject, priority };
    // Insert by priority (higher first), stable/FIFO within the same priority.
    let i = vndbQueue.length;
    while (i > 0 && vndbQueue[i - 1].priority < priority) i--;
    vndbQueue.splice(i, 0, item);
    vndbPump();
  });
}
async function vndbPump() {
  if (vndbActive >= VNDB_MAX_CONCURRENT) return;
  // Queue is priority-sorted; take the first item we're allowed to run. LOW items
  // are skipped while a background slot is already busy (leaves room for HIGH).
  let idx = -1;
  for (let i = 0; i < vndbQueue.length; i++) {
    if (vndbQueue[i].priority === PRI.LOW && vndbActiveLow >= VNDB_MAX_LOW) continue;
    idx = i; break;
  }
  if (idx === -1) return;
  const item = vndbQueue.splice(idx, 1)[0];
  vndbActive++;
  if (item.priority === PRI.LOW) vndbActiveLow++;
  // If we've been idle a while, any prior 429 burst has passed — drop the accrued
  // backoff so the next user action (e.g. opening a modal) is snappy again.
  if (Date.now() - vndbLastAt > 2000) vndbGap = VNDB_GAP_MIN;
  const wait = Math.max(0, vndbGap - (Date.now() - vndbLastAt));
  if (wait) await new Promise(r => setTimeout(r, wait));
  vndbLastAt = Date.now();
  vndbPump(); // fill any remaining free slots
  try { item.resolve(await item.run()); }
  catch (e) { item.reject(e); }
  finally {
    vndbActive--;
    if (item.priority === PRI.LOW) vndbActiveLow--;
    vndbPump();
  }
}

// One POST to a VNDB endpoint, enqueued so spacing is enforced. Retries 429/5xx
// with exponential backoff (honouring Retry-After) — the backoff sleeps inside the
// queue slot, so it also delays the following request.
// Fetch with a hard timeout. Without this, a single stalled socket would block the
// entire serialized queue forever (every later request — modal, characters, steam,
// next browse page — hangs behind it). AbortController guarantees the slot frees up.
// Uses net.fetch (Chromium's network stack) rather than the global fetch (Node's
// undici). api.vndb.org publishes both an AAAA and an A record, and on a
// connection where IPv6 resolves but stalls, undici can hang on the v6 address
// until the timeout fires — surfacing as a constant "VNDB timeout" even though
// the API is perfectly healthy. Chromium does Happy Eyeballs (fast fallback to
// IPv4) and honours system proxy settings, which is why cached covers kept
// loading fine through net.fetch while every API call timed out. Same reason to
// prefer it generally in the main process.
async function fetchWithTimeout(url, opts = {}, timeoutMs = 10000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try { return await net.fetch(url, { ...opts, signal: ctrl.signal }); }
  finally { clearTimeout(t); }
}

function vndbFetch(endpoint, body, { priority = PRI.NORMAL, headers = {}, timeoutMs = 10000, maxRetries = 5 } = {}) {
  return vndbEnqueue(async () => {
    const startedAt = Date.now();
    for (let attempt = 0; ; attempt++) {
      let res;
      try {
        res = await fetchWithTimeout(`https://api.vndb.org/kana/${endpoint}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...headers },
          body: JSON.stringify(body),
        }, timeoutMs);
      } catch (e) {
        // Network drop / abort / anything the request layer threw. One quick retry,
        // then give up so the slot frees up instead of wedging on a dead request.
        if (attempt < 1) { await new Promise(r => setTimeout(r, 700)); continue; }
        // Report what ACTUALLY failed. This used to hard-code "VNDB timeout" and
        // discard the real error, so every failure mode — DNS, TLS, a bad request
        // option, an abort — was indistinguishable from an actual timeout, and
        // sent debugging in the wrong direction.
        const cause = e && e.cause ? ` cause="${e.cause.code || e.cause.message || e.cause}"` : '';
        const detail = `${(e && e.name) || 'Error'}: ${(e && e.message) || String(e)}`;
        debugLog(`VNDB-FAIL endpoint=${endpoint} elapsed=${Date.now() - startedAt}ms detail="${detail}"${cause}`);
        throw new Error(`VNDB request failed — ${detail}`);
      }
      if ((res.status === 429 || res.status >= 500) && attempt < maxRetries) {
        vndbGap = Math.min(VNDB_GAP_MAX, vndbGap + 250); // back off globally
        const ra = parseInt(res.headers.get('retry-after'), 10);
        const ms = Number.isFinite(ra) ? ra * 1000 : Math.min(8000, 1000 * 2 ** attempt);
        await new Promise(r => setTimeout(r, ms));
        continue;
      }
      if (!res.ok) {
        let bodyText = '';
        try { bodyText = (await res.text()).slice(0, 200); } catch {}
        debugLog(`VNDB-HTTP endpoint=${endpoint} status=${res.status} elapsed=${Date.now() - startedAt}ms body="${bodyText}"`);
        throw new Error(`VNDB ${res.status}${bodyText ? ` — ${bodyText}` : ''}`);
      }
      vndbGap = Math.max(VNDB_GAP_MIN, vndbGap - 120); // healthy — speed back up
      return res.json();
    }
  }, priority);
}

// ── VNDB ──────────────────────────────────────────────────────────────────────
const vndbVN = (body, opts = {}) => vndbFetch('vn', body, opts);

// Fields we always request for list/search results.
// tags.{name,category,rating} drive accurate 18+ detection (cover rating alone
// misses adult titles with tame covers).
const LIST_FIELDS = 'id, title, alttitle, titles.lang, titles.title, titles.official, titles.main, image.url, image.sexual, description, rating, votecount, released, developers.id, developers.name, length, length_minutes, tags.id, tags.name, tags.category, tags.rating';
// Full detail fields for single-VN fetch
const DETAIL_FIELDS = 'id, title, alttitle, titles.lang, titles.title, titles.official, titles.main, image.url, image.sexual, description, rating, released, developers.id, developers.name, tags.id, tags.name, tags.category, tags.rating, length, length_minutes, extlinks.url, extlinks.label, extlinks.name, screenshots.url, screenshots.thumbnail, screenshots.sexual';

// Tags whose presence makes a title completely unacceptable — never stored, never
// shown. Matched by VNDB tag id (stable, opaque) rather than name, and includes
// every close variant of each blocked category.
const BLOCKED_TAG_IDS = new Set([
  'g2023', 'g184', 'g2046', 'g2047', 'g1354', 'g2824', 'g3016',
  'g156', 'g2272', 'g3159', 'g2823', 'g3015', 'g3017',
  'g3123', 'g183', 'g3392', 'g1300', 'g747', 'g1145',
]);

// Titles that are allowed even if they contain blocked tags.
const BLOCKED_TAG_EXCEPTIONS = new Set([
  'v27519',
  'v3770',
]);

function hasBlockedTag(vn) {
  const id = String(vn.id || '').trim().toLowerCase();

  // Allow explicitly approved titles through.
  if (BLOCKED_TAG_EXCEPTIONS.has(id)) {
    return false;
  }

  // Require the tag to be STRONGLY applied (avg community rating >= 2.0 out of 3),
  // same bar used elsewhere for tag filters/extreme-content detection. Without this,
  // a critically acclaimed title with a weakly/incidentally applied tag (e.g. one
  // minor scene) gets wrongly nuked outright rather than merely reflecting a small
  // part of its content.
  const tags = Array.isArray(vn.tags) ? vn.tags : [];
  return tags.some(t => BLOCKED_TAG_IDS.has(String(t?.id || '').trim()) && Number(t?.rating) >= 2.0);
}

// Developers whose catalog is excluded outright, regardless of tags/rating.
const BLOCKED_DEV_IDS = new Set([
  'p10474', // Mutt & Jeff
]);
// Name fallback (lowercase) for already-saved library entries, which only
// store a joined developer name string (e.g. "Mutt & Jeff", or "A & B" for a
// multi-studio title) rather than a VNDB id — used when purging on load.
const BLOCKED_DEV_NAMES = new Set([
  'mutt & jeff',
]);

function hasBlockedDev(vn) {
  const devs = Array.isArray(vn.developers) ? vn.developers : [];
  if (devs.some(d => BLOCKED_DEV_IDS.has(String(d?.id || '').trim()))) return true;
  const nameStr = String(vn.developer || '').toLowerCase();
  return !!nameStr && [...BLOCKED_DEV_NAMES].some(n => nameStr.includes(n));
}

function isBlockedVn(vn) {
  return hasBlockedTag(vn) || hasBlockedDev(vn);
}

// Minimum vote count for a VN to appear in browse lists AND search. Filters out
// the long tail of obscure/doujin titles nobody has heard of. (The folder
// scanner bypasses this so you can still match owned niche games.)
const MIN_VOTES = 200;

// Well-known/established developers — their games are allowed through regardless
// of vote count, so a new release by a respected studio still surfaces.
// Derived from the studios behind the most-voted VNs (≥3 top titles each).
const ALLOWED_DEV_IDS = [
  'p42',   // NITRO PLUS
  'p120',  // Alice Soft
  'p24',   // Key
  'p146',  // MAGES.
  'p350',  // CAPCOM (Ace Attorney / Dai Gyakuten Saiban)
  'p6',    // TYPE-MOON
  'p82',   // 07th Expansion
  'p2807', // Spike Chunsoft (Danganronpa, Zero Escape)
  'p336',  // Frontwing (Grisaia)
  'p98',   // Yuzusoft
  'p10',   // Palette (9-nine)
  'p4488', // NEKO WORKs (Nekopara)
  'p277',  // Innocent Grey
  'p21',   // Leaf
  'p240',  // OVERDRIVE
  'p301',  // Minato Soft (Maji de Watashi ni Koishinasai)
  'p87',   // AQUAPLUS (Utawarerumono, White Album)
  'p4153', // STING
  'p56',   // AKABEiSOFT2
  'p1326', // sprite (Aokana)
  'p619',  // NITRO CHiRAL (BL)
  'p65',   // CIRCUS (Da Capo)
  'p589',  // Otomate
  'p2361', // Design Factory / Idea Factory
  'p19',   // D.O.
  'p331',  // Chunsoft (Ever17 / 428)
  'p8',    // KID (Infinity series)
  'p19579',// SDR Project
  'p104',  // Regista
  'p76',   // PULLTOP
  'p1741', // Torotoro Resistance
  'p328',  // SMEE
  'p378',  // SAGA PLANETS
  'p259',  // Makura
  'p132',  // Purple software
  'p7659', // Qruppo (Nukitashi)
  'p2446', // tone work's
  'p371',  // ASa Project
  'p437',  // Fuguriya (Sono Hanabira)
  'p29',   // Liar-soft
  'p4',    // age (Muv-Luv)
  'p628',  // ensemble (Sharin no Kuni)
  'p262',  // Unison Shift (Aiyoku no Eustia)
  'p180',  // Akatsuki WORKS (Sakura no Uta)
  'p74',   // 0verflow (School Days)
  'p242',  // light (Dies Irae)
  'p119',  // GIGA (Baldr Sky)
  'p273',  // Whirlpool (Comyu)
  'p268',  // Eushully (Ikusa Megami)
  'p106',  // HOOKSOFT (Kimi ga Ita Kisetsu)
  'p81',   // Lump of Sugar
  'p13',   // Navel (Shuffle!)
  'p49',   // Tactics (original Kanon/One)
  'p105',  // C's Ware (Eve Burst Error)
  'p251',  // MOONSTONE (Subarashiki Hibi)
  'p253',  // propeller (Kimi to Kanojo to Kanojo no Koi)
  'p388',  // QuinRose (Alice in the Country of Hearts)
  'p1499', // Rejet (Diabolik Lovers)
  'p591',  // Vridge (Amnesia)
  'p403',  // Escu:de (Kusarihime)
  'p37',   // Alchemist (Baldr / Ikusa Megami crossovers)
  'p99',   // Yeti (Symphonic Rain)
  'p221',  // Windmill (Wagamama High Spec)
  'p200',  // CLOCKUP (Making*Lovers)
  'p126',  // Cocktail Soft
  'p391',  // Marmalade
  'p135',  // NekoNeko Soft
  'p30',   // Kogado Studio
  'p232',  // Applique
];

// VNDB filter that matches any VN developed by an allowed studio.
function allowedDevFilter() {
  return ['developer', '=', ['or', ...ALLOWED_DEV_IDS.map(id => ['id', '=', id])]];
}

// Shared query builder for both browse and search so they behave identically
// (same vote floor, same sort options, same year filters).
function buildVnQuery(sort, { query, page, yearFrom, yearTo, minVotes = MIN_VOTES, ratingMin, length, devSearch, devId, tagId, tagIds, simpleFloor, screenshotsOnly } = {}) {
  const today = new Date().toISOString().slice(0, 10);
  const presets = {
    rating:   { sort: 'rating',    reverse: true },
    popular:  { sort: 'votecount', reverse: true },
    newest:   { sort: 'released',  reverse: true, extra: ['released', '<=', today] },
    title:    { sort: 'title',     reverse: false },
    relevant: { sort: 'searchrank', reverse: false },
  };
  let cfg = presets[sort] || presets.rating;
  // VNDB only allows the "searchrank" sort alongside a text search; when the user is
  // just browsing/filtering (no query) fall back to Top Rated so it doesn't 400.
  if (cfg.sort === 'searchrank' && !query) cfg = presets.rating;

  // A query that's just a VNDB id ("v17", case-insensitive) should look the title
  // up directly instead of running it through fulltext search — "search" doesn't
  // match ids at all, and the vote floor below would otherwise hide an obscure
  // title even though the user already knows exactly which one they want.
  const idMatch = query && /^v\d+$/i.test(query.trim());

  const filters = [];
  // Vote floor, but always allow games by well-known developers through. The dev
  // bypass is a 40-clause OR (+ developer join) that's expensive on VNDB; Top
  // Rated passes simpleFloor:true to skip it, since low-vote titles rank low after
  // weighting anyway — keeping that query cheap avoids 429 throttling.
  // Skipped entirely when the query is already scoped to a specific developer
  // (devId/devSearch) or an exact id lookup, where the vote floor makes no sense.
  if (minVotes > 0 && !devId && !devSearch && !idMatch) {
    filters.push(simpleFloor
      ? ['votecount', '>=', minVotes]
      : ['or', ['votecount', '>=', minVotes], allowedDevFilter()]);
  }
  if (cfg.extra)    filters.push(cfg.extra);
  if (idMatch)      filters.push(['id', '=', query.trim().toLowerCase()]);
  else if (query)   filters.push(['search', '=', query]);
  if (yearFrom)     filters.push(['released', '>=', `${yearFrom}-01-01`]);
  if (yearTo)       filters.push(['released', '<=', `${yearTo}-12-31`]);
  if (ratingMin)    filters.push(['rating', '>=', ratingMin]);          // 10–100 scale
  if (length)       filters.push(['length', '=', length]);             // 1=v.short … 5=v.long
  if (devId)        filters.push(['developer', '=', ['id', '=', devId]]);     // exact studio match
  else if (devSearch) filters.push(['developer', '=', ['search', '=', devSearch]]);
  // One or more tags — a title must carry ALL of them (AND). The [id, maxspoiler,
  // minlevel] form requires the tag to be STRONGLY applied (avg level ≥ 2.0 out of 3),
  // so a title that's only loosely/incidentally tagged doesn't match.
  const tagClause = id => ['tag', '=', [id, 2, 2.0]];
  const tags = (Array.isArray(tagIds) ? tagIds : []).concat(tagId ? [tagId] : []).filter(Boolean);
  if (tags.length === 1)      filters.push(tagClause(tags[0]));
  else if (tags.length > 1)   filters.push(['and', ...tags.map(tagClause)]);

  const body = {
    // VNDB has no "has screenshots" filter — screenshots.url is requested here
    // and the empty-array titles are dropped client-side after the fetch (see
    // filterResults below), same pattern as the blocked-tag/dev post-filter.
    fields: screenshotsOnly ? LIST_FIELDS + ', screenshots.url' : LIST_FIELDS,
    sort: cfg.sort,
    reverse: cfg.reverse,
    results: 30,
  };
  if (page) body.page = page;
  if (filters.length === 1) body.filters = filters[0];
  else if (filters.length > 1) body.filters = ['and', ...filters];
  return body;
}

function hasScreenshot(vn) {
  return Array.isArray(vn.screenshots) && vn.screenshots.length > 0;
}

// VNDB's tag filter also matches via its own internal parent/child tag hierarchy
// (e.g. a query for "Sexual Content" matches a title that only carries the more
// specific child tag "Rape") — the API doesn't expose that hierarchy, so there's
// no way to show the user WHY it matched. Require the filtered tag(s) to be
// literally present (>=2.0 rating, matching the strength already required by the
// query itself) on the title, so a result is only ever shown for a tag reason
// that can actually be displayed/highlighted.
const normalizeTagIds = (tagId, tagIds) =>
  (Array.isArray(tagIds) ? tagIds : []).concat(tagId ? [tagId] : []).filter(Boolean);
function hasAllTags(vn, tagIds) {
  if (!tagIds || !tagIds.length) return true;
  const vnTagIds = new Set((vn.tags || []).filter(t => Number(t?.rating) >= 2.0).map(t => String(t?.id || '').trim()));
  return tagIds.every(id => vnTagIds.has(id));
}

// Search: 1000-vote floor + active browse sort + year filters. Pass
// opts.minVotes = 0 to bypass the floor (used by the folder-scan matcher).
function filterBlockedFromResults(data, { screenshotsOnly, tagIds } = {}) {
  if (!data || !data.results) return data;
  return {
    ...data,
    results: data.results.filter(vn =>
      !isBlockedVn(vn) && (!screenshotsOnly || hasScreenshot(vn)) && hasAllTags(vn, tagIds)),
  };
}

async function fetchFilteredBrowse_UNUSED(sort, opts = {}) {
  let page = opts.page || 1;
  const results = [];
  let last = null;
  let more = true;

  // Fill one visible page even when blocked titles thin out individual VNDB pages.
  for (let fetched = 0; results.length < 30 && more && fetched < 8; fetched++, page++) {
    const data = await vndbVN(buildVnQuery(sort, {
      page,
      yearFrom: opts.yearFrom, yearTo: opts.yearTo,
      ratingMin: opts.ratingMin, length: opts.length, devSearch: opts.devSearch, devId: opts.devId, tagId: opts.tagId, tagIds: opts.tagIds,
    }), { priority: PRI.HIGH });
    last = data;
    more = !!data.more;
    results.push(...((data.results || []).filter(vn => !isBlockedVn(vn))));
  }

  return { ...(last || {}), results, more, nextPage: page };
}

// Lets the renderer show "VNDB is slow right now" proactively instead of the
// user only finding out after something times out and fails.
ipcMain.handle('vndb-status', () => ({
  throttled: vndbGap > VNDB_GAP_MIN,
  gapMs: vndbGap,
  queued: vndbQueue.length,
  active: vndbActive,
}));

ipcMain.handle('vndb-search', async (_e, query, sort = 'rating', opts = {}) =>
  filterBlockedFromResults(await vndbVN(buildVnQuery(sort, {
    query, minVotes: opts.minVotes, simpleFloor: opts.simpleFloor,
    yearFrom: opts.yearFrom, yearTo: opts.yearTo,
    ratingMin: opts.ratingMin, length: opts.length, devSearch: opts.devSearch, devId: opts.devId, tagId: opts.tagId, tagIds: opts.tagIds,
    screenshotsOnly: opts.screenshotsOnly,
  }), { priority: PRI.HIGH }), { screenshotsOnly: opts.screenshotsOnly, tagIds: normalizeTagIds(opts.tagId, opts.tagIds) }));

// Resolve a free-text tag name to its VNDB tag id (most-used match) so it can be
// used as a filter. Returns { id, name } or null.
const tagSearchCache = new Map();
// Punctuation-insensitive normalization so "bla-bla" / "bla bla" / "bla_bla" all
// match a VNDB tag actually named "Bla/Bla".
const normalizeTagQuery = s => s.toLowerCase().replace(/[-_/.]+/g, ' ').replace(/\s+/g, ' ').trim();

ipcMain.handle('vndb-tag-search', async (_e, name, opts) => {
  const { nsfw = true } = opts || {};
  const raw = (name || '').trim();
  if (!raw) return null;
  const query = normalizeTagQuery(raw);
  if (!query) return null;
  const cacheKey = `${query}|${nsfw}`;
  if (tagSearchCache.has(cacheKey)) return tagSearchCache.get(cacheKey);
  try {
    // Interactive inline lookup (the input is disabled while it's in flight), so
    // this still shouldn't hang forever — but give it a real shot at surviving a
    // brief VNDB throttle instead of failing after a single retry, which used to
    // get misreported to the user as "no tag matching X" (looks like a typo/
    // doesn't-exist error) when it was actually just a rate-limit hiccup.
    const d = await vndbFetch('tag', { fields: 'id,name,vn_count,category', filters: ['search', '=', query], sort: 'vn_count', reverse: true, results: 10 }, { priority: PRI.HIGH, timeoutMs: 8000, maxRetries: 3 });
    let results = (d.results || []).filter(t => !BLOCKED_TAG_IDS.has(String(t?.id || '').trim()));
    if (!nsfw) results = results.filter(t => t.category !== 'ero');
    if (!results.length) return null;
    // Prefer an exact (punctuation-insensitive) name match over the merely most-popular substring match.
    const exact = results.find(t => normalizeTagQuery(t.name) === query);
    const best = exact || results[0];
    const result = { id: best.id, name: best.name };
    tagSearchCache.set(cacheKey, result);
    return result;
  } catch (e) {
    // Distinguish "the request itself failed" (rate-limited/timed out) from a
    // genuine zero-result search, so the UI can tell the user to retry instead
    // of implying the tag doesn't exist. Pass the underlying reason through
    // (e.g. "VNDB timeout" / "VNDB 429") so it shows up in the UI instead of a
    // generic, unexplained "search failed."
    return { error: true, message: (e && e.message) || 'unknown error' };
  }
});

// Resolve a free-text developer name to a VNDB producer { id, name } so the browse
// developer filter matches a specific studio (not a substring like "Viscum Key").
ipcMain.handle('vndb-producer-search', async (_e, name) => {
  if (!name || !name.trim()) return null;
  try {
    const d = await vndbFetch('producer', { fields: 'id,name', filters: ['search', '=', name.trim()], sort: 'searchrank', results: 1 }, { priority: PRI.HIGH });
    return (d.results && d.results[0]) ? { id: d.results[0].id, name: d.results[0].name } : null;
  } catch { return null; }
});

// ── Steam store integration ────────────────────────────────────────────────
// VNDB stores Steam links on RELEASES (not the VN entity), so we look up the
// VN's releases, find a Steam extlink, then pull the store page + screenshots
// from Steam's (undocumented, key-less) storefront appdetails endpoint.
// Results are cached in-memory per VN (incl. "no steam" negatives) to avoid
// re-hitting either API on every modal open. TTL is generous since this rarely
// changes; the cache resets on app restart.
const steamCache = new Map(); // vnId -> { data, ts }
const STEAM_TTL_MS = 6 * 60 * 60 * 1000; // 6h

// Find the Steam appid + a JAST store link for a VN via its VNDB releases'
// external links. VNDB has no dedicated "JAST" extlink type — a JAST-published
// release just shows a generic "website" link, so we match by hostname/label
// instead. JAST rebranded jastusa.com -> jaststore.com at some point, so match
// broadly (any hostname containing "jast") rather than one fixed domain.
async function storeLinksForVn(vnId) {
  // Let a genuine VNDB fetch failure (timeout/rate-limit) propagate instead of
  // swallowing it here — otherwise it's indistinguishable from "this title
  // legitimately has no Steam/JAST link", and callers can never tell the two
  // apart to show a real error instead of an empty result.
  const d = await vndbFetch('release', {
    filters: ['vn', '=', ['id', '=', vnId]],
    fields: 'extlinks.url, extlinks.name, extlinks.label',
    results: 100, // VNDB page max; most VNs have far fewer releases than this
  }, { priority: PRI.HIGH });
  let steamAppId = null, jastUrl = null;
  for (const rel of (d.results || [])) {
    for (const l of (rel.extlinks || [])) {
      if (!l || typeof l.url !== 'string') continue;
      if (!steamAppId && l.name === 'steam') {
        const m = l.url.match(/\/app\/(\d+)/);
        if (m) steamAppId = m[1];
      }
      if (!jastUrl) {
        const label = (l.label || '').toLowerCase();
        let host = '';
        try { host = new URL(l.url).hostname.toLowerCase(); } catch {}
        if (host.includes('jast') || label.includes('jast')) {
          // VNDB still has the old jastusa.com domain on many entries — JAST
          // rebranded to jaststore.com, so rewrite instead of sending users
          // to the retired domain.
          jastUrl = host.includes('jastusa') ? l.url.replace(/jastusa\.com/i, 'jaststore.com') : l.url;
        }
      }
    }
  }
  return { steamAppId, jastUrl };
}

// Main/primary characters for a VN (portrait + name), cached per VN. Lazy-loaded by
// the detail modal so it never blocks the initial render.
const charCache = new Map(); // vnId -> { data, ts }
// Shared by the modal (HIGH, user is waiting) and the offline cache warmer (LOW,
// background) so both build the character list identically.
async function fetchCharacters(vnId, priority = PRI.HIGH) {
  const d = await vndbFetch('character', {
    filters: ['vn', '=', ['id', '=', vnId]],
    fields: 'id, name, image.url, image.sexual, vns.role, vns.id',
    results: 100,
  }, { priority });
  // Show the whole cast, ordered by importance (main → primary → side → appears).
  const rank = { main: 0, primary: 1, side: 2, appears: 3 };
  return (d.results || [])
    .map(c => {
      const v = (c.vns || []).find(x => x.id === vnId) || {};
      return { id: c.id, name: c.name, image: c.image?.url || null, sexual: c.image?.sexual || 0, role: v.role || '' };
    })
    .sort((a, b) => (rank[a.role] ?? 4) - (rank[b.role] ?? 4));
}

ipcMain.handle('vndb-characters', async (_e, vnId) => {
  if (!vnId) return [];
  const hit = charCache.get(vnId);
  if (hit && Date.now() - hit.ts < STEAM_TTL_MS) return hit.data;
  // A genuine fetch failure (timeout/rate-limit) is left to propagate/reject —
  // swallowing it here made it indistinguishable from "this title genuinely has
  // no characters", so the renderer could never show a real retry state.
  const d = await vndbFetch('character', {
    filters: ['vn', '=', ['id', '=', vnId]],
    fields: 'id, name, image.url, image.sexual, vns.role, vns.id',
    results: 100,
  }, { priority: PRI.HIGH });
  // Show the whole cast, ordered by importance (main → primary → side → appears).
  const rank = { main: 0, primary: 1, side: 2, appears: 3 };
  const chars = (d.results || [])
    .map(c => {
      const v = (c.vns || []).find(x => x.id === vnId) || {};
      return { id: c.id, name: c.name, image: c.image?.url || null, sexual: c.image?.sexual || 0, role: v.role || '' };
    })
    .sort((a, b) => (rank[a.role] ?? 4) - (rank[b.role] ?? 4));
  charCache.set(vnId, { data: chars, ts: Date.now() });
  return chars;
});

ipcMain.handle('steam-appdetails', async (_e, vnId) => {
  if (!vnId) return null;
  const cached = steamCache.get(vnId);
  if (cached && (Date.now() - cached.ts) < STEAM_TTL_MS) return cached.data;

  let data = null;
  // A genuine VNDB failure here (via storeLinksForVn) is left to propagate/reject —
  // it means the request itself failed, not that this title has no Steam page.
  const links = await storeLinksForVn(vnId);
  const jastUrl = links.jastUrl;
  const appId = links.steamAppId;
  if (appId) {
    // Steam's OWN API having a hiccup is a separate, non-fatal concern (VNDB
    // already succeeded above) — still fall back gracefully here, don't reject.
    try {
      const r = await fetchWithTimeout(`https://store.steampowered.com/api/appdetails?appids=${appId}&l=english`, {}, 12000);
      if (r.ok) {
        const j = await r.json();
        const entry = j && j[appId];
        if (entry && entry.success && entry.data) {
          const shots = (entry.data.screenshots || [])
            .map(s => ({ thumb: s.path_thumbnail, full: s.path_full }))
            .filter(s => s.full);
          data = {
            appId,
            storeUrl: `https://store.steampowered.com/app/${appId}/`,
            name: entry.data.name || null,
            screenshots: shots,
          };
        }
      }
    } catch {}
    // A link existed but Steam returned nothing usable (e.g. age-gated adult
    // page): still expose the store link so the button shows.
    if (!data) data = { appId, storeUrl: `https://store.steampowered.com/app/${appId}/`, name: null, screenshots: [] };
  }

  if (data) data.jastUrl = jastUrl;
  else if (jastUrl) data = { appId: null, storeUrl: null, name: null, screenshots: [], jastUrl };

  steamCache.set(vnId, { data, ts: Date.now() });
  return data;
});

// Per-id detail cache so reopening a modal / a backfill pass doesn't refetch.
// `background:true` (used by backfill) runs at LOW priority so it yields to the
// user's browse/modal requests.
const vnDetailCache = new Map(); // id -> { data, ts }
const VN_DETAIL_TTL = 30 * 60 * 1000; // 30 min
ipcMain.handle('vndb-get', async (_e, id, { background = false } = {}) => {
  const hit = vnDetailCache.get(id);
  if (hit && Date.now() - hit.ts < VN_DETAIL_TTL) return hit.data;
  const data = await vndbVN({
    filters: ['id', '=', id],
    fields: DETAIL_FIELDS,
    results: 1,
  }, { priority: background ? PRI.LOW : PRI.HIGH });
  const vn = data?.results?.[0];
  if (vn && isBlockedVn(vn)) return null;
  vnDetailCache.set(id, { data, ts: Date.now() });
  return data;
});

ipcMain.handle('vndb-browse', async (_e, sort, opts = {}) =>
  filterBlockedFromResults(await vndbVN(buildVnQuery(sort, {
    page: opts.page || 1,
    yearFrom: opts.yearFrom, yearTo: opts.yearTo,
    ratingMin: opts.ratingMin, length: opts.length, devSearch: opts.devSearch, devId: opts.devId, tagId: opts.tagId, tagIds: opts.tagIds,
    screenshotsOnly: opts.screenshotsOnly,
  }), { priority: PRI.HIGH }), { screenshotsOnly: opts.screenshotsOnly, tagIds: normalizeTagIds(opts.tagId, opts.tagIds) }));

// "Top Rated" uses an IMDb-style weighted ranking instead of raw average, so a
// 9.0 with 16k votes outranks a 9.0 with 141 votes. We fetch a pool of the
// highest-rated titles and re-rank them by:
//   WR = (v/(v+m))·R + (m/(v+m))·C
// where v = votecount, R = raw rating, m = vote weight, C = global mean.
const WR_M = 1000;   // votes needed before a title mostly "owns" its rating
const WR_C = 65;     // pulled toward this (≈ global VN average) when low-vote
// Cache top-rated pools by filter signature so re-entering Browse or toggling a
// filter back to a prior state is instant and doesn't re-hit VNDB (429 defence).
const topRatedCache = new Map();
const TOP_RATED_TTL = 5 * 60 * 1000;
ipcMain.handle('vndb-top-rated', async (_e, opts = {}) => {
  const { yearFrom, yearTo, ratingMin, length, devSearch, devId, tagId, tagIds, screenshotsOnly } = opts;
  const key = JSON.stringify({ yearFrom, yearTo, ratingMin, length, devSearch, devId, tagId, tagIds, screenshotsOnly });
  const hit = topRatedCache.get(key);
  if (hit && Date.now() - hit.ts < TOP_RATED_TTL) return { results: hit.results };

  const pool = [];
  // Up to 8 pages keeps Top Rated usable after mandatory content filtering.
  // OR (simpleFloor) keeps each query cheap — together this avoids the throttling.
  for (let page = 1; page <= 8 && pool.length < 240; page++) {
    const body = buildVnQuery('rating', { page, yearFrom, yearTo, ratingMin, length, devSearch, devId, tagId, tagIds, simpleFloor: true, screenshotsOnly });
    body.results = 100;
    let data;
    // Let a page-1 failure (network / VNDB down / rate-limit) propagate so the UI
    // shows a real error instead of a misleading "Nothing to show". Once we have
    // some results, a later page failing just ends pagination.
    try { data = await vndbVN(body, { priority: PRI.HIGH }); }
    catch (e) { if (page === 1) throw e; break; }
    const raw = data.results || [];
    const r = raw.filter(vn =>
      !isBlockedVn(vn) && (!screenshotsOnly || hasScreenshot(vn)) && hasAllTags(vn, normalizeTagIds(tagId, tagIds)));
    pool.push(...r);
    if (raw.length < 100 || !data.more) break;
  }
  for (const v of pool) {
    const R = v.rating || 0, vc = v.votecount || 0;
    v.weighted = (vc / (vc + WR_M)) * R + (WR_M / (vc + WR_M)) * WR_C;
  }
  pool.sort((a, b) => b.weighted - a.weighted);
  topRatedCache.set(key, { ts: Date.now(), results: pool });
  return { results: pool };
});

// ── Store read ────────────────────────────────────────────────────────────────
const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

// Auto-transition: a "reading" title untouched for 30+ days becomes "paused".
function applyAutoPause(store) {
  let changed = false;
  const now = Date.now();
  for (const e of Object.values(store)) {
    if (e.status === 'reading' && e.last_played && (now - e.last_played) > THIRTY_DAYS) {
      e.status = 'paused';
      changed = true;
    }
  }
  return changed;
}

ipcMain.handle('entries-get-all', () => {
  const store = readStore();
  if (applyAutoPause(store)) writeStore(store);
  return Object.values(store);
});

// Enrich an existing entry's metadata (year, dev, length, alttitle) without
// touching library/wishlist/status/playtime. Used for lazy backfill.
ipcMain.handle('entry-enrich', (_e, meta) => {
  if (!meta || !meta.id) return false;
  const store = readStore();
  const e = store[meta.id];
  if (!e) return false;
  let changed = false;
  if (meta.title_en   !== undefined && e.title_en   !== meta.title_en)   { e.title_en = meta.title_en; changed = true; }
  if (meta.title_ja   !== undefined && e.title_ja   !== meta.title_ja)   { e.title_ja = meta.title_ja; changed = true; }
  if (meta.title_orig != null       && e.title_orig !== meta.title_orig) { e.title_orig = meta.title_orig; changed = true; }
  if (meta.alttitle       != null && e.alttitle       !== meta.alttitle)       { e.alttitle = meta.alttitle; changed = true; }
  if (meta.released       != null && e.released       !== meta.released)       { e.released = meta.released; changed = true; }
  if (meta.developer      != null && e.developer      !== meta.developer)      { e.developer = meta.developer; changed = true; }
  if (meta.length_minutes != null && e.length_minutes !== meta.length_minutes) { e.length_minutes = meta.length_minutes; changed = true; }
  if (meta.length        != null && e.length        !== meta.length)        { e.length        = meta.length;        changed = true; }
  if (meta.description    != null && !e.description)                           { e.description = meta.description; changed = true; }
  if (meta.nsfw           != null && e.nsfw !== meta.nsfw)                     { e.nsfw = meta.nsfw; changed = true; }
  // Track which detection-rule version computed the flag, so a rule change
  // re-checks every entry exactly once.
  if (meta.nsfwRuleVersion != null && e.nsfwRuleVersion !== meta.nsfwRuleVersion) {
    e.nsfwRuleVersion = meta.nsfwRuleVersion; changed = true;
  }
  // Store the entry's top content tag names so the library can be filtered by tag
  // (kept small — top ~20 by strength — so entries.json doesn't balloon).
  if (Array.isArray(meta.tags) && JSON.stringify(meta.tags) !== JSON.stringify(e.tags || [])) {
    e.tags = meta.tags; changed = true;
  }
  if (Array.isArray(meta.extlinks)) { e.extlinks = meta.extlinks; changed = true; }
  if (changed) writeStore(store);
  return changed;
});

// ── List membership ───────────────────────────────────────────────────────────
ipcMain.handle('entry-add-to-list', (_e, meta, list) => {
  if (list !== 'library' && list !== 'wishlist' && list !== 'wishlistPrivate') throw new Error('bad list');
  const store = readStore();
  const entry = ensureEntry(store, meta);
  entry[list] = true;
  if (list === 'library') { entry.excluded = false; entry.library_at = Date.now(); }
  if (list === 'wishlist' || list === 'wishlistPrivate') entry.wishlist_at = Date.now();
  writeStore(store);
  return true;
});

ipcMain.handle('entry-remove-from-list', (_e, id, list) => {
  if (list !== 'library' && list !== 'wishlist' && list !== 'wishlistPrivate') throw new Error('bad list');
  const store = readStore();
  if (store[id]) {
    store[id][list] = false;
    if (list === 'library') { store[id].exe_path = null; store[id].excluded = false; store[id].library_at = Date.now(); }
    if (list === 'wishlist' || list === 'wishlistPrivate') store[id].wishlist_at = Date.now();
    // If no longer in any list, delete offline cache to reclaim storage.
    const e = store[id];
    if (!e.library && !e.wishlist && !e.wishlistPrivate) deleteEntryCache(id);
    pruneIfOrphan(store, id);
    writeStore(store);
  }
  return true;
});

// Hide a browse/search result so it stops showing up in discovery. Creates a
// lightweight entry flagged hidden (kept out of library/wishlist).
ipcMain.handle('entry-hide', (_e, meta) => {
  const store = readStore();
  const entry = ensureEntry(store, meta);
  entry.hidden = true;
  writeStore(store);
  return true;
});

ipcMain.handle('entry-unhide', (_e, id) => {
  const store = readStore();
  if (store[id]) {
    store[id].hidden = false;
    pruneIfOrphan(store, id); // drop it entirely if it was only ever a hidden stub
    writeStore(store);
  }
  return true;
});

// Exclude an entry from library view (soft hide)
ipcMain.handle('library-exclude', (_e, id) => {
  const store = readStore();
  if (store[id]) { store[id].excluded = true; writeStore(store); }
  return true;
});

// Un-exclude (bring back) an entry
ipcMain.handle('library-unexclude', (_e, id) => {
  const store = readStore();
  if (store[id]) { store[id].excluded = false; writeStore(store); }
  return true;
});

ipcMain.handle('library-add-scanned', (_e, meta, exePath) => {
  const store = readStore();
  const entry = ensureEntry(store, meta);
  entry.library   = true;
  entry.exe_path  = exePath || null;
  entry.excluded  = false;
  if (!entry.status) entry.status = 'unplayed';
  writeStore(store);
  return true;
});

ipcMain.handle('library-update-status', (_e, id, status) => {
  const store = readStore();
  const e = store[id];
  if (e) {
    const prev = e.status;
    e.status = status;
    e.status_at = Date.now();
    const now = e.status_at;
    // Track when a title was started / finished.
    if ((status === 'reading' || status === 'finished') && !e.started_at) e.started_at = now;
    if (status === 'finished') e.finished_at = now;
    else if (prev === 'finished' && status !== 'finished') e.finished_at = null;
    writeStore(store);
  }
  return true;
});

// Manual reading sessions can opt into counting toward a title's playtime. The
// two numbers are stored separately (playtime is accrued in ticks by the poller,
// sessions live in settings), so the adjustment has to be applied as a delta —
// adding on create, the difference on edit, subtracting on delete.
ipcMain.handle('library-adjust-playtime', (_e, id, deltaSeconds, playedAt) => {
  const store = readStore();
  const e = store[id];
  if (!e) return false;
  const delta = Math.round(Number(deltaSeconds) || 0);
  if (!delta) return true;
  // Never let a subtraction push a title's total below zero.
  e.playtime_seconds = Math.max(0, (e.playtime_seconds || 0) + delta);
  // Only move "last played" forward — a backfilled old session shouldn't make a
  // title look less recently read than it actually is.
  if (delta > 0 && Number.isFinite(playedAt) && playedAt > (e.last_played || 0)) e.last_played = playedAt;
  if (delta > 0 && !e.started_at) e.started_at = playedAt || Date.now();
  writeStore(store);
  return true;
});

ipcMain.handle('library-update-exe', (_e, id, exePath) => {
  const store = readStore();
  if (store[id]) { store[id].exe_path = exePath || null; writeStore(store); }
  return true;
});

// ── Playtime: launch with tracking ───────────────────────────────────────────
ipcMain.handle('launch-vn', (_e, exePath, id) => {
  if (!IS_WIN && exePath && !fs.existsSync(exePath) && steamInstallDir(exePath)) {
    // Linux: Steam replaced the recorded exe (e.g. switched Proton ↔ native build).
    // The game still launches through Steam by app id, and the saved path is
    // repointed at whatever the install folder now contains.
    const appId = findSteamAppId(exePath);
    if (appId) {
      const fresh = pickMainExe(steamInstallDir(exePath));
      if (fresh && id) {
        const store = readStore();
        if (store[id]) { store[id].exe_path = fresh; writeStore(store); }
        debugLog(`EXE-REPAIRED id=${id} old="${exePath}" new="${fresh}"`);
      }
      if (id) launchTimes.set(id, Date.now());
      try { shell.openExternal('steam://rungameid/' + appId); } catch {}
      return true;
    }
  }
  if (!exePath || !fs.existsSync(exePath)) throw new Error('Executable not found');
  // Don't double-launch
  if (id && runningVNs.has(id)) return true;
  // Auto-advance status: unplayed/paused → reading on launch.
  if (id) {
    const store = readStore();
    if (store[id] && (store[id].status === 'unplayed' || store[id].status === 'paused')) {
      store[id].status = 'reading';
      writeStore(store);
    }
    // Mark launch time so the poller can backfill startup time (Steam/engine boot).
    launchTimes.set(id, Date.now());
  }
  // Steam game → launch through the Steam client; the poller tracks playtime.
  const appId = findSteamAppId(exePath);
  if (appId) { try { shell.openExternal('steam://rungameid/' + appId); } catch {} return true; }

  let proc;
  if (!IS_WIN && /\.exe$/i.test(exePath)) {
    // A Windows game on Linux: run it through Wine. (Steam titles already went
    // through the Steam client above, which applies Proton itself.)
    const wine = findOnPath('wine');
    if (!wine) throw new Error('Wine is needed to run Windows games on Linux. Install Wine, or add the game to Steam and run it with Proton.');
    proc = spawn(wine, [exePath], { cwd: path.dirname(exePath), detached: true, stdio: 'ignore' });
  } else {
    proc = spawn(exePath, [], { cwd: path.dirname(exePath), detached: true, stdio: 'ignore' });
  }
  // On Linux a failed spawn (e.g. a native binary without the executable bit)
  // arrives as an 'error' event, which would crash the main process if unhandled.
  if (!IS_WIN) proc.on('error', err => { debugLog(`LAUNCH-ERROR id=${id} ${err && err.message}`); if (id) runningVNs.delete(id); });
  debugLog(`LAUNCH id=${id} exe="${exePath}" spawnedPid=${proc.pid}`);
  if (id) runningVNs.set(id, { proc, startTime: Date.now() });
  // Playtime is handled by the process-detection poller (pollRunningGames), which
  // also catches games launched outside Tsundoku (e.g. via Steam). We only clean
  // up the proc handle here so the Stop button can kill what we launched.
  proc.on('exit', () => { if (id) runningVNs.delete(id); });
  proc.unref();
  // Some VNs ship a bootstrapper exe that immediately hands off to the real
  // engine binary as a child process and exits — often faster than the normal
  // 5s poll interval, so seenPidTrees never gets a chance to anchor onto it.
  // Burst-poll right after launch to catch that handoff while the bootstrapper
  // (or its freshly-spawned child) is still visible.
  for (const delay of [400, 1000, 2000, 3500]) setTimeout(pollRunningGames, delay);
  return true;
});

ipcMain.handle('is-vn-running', (_e, id) => runningVNs.has(id) || autoTracking.has(id));

ipcMain.handle('stop-vn', (_e, id) => {
  const store = readStore();
  const e = store[id];
  const now = Date.now();
  const runningEntry = runningVNs.get(id);
  const trackedFamily = seenPidTrees.get(id); // last-known live pids, incl. any bootstrapper hand-off
  debugLog(`STOP-VN id=${id} runningEntryPid=${runningEntry ? runningEntry.proc.pid : null} trackedFamily=[${trackedFamily ? [...trackedFamily].join(',') : ''}] exe="${e && e.exe_path}"`);
  if (!IS_WIN) {
    // Gather everything that belongs to the game:
    //  - the pids seen alive for it (incl. a bootstrapper's hand-off),
    //  - for Steam games, every process Steam started for that app — the game plus
    //    Proton's wineserver/wrapper processes, which otherwise linger and keep
    //    Steam showing it as "Running" so it can't be relaunched right away,
    //  - failing those, the process group we spawned, or anything from its folder/exe.
    const pids = new Set(trackedFamily || []);
    const appId = e && e.exe_path ? findSteamAppId(e.exe_path) : null;
    if (appId) for (const pid of pidsForSteamApp(appId)) pids.add(pid);
    if (!pids.size && runningEntry && runningEntry.proc.pid) pids.add(-runningEntry.proc.pid);
    if (!pids.size && e && e.exe_path) {
      let want = e.exe_path;
      try { want = fs.realpathSync(want); } catch {}
      want = exePathKey(want);
      const dir = steamInstallDir(e.exe_path);
      for (const pr of listProcessesLinux()) {
        if (!pr.path) continue;
        if (exePathKey(pr.path) === want || (dir && pr.path.startsWith(dir + '/'))) pids.add(pr.pid);
      }
    }
    pids.delete(process.pid);
    debugLog(`STOP-VN-LINUX id=${id} appId=${appId} pids=[${[...pids].join(',')}]`);
    // Nothing found: report it, so the UI can say so instead of silently no-op'ing.
    if (!pids.size) return false;
    // Ask nicely first so the game can save/clean up, then force whatever's left.
    for (const pid of pids) { try { process.kill(pid, 'SIGTERM'); } catch {} }
    setTimeout(() => {
      for (const pid of pids) {
        try { process.kill(pid, 0); process.kill(pid, 'SIGKILL'); } catch {} // kill(pid, 0) = still alive?
      }
    }, 4000);
    if (autoTracking.has(id)) finalizeVnStop(id, e, now);
    runningVNs.delete(id);
    return true;
  }
  if (trackedFamily && trackedFamily.size) {
    // Most precise: kill the exact pids we've actually seen alive for this VN
    // (covers the case where a bootstrapper exe already exited and only its
    // spawned child — the real game — is left running).
    const psKill = 'Stop-Process -Id ' + [...trackedFamily].join(',') + ' -Force -ErrorAction SilentlyContinue';
    try { execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', psKill], { windowsHide: true }, () => {}); } catch {}
  } else if (runningEntry) {
    // Kill by PID tree (/T) rather than proc.kill(), which only signals the exact
    // process we spawned — if that exe is itself a launcher that spawned the real
    // game as a child, proc.kill() alone leaves the game running.
    try { execFile('taskkill', ['/PID', String(runningEntry.proc.pid), '/F', '/T'], { windowsHide: true }, () => {}); } catch {}
  } else if (e && e.exe_path) {
    // Auto-detected game: kill by FULL PATH (not just image name) so a generic
    // exe name shared with another library entry can't get force-stopped by mistake.
    const exePath = e.exe_path;
    const psKill = `Get-Process | Where-Object { $_.Path -and ($_.Path -ieq '${exePath.replace(/'/g, "''")}') } | Stop-Process -Force`;
    try { execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', psKill], { windowsHide: true }, () => {}); } catch {}
  } else {
    return false;
  }
  // Don't wait for the next poll tick to confirm — reflect "stopped" in Tsundoku's
  // own state right away, since the user just explicitly asked it to stop.
  if (autoTracking.has(id)) finalizeVnStop(id, e, now);
  runningVNs.delete(id);
  return true;
});

// Auto-start (launch hidden at Windows login) toggle.
ipcMain.handle('set-auto-start', (_e, enabled) => {
  const s = readSettings();
  s.startWithWindows = !!enabled;
  writeSettings(s);
  applyAutoStart(!!enabled);
  return true;
});

// ── Settings IPC ──────────────────────────────────────────────────────────────
ipcMain.handle('get-settings', () => readSettings());

ipcMain.handle('write-setting', (_e, key, value) => {
  const s = readSettings();
  s[key] = value;
  if (SYNC_PREF_KEYS.includes(key)) s.preferencesAt = Date.now();
  if (SYNC_APPEARANCE_KEYS.includes(key)) s.paletteAt = Date.now();
  writeSettings(s);
  if (key === 'uiLang') buildTrayMenu(); // relabel the tray menu in the new language
  return true;
});

// ── Privacy lock (Private wishlist) ────────────────────────────────────────────
// The PIN is optional — most of the time this is just a "click to reveal" shield
// for glancing away from the screen, not real access control. When a PIN is set
// we only ever store/compare its sha256 hash, never the plaintext.
const hashPin = pin => crypto.createHash('sha256').update(String(pin)).digest('hex');

ipcMain.handle('privacy-get-info', () => {
  const s = readSettings();
  return {
    lockEnabled: !!s.privacyLockEnabled,
    hasPin:      !!s.privacyPinHash,
    unlockMins:  s.privacyUnlockMins || 0,
  };
});

ipcMain.handle('privacy-set-lock-enabled', (_e, enabled) => {
  const s = readSettings();
  s.privacyLockEnabled = !!enabled;
  writeSettings(s);
  return true;
});

ipcMain.handle('privacy-set-unlock-mins', (_e, mins) => {
  const s = readSettings();
  s.privacyUnlockMins = Number(mins) || 0;
  writeSettings(s);
  return true;
});

ipcMain.handle('privacy-set-pin', (_e, pin) => {
  const s = readSettings();
  s.privacyPinHash = pin ? hashPin(pin) : null;
  writeSettings(s);
  return true;
});

ipcMain.handle('privacy-verify-pin', (_e, pin) => {
  const s = readSettings();
  if (!s.privacyPinHash) return true;
  return hashPin(pin) === s.privacyPinHash;
});

function getScanDirs(s) {
  const dirs = Array.isArray(s.scanDirs) ? s.scanDirs.slice() : [];
  if (!dirs.length && s.scanDir) dirs.push(s.scanDir);
  return dirs;
}

ipcMain.handle('add-scan-dir', async () => {
  const r = await dialog.showOpenDialog({
    title: mt('Select a folder that contains your VN folders'),
    properties: ['openDirectory'],
  });
  if (r.canceled) return null;
  const s = readSettings();
  const dirs = getScanDirs(s);
  const dir = r.filePaths[0];
  if (!dirs.includes(dir)) dirs.push(dir);
  s.scanDirs = dirs;
  writeSettings(s);
  return dirs;
});

ipcMain.handle('remove-scan-dir', (_e, dir) => {
  const s = readSettings();
  s.scanDirs = getScanDirs(s).filter(d => d !== dir);
  writeSettings(s);
  return s.scanDirs;
});

// ── File / folder pickers ─────────────────────────────────────────────────────
ipcMain.handle('pick-exe', async () => {
  const r = await dialog.showOpenDialog({
    title: mt('Select VN Executable'),
    filters: IS_WIN
      ? [{ name: 'Executable', extensions: ['exe'] }]
      : [{ name: 'Windows game (.exe)', extensions: ['exe'] }, { name: 'All files', extensions: ['*'] }],
    properties: ['openFile'],
  });
  return r.canceled ? null : r.filePaths[0];
});

// ── Backup: export / import library ───────────────────────────────────────────
// Export writes a portable snapshot of every entry. Import merges a snapshot into
// the local store but NEVER touches the local exe_path — install paths are always
// per-PC. Library membership, status, playtime, last_played, ratings and metadata
// DO travel between machines (a title not installed here just shows "not on device").
ipcMain.handle('export-data', async () => {
  const ts = new Date().toISOString().slice(0, 10);
  const r = await dialog.showSaveDialog({
    title: mt('Export Tsundoku library'),
    defaultPath: `tsundoku-backup-${ts}.json`,
    filters: [{ name: 'Tsundoku backup', extensions: ['json'] }],
  });
  if (r.canceled || !r.filePath) return { ok: false };
  const entries = Object.values(readStore());
  const exportSettings = { ...readSettings() };
  delete exportSettings.vndbToken;          // never write the private API token into a backup file
  delete exportSettings.privacyPinHash;     // never write the privacy PIN into a backup file
  delete exportSettings.privacyLockEnabled; // lock config is per-device, not part of the library backup
  delete exportSettings.privacyUnlockMins;
  const payload = {
    type: 'tsundoku-backup', version: 2,
    exportedAt: Date.now(), appVersion: app.getVersion(),
    count: entries.length, entries,
    settings: exportSettings, // appearance + preferences (theme/palette/auto times live here too)
  };
  try {
    fs.writeFileSync(r.filePath, JSON.stringify(payload, null, 2), 'utf8');
    return { ok: true, count: entries.length, path: r.filePath };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('import-data', async () => {
  const r = await dialog.showOpenDialog({
    title: mt('Import Tsundoku library'),
    filters: [{ name: 'Tsundoku backup', extensions: ['json'] }],
    properties: ['openFile'],
  });
  if (r.canceled || !r.filePaths[0]) return { ok: false };
  let data;
  try { data = JSON.parse(fs.readFileSync(r.filePaths[0], 'utf8')); }
  catch (err) { return { ok: false, error: 'Could not read file: ' + err.message }; }

  const incoming = Array.isArray(data) ? data
    : (data && Array.isArray(data.entries) ? data.entries
    : (data && typeof data === 'object' ? Object.values(data).filter(v => v && v.id) : null));
  if (!incoming || !incoming.length) return { ok: false, error: 'Not a valid Tsundoku backup file.' };

  const store = readStore();
  let added = 0, updated = 0;
  for (const imp of incoming) {
    if (!imp || !imp.id) continue;
    const local = store[imp.id];
    if (!local) {
      // New on this PC: take everything EXCEPT the install path.
      store[imp.id] = { ...imp, exe_path: null, added_at: imp.added_at || Date.now() };
      added++;
    } else {
      // Merge: keep LOCAL exe_path, never lose playtime, keep the latest play.
      local.library  = local.library  || !!imp.library;
      local.wishlist = local.wishlist || !!imp.wishlist;
      local.wishlistPrivate = local.wishlistPrivate || !!imp.wishlistPrivate;
      if (imp.status && (!local.status || local.status === 'unplayed')) local.status = imp.status;
      local.playtime_seconds = Math.max(local.playtime_seconds || 0, imp.playtime_seconds || 0);
      const plays = [local.last_played, imp.last_played].filter(v => v != null);
      local.last_played = plays.length ? plays.reduce((a, b) => (a > b ? a : b)) : null;
      // Keep the earliest start and an existing finish (else take the incoming one).
      const starts = [local.started_at, imp.started_at].filter(v => v != null);
      if (starts.length) local.started_at = Math.min(...starts);
      if (local.finished_at == null && imp.finished_at != null) local.finished_at = imp.finished_at;
      if (imp.hidden) local.hidden = true;
      if (imp.rating != null && local.rating == null) local.rating = imp.rating;
      // Backfill any metadata missing locally.
      for (const k of ['title', 'alttitle', 'image', 'description', 'released', 'developer', 'length_minutes', 'nsfw']) {
        if ((local[k] == null || local[k] === '') && imp[k] != null) local[k] = imp[k];
      }
      updated++;
    }
  }
  writeStore(store);

  // Restore appearance + preferences from the backup. Whitelisted prefs are taken from
  // the backup; cumulative data (sessions, achievements, blocked tags, collections) is
  // MERGED so it survives a restore. Machine-specific keys (scan folders, autostart,
  // API token) stay local.
  let settingsApplied = false;
  if (data && data.settings && typeof data.settings === 'object') {
    const PREF_KEYS = ['themeMode', 'palette', 'autoLight', 'autoDark', 'autoSource', 'cardSize', 'zoom',
      'titleLang', 'nsfwHideLibrary', 'nsfwBlurLibrary', 'nsfwBlurBrowse',
      'nsfwBlurLibraryImages', 'nsfwBlurBrowseImages', 'browseNsfwFilter',
      'extremeContentWarnings', 'extremeContentShowWarning', 'hiddenTagsEnabled',
      'showExcluded', 'minimizeOnClose', 'importPriority', 'vndbUsername'];
    const local = readSettings();
    for (const k of PREF_KEYS) {
      if (data.settings[k] !== undefined) { local[k] = data.settings[k]; settingsApplied = true; }
    }
    // Cumulative stats are MERGED (not overwritten) so reading sessions and
    // achievements — and the dates they were earned — survive a backup/restore and
    // combine across PCs rather than being lost.
    const imp = data.settings;
    if (Array.isArray(imp.sessions) && imp.sessions.length) {
      const merged = Array.isArray(local.sessions) ? local.sessions.slice() : [];
      const seen = new Set(merged.map(s => `${s.vnId}|${s.endedAt}`));
      for (const s of imp.sessions) {
        const key = `${s.vnId}|${s.endedAt}`;
        if (!seen.has(key)) { merged.push(s); seen.add(key); }
      }
      merged.sort((a, b) => (a.endedAt || 0) - (b.endedAt || 0));
      local.sessions = merged;
      settingsApplied = true;
    }
    if (imp.achievements && typeof imp.achievements === 'object') {
      const merged = { ...(local.achievements || {}) };
      for (const [id, v] of Object.entries(imp.achievements)) {
        if (!merged[id]) merged[id] = v;                       // earned only in the backup
        else if (v?.unlockedAt && merged[id]?.unlockedAt)      // earned on both → keep the earliest date
          merged[id] = { ...merged[id], unlockedAt: Math.min(merged[id].unlockedAt, v.unlockedAt) };
      }
      local.achievements = merged;
      settingsApplied = true;
    }
    // Blocked tags + collections: merge by id (union) so they survive a restore and
    // combine across PCs instead of being dropped.
    if (Array.isArray(imp.hiddenTags) && imp.hiddenTags.length) {
      const merged = Array.isArray(local.hiddenTags) ? local.hiddenTags.slice() : [];
      const seen = new Set(merged.map(t => t && t.id));
      for (const t of imp.hiddenTags) if (t && t.id && !seen.has(t.id)) { merged.push(t); seen.add(t.id); }
      local.hiddenTags = merged;
      settingsApplied = true;
    }
    if (Array.isArray(imp.collections) && imp.collections.length) {
      const merged = Array.isArray(local.collections) ? local.collections.slice() : [];
      const byId = new Map(merged.map(c => [c.id, c]));
      for (const c of imp.collections) {
        if (!c || !c.id) continue;
        const ex = byId.get(c.id);
        if (!ex) { merged.push(c); byId.set(c.id, c); }
        else ex.vnIds = [...new Set([...(ex.vnIds || []), ...(c.vnIds || [])])]; // union members
      }
      local.collections = merged;
      settingsApplied = true;
    }
    if (settingsApplied) writeSettings(local);
  }
  return { ok: true, added, updated, settingsApplied };
});

// ── Device sync (shared folder) ───────────────────────────────────────────────
ipcMain.handle('sync-get-info', () => {
  const s = readSettings();
  return { connected: !!s.syncFolder, folder: s.syncFolder || null, lastSyncAt: s.lastSyncAt || null };
});

ipcMain.handle('sync-set-folder', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({ properties: ['openDirectory'] });
  if (canceled || !filePaths[0]) return { ok: false };
  const folder = filePaths[0];
  // Stop watching old folder
  watchSyncFolder(null);
  const s = readSettings();
  s.syncFolder = folder;
  writeSettings(s);
  // Merge existing sync file then write our combined state
  const p = path.join(folder, SYNC_FILENAME);
  if (fs.existsSync(p)) {
    try {
      const payload = JSON.parse(fs.readFileSync(p, 'utf8'));
      mergeFromPayload(payload, { triggerSync: false });
      if (win && !win.isDestroyed()) win.webContents.send('entries-changed');
    } catch {}
  }
  writeSyncFile();
  watchSyncFolder(folder);
  return { ok: true, folder };
});

ipcMain.handle('sync-clear-folder', () => {
  watchSyncFolder(null);
  const s = readSettings();
  delete s.syncFolder;
  delete s.lastSyncAt;
  writeSettings(s);
  return { ok: true };
});

ipcMain.handle('sync-now', () => { writeSyncFile(); return { ok: true }; });

// ── Offline cache (characters + covers + detail metadata) ─────────────────────
ipcMain.handle('get-cached-chars', (_e, id) => {
  try {
    const p = path.join(CHARS_DIR, `${id}.json`);
    if (!fs.existsSync(p)) return null;
    const data = JSON.parse(fs.readFileSync(p, 'utf8'));
    // Self-heal: an older build cached the empty array a FAILED fetch returned,
    // which then looked like a valid "this title has no characters" answer
    // forever. Drop those so the next online view re-caches for real.
    if (!Array.isArray(data) || !data.length) {
      try { fs.unlinkSync(p); } catch {}
      return null;
    }
    return data;
  } catch {}
  return null;
});

ipcMain.handle('cache-chars', (_e, id, chars) => {
  // Never persist an empty result — see the self-heal note above.
  if (!Array.isArray(chars) || !chars.length) return;
  try {
    fs.mkdirSync(CHARS_DIR, { recursive: true });
    fs.writeFileSync(path.join(CHARS_DIR, `${id}.json`), JSON.stringify(chars));
  } catch {}
});

// Detail metadata (screenshot list + resolved store links). The screenshot IMAGE
// files were already cached to disk, but WHICH screenshots exist only lived in
// memory — so after a restart or a failed refetch there was no way to know what
// to render, and the cached image files were unreachable. Persist that list too.
ipcMain.handle('get-cached-detail', (_e, id) => {
  try {
    const p = path.join(DETAIL_DIR, `${id}.json`);
    if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {}
  return null;
});

// Merged, not overwritten: screenshots and store links resolve from two separate
// requests that finish independently, so a plain write would race and clobber.
ipcMain.handle('cache-detail', (_e, id, patch) => {
  if (!patch || typeof patch !== 'object') return;
  try {
    const p = path.join(DETAIL_DIR, `${id}.json`);
    let cur = {};
    try { if (fs.existsSync(p)) cur = JSON.parse(fs.readFileSync(p, 'utf8')) || {}; } catch {}
    fs.mkdirSync(DETAIL_DIR, { recursive: true });
    fs.writeFileSync(p, JSON.stringify({ ...cur, ...patch }));
  } catch {}
});

function deleteEntryCache(id) {
  try { fs.unlinkSync(path.join(COVERS_DIR, id)); } catch {}
  try { fs.unlinkSync(path.join(CHARS_DIR, `${id}.json`)); } catch {}
  try { fs.unlinkSync(path.join(DETAIL_DIR, `${id}.json`)); } catch {}
}

ipcMain.handle('clear-offline-cache', (_e, id) => { deleteEntryCache(id); });

ipcMain.handle('clear-all-offline-cache', () => {
  for (const dir of [COVERS_DIR, CHARS_DIR, CHAR_IMG_DIR, SHOTS_DIR, DETAIL_DIR]) {
    try { for (const f of fs.readdirSync(dir)) fs.unlinkSync(path.join(dir, f)); } catch {}
  }
});

// ── Offline cache warming ─────────────────────────────────────────────────────
// Covers already cache on sight, but characters and screenshots only cached if
// you happened to open that particular title while online — so with no
// connection most of your library showed nothing. Fill those gaps in the
// background for titles you own, well spaced and at LOW priority so it yields to
// anything you're actively looking at. Runs once per title: anything already
// cached is skipped, so repeat launches are nearly free.
function cachedImagePath(dir, url) {
  return path.join(dir, crypto.createHash('sha1').update(url).digest('hex'));
}

async function prefetchToPath(dest, url) {
  if (!url || fs.existsSync(dest)) return;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 12000);
  let res;
  try { res = await net.fetch(url, { signal: ctrl.signal }); }
  finally { clearTimeout(t); }
  if (!res.ok) return;
  const buf = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
}

const prefetchImage = (dir, url) => url ? prefetchToPath(cachedImagePath(dir, url), url) : Promise.resolve();

// Returns false if the network looks down, so the caller can stop early instead
// of grinding through the whole library failing on every entry.
async function warmOneTitle(entry) {
  const id = entry.id;
  // Cover first — it's the one image every grid shows, and it's a single small
  // file. Keyed by vn id (not a URL hash) to match the cover:// handler.
  try { await prefetchToPath(path.join(COVERS_DIR, id), entry.image); } catch {}

  // Characters + their portraits.
  const charPath = path.join(CHARS_DIR, `${id}.json`);
  let chars = null;
  try {
    if (fs.existsSync(charPath)) {
      const d = JSON.parse(fs.readFileSync(charPath, 'utf8'));
      if (Array.isArray(d) && d.length) chars = d;
    }
  } catch {}
  if (!chars) {
    chars = await fetchCharacters(id, PRI.LOW);
    if (chars.length) {
      fs.mkdirSync(CHARS_DIR, { recursive: true });
      fs.writeFileSync(charPath, JSON.stringify(chars));
    }
  }
  for (const c of chars) {
    if (!c.image) continue;
    try { await prefetchImage(CHAR_IMG_DIR, c.image); } catch {}
    await new Promise(r => setTimeout(r, 60));
  }

  // Screenshot list + thumbnails. Full-size images stay on demand — they're much
  // larger and only needed if the lightbox is actually opened.
  const detPath = path.join(DETAIL_DIR, `${id}.json`);
  let shots = null;
  try {
    if (fs.existsSync(detPath)) {
      const d = JSON.parse(fs.readFileSync(detPath, 'utf8'));
      if (d && Array.isArray(d.screenshots)) shots = d.screenshots;
    }
  } catch {}
  if (!shots) {
    const data = await vndbVN({ filters: ['id', '=', id], fields: DETAIL_FIELDS, results: 1 }, { priority: PRI.LOW });
    const full = data?.results?.[0];
    if (!full) return true;
    shots = (full.screenshots || [])
      .filter(s => s && s.url)
      .map(s => ({ thumb: s.thumbnail || s.url, full: s.url, sexual: Number(s.sexual || 0) }));
    let cur = {};
    try { if (fs.existsSync(detPath)) cur = JSON.parse(fs.readFileSync(detPath, 'utf8')) || {}; } catch {}
    fs.mkdirSync(DETAIL_DIR, { recursive: true });
    fs.writeFileSync(detPath, JSON.stringify({ ...cur, screenshots: shots }));
  }
  for (const s of shots) {
    if (!s.thumb) continue;
    try { await prefetchImage(SHOTS_DIR, s.thumb); } catch {}
    await new Promise(r => setTimeout(r, 60));
  }
  return true;
}

let warmingCache = false;
async function warmOfflineCache() {
  if (warmingCache) return;
  warmingCache = true;
  let consecutiveFailures = 0;
  try {
    const store = readStore();
    const owned = Object.values(store)
      .filter(e => e && e.id && (e.library || e.wishlist || e.wishlistPrivate));
    for (const e of owned) {
      // Everything already on disk? Skip without touching the network at all.
      const coverDone = !e.image || fs.existsSync(path.join(COVERS_DIR, e.id));
      const charsDone = fs.existsSync(path.join(CHARS_DIR, `${e.id}.json`));
      let shotsDone = false;
      try {
        const p = path.join(DETAIL_DIR, `${e.id}.json`);
        shotsDone = fs.existsSync(p) && Array.isArray(JSON.parse(fs.readFileSync(p, 'utf8')).screenshots);
      } catch {}
      if (coverDone && charsDone && shotsDone) continue;

      try {
        await warmOneTitle(e);
        consecutiveFailures = 0;
      } catch {
        // Almost certainly offline (or VNDB is refusing). Give up for this run
        // rather than hammering a dead connection for the whole library.
        if (++consecutiveFailures >= 3) { debugLog('WARM-CACHE aborted — network unavailable'); return; }
      }
      await new Promise(r => setTimeout(r, 500));
    }
  } catch {}
  finally { warmingCache = false; }
}

// ── VNDB list import ──────────────────────────────────────────────────────────
// Fetch a VNDB user's public list and return the raw ulist items (with each VN's
// metadata inline). Resolution of username→id and pagination happen here; the
// renderer maps items to entries (so NSFW/title/dev logic stays in one place) and
// commits them via 'library-import-batch'. Re-runnable: it just refetches.
const ULIST_VN_FIELDS = [
  'vn.title', 'vn.alttitle', 'vn.titles.lang', 'vn.titles.title', 'vn.titles.official',
  'vn.image.url', 'vn.image.sexual', 'vn.description', 'vn.rating', 'vn.released',
  'vn.developers.id', 'vn.developers.name', 'vn.length_minutes', 'vn.tags.id', 'vn.tags.name', 'vn.tags.category', 'vn.tags.rating',
].join(', ');

ipcMain.handle('vndb-import-fetch', async (_e, opts = {}) => {
  const token   = String(opts.token || '').trim();
  const rawUser = String(opts.user || '').trim();
  // With a token we read the token owner's OWN list (including private labels); the
  // header is sent on every ulist call. Without one we read a public list by username.
  const authHeaders = token ? { Authorization: `token ${token}` } : {};
  let userId, username;
  if (token) {
    try {
      const ar = await net.fetch('https://api.vndb.org/kana/authinfo', { headers: authHeaders });
      if (ar.status === 401) return { ok: false, error: 'VNDB rejected that token (it needs “List read” permission).' };
      if (!ar.ok) return { ok: false, error: `VNDB auth failed (${ar.status}).` };
      const aj = await ar.json();
      userId = aj.id; username = aj.username;
    } catch (err) {
      return { ok: false, error: 'Could not reach VNDB: ' + err.message };
    }
  } else {
    if (!rawUser) return { ok: false, error: 'Enter a VNDB username, or paste a token for a private list.' };
    // Resolve username (or "u123") → canonical user id via the GET /user endpoint.
    try {
      const ur = await net.fetch(`https://api.vndb.org/kana/user?q=${encodeURIComponent(rawUser)}`);
      if (!ur.ok) return { ok: false, error: `VNDB user lookup failed (${ur.status}).` };
      const uj = await ur.json();
      const hit = uj && uj[rawUser];
      if (!hit) return { ok: false, error: `No VNDB user “${rawUser}”.` };
      userId = hit.id; username = hit.username;
    } catch (err) {
      return { ok: false, error: 'Could not reach VNDB: ' + err.message };
    }
  }
  // Page through the list (100/page, cap at 5000 to stay sane).
  const items = [];
  try {
    for (let page = 1; page <= 50; page++) {
      const j = await vndbFetch('ulist', {
        user: userId,
        fields: `id, started, finished, labels.id, labels.label, ${ULIST_VN_FIELDS}`,
        sort: 'added', reverse: true, results: 100, page,
      }, { priority: PRI.HIGH, headers: authHeaders });
      if (Array.isArray(j.results)) items.push(...j.results);
      if (!j.more) break;
    }
  } catch (err) {
    return { ok: false, error: 'VNDB list fetch failed: ' + err.message };
  }
  return { ok: true, userId, username, items };
});

// Commit a batch of mapped import entries in a single store write. Each item:
// { meta, list: 'library'|'wishlist', status?, started_at?, finished_at? }.
// Conflict resolution follows the "When importing, prioritize" setting:
//   vndb     → the VNDB value wins for status + dates whenever it has one
//   tsundoku → the existing local value is kept; VNDB only fills blanks
// Either way, playtime / last-played / exe path are always left untouched, and a
// blank VNDB value never erases a local one.
ipcMain.handle('library-import-batch', (_e, batch) => {
  if (!Array.isArray(batch)) return { added: 0, updated: 0 };
  const store = readStore();
  const vndbWins = (readSettings().importPriority || 'vndb') !== 'tsundoku';
  let added = 0, updated = 0;
  const counts = { reading: 0, finished: 0, paused: 0, dropped: 0, unplayed: 0, wishlist: 0 };
  for (const it of batch) {
    if (!it || !it.meta || !it.meta.id) continue;
    if (isBlockedVn(it.meta)) continue;
    const existed = !!store[it.meta.id];
    const e = ensureEntry(store, it.meta);
    if (it.list === 'blacklist') {
      // VNDB Blacklist → Tsundoku hidden. Don't add it to library/wishlist.
      e.hidden = true;
      counts.blacklist = (counts.blacklist || 0) + 1;
      if (existed) updated++; else added++;
      continue;
    }
    e.hidden = false; // an explicit library/wishlist import un-hides a hidden title
    if (it.list === 'wishlist') {
      // Respect a deliberate private placement: if it's already in the private
      // wishlist, leave it there rather than also surfacing it on the public one.
      if (!e.wishlistPrivate) e.wishlist = true;
      counts.wishlist++;
    } else {
      e.library = true;
      e.excluded = false;
      // Owning/reading a title supersedes wishing for it — drop it from both wishlists.
      e.wishlist = false;
      e.wishlistPrivate = false;
      if (it.status && (vndbWins || !e.status || e.status === 'unplayed')) e.status = it.status;
      counts[e.status] = (counts[e.status] || 0) + 1;
    }
    // Dates from VNDB ("YYYY-MM-DD") → ms.
    const sd = it.started_at ? Date.parse(it.started_at) : null;
    const fd = it.finished_at ? Date.parse(it.finished_at) : null;
    if (Number.isFinite(sd) && (vndbWins || !e.started_at))  e.started_at  = sd;
    if (Number.isFinite(fd) && (vndbWins || !e.finished_at)) e.finished_at = fd;
    if (existed) updated++; else added++;
  }
  writeStore(store);
  return { added, updated, counts };
});

// ── Folder scanner ────────────────────────────────────────────────────────────
// Non-game helper exes to skip. First group matches names that appear "glued"
// (e.g. UnityCrashHandler64.exe — which is often LARGER than the actual game, so
// the size heuristic used to wrongly pick it); second group is installer/util
// names that sit at a word boundary.
const EXE_JUNK = /(unitycrashhandler|crashhandler|crashpad|werfault|epicwebhelper|prereqsetup|nvngx|installer|cleanup)|(^|[\s_-])(unins\d*|uninstall|setup|install|vc_?redist|vcredist|dx_?websetup|dx_?setup|directx|oalinst|crashreport|notification_helper|sendrpt|dotnet(fx)?|dxsetup|config\.|settings?\.|updater|update|patcher|launcher|touchup|repair)/i;

// Is this file a game executable? Windows: any .exe (unchanged). Linux also
// accepts native binaries — Steam installs a game's Linux build (e.g. a bare
// "Danganronpa") instead of its .exe when Proton isn't forced. Only files with no
// extension or a typical binary one are checked, then confirmed by the ELF magic
// bytes, so asset files are never opened.
function isGameBinary(full, name) {
  if (name.toLowerCase().endsWith('.exe')) return true;
  if (IS_WIN) return false;
  if (!/^[^.]+$|\.(x86_64|x86|bin)$/i.test(name)) return false;
  let fd;
  try {
    fd = fs.openSync(full, 'r');
    const head = Buffer.alloc(4);
    fs.readSync(fd, head, 0, 4, 0);
    return head[0] === 0x7f && head[1] === 0x45 && head[2] === 0x4c && head[3] === 0x46; // \x7fELF
  } catch { return false; }
  finally { if (fd !== undefined) try { fs.closeSync(fd); } catch {} }
}

function findExes(dir, depth, acc) {
  if (depth < 0) return;
  let items;
  try { items = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const it of items) {
    const full = path.join(dir, it.name);
    if (it.isDirectory()) findExes(full, depth - 1, acc);
    else if (it.isFile() && isGameBinary(full, it.name)) acc.push(full);
  }
}

function pickMainExe(folder) {
  const exes = [];
  findExes(folder, 3, exes);
  const candidates = exes.filter(p => !EXE_JUNK.test(path.basename(p)));
  const pool = candidates.length ? candidates : exes;
  if (pool.length === 0) return null;
  return pool
    .map(p => { let size = 0; try { size = fs.statSync(p).size; } catch {} return { p, size }; })
    .sort((a, b) => b.size - a.size)[0].p;
}

function hasOwnExe(dir) {
  let items;
  try { items = fs.readdirSync(dir, { withFileTypes: true }); } catch { return false; }
  return items.some(it => it.isFile() && !EXE_JUNK.test(it.name) && isGameBinary(path.join(dir, it.name), it.name));
}

// Like pickMainExe, but never falls back to a junk exe — used to decide whether a
// subfolder is a genuine separate game (for collection expansion). A support folder
// that contains only installer/crash-handler helpers (e.g. an EA game's "Origin" or
// "Engine" subfolder) must NOT count as a game just because pickMainExe's own
// last-resort fallback would hand back one of those junk exes.
function hasRealExe(folder) {
  const exes = [];
  findExes(folder, 3, exes);
  return exes.some(p => !EXE_JUNK.test(path.basename(p)));
}

function cleanName(folder) {
  return folder
    .replace(/\[[^\]]*\]/g, ' ').replace(/\([^)]*\)/g, ' ')
    .replace(/[._]+/g, ' ').replace(/\bv?\d+(\.\d+)+\b/gi, ' ')
    .replace(/\b(eng(lish)?|jpn|jp|patch|crack|repack|full|hd|remaster(ed)?|edition|uncensored|18\+?)\b/gi, ' ')
    .replace(/\s+/g, ' ').trim();
}

// Finds the game folders under one scan folder and each one's main exe (local disk
// only — no VNDB calls, so results from several scan folders can be de-duplicated
// before anything is searched).
function collectScanTargets(root) {
  let subdirs;
  try {
    subdirs = fs.readdirSync(root, { withFileTypes: true })
      .filter(d => d.isDirectory()).map(d => d.name);
  } catch (e) { throw new Error('Could not read folder: ' + e.message); }

  // The scan folder is itself a single game (its exe sits directly inside it) —
  // e.g. one game's install folder added on its own. Treat it as one game rather
  // than scanning its support subfolders (Launcher/, lib/, …) as separate games.
  if (hasOwnExe(root)) {
    const exe = pickMainExe(root);
    return exe ? { withExe: [{ name: path.basename(root), exe }], noExe: [] }
               : { withExe: [], noExe: [path.basename(root)] };
  }

  // A top-level folder normally IS a game (its own exe lives directly inside it).
  // But a "collection" folder — like a Nekopara-style pack with Vol.0/1/2/3/Extra
  // each in their own subfolder — has no exe of its own, just multiple separate
  // games nested one level deeper. Expand those into individual scan targets
  // instead of collapsing the whole collection into a single (wrong) match.
  const targets = [];
  if (subdirs.length) {
    for (const name of subdirs) {
      const folderPath = path.join(root, name);
      if (hasOwnExe(folderPath)) { targets.push({ name, folderPath }); continue; }
      let innerDirs = [];
      try {
        innerDirs = fs.readdirSync(folderPath, { withFileTypes: true })
          .filter(d => d.isDirectory()).map(d => d.name);
      } catch {}
      const subTargets = innerDirs
        .map(sub => ({ name: sub, folderPath: path.join(folderPath, sub) }))
        .filter(t => hasRealExe(t.folderPath));
      // Only treat it as a collection if there are multiple separate games inside —
      // a single nested subfolder is just normal install-dir depth, not a collection.
      if (subTargets.length >= 2) targets.push(...subTargets);
      else targets.push({ name, folderPath });
    }
  } else {
    targets.push({ name: path.basename(root), folderPath: root });
  }

  // Find exes synchronously (fast, local disk).
  const withExe = [], noExe = [];
  for (const { name, folderPath } of targets) {
    const exe = pickMainExe(folderPath);
    if (!exe) { noExe.push(name); continue; }
    withExe.push({ name, exe });
  }
  return { withExe, noExe };
}

// Search VNDB for each found game, all in parallel.
async function searchScanTargets(withExe) {
  return Promise.all(withExe.map(async ({ name, exe }) => {
    const query = cleanName(name) || name;
    let candidates = [];
    let searchFailed = false;
    try {
      const data = await vndbVN({
        filters: ['search', '=', query],
        fields: LIST_FIELDS,
        results: 10,
      });
      candidates = data.results || [];
    } catch (e) {
      searchFailed = true;
      debugLog(`SCAN-VNDB-FAIL folder="${name}" query="${query}" error="${e && e.message}"`);
    }
    // A verified Steam App ID means this folder is a real, purchased Steam title —
    // independent of anything VNDB's search returns. Names can still coincidentally
    // (or deliberately, for parody/riff titles) look very close to an unrelated VN,
    // so the renderer requires an exact name match before auto-confirming anything
    // flagged here, instead of the normal fuzzy tolerance.
    const steamAppId = findSteamAppId(exe);
    return { folderName: name, exePath: exe, query, candidates, steamAppId, searchFailed };
  }));
}

// Same exe reached through different paths (a scan folder inside another, a
// symlink, "./" segments) must collapse to one key.
function scanExeKey(p) {
  let r = p;
  try { r = fs.realpathSync(p); } catch {}
  return exePathKey(r);
}

// Scans every configured folder. When scan folders overlap (one inside another),
// the same game would otherwise be listed once per folder — and searched on VNDB
// twice, against its rate limit — so games are de-duplicated by exe first.
async function scanAllDirs(dirs) {
  const withExe = [], noExe = [], seen = new Set();
  for (const root of dirs) {
    let res;
    try { res = collectScanTargets(root); } catch { continue; } // skip unreadable dir
    for (const t of res.withExe) {
      const key = scanExeKey(t.exe);
      if (seen.has(key)) continue;
      seen.add(key);
      withExe.push(t);
    }
    noExe.push(...res.noExe);
  }
  const matches = await searchScanTargets(withExe);
  return { root: dirs.join('  ·  '), matches, noExe: [...new Set(noExe)] };
}

ipcMain.handle('scan-folder', async () => {
  const s = readSettings();
  let dirs = getScanDirs(s).filter(d => d && fs.existsSync(d));
  if (!dirs.length) {
    const r = await dialog.showOpenDialog({
      title: mt('Select a folder that contains your VN folders'),
      properties: ['openDirectory'],
    });
    if (r.canceled) return null;
    dirs = [r.filePaths[0]];
    s.scanDirs = dirs;
    writeSettings(s);
  }
  // Scan every configured directory and aggregate the results.
  return scanAllDirs(dirs);
});

// Non-interactive scan of the SAVED folders only (for the startup "new games"
// check). Returns null when no scan folders are configured — never pops a dialog.
ipcMain.handle('scan-folder-silent', async () => {
  const s = readSettings();
  const dirs = getScanDirs(s).filter(d => d && fs.existsSync(d));
  if (!dirs.length) return null;
  return scanAllDirs(dirs);
});
