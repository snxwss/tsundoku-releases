// ── Icons ─────────────────────────────────────────────────────────────────────
const ICONS = {
  home:     'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10',
  library:  'M4 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM12 5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1z',
  browse:   'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z',
  wishlist: 'M12 20s-7-4.4-9.3-8.2C1 8.6 2.5 5 6 5c2 0 3.2 1.3 4 2.5C10.8 6.3 12 5 14 5c3.5 0 5 3.6 3.3 6.8C19 15.6 12 20 12 20z',
  settings: 'M3 5h18M3 12h18M3 19h18M7 3v4M16 10v4M11 17v4',
  play:     'M7 4.5v15l13-7.5z',
  search:   'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3',
  plus:     'M12 5v14M5 12h14',
  check:    'M5 12.5l4.5 4.5L19 7',
  heart:    'M12 20.5s-7.5-4.6-9.5-9C1 7.5 3.2 4.5 6.6 4.5c2.3 0 4 1.3 5.4 3.2 1.4-1.9 3.1-3.2 5.4-3.2 3.4 0 5.6 3 4.1 7-2 4.4-9.5 9-9.5 9z',
  clock:    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2',
  sun:      'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19',
  moon:     'M20 14.5A8 8 0 0 1 9.5 4 7.5 7.5 0 1 0 20 14.5z',
  folder:   'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  trash:    'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6',
  x:        'M18 6L6 18M6 6l12 12',
  scan:     'M3 3h5v5H3zM16 3h5v5h-5zM3 16h5v5H3zM7 7h1v1H7zM16 7h1v1h-1zM11 3h2M11 21h2M3 11v2M21 11v2M11 11h2v2h-2z',
  exclude:  'M17 7L7 17M7 7l10 10',
  grid:     'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  list:     'M4 6h16M4 12h16M4 18h16',
  refresh:  'M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0 1 14.8-3.4L23 10M20.5 15a9 9 0 0 1-14.8 3.4L1 14',
  warning:  'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01',
};

function icon(name, size = 20, filled = false) {
  const d = ICONS[name] || '';
  if (filled) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" style="flex-shrink:0"><path d="${d}"/></svg>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><path d="${d}"/></svg>`;
}

// ── Constants ─────────────────────────────────────────────────────────────────
// Status dot colors (single source of truth; the Library sidebar dots in
// index.html mirror these exact values). Finished = purple, Dropped = crimson —
// kept clearly distinct from each other and from the blue Pile / green Reading.
const STATUS_DOT = {
  unplayed: 'oklch(0.6 0.1 238)',
  reading:  'oklch(0.6 0.1 165)',
  paused:   'oklch(0.80 0.15 92)',
  finished: 'oklch(0.58 0.17 305)',
  dropped:  'oklch(0.55 0.19 18)',
};
const STATUS_LIST = ['unplayed', 'reading', 'paused', 'finished', 'dropped'];
const PALETTE_MAP = { banana: 'pal-banana', clover: 'pal-clover', rose: 'pal-rose', cherry: 'pal-cherry', sky: 'pal-sky', lavender: 'pal-lavender', coffee: 'pal-coffee', stone: 'pal-stone' };
const PALETTES = [
  { k: 'banana',   color: 'oklch(0.905 0.105 97)' },
  { k: 'clover',   color: 'oklch(0.800 0.130 152)' },
  { k: 'rose',     color: 'oklch(0.900 0.110 5)' },
  { k: 'cherry',   color: 'oklch(0.760 0.175 25)' },
  { k: 'sky',      color: 'oklch(0.870 0.130 218)' },
  { k: 'lavender', color: 'oklch(0.875 0.095 290)' },
  { k: 'coffee',   color: 'oklch(0.895 0.135 62)' },
  { k: 'stone',    color: 'oklch(0.700 0 0)' },
];
const ZOOM_LEVELS = [75, 90, 100, 110, 125];

// ── Achievement definitions ────────────────────────────────────────────────────
// Hard rule: only count progress backed by real logged playtime_seconds or genuine
// completions. A "finish" only counts with at least FINISH_MIN_SECONDS of logged
// playtime — this blocks marking a barely-launched VN as finished to cheat unlocks.
// binary:true = no progress bar.
const FINISH_MIN_SECONDS = 3600; // 1 hour
const ACHIEVEMENTS = [
  { id: 'first_session', glyph: '▶', label: 'First Session',   desc: 'Log your first reading session',               binary: true, check: s => s.totalSeconds > 0 },
  { id: 'ten_hours',     glyph: '◷', label: '10 Hours',         desc: 'Log 10 total hours of reading time',                         check: s => s.totalSeconds >= 36000,    prog: s => [s.totalSeconds, 36000],    fmt: s => `${(s.totalSeconds/3600).toFixed(1)}h / 10h` },
  { id: 'fifty_hours',   glyph: '◎', label: '50 Hours',         desc: 'Log 50 total hours of reading time',                         check: s => s.totalSeconds >= 180000,   prog: s => [s.totalSeconds, 180000],   fmt: s => `${(s.totalSeconds/3600).toFixed(1)}h / 50h` },
  { id: 'hundred_hours', glyph: '◉', label: '100 Hours',        desc: 'Log 100 total hours of reading time',                        check: s => s.totalSeconds >= 360000,   prog: s => [s.totalSeconds, 360000],   fmt: s => `${(s.totalSeconds/3600).toFixed(1)}h / 100h` },
  { id: 'first_finish',  glyph: '✓', label: 'First Finish',     desc: 'Complete a VN with 1h+ logged',                binary: true, check: s => s.finishedWithTime >= 1 },
  { id: 'five_finishes', glyph: '★', label: 'Five Completions', desc: 'Complete 5 VNs, each with 1h+ logged',                       check: s => s.finishedWithTime >= 5,    prog: s => [s.finishedWithTime, 5],    fmt: s => `${s.finishedWithTime} / 5` },
  { id: 'ten_finishes',  glyph: '◆', label: 'Ten Completions',  desc: 'Complete 10 VNs, each with 1h+ logged',                      check: s => s.finishedWithTime >= 10,   prog: s => [s.finishedWithTime, 10],   fmt: s => `${s.finishedWithTime} / 10` },
  { id: 'long_haul',     glyph: '▲', label: 'The Long Haul',    desc: 'Complete a 50h+ VN you have played',           binary: true, check: s => s.longFinished >= 1 },
  { id: 'the_pile',      glyph: '積', label: 'Pile of Shame',   desc: 'Have 25+ unplayed VNs in your library',                      check: s => s.unplayedCount >= 25,      prog: s => [s.unplayedCount, 25],      fmt: s => `${s.unplayedCount} / 25` },
  { id: 'collector',     glyph: '◈', label: 'Collector',        desc: 'Add 10 or more VNs to your library',                         check: s => s.libraryCount >= 10,       prog: s => [s.libraryCount, 10],       fmt: s => `${s.libraryCount} / 10` },
];

// ── State ─────────────────────────────────────────────────────────────────────
let entries = [];
let settings = {};
let activeView = 'home';
let themeMode = localStorage.getItem('tsund-theme-mode') || localStorage.getItem('tsund-theme') || 'light'; // 'light' | 'dark' | 'auto'
let autoLight = localStorage.getItem('tsund-auto-light') || '07:00';  // light mode starts
let autoDark  = localStorage.getItem('tsund-auto-dark')  || '19:00';  // dark mode starts
let theme   = 'light';  // effective applied theme (computed from themeMode)
let palette = localStorage.getItem('tsund-palette') || 'yellow';
let libFilter  = 'all';
let libSort    = 'added';
let libSelId   = null;
let modalToken = 0;
let scanState  = [];
let scanTab    = 'all'; // 'all' | 'new' | 'reconnect' — filters the Scan Results list
let scanSubtitleBase = ''; // "Found N folder(s) in X." — notes get appended fresh each update
let vndbImportState = [];
let dzFlash = null;          // one-shot "✓ done" message shown after a Danger-zone action
let browseSort = 'rating';
let browseLoaded = false;
let settingsSection = 'Appearance';
let runningVNIds = new Set(); // ids of currently running VN processes
let updateStatusState = null; // latest auto-update state from main process
let libSearch      = '';
let libTagFilters  = [];     // filter library to entries carrying ALL these tags (AND). [{ id, name }] — resolved VNDB tags, same as Browse
let libCollFilter  = null;   // null = no collection filter; string id when active
let wishSearch     = '';
let wishView       = 'public'; // 'public' = wishlist, 'private' = wishlistPrivate
let wishlistAlerts = [];     // [{ vnId, vnTitle, releases: [] }]
let privacyUnlockedUntil = null; // ms timestamp, or Infinity for "until Tsundoku closes"; null = locked
let privacyPinStep = null; // null | 'confirmChange' | 'newPin' | 'confirmRemove' — Settings → Privacy PIN flow

function isPrivateWishlistLocked() {
  if (!settings.privacyLockEnabled) return false;
  return !(privacyUnlockedUntil && (privacyUnlockedUntil === Infinity || Date.now() < privacyUnlockedUntil));
}

// ── Reusable 4-digit PIN entry (lock screen + Settings → Privacy flows) ──
function pinSlotsHtml(idPrefix) {
  return `<div class="pin-slots" data-pin-group="${idPrefix}">
    ${[0, 1, 2, 3].map(i => `<input class="pin-slot" type="text" inputmode="numeric" maxlength="1" data-pin-idx="${i}" />`).join('')}
  </div>`;
}
function getPinValue(idPrefix) {
  const group = document.querySelector(`[data-pin-group="${idPrefix}"]`);
  if (!group) return '';
  return [...group.querySelectorAll('.pin-slot')].map(s => s.value).join('');
}
function clearPinSlots(idPrefix) {
  const group = document.querySelector(`[data-pin-group="${idPrefix}"]`);
  if (!group) return;
  group.querySelectorAll('.pin-slot').forEach(s => { s.value = ''; });
  group.querySelector('.pin-slot')?.focus();
}
// onComplete fires once all 4 slots are filled (typed or pasted) or on Enter with all 4 filled.
function wirePinSlots(idPrefix, onComplete) {
  const group = document.querySelector(`[data-pin-group="${idPrefix}"]`);
  if (!group) return;
  const slots = [...group.querySelectorAll('.pin-slot')];
  const allFilled = () => slots.every(s => s.value);
  slots.forEach((el, i) => {
    el.addEventListener('input', () => {
      el.value = el.value.replace(/\D/g, '').slice(0, 1);
      if (el.value && i < slots.length - 1) slots[i + 1].focus();
      if (allFilled()) onComplete(slots.map(s => s.value).join(''));
    });
    el.addEventListener('keydown', e => {
      if (e.key === 'Backspace' && !el.value && i > 0) slots[i - 1].focus();
      if (e.key === 'Enter' && allFilled()) onComplete(slots.map(s => s.value).join(''));
    });
    el.addEventListener('paste', e => {
      const text = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, slots.length);
      if (!text) return;
      e.preventDefault();
      text.split('').forEach((ch, idx) => { if (slots[idx]) slots[idx].value = ch; });
      const nextEmpty = slots.findIndex(s => !s.value);
      (nextEmpty === -1 ? slots[slots.length - 1] : slots[nextEmpty]).focus();
      if (allFilled()) onComplete(slots.map(s => s.value).join(''));
    });
  });
}
let modalNav    = null;      // { list, idx } — active navigation context for the detail modal
let libVisible  = [];        // entries currently rendered in the library grid (for modal nav)
let wishVisible = [];        // entries currently rendered in the wishlist grid (for modal nav)
let homeVisible = [];        // entries visible on the home screen (for modal nav)

// Browse pagination state
let browsePage     = 1;
let browseMore     = true;  // whether more pages exist
let browseLoading  = false;
let browseVns      = [];    // current result set
// Bumped by resetBrowse() (i.e. any filter/sort/search change). A loadBrowse()
// call captures this at start and discards its results if it changed by the
// time the request resolves — otherwise a slow request under the OLD filters
// (e.g. during a VNDB rate-limit) can resolve after a newer one was supposed
// to replace it, silently repainting the grid with results that don't match
// the filters currently shown as active.
let browseLoadGen  = 0;
let browseIsSearch = false;
let browseNsfwOn   = false; // local filter toggle (from settings)
let browseYearFrom = null;
let browseYearTo   = null;
let browseRatingMin = null; // 10–100 scale (e.g. 70 = "7+")
let browseLength    = null; // 1–5 (VNDB length category)
let browseDevId     = null; // resolved VNDB producer id (e.g. "p57")
let browseTagIds    = []; // resolved VNDB tags to filter by (AND): [{ id, name }]
let browseScreenshotsOnly = false; // only show titles that have VNDB screenshots

// Bundle the active browse/search filters for an API call.
function currentFilterOpts() {
  return {
    yearFrom: browseYearFrom, yearTo: browseYearTo,
    ratingMin: browseRatingMin, length: browseLength,
    devId: browseDevId || null, tagIds: browseTagIds.map(t => t.id),
    screenshotsOnly: browseScreenshotsOnly,
  };
}

// Re-run whichever view is active (search or browse) after a filter changes.
// This is the fix for filters (esp. year) silently doing nothing during search.
// Debounced so rapidly toggling several filters fires ONE request burst instead
// of hammering VNDB (which rate-limits and would surface as errors).
let reapplyTimer = null;
function reapplyBrowse() {
  updateFilterCount();
  clearTimeout(reapplyTimer);
  reapplyTimer = setTimeout(() => {
    if (browseIsSearch && document.getElementById('browse-search').value.trim()) {
      runBrowseSearch();
    } else {
      browseIsSearch = false;
      resetBrowse();
      loadBrowse();
    }
  }, 280);
}

// Show how many filters are active on the collapsed "Filters" button.
function updateFilterCount() {
  const el = document.getElementById('filters-count');
  if (!el) return;
  let n = 0;
  if (browseYearFrom || browseYearTo) n++;
  if (browseRatingMin) n++;
  if (browseLength)     n++;
  if (browseDevId)      n++;
  if (browseTagIds.length) n++;
  if (browseScreenshotsOnly) n++;
  el.textContent = n ? ` · ${n}` : '';
}

// Render the active tag-filter chips (each removable). Tags AND together.
function renderBrowseTags() {
  const box = document.getElementById('filter-tags');
  if (!box) return;
  box.innerHTML = browseTagIds.map(t =>
    `<span class="tag-chip" data-id="${escHtml(t.id)}">${escHtml(t.name)}<span class="tag-chip-x" title="Remove">✕</span></span>`
  ).join('');
  box.querySelectorAll('.tag-chip-x').forEach(x =>
    x.addEventListener('click', () => {
      browseTagIds = browseTagIds.filter(t => t.id !== x.parentElement.dataset.id);
      renderBrowseTags();
      reapplyBrowse();
    }));
}

// Active library tag-filter chips (AND together; removable).
function renderLibTagChips() {
  const box = document.getElementById('lib-tag-chips');
  if (!box) return;
  box.innerHTML = libTagFilters.map(t =>
    `<span class="tag-chip" data-id="${escHtml(t.id)}">${escHtml(t.name)}<span class="tag-chip-x" title="Remove">✕</span></span>`
  ).join('');
  box.querySelectorAll('.tag-chip-x').forEach(x =>
    x.addEventListener('click', () => {
      libTagFilters = libTagFilters.filter(t => t.id !== x.parentElement.dataset.id);
      renderLibTagChips();
      renderLibrary();
    }));
}

// ── Helpers ───────────────────────────────────────────────────────────────────
const imgUrl = (img, id) => {
  const url = (img && img.url) || (typeof img === 'string' ? img : null);
  if (!url) return null;
  if (id) return `cover://${id}?src=${encodeURIComponent(url)}`;
  return url;
};
// Character portraits / screenshots: only cache-and-serve-offline for titles
// you actually own (Library/Wishlist) — Browse stays on the live remote URL so
// casually looking at titles you don't own doesn't grow the cache unbounded.
const charImgUrl = (url, cache) => (cache && url) ? `charimg://x?src=${encodeURIComponent(url)}` : url;
const shotImgUrl  = (url, cache) => (cache && url) ? `shot://x?src=${encodeURIComponent(url)}`    : url;
const entryById   = id => entries.find(e => e.id === id);
const capitalize  = s  => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
const stripBBCode = s  => String(s || '').replace(/\[\/?[a-z]+(=[^\]]+)?\]/gi, '').trim();
const byNewest    = (a, b) => (b.added_at || 0) - (a.added_at || 0);
// Bump when the 18+ detection rule below changes, OR when any other persisted
// metadata derivation changes — it gates the lazy backfill, so raising it forces a
// one-time re-fetch + re-derive of every stored entry. (4: developer is now the full
// "A & B & C" list. 5: capture per-language titles for the title-language setting.)
const NSFW_RULE_VERSION = 6;

// Ero-category tags that describe *themes/dialogue* or non-depicted content
// rather than depicted sexual acts. These appear on plenty of all-ages titles
// (e.g. Danganronpa V3 has "Dirty Talk" + "Sexual Harassment") so they must NOT
// count toward the adult threshold.
const NSFW_THEME_TAGS = new Set([
  'dirty talk', 'sexual harassment', 'off screen sex only', 'sexual content',
  'ecchi', 'sexually suggestive', 'no sexual content',
]);

// 18+ detection. Cover rating alone is unreliable (most adult titles have tame
// covers, rating 0). The reliable signal is *depicted* sexual content: we count
// ero-category tags rated ≥ 2.0 (VNDB's own tag-visibility threshold), excluding
// "text-only" variants and the thematic tags above, and flag titles with at
// least TWO. An explicit cover (≥2.0) also counts. Falls back to the stored
// nsfw flag for entries fetched without tags.
const isNsfw = vn => {
  if (vn.nsfw) return true;
  if (vn.image && typeof vn.image === 'object' && Number(vn.image.sexual) >= 1.5) return true;
  const explicit = (vn.tags || []).filter(t =>
    t && t.category === 'ero' &&
    !/text-only/i.test(t.name || '') &&
    !NSFW_THEME_TAGS.has((t.name || '').toLowerCase()) &&
    Number(t.rating) >= 2.0);
  return explicit.length >= 1;
};

// Content that's legal but hidden from Browse/Search by default (Settings →
// Hidden can reveal it). Matched by VNDB tag id (stable, opaque), including
// every close variant of each category.
const EXTREME_TAG_IDS = new Set([
  'g897', 'g3494', 'g2902',
  'g2369',
  'g2158',
  'g162',
  'g2266', 'g2265',
  'g1279', 'g3219', 'g2354',
  'g1444',
]);
// Same confidence bar as isNsfw: a barely-there tag (a couple of low-confidence
// votes) shouldn't trigger the full extreme-content treatment — only a tag the
// community actually agrees strongly applies (VNDB tag rating out of 3).
const isExtreme = vn => (vn.tags || []).some(t =>
  t && Number(t.rating) >= 2.0 && EXTREME_TAG_IDS.has(String(t.id || '').trim()));

// Linux builds share the app's version number but are labelled alpha until
// they've had real-world use. Remove this flag to drop the label.
const IS_LINUX_ALPHA = window.api && window.api.platform === 'linux';

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function ratingStr(r) { return r ? (Number(r) / 10).toFixed(1) : null; }

// VNDB returns multiple developers; join them like the VNDB page does
// ("Spike Chunsoft & Spike & …") instead of dropping all but the first (which the
// API may return in a different order, e.g. "Spike" before "Spike Chunsoft").
function devName(vn) {
  const devs = vn && vn.developers;
  if (Array.isArray(devs) && devs.length) {
    const names = [...new Set(devs.map(d => d && d.name).filter(Boolean))];
    if (names.length) return names.join(' & ');
  }
  return (vn && vn.developer) || null;
}

// Pick a VNDB title for a language from the titles[] array (prefers the official one).
function pickVndbTitle(vn, lang) {
  const arr = Array.isArray(vn && vn.titles) ? vn.titles : [];
  const matches = arr.filter(t => t && t.lang === lang && t.title);
  if (!matches.length) return null;
  return (matches.find(t => t.official) || matches[0]).title;
}

// The title to DISPLAY, honoring the title-language setting. Default 'en' = English
// when available. 'ja' = ROMAJI (the romanized main title, e.g. "Super Dangan Ronpa
// 2 …"), NOT the kanji. Works on raw VNDB objects (titles[] + main title) and stored
// entries (title_en/title_orig); falls back to the main title when unavailable.
function displayTitle(o) {
  if (!o) return '';
  const lang = settings.titleLang || 'en';
  if (lang === 'kanji') { // original Japanese script
    return (Array.isArray(o.titles) ? pickVndbTitle(o, 'ja') : o.title_ja) || o.title_orig || o.title || '';
  }
  if (lang === 'romaji') { // romanized main title
    return (Array.isArray(o.titles) ? o.title : o.title_orig) || o.title || '';
  }
  // english (default)
  if (Array.isArray(o.titles)) return pickVndbTitle(o, 'en') || o.title || '';
  return o.title_en || o.title_orig || o.title || '';
}

// Rewrite each stored entry's in-memory .title to the chosen language, so every
// render site that uses e.title reflects the setting with no per-site changes.
function applyTitleLang() {
  const lang = settings.titleLang || 'en';
  for (const e of entries) {
    if (lang === 'kanji')      { if (e.title_ja   || e.title_orig) e.title = e.title_ja || e.title_orig || e.title; }
    else if (lang === 'romaji') { if (e.title_orig) e.title = e.title_orig; }
    else if (e.title_en || e.title_orig) e.title = e.title_en || e.title_orig || e.title;
  }
}

function metaOf(vn) {
  return {
    id:             vn.id,
    title:          vn.title,
    title_en:       pickVndbTitle(vn, 'en') ?? vn.title_en ?? null,
    title_ja:       pickVndbTitle(vn, 'ja') ?? vn.title_ja ?? null,
    title_orig:     vn.title_orig ?? vn.title ?? null,
    alttitle:       vn.alttitle || null,
    image:          imgUrl(vn.image),
    description:    vn.description ? stripBBCode(vn.description) : null,
    rating:         vn.rating != null ? vn.rating : null,
    nsfw:           isNsfw(vn),
    released:       vn.released || null,
    developer:      devName(vn),
    length_minutes: vn.length_minutes || null,
    length:         vn.length         || null,
  };
}

// ── Home hero priority ────────────────────────────────────────────────────────
function getBestHeroEntry(lib) {
  // 1. installed + has been played → most recently played first
  const ip = lib.filter(e => e.exe_path && e.last_played).sort((a, b) => b.last_played - a.last_played);
  if (ip.length) return ip[0];
  // 2. installed + no playtime yet
  const inst = lib.filter(e => e.exe_path).sort(byNewest);
  if (inst.length) return inst[0];
  // 3. not installed + has been played
  const np = lib.filter(e => !e.exe_path && e.last_played).sort((a, b) => b.last_played - a.last_played);
  if (np.length) return np[0];
  // 4. any
  return lib.length ? lib[0] : null;
}

function formatPlaytime(seconds) {
  if (!seconds || seconds < 1) return null;
  if (seconds < 60) return `${seconds}s`;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

// Compact VN length for cards: prefer estimated hours, fall back to VNDB's
// length category (1–5). Returns null when neither is known.
function formatLength(o) {
  const m = o.length_minutes;
  if (m && m > 0) { const h = Math.round(m / 60); return h >= 1 ? `${h}h` : `${m}m`; }
  const cats = { 1: '~<2h', 2: '~2–10h', 3: '~10–30h', 4: '~30–50h', 5: '~50h+' };
  return cats[o.length] || null;
}

function formatLastPlayed(ts) {
  if (!ts) return null;
  const diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60)        return 'just now';
  if (diff < 3600)      return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400)     return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)}d ago`;
  return new Date(ts).toLocaleDateString(uiLocale());
}

// Absolute calendar date (e.g. "Jun 11, 2026") for started/finished timestamps.
function formatDate(ts) {
  if (!ts) return null;
  return new Date(ts).toLocaleDateString(window.I18N && I18N.lang === 'ja' ? 'ja-JP' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

// blur: whether to blur this cover if it's nsfw (caller decides per context —
// library vs browse have independent blur settings).
function makePoster(url, rounded = 12, nsfw = false, blur = false, extreme = false) {
  return `<div class="pv2${(nsfw && blur) || extreme ? ' nsfw-blur' : ''}${extreme ? ' extreme-blur' : ''}" style="border-radius:${rounded}px">
    ${url
      ? `<img src="${escHtml(url)}" loading="lazy" />`
      : `<div class="pv2-no-img">No Image</div>`}
    ${extreme ? `<span class="extreme-warning">⚠ Extreme content</span>` : ''}
  </div>`;
}

function statusPill(status) {
  const dot = STATUS_DOT[status] || STATUS_DOT.unplayed;
  return `<span class="spill">
    <span class="sdot" style="background:${dot}"></span>
    ${escHtml(capitalize(status))}
  </span>`;
}

// ── Theme / Palette ───────────────────────────────────────────────────────────
// Auto can follow a manual schedule (default) or sunrise/sunset (renderer/sun.js).
// Time zones with no known place (e.g. UTC) always use the manual schedule.
const sunAvailable = () => !!Sun.times(new Date());
const autoBySun = () => settings.autoSource === 'sun' && sunAvailable();
// Top-bar toggle while following the sun: holds until the next sunrise/sunset.
let sunFlip = null;
try { sunFlip = JSON.parse(localStorage.getItem('tsund-sun-flip')); } catch {}
function setSunFlip(v) {
  sunFlip = v;
  if (v) localStorage.setItem('tsund-sun-flip', JSON.stringify(v));
  else localStorage.removeItem('tsund-sun-flip');
}
async function setAutoSource(src) {
  setSunFlip(null);
  await setSetting('autoSource', src);
  applyTheme();
  if (activeView === 'settings') renderSettingsSection(settingsSection);
}

// Resolve the effective light/dark theme from the chosen mode (handles 'auto').
function effectiveTheme() {
  if (themeMode !== 'auto') return themeMode;
  if (autoBySun()) {
    const sun = Sun.state(new Date());
    if (sunFlip && Date.now() < sunFlip.until) return sunFlip.theme;
    return sun.up ? 'light' : 'dark';
  }
  const toMin = t => { const [h, m] = String(t || '0:0').split(':').map(Number); return (h || 0) * 60 + (m || 0); };
  const d = new Date();
  const now = d.getHours() * 60 + d.getMinutes();
  const l = toMin(autoLight), dk = toMin(autoDark);
  // Light during [autoLight, autoDark); handles schedules that wrap past midnight.
  const isLight = l < dk ? (now >= l && now < dk) : (now >= l || now < dk);
  return isLight ? 'light' : 'dark';
}

function applyTheme() {
  theme = effectiveTheme();
  const app = document.getElementById('app');
  app.className = 'app2';
  if (theme === 'dark') app.classList.add('t-dark');
  if (PALETTE_MAP[palette]) app.classList.add(PALETTE_MAP[palette]);
  const toggle = document.getElementById('theme-toggle');
  if (toggle) toggle.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon', 17);
}

function applyZoom() {
  const z = settings.zoom || 100;
  // Use Chromium's zoom factor (scales correctly, no layout/viewport breakage)
  window.api.setZoom(z / 100);
}

// Manual cover-size picker → min card width for the auto-fill grids (the grid still
// reflows the COLUMN COUNT to the window width; this sets the base cover size).
const CARD_SIZES = { small: 160, cozy: 180, comfortable: 200, large: 250 };
function cardSizeKey() {
  const k = settings.cardSize === 'compact' ? 'small' : settings.cardSize; // legacy alias
  return CARD_SIZES[k] ? k : 'cozy';
}
// Width of a scrollbar as the app styles it, in CSS px. The stable-gutter rules in
// style.css subtract it from padding so reserved scrollbar space isn't visible as
// an empty strip. Re-measured on resize because page zoom changes it.
function measureScrollbarWidth() {
  const app = document.getElementById('app');
  if (!app) return;
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;top:-9999px;left:0;width:100px;height:100px;overflow-y:scroll;visibility:hidden;';
  app.appendChild(probe);
  const w = probe.offsetWidth - probe.clientWidth;
  probe.remove();
  app.style.setProperty('--sbw', `${w}px`);
}
window.addEventListener('resize', measureScrollbarWidth);

function applyCardSize() {
  document.getElementById('app')?.style.setProperty('--card-min', `${CARD_SIZES[cardSizeKey()]}px`);
}
async function setCardSize(size) {
  await setSetting('cardSize', size);
  applyCardSize();
  if (activeView === 'settings') renderSettingsSection('Appearance');
}

// Browse controls layout: 'top' (sort + filters across the top) or 'side' (compact right rail).
function applyBrowseLayout() {
  const w = document.querySelector('.browse-wrap');
  if (w) w.classList.toggle('browse-side-mode', (settings.browseLayout || 'side') === 'side');
}
async function setBrowseLayout(v) {
  await setSetting('browseLayout', v);
  applyBrowseLayout();
  if (activeView === 'settings') renderSettingsSection('Appearance');
}

// Theme prefs are mirrored to BOTH localStorage (instant first paint) and
// settings.json (durable — the Chromium localStorage profile has proven
// unreliable across builds, which is why "Auto" wasn't being remembered).
function setThemeMode(mode) {
  setSunFlip(null);
  themeMode = mode;
  localStorage.setItem('tsund-theme-mode', mode);
  window.api.writeSetting('themeMode', mode);
  applyTheme();
  if (activeView === 'settings') renderSettingsSection(settingsSection);
}

function setAutoTimes(light, dark) {
  if (light) { autoLight = light; localStorage.setItem('tsund-auto-light', light); window.api.writeSetting('autoLight', light); }
  if (dark)  { autoDark  = dark;  localStorage.setItem('tsund-auto-dark',  dark); window.api.writeSetting('autoDark', dark); }
  applyTheme();
}

// Top-bar sun/moon quick toggle. In a fixed mode it flips light↔dark. In Auto it
// swaps the schedule (Light-from ↔ Dark-from) so the CURRENT effective theme flips
// while staying on Auto, instead of dropping out of Auto entirely. When Auto follows
// the sun, the flip lasts until the next sunrise or sunset.
function toggleThemeShortcut() {
  if (themeMode === 'auto' && autoBySun()) {
    const { next } = Sun.state(new Date());
    setSunFlip(sunFlip && Date.now() < sunFlip.until ? null
      : { theme: theme === 'light' ? 'dark' : 'light', until: next || Date.now() + 86400000 });
    applyTheme();
  } else if (themeMode === 'auto') {
    const l = autoLight, d = autoDark;
    setAutoTimes(d, l); // swap → inverts which part of the day is light
    if (activeView === 'settings') renderSettingsSection(settingsSection);
  } else {
    setThemeMode(theme === 'light' ? 'dark' : 'light');
  }
}

function setPalette(p) {
  palette = p; localStorage.setItem('tsund-palette', p); window.api.writeSetting('palette', p); applyTheme();
  if (activeView === 'settings') renderSettingsSection(settingsSection);
}

async function setTitleLang(lang) {
  await setSetting('titleLang', lang);
  applyTitleLang(); // rewrite stored entries' .title to the new language
  if (activeView === 'home')          renderHome();
  else if (activeView === 'library')  renderLibrary();
  else if (activeView === 'wishlist') renderWishlist();
  else if (activeView === 'browse')   renderBrowseGrid(browseVns);
  renderSettingsSection('Appearance');
}

async function setSetting(key, value) {
  settings[key] = value;
  await window.api.writeSetting(key, value);
}

// ── Window controls ───────────────────────────────────────────────────────────
function initWindowControls() {
  document.getElementById('wc-min')?.addEventListener('click', () => window.api.winMinimize());
  document.getElementById('wc-max')?.addEventListener('click', () => window.api.winMaximize());
  document.getElementById('wc-close')?.addEventListener('click', () => window.api.winClose());
  window.api.onWinMaximized(isMax => {
    const btn = document.getElementById('wc-max');
    if (btn) btn.innerHTML = isMax ? '&#10064;' : '&#9744;';
  });
}

// ── Render icon via canvas → set as window icon (Windows only) ────────────────
// Draws a square yellow rounded tile with the dark "積" kanji centered, using
// the system Japanese fonts, then hands the PNG to main.js (which calls
// win.setIcon). With AppUserModelID set, Windows shows this in the taskbar
// instead of the default Electron icon. Skipped on Linux: those fonts don't exist
// there, so 積 could render as an empty box — and main.js already sets the proper
// icon from build/icon.png.
function renderWindowIcon() {
  if (window.api.platform && window.api.platform !== 'win32') return;
  try {
    const S = 256, r = 46;
    const canvas = document.createElement('canvas');
    canvas.width = S; canvas.height = S;
    const ctx = canvas.getContext('2d');
    // rounded-rect tile
    ctx.fillStyle = '#F5C842';
    ctx.beginPath();
    ctx.moveTo(r, 0); ctx.lineTo(S - r, 0);
    ctx.quadraticCurveTo(S, 0, S, r);
    ctx.lineTo(S, S - r); ctx.quadraticCurveTo(S, S, S - r, S);
    ctx.lineTo(r, S); ctx.quadraticCurveTo(0, S, 0, S - r);
    ctx.lineTo(0, r); ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.closePath(); ctx.fill();
    // single bold kanji, large and centered
    ctx.fillStyle = '#2d3a2a';
    ctx.font = '800 168px "Yu Gothic UI", "Yu Gothic", "Meiryo", "MS Gothic", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('積', S / 2, S / 2 + 10);
    window.api.setWindowIcon(canvas.toDataURL('image/png'));
  } catch {}
}

// ── View switching ────────────────────────────────────────────────────────────
function switchView(view) {
  // Leaving the Private wishlist tab re-locks it immediately — the unlock
  // duration only covers staying idle ON the tab, not navigating away and back.
  if (activeView === 'wishlist' && view !== 'wishlist' && wishView === 'private') {
    privacyUnlockedUntil = null;
  }
  activeView = view;
  document.querySelectorAll('.tnav').forEach(el =>
    el.classList.toggle('on', el.dataset.view === view));
  document.querySelectorAll('.view').forEach(el =>
    el.classList.toggle('active', el.id === `view-${view}`));
  document.getElementById('settings-nav').classList.toggle('active', view === 'settings');

  if (view === 'home')     renderHome();
  if (view === 'library')  renderLibrary();
  if (view === 'browse') {
    syncAllowNsfwChip(); // reflect any change made in Settings since last visit
    if (!browseLoaded) { browseLoaded = true; loadBrowse(); }
    else renderBrowseGrid(browseVns); // refresh badges (library/wishlist may have changed)
  }
  if (view === 'wishlist') renderWishlist();
  if (view === 'stats')  { refreshSettingsThen(() => { renderStats(); markAchievementsSeen(); }); }
  if (view === 'settings') renderSettings();
}

// Re-read settings.json (main.js writes session logs into it while the app runs),
// then run cb — so Stats reflects new sessions without an app restart.
async function refreshSettingsThen(cb) {
  try {
    const fresh = await window.api.getSettings();
    if (fresh) settings = fresh;
  } catch {}
  cb();
}

// ── Load entries ──────────────────────────────────────────────────────────────
async function loadEntries() {
  entries = await window.api.entriesGetAll();
  applyTitleLang(); // rewrite .title to the chosen language before any render
  await checkAndUnlockAchievements(); // check before any render so stats page is current
  if (activeView === 'home')     renderHome();
  if (activeView === 'library')  renderLibrary();
  if (activeView === 'wishlist') renderWishlist();
  if (activeView === 'browse')   renderBrowseGrid(browseVns);
  if (activeView === 'stats')    renderStats();
}

// ── Statistics ────────────────────────────────────────────────────────────────
function renderStats() {
  const wrap = document.getElementById('stats-wrap');
  if (!wrap) return;
  const lib = entries.filter(e => e.library && !e.excluded);

  if (!lib.length) {
    wrap.innerHTML = `
      <div class="stats-inner">
        <div class="stats-head"><h2>Statistics</h2></div>
        <div class="empty-state">
          <div class="em-glyph">積</div>
          <div class="em-title">No stats yet</div>
          <div class="em-sub">Add games to your library to start tracking your reading.</div>
        </div>
      </div>`;
    renderAchievements(computeAchStats());
    return;
  }

  const totalSeconds = lib.reduce((a, e) => a + (e.playtime_seconds || 0), 0);
  const totalHours   = totalSeconds / 3600;
  const count        = lib.length;
  const by           = s => lib.filter(e => (e.status || 'unplayed') === s).length;
  const finished     = by('finished');
  const reading      = by('reading');
  const pile         = by('unplayed');
  const completionPct = Math.round((finished / count) * 100);

  const rated     = lib.filter(e => e.rating);
  const avgRating = rated.length ? rated.reduce((a, e) => a + e.rating, 0) / rated.length : null;

  // Most-read developer: by playtime, tie-broken by title count.
  const devMap = new Map();
  for (const e of lib) {
    if (!e.developer) continue;
    const d = devMap.get(e.developer) || { time: 0, count: 0 };
    d.time += e.playtime_seconds || 0; d.count += 1;
    devMap.set(e.developer, d);
  }
  let topDev = null;
  for (const [name, d] of devMap) {
    if (!topDev || d.time > topDev.time || (d.time === topDev.time && d.count > topDev.count)) {
      topDev = { name, ...d };
    }
  }

  // Longest game you've actually FINISHED (not merely own), by estimated length.
  let longest = null;
  for (const e of lib) {
    if (e.status === 'finished' && e.length_minutes && (!longest || e.length_minutes > longest.length_minutes)) longest = e;
  }

  const hoursStr = totalHours >= 10 ? Math.round(totalHours) : Math.round(totalHours * 10) / 10;

  // Extra stats
  const dropped     = by('dropped');
  const paused      = by('paused');
  const wishlisted  = entries.filter(e => e.wishlist).length;
  const finishedWithTime = entries.filter(e => e.library && e.status === 'finished' && (e.playtime_seconds || 0) >= FINISH_MIN_SECONDS);
  const avgFinishSeconds = finishedWithTime.length
    ? finishedWithTime.reduce((a, e) => a + e.playtime_seconds, 0) / finishedWithTime.length
    : null;
  const longestSession = (settings.sessions || []).reduce((best, s) =>
    (!best || s.durationSeconds > best.durationSeconds) ? s : best, null);
  const card = (val, lbl, sub) =>
    `<div class="stat-card"><div class="stat-val">${val}</div><div class="stat-lbl">${escHtml(lbl)}</div>${sub ? `<div class="stat-sub">${escHtml(sub)}</div>` : ''}</div>`;

  // Breakdown bar segments: finished / reading / paused / dropped / pile
  const bkTotal = count || 1;
  const bkSegs = [
    { pct: (finished / bkTotal * 100).toFixed(1), color: STATUS_DOT.finished, label: 'Finished', n: finished },
    { pct: (reading  / bkTotal * 100).toFixed(1), color: STATUS_DOT.reading,  label: 'Reading',  n: reading  },
    { pct: (paused   / bkTotal * 100).toFixed(1), color: STATUS_DOT.paused,   label: 'Paused',   n: paused   },
    { pct: (dropped  / bkTotal * 100).toFixed(1), color: STATUS_DOT.dropped,  label: 'Dropped',  n: dropped  },
    { pct: (pile     / bkTotal * 100).toFixed(1), color: STATUS_DOT.unplayed, label: 'The Pile', n: pile     },
  ].filter(s => s.n > 0);

  wrap.innerHTML = `
    <div class="stats-inner">
    <div class="stats-head"><h2>Statistics</h2><span class="sub">Your reading at a glance</span></div>
    <div class="stats-grid">
      ${card(`${hoursStr}<span class="stat-unit">h</span>`, 'Total read', formatPlaytime(totalSeconds) || 'no playtime yet')}
      ${card(count, 'In library')}
      ${card(finished, 'Finished', `${completionPct}% of library`)}
      ${card(reading, 'Reading now')}
      ${card(pile, 'The Pile', 'unplayed backlog')}
      ${card(avgRating != null ? ratingStr(avgRating) : '—', 'Avg rating', avgRating != null ? `across ${rated.length} rated` : '')}
      ${card(wishlisted, 'Wishlisted', 'saved for later')}
      ${avgFinishSeconds != null ? card(formatPlaytime(avgFinishSeconds) || '—', 'Avg finish time', `across ${finishedWithTime.length} completed`) : ''}
      ${card(longestSession ? (formatPlaytime(longestSession.durationSeconds) || '—') : '—', 'Longest session', longestSession ? (longestSession.vnTitle || '') : 'no sessions yet')}
    </div>
    <div class="stats-bar-section">
      <div class="stats-bar-label">Library breakdown</div>
      <div class="stats-bar">
        ${bkSegs.map(s => `<div class="stats-bar-seg" style="width:${s.pct}%;background:${s.color}" title="${s.label}: ${s.n}"></div>`).join('')}
      </div>
      <div class="stats-bar-legend">
        ${bkSegs.map(s => `<div class="stats-bar-leg-item"><div class="stats-bar-dot" style="background:${s.color}"></div>${s.label} (${s.n})</div>`).join('')}
      </div>
    </div>
    <div class="stats-highlights">
      ${topDev ? `<div class="stat-hl">
        <div class="stat-hl-lbl">Most-read developer</div>
        <div class="stat-hl-val">${escHtml(topDev.name)}</div>
        <div class="stat-hl-sub">${topDev.count} title${topDev.count !== 1 ? 's' : ''}${topDev.time ? ' · ' + (formatPlaytime(topDev.time) || '') + ' read' : ''}</div>
      </div>` : ''}
      ${longest ? `<div class="stat-hl">
        <div class="stat-hl-lbl">Longest completed</div>
        <div class="stat-hl-val">${escHtml(longest.title)}</div>
        <div class="stat-hl-sub">${Math.round(longest.length_minutes / 60)}h average length</div>
      </div>` : ''}
    </div>
    </div>`;
  renderAchievements(computeAchStats());
  renderSessionsLog();
}

function renderSessionsLog() {
  const wrap = document.getElementById('stats-wrap');
  if (!wrap) return;
  wrap.querySelector('.sessions-section')?.remove();
  const sessions = (settings.sessions || []).slice().reverse(); // newest first

  const section = document.createElement('div');
  section.className = 'sessions-section';
  if (!sessions.length) {
    section.innerHTML = `
      <div class="stats-head" style="margin-top:28px">
        <h2>Reading Sessions</h2>
        <span class="sub">none logged yet</span>
      </div>
      <div class="sessions-empty">No sessions yet — play a visual novel for 30+ minutes and it'll show up here.</div>`;
    // Still render the recycle list here: deleting your only session must not
    // strand it somewhere unreachable.
    renderDeletedBin(section);
    wrap.appendChild(section);
    return;
  }
  section.innerHTML = `
    <div class="stats-head" style="margin-top:28px">
      <h2>Reading Sessions</h2>
      <span class="sub">${sessions.length} session${sessions.length !== 1 ? 's' : ''} logged</span>
      <div class="btn-sm sec" id="session-add-btn" style="margin-left:auto">+ Add session</div>
    </div>
    <div class="sessions-list">
      ${sessions.map(s => {
        const e = entryById(s.vnId);
        const url = e ? imgUrl(e.image, e.id) : null;
        const title = sessionTitle(s);
        const when  = formatLastPlayed(s.endedAt);
        const dur   = formatPlaytime(s.durationSeconds);
        const status = e && e.status ? e.status : null;
        return `<div class="session-item" data-skey="${escHtml(sessionKey(s))}" title="Click for details">
          <div class="session-thumb">${url ? `<img src="${escHtml(url)}" loading="lazy" />` : ''}</div>
          <div class="session-title">${escHtml(title)}</div>
          ${s.manual ? `<div class="session-manual">Added by hand</div>` : ''}
          ${status ? `<div class="session-status">${escHtml(capitalize(status))}</div>` : ''}
          ${when ? `<div class="session-when">${escHtml(when)}</div>` : ''}
          ${dur   ? `<div class="session-dur">${escHtml(dur)}</div>` : ''}
        </div>`;
      }).join('')}
    </div>`;
  renderDeletedBin(section);

  wrap.appendChild(section);

  section.querySelectorAll('.session-item').forEach(el =>
    el.addEventListener('click', () => openSessionDetail(el.dataset.skey)));
  section.querySelector('#session-add-btn')?.addEventListener('click', () => openSessionForm(null));
}

// Recycle list for deleted sessions — restore or permanently discard.
function renderDeletedBin(section) {
  const binned = settings.deletedSessions || [];
  if (binned.length) {
    const bin = document.createElement('div');
    bin.className = 'deleted-sessions';
    bin.innerHTML = `
      <div class="ds-toggle" id="ds-toggle">
        <span class="ds-chev">›</span>
        <span>Recently deleted</span>
        <span class="ds-count">${binned.length}</span>
      </div>
      <div class="ds-list hidden" id="ds-list">
        ${binned.map(s => `
          <div class="ds-row">
            <div class="ds-info">
              <span class="ds-title">${escHtml(sessionTitle(s))}</span>
              <span class="ds-meta">${escHtml(longDate(s.startedAt))} · ${escHtml(formatPlaytime(s.durationSeconds) || '')}</span>
            </div>
            <div class="btn-sm sec ds-restore" data-skey="${escHtml(sessionKey(s))}">Restore</div>
            <div class="btn-sm danger ds-discard" data-skey="${escHtml(sessionKey(s))}">Discard</div>
          </div>`).join('')}
      </div>`;
    section.appendChild(bin);
    bin.querySelector('#ds-toggle').addEventListener('click', () => {
      const list = bin.querySelector('#ds-list');
      list.classList.toggle('hidden');
      bin.querySelector('#ds-toggle').classList.toggle('on', !list.classList.contains('hidden'));
    });
    bin.querySelectorAll('.ds-restore').forEach(el =>
      el.addEventListener('click', () => restoreSession(el.dataset.skey)));
    bin.querySelectorAll('.ds-discard').forEach(el =>
      el.addEventListener('click', () => discardSession(el.dataset.skey)));
  }
}

// Stable identity for a session — the stored objects have no id, and the list is
// rendered newest-first while the array is oldest-first, so an index would drift.
const sessionKey = s => `${s.vnId}|${s.startedAt}`;

// Dates and times follow the interface language; English keeps the system locale.
const uiLocale  = () => (window.I18N && I18N.lang === 'ja' ? 'ja-JP' : []);
const clockTime = ts => new Date(ts).toLocaleTimeString(uiLocale(), { hour: '2-digit', minute: '2-digit' });
const longDate  = ts => new Date(ts).toLocaleDateString(uiLocale(), { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
// Prefer the live entry's display title (respects the title-language setting) over
// the name frozen into the session at write time — the tracker and manual entry
// captured different title variants, so the same VN could appear under two names.
const sessionTitle = s => {
  const e = entryById(s.vnId);
  return e ? displayTitle(e) : (s.vnTitle || s.vnId);
};

function timeOfDay(ts) {
  const h = new Date(ts).getHours();
  if (h < 5)  return 'night';
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  if (h < 22) return 'evening';
  return 'night';
}

// Phrasings for the gap between sessions, bucketed by how long the break was.
// Several per bucket so the same sentence doesn't repeat down the list, picked
// by a hash of the session so it stays put instead of changing on every render.
const GAP_PHRASES = {
  hours: [
    'Back to it {g} later, the same day.',
    'Only {g} away from the previous session.',
    'A short break — {g} — then straight back in.',
    'Returned after {g}.',
  ],
  day: [
    'Continued the next day.',
    'Back the following day.',
    'One day between this and the last session.',
    'Picked it up again a day later.',
  ],
  days: [
    'Picked back up {g} later.',
    'Returned after {g} away.',
    '{g} passed between sessions.',
    'Back to it {g} after the last time.',
  ],
  weeks: [
    'Back after {g} away.',
    'Resumed following a {g} break.',
    '{g} went by before this session.',
    'Returned to it {g} later.',
  ],
  long: [
    'Back to it after {g} away.',
    'A long pause — {g} since the previous session.',
    'Returned after {g} on the shelf.',
    '{g} passed before picking this up again.',
  ],
};

// Stable index from a string, so a given session always gets the same phrasing.
function stableIndex(str, n) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h) % n;
}

function gapSentence(ms, key) {
  // Derive the bucket from the SAME rounding formatGap uses. Bucketing on the raw
  // value independently meant a 1.9-day gap rendered as "2 days" but picked the
  // one-day phrasing, which then flatly contradicted the number.
  const { text, bucket } = gapParts(ms);
  const options = GAP_PHRASES[bucket];
  return options[stableIndex(key, options.length)].replace('{g}', text);
}

// Coarse gap between two sessions ("5 days", "3 hours") — enough to spot a
// stalled read without pretending to precision. Returns the phrasing bucket
// alongside the text so wording and number are always derived from one rounding.
function gapParts(ms) {
  const mins = Math.round(ms / 60000);
  if (mins < 60) return { text: `${mins}m`, bucket: 'hours' };
  const hours = Math.round(mins / 60);
  if (hours < 24) return { text: `${hours} hour${hours !== 1 ? 's' : ''}`, bucket: 'hours' };
  const days = Math.round(hours / 24);
  if (days < 30) {
    return {
      text: `${days} day${days !== 1 ? 's' : ''}`,
      bucket: days === 1 ? 'day' : (days < 7 ? 'days' : 'weeks'),
    };
  }
  const months = Math.round(days / 30);
  return { text: `${months} month${months !== 1 ? 's' : ''}`, bucket: 'long' };
}

const formatGap = ms => gapParts(ms).text;

function closeSessionModal() {
  document.getElementById('session-overlay')?.classList.add('hidden');
}

function openSessionDetail(skey) {
  const s = (settings.sessions || []).find(x => sessionKey(x) === skey);
  if (!s) return;
  const overlay = document.getElementById('session-overlay');
  const body = document.getElementById('session-modal-body');
  if (!overlay || !body) return;

  const e = entryById(s.vnId);
  const url = e ? imgUrl(e.image, e.id) : null;
  const title = sessionTitle(s);
  body.innerHTML = `
    <div class="sm-head">
      <div class="sm-cover">${url ? `<img src="${escHtml(url)}" alt="" />` : ''}</div>
      <div class="sm-headtext">
        <div class="modal-kicker">Reading Session</div>
        <h2 class="sm-title">${escHtml(title)}</h2>
        <div class="sm-badges">
          ${e && e.status ? `<span class="session-status">${escHtml(capitalize(e.status))}</span>` : ''}
          ${s.manual ? `<span class="session-manual">Added by hand</span>` : ''}
        </div>
      </div>
    </div>
    ${renderSessionDetail(s)}`;
  body.querySelector('.session-edit')?.addEventListener('click', () => { closeSessionModal(); openSessionForm(s); });
  body.querySelector('.session-delete')?.addEventListener('click', () => deleteSession(s));
  overlay.classList.remove('hidden');
}

function renderSessionDetail(s) {
  const e = entryById(s.vnId);
  const cells = [];
  // Matches the title modal's meta grid: a small mono label over a bold value.
  const cell = (k, v, sub, span) => cells.push(
    `<div class="modal-meta-cell"${span ? ' style="grid-column:1/-1"' : ''}>
       <div class="mk">${escHtml(k)}</div>
       <div class="mv">${escHtml(v)}</div>
       ${sub ? `<div class="mv-sub">${escHtml(sub)}</div>` : ''}
     </div>`);

  cell('Duration', formatPlaytime(s.durationSeconds) || '—');
  cell('Clock', `${clockTime(s.startedAt)} – ${clockTime(s.endedAt)}`);

  // Position within this title's own history, and the gap before it.
  const mine = (settings.sessions || [])
    .filter(x => x.vnId === s.vnId)
    .sort((a, b) => a.startedAt - b.startedAt);
  const idx = mine.findIndex(x => sessionKey(x) === sessionKey(s));
  cell('Session', `${idx + 1} of ${mine.length}`, 'for this title');
  cell('When', longDate(s.startedAt), timeOfDay(s.startedAt));

  if (e) {
    const total = e.playtime_seconds || 0;
    if (total > 0) {
      cell('Share', `${Math.round((s.durationSeconds / total) * 100)}%`, `of ${formatPlaytime(total)} total`);
    }
    const avgSec = (e.length_minutes || 0) * 60;
    if (avgSec > 0 && total > 0) {
      cell('Progress', `${Math.round((total / avgSec) * 100)}%`, `of ~${Math.round(avgSec / 3600)}h average`);
    }
  }

  // Only claim a session finished the title when the recorded finish actually
  // falls inside it; otherwise just note it was the last one.
  let flag = '';
  if (e) {
    const fin = e.finished_at;
    if (fin && fin >= s.startedAt && fin <= s.endedAt) flag = 'Finished in this session';
    else if (e.status === 'finished' && idx === mine.length - 1) flag = 'Last session before finishing';
  }

  // The gap reads as a fact about your reading, not a statistic, so it belongs in
  // a sentence under the grid rather than as another number in it.
  let note = '';
  if (idx === 0 && mine.length > 1) note = 'Your first session of this title.';
  else if (idx > 0) {
    const gap = s.startedAt - mine[idx - 1].endedAt;
    if (gap > 0) note = gapSentence(gap, sessionKey(s));
  }

  // A hand-added session that was left out of the playtime total is otherwise
  // indistinguishable from one that counted, so say which it was.
  const ptNote = s.manual
    ? (s.countsPlaytime ? 'Counted toward this title’s playtime.' : 'Not counted toward this title’s playtime.')
    : '';

  return `<div class="modal-meta-grid">${cells.join('')}</div>
    ${note ? `<div class="sd-note">${escHtml(note)}</div>` : ''}
    ${ptNote ? `<div class="sd-sub">${escHtml(ptNote)}</div>` : ''}
    ${flag ? `<div class="sd-flag">${escHtml(flag)}</div>` : ''}
    <div class="sd-actions">
      <div class="btn-sm sec session-edit">Edit</div>
      <div class="btn-sm danger session-delete">Delete</div>
    </div>`;
}

async function writeSessions(list) {
  // Kept oldest-first to match how the tracker appends them.
  const sorted = list.slice().sort((a, b) => a.startedAt - b.startedAt);
  settings.sessions = sorted;
  await window.api.writeSetting('sessions', sorted);
  renderStats();
}

// Deleting keeps a copy in a small recycle list rather than dropping it — a
// mistaken delete used to be unrecoverable, with only a confirm dialog in the way.
const DELETED_SESSION_LIMIT = 20;

// A session only ever contributed playtime if it was saved with the box ticked.
// Anything the tracker logged itself is already counted, so it must never be
// adjusted here or the time would be double-counted.
const sessionPlaytime = s => (s && s.countsPlaytime ? (s.durationSeconds || 0) : 0);
async function adjustPlaytime(vnId, deltaSeconds, playedAt) {
  if (!deltaSeconds) return;
  try { await window.api.libraryAdjustPlaytime(vnId, deltaSeconds, playedAt || null); } catch (_) {}
  await loadEntries();
}

async function deleteSession(s) {
  if (!confirm('Delete this reading session? You can restore it afterwards from "Recently deleted".')) return;
  closeSessionModal();
  const kept = [{ ...s, deletedAt: Date.now() }, ...(settings.deletedSessions || [])]
    .slice(0, DELETED_SESSION_LIMIT);
  settings.deletedSessions = kept;
  await window.api.writeSetting('deletedSessions', kept);
  await writeSessions((settings.sessions || []).filter(x => sessionKey(x) !== sessionKey(s)));
  await adjustPlaytime(s.vnId, -sessionPlaytime(s));
}

async function restoreSession(key) {
  const item = (settings.deletedSessions || []).find(x => sessionKey(x) === key);
  if (!item) return;
  const { deletedAt, ...clean } = item; // drop the bookkeeping field on the way back
  const rest = (settings.deletedSessions || []).filter(x => sessionKey(x) !== key);
  settings.deletedSessions = rest;
  await window.api.writeSetting('deletedSessions', rest);
  await writeSessions([...(settings.sessions || []), clean]);
  await adjustPlaytime(clean.vnId, sessionPlaytime(clean), clean.endedAt);
}

async function discardSession(key) {
  if (!confirm('Permanently discard this session? This one cannot be undone.')) return;
  const rest = (settings.deletedSessions || []).filter(x => sessionKey(x) !== key);
  settings.deletedSessions = rest;
  await window.api.writeSetting('deletedSessions', rest);
  renderStats();
}

// Manual add/edit — for sessions the tracker missed (or got wrong).
function openSessionForm(existing) {
  const overlay = document.getElementById('session-overlay');
  const host = document.getElementById('session-modal-body');
  if (!overlay || !host) return;

  // Only titles you actually own can have reading sessions — wishlist entries
  // aren't things you've read. An existing session's title is kept selectable
  // even if it has since left the library, so editing it still resolves.
  const owned = entries
    .filter(e => e.library || (existing && e.id === existing.vnId))
    .sort((a, b) => displayTitle(a).localeCompare(displayTitle(b)));
  const hhmm = d => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  const start = existing ? new Date(existing.startedAt) : new Date();
  const end   = existing ? new Date(existing.endedAt) : new Date(start.getTime() + 3600000);
  const dateVal = `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}-${String(start.getDate()).padStart(2, '0')}`;

  // Titles are picked by typing rather than hunting through a long dropdown, and
  // the end time is entered directly instead of making you work out the minutes.
  // A session the tracker logged itself is already in the title's playtime, so
  // the box is shown ticked but locked — offering it would double-count the time.
  const autoLogged = !!(existing && !existing.manual);
  const titleOf = e => displayTitle(e);
  const currentTitle = existing ? (entryById(existing.vnId) ? titleOf(entryById(existing.vnId)) : existing.vnTitle) : '';

  host.innerHTML = `
    <div class="modal-kicker">${existing ? 'Edit Session' : 'Add Session'}</div>
    <div class="session-form">
      <div class="sf-grid">
        <label class="sf-wide">Title
          <input list="sf-vn-list" id="sf-vn" autocomplete="off" placeholder="Start typing a title from your library…" value="${escHtml(currentTitle)}" />
          <datalist id="sf-vn-list">${owned.map(e => `<option value="${escHtml(titleOf(e))}"></option>`).join('')}</datalist>
        </label>
        <label>Date<input type="date" id="sf-date" value="${dateVal}" /></label>
        <label>Started<input type="time" id="sf-time" value="${hhmm(start)}" /></label>
        <label>Ended<input type="time" id="sf-end" value="${hhmm(end)}" /></label>
      </div>
      <div class="sf-hint" id="sf-hint"></div>
      <label class="sf-check">
        <input type="checkbox" id="sf-playtime" ${autoLogged || (existing ? existing.countsPlaytime : true) ? 'checked' : ''} ${autoLogged ? 'disabled' : ''} />
        <span>${autoLogged ? 'Already counted — this session was tracked automatically' : "Add this to the title's total playtime"}</span>
      </label>
      <div class="sf-actions">
        <div class="btn-sm pri" id="sf-save">Save</div>
        <div class="btn-sm sec" id="sf-cancel">Cancel</div>
      </div>
      <div class="sf-err" id="sf-err"></div>
    </div>`;
  overlay.classList.remove('hidden');

  // Reading past midnight is normal, so an end time earlier than the start is
  // treated as the next day rather than rejected as invalid.
  const durationMins = () => {
    const [sh, sm] = (host.querySelector('#sf-time').value || '').split(':').map(Number);
    const [eh, em] = (host.querySelector('#sf-end').value || '').split(':').map(Number);
    if ([sh, sm, eh, em].some(n => !Number.isFinite(n))) return null;
    let mins = (eh * 60 + em) - (sh * 60 + sm);
    if (mins <= 0) mins += 1440;
    return mins;
  };
  const syncHint = () => {
    const m = durationMins();
    const hint = host.querySelector('#sf-hint');
    if (m == null) { hint.textContent = ''; return; }
    const crosses = ((host.querySelector('#sf-end').value || '') <= (host.querySelector('#sf-time').value || ''));
    hint.textContent = `Duration: ${formatPlaytime(m * 60)}${crosses ? ' · ends the next day' : ''}`;
  };
  host.querySelector('#sf-time').addEventListener('input', syncHint);
  host.querySelector('#sf-end').addEventListener('input', syncHint);
  syncHint();

  host.querySelector('#sf-cancel').addEventListener('click', closeSessionModal);
  host.querySelector('#sf-save').addEventListener('click', async () => {
    const typed = (host.querySelector('#sf-vn').value || '').trim();
    const date = host.querySelector('#sf-date').value;
    const time = host.querySelector('#sf-time').value;
    const minutes = durationMins();
    const err = host.querySelector('#sf-err');
    if (!typed) { err.textContent = 'Pick a title from your library.'; return; }
    // Resolve the typed name back to an entry (case-insensitive, so it doesn't
    // punish you for not matching the datalist exactly).
    const match = owned.find(e => titleOf(e).toLowerCase() === typed.toLowerCase());
    if (!match) { err.textContent = `No title in your library matches “${typed}”.`; return; }
    const vnId = match.id;
    if (!date || !time || minutes == null || minutes < 1) {
      err.textContent = 'Fill in the date, start and end times.'; return;
    }
    const startedAt = new Date(`${date}T${time}`).getTime();
    if (!Number.isFinite(startedAt)) { err.textContent = 'That date/time is not valid.'; return; }
    const endedAt = startedAt + minutes * 60000;
    const countsPlaytime = autoLogged ? false : host.querySelector('#sf-playtime').checked;
    // Reject a session that overlaps one already logged for the same title —
    // otherwise you get two near-identical rows that are impossible to tell apart.
    const clash = (settings.sessions || []).some(x =>
      x.vnId === vnId &&
      (!existing || sessionKey(x) !== sessionKey(existing)) &&
      startedAt < x.endedAt && endedAt > x.startedAt);
    if (clash) { err.textContent = 'That overlaps a session already logged for this title.'; return; }
    const e = entryById(vnId);
    const next = (settings.sessions || []).filter(x => !existing || sessionKey(x) !== sessionKey(existing));
    next.push({
      vnId,
      vnTitle: (e && e.title) || vnId,
      startedAt,
      endedAt,
      durationSeconds: minutes * 60,
      manual: existing ? (existing.manual || !autoLogged) : true,
      countsPlaytime,
    });
    closeSessionModal();
    await writeSessions(next);
    // Editing has to move by the difference: the old contribution comes off and
    // the new one goes on, which also covers ticking or unticking the box.
    if (autoLogged) return; // its time is the tracker's; leave the total alone
    const before = existing ? sessionPlaytime(existing) : 0;
    const after  = countsPlaytime ? minutes * 60 : 0;
    if (existing && existing.vnId !== vnId) {
      await adjustPlaytime(existing.vnId, -before);
      await adjustPlaytime(vnId, after, endedAt);
    } else {
      await adjustPlaytime(vnId, after - before, endedAt);
    }
  });
}

// ── Achievement helpers ────────────────────────────────────────────────────────
function computeAchStats() {
  return {
    totalSeconds:     entries.reduce((sum, e) => sum + (e.playtime_seconds || 0), 0),
    finishedWithTime: entries.filter(e => e.status === 'finished' && (e.playtime_seconds || 0) >= FINISH_MIN_SECONDS).length,
    longFinished:     entries.filter(e => e.status === 'finished' && (e.playtime_seconds || 0) >= FINISH_MIN_SECONDS && (e.length_minutes || 0) >= 3000).length,
    unplayedCount:    entries.filter(e => e.library && (!e.status || e.status === 'unplayed')).length,
    libraryCount:     entries.filter(e => e.library).length,
  };
}

function achUnlockedCount() {
  const saved = settings.achievements || {};
  return ACHIEVEMENTS.filter(a => saved[a.id]).length;
}

// Show a small unseen-count badge on the Stats tab (cleared when Stats is opened).
function updateAchBadge() {
  const nav = document.querySelector('.tnav[data-view="stats"]');
  if (!nav) return;
  let badge = nav.querySelector('.tnav-badge');
  const n = achUnlockedCount() - (settings.achSeenCount || 0);
  if (n > 0) {
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'tnav-badge';
      nav.appendChild(badge);
    }
    badge.textContent = n;
  } else if (badge) {
    badge.remove();
  }
}

// Called when the user opens Stats — marks all current unlocks as seen.
function markAchievementsSeen() {
  const n = achUnlockedCount();
  if ((settings.achSeenCount || 0) !== n) {
    settings.achSeenCount = n;
    window.api.writeSetting('achSeenCount', n);
  }
  updateAchBadge();
}

async function checkAndUnlockAchievements() {
  const achStats = computeAchStats();
  const saved = { ...(settings.achievements || {}) };
  let changed = false;
  for (const a of ACHIEVEMENTS) {
    const ok = a.check(achStats);
    if (ok && !saved[a.id]) {          // newly earned
      saved[a.id] = { unlockedAt: Date.now() };
      changed = true;
    } else if (!ok && saved[a.id]) {   // no longer qualifies (e.g. a cheated finish) → revoke
      delete saved[a.id];
      changed = true;
    }
  }
  if (changed) {
    settings.achievements = saved;
    await window.api.writeSetting('achievements', saved);
  }
  // Never let the seen-count exceed what's actually unlocked (badge math stays correct
  // after a revoke).
  const uc = achUnlockedCount();
  if ((settings.achSeenCount || 0) > uc) {
    settings.achSeenCount = uc;
    await window.api.writeSetting('achSeenCount', uc);
  }
  updateAchBadge();
}

function renderAchievements(achStats) {
  const saved = settings.achievements || {};
  const wrap = document.getElementById('stats-wrap');
  if (!wrap) return;
  wrap.querySelector('.ach-section')?.remove();

  const unlocked = ACHIEVEMENTS.filter(a => saved[a.id]).length;
  const section = document.createElement('div');
  section.className = 'ach-section';

  section.innerHTML = `
    <div class="stats-head" style="margin-top:28px">
      <h2>Achievements</h2>
      <span class="sub">${unlocked} / ${ACHIEVEMENTS.length} unlocked</span>
    </div>
    <div class="achievements-grid">
      ${ACHIEVEMENTS.map(a => {
        const isUnlocked = !!saved[a.id];
        let extra = '';
        if (isUnlocked) {
          const dateStr = new Date(saved[a.id].unlockedAt)
            .toLocaleDateString(window.I18N && I18N.lang === 'ja' ? 'ja-JP' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
          extra = `<div class="ach-date">${escHtml(dateStr)}</div>`;
        } else if (!a.binary && a.prog) {
          const [val, max] = a.prog(achStats);
          const pct = max > 0 ? Math.min(100, Math.round((val / max) * 100)) : 0;
          extra = `<div class="ach-prog-wrap"><div class="ach-prog-bar" style="width:${pct}%"></div></div>
                   <div class="ach-prog-txt">${escHtml(a.fmt(achStats))}</div>`;
        }
        return `
          <div class="ach-card ${isUnlocked ? 'unlocked' : 'locked'}">
            <div class="ach-glyph">${escHtml(a.glyph)}</div>
            <div class="ach-body">
              <div class="ach-label">${escHtml(a.label)}</div>
              <div class="ach-desc">${escHtml(a.desc)}</div>
              ${extra}
            </div>
          </div>`;
      }).join('')}
    </div>`;
  wrap.appendChild(section);
}

// Background backfill: enrich every library/wishlist entry that's missing
// metadata (year, developer, length, alttitle) so grids show full info
// without the user opening each one. Throttled to respect VNDB rate limits.
let backfillRunning = false;
async function backfillMeta() {
  if (backfillRunning) return;
  backfillRunning = true;
  try {
    const missing = entries.filter(e =>
      (e.library || e.wishlist) &&
      (!e.released || !e.developer || !e.length_minutes || e.alttitle == null ||
       !Array.isArray(e.tags) || e.nsfwRuleVersion !== NSFW_RULE_VERSION));
    if (!missing.length) return;
    let anyChanged = false;
    for (const e of missing) {
      try {
        const data = await window.api.vndbGet(e.id, { background: true });
        const full = data.results?.[0];
        if (full) {
          const changed = await window.api.entryEnrich({
            id:             e.id,
            alttitle:       full.alttitle || null,
            title_en:       pickVndbTitle(full, 'en'),
            title_ja:       pickVndbTitle(full, 'ja'),
            title_orig:     full.title || null,
            released:       full.released || null,
            developer:      devName(full),
            length_minutes: full.length_minutes || null,
            description:    full.description ? stripBBCode(full.description) : null,
            nsfw:           isNsfw(full), // accurate (full has tags); persisted for tagless views
            nsfwRuleVersion: NSFW_RULE_VERSION,
            tags:           (full.tags || []).filter(t => t && t.category !== 'tech')
                              .sort((a, b) => (b.rating || 0) - (a.rating || 0))
                              .slice(0, 20).map(t => t.name),
            extlinks: Array.isArray(full.extlinks) ? full.extlinks : undefined,
          });
          if (changed) anyChanged = true;
        }
      } catch (_) { /* skip this one */ }
      await new Promise(r => setTimeout(r, 280)); // throttle ~3.5 req/s
    }
    if (anyChanged) await loadEntries(); // refresh grids with backfilled data
  } finally {
    backfillRunning = false;
  }
}

// ── HOME ──────────────────────────────────────────────────────────────────────
function renderHome() {
  const scroll = document.getElementById('home-scroll');
  if (!scroll) return;

  let lib = entries.filter(e => e.library);
  if (!settings.showExcluded) lib = lib.filter(e => !e.excluded);
  if (settings.nsfwHideLibrary) lib = lib.filter(e => !isNsfw(e));
  lib.sort(byNewest);
  homeVisible = lib;

  // Shelves scroll horizontally and show everything — capping at a fixed count
  // left large gaps on a wide window while hiding titles that would have fit.
  const reading    = lib.filter(e => (e.status || 'unplayed') === 'reading');
  const allPile    = lib.filter(e => (e.status || 'unplayed') === 'unplayed');
  const pile       = allPile;
  const finished   = lib.filter(e => e.status === 'finished');
  const cur = getBestHeroEntry(lib);

  // hero
  let heroHtml = '';
  if (cur) {
    const url      = imgUrl(cur.image, cur.id);
    const onDev    = !!cur.exe_path;
    const pt       = formatPlaytime(cur.playtime_seconds);
    const lp       = formatLastPlayed(cur.last_played);
    const isRunning = runningVNIds.has(cur.id);
    const kicker   = cur.last_played ? '▶ Last played' : (cur.status === 'reading' ? '▶ Currently reading' : '▶ From your library');
    heroHtml = `
      <div class="hero2">
        <div class="hero2-cover">
          ${makePoster(url, 13, isNsfw(cur), settings.nsfwBlurLibrary)}
        </div>
        <div class="hero2-body">
          <div class="hero2-kicker">${kicker}</div>
          <div class="hero2-title">${escHtml(cur.title)}</div>
          <div class="hero2-meta">
            ${cur.released ? `<span>${cur.released.slice(0,4)}</span>` : ''}
            ${cur.developer ? `<span class="vr"></span><span>${escHtml(cur.developer)}</span>` : ''}
            ${pt ? `<span class="vr"></span><span>${pt} played</span>` : ''}
            ${lp ? `<span class="vr"></span><span>last played ${lp}</span>` : ''}
            ${!pt && !lp ? `<span class="vr"></span><span style="display:inline-flex;align-items:center;gap:6px">${onDev ? '<span class="dev-dot"></span>on device' : '<span class="dev-dot off"></span>not installed'}</span>` : ''}
          </div>
          <div class="hero2-actions">
            ${isRunning
              ? `<div class="btn-pri btn-stop" id="hero-action">■ Stop</div>`
              : onDev
                ? `<div class="btn-pri" id="hero-action">${icon('play', 15, true)} ${cur.status === 'reading' ? 'Continue' : 'Launch'}</div>`
                : `<div class="btn-pri" id="hero-action">${icon('folder', 15)} Locate on device</div>`}
            <div class="btn-sec" id="hero-details">Details</div>
          </div>
        </div>
      </div>`;
  } else {
    heroHtml = `
      <div class="hero2" style="align-items:center;justify-content:center;min-height:200px;">
        <div style="text-align:center">
          <div style="font-weight:700;font-size:24px;margin-bottom:14px">Your pile awaits.</div>
          <div class="btn-pri" id="hero-action">${icon('browse', 16)} Browse VNDB</div>
        </div>
      </div>`;
  }

  // pile stats
  const totalPt = lib.reduce((acc, e) => acc + (e.playtime_seconds || 0), 0);
  const totalH  = formatPlaytime(totalPt);
  const pilestatHtml = lib.length > 0 ? `
    <div class="pilestat">
      <div class="seg"><b>${lib.length}</b> on the pile</div>
      <div class="vr"></div>
      <div class="seg"><b>${reading.length}</b> playing</div>
      <div class="vr"></div>
      <div class="seg"><b>${finished.length}</b> finished</div>
      ${totalH ? `<div class="vr"></div><div class="seg"><b>${totalH}</b> logged</div>` : ''}
    </div>` : '';

  const makeShelfCard = e => {
    const url    = imgUrl(e.image, e.id);
    const rating = ratingStr(e.rating);
    const pt     = formatPlaytime(e.playtime_seconds);
    return `<div class="bk" data-id="${escHtml(e.id)}">
      <div class="pv2-wrap">${makePoster(url, 12, isNsfw(e), settings.nsfwBlurLibrary)}</div>
      <div class="bk-title">${escHtml(e.title)}</div>
      <div class="bk-meta">
        ${rating ? `<span class="pt">★ ${rating}</span>` : ''}
        ${pt ? `<span>${pt}</span>` : (e.exe_path ? '<span>on device</span>' : '')}
      </div>
    </div>`;
  };

  // Arrows appear only when the row actually overflows (see wireShelfArrows).
  const makeShelf = (label, cnt, items, color, filter) => {
    if (!items.length) return '';
    return `<section class="shelf" style="--acc:${color}">
      <div class="shelf-head">
        <span class="sq" style="background:${color}"></span>
        <span class="lbl">${escHtml(label)}</span>
        <span class="cnt">${escHtml(cnt)}</span>
        <span class="more" data-goto="library" data-filter="${escHtml(filter)}">see all →</span>
      </div>
      <div class="shelf-strip">
        <button class="shelf-arrow shelf-arrow-l" hidden>&#8249;</button>
        <div class="shelf-row">${items.map(makeShelfCard).join('')}</div>
        <button class="shelf-arrow shelf-arrow-r" hidden>&#8250;</button>
      </div>
    </section>`;
  };

  // Every reading title belongs here, including the one spotlighted in the hero —
  // leaving it out made the most recently played title look absent from its own
  // section. The hero is a shortcut, not a substitute for the list.
  const nowPlaying = reading;
  const shelvesHtml = [
    allPile.length > 0    && makeShelf('The pile',          `${allPile.length} unplayed`, pile,       'var(--blue-deep)',      'unplayed'),
    nowPlaying.length > 0 && makeShelf('Now playing',       `${nowPlaying.length} total`, nowPlaying, 'var(--read-deep)',      'reading'),
    finished.length > 0   && makeShelf('Recently finished', `${finished.length} done`,    finished,   'oklch(0.58 0.17 305)',  'finished'),
  ].filter(Boolean).join('');

  scroll.innerHTML = `
    <div class="pad">${heroHtml}</div>
    ${pilestatHtml}
    ${shelvesHtml}
    <div style="height:32px"></div>`;

  // wire hero buttons
  document.getElementById('hero-action')?.addEventListener('click', async () => {
    if (!cur) { switchView('browse'); return; }
    if (runningVNIds.has(cur.id)) {
      if (confirm('Save your game first! Force-stop the process?')) {
        await stopVN(cur.id);
      }
      return;
    }
    if (cur.exe_path) {
      try {
        await window.api.launchVN(cur.exe_path, cur.id);
        runningVNIds.add(cur.id);
        await loadEntries();           // reflect auto unplayed→reading
        renderHome();
      } catch (err) { alert('Could not launch: ' + err.message); }
    } else {
      const p = await window.api.pickExe();
      if (p) { await window.api.libraryUpdateExe(cur.id, p); await loadEntries(); }
    }
  });
  document.getElementById('hero-details')?.addEventListener('click', () => {
    if (!cur) return;
    const idx = homeVisible.findIndex(e => e.id === cur.id);
    openModal(cur, idx >= 0 ? { list: homeVisible, idx } : null);
  });

  document.querySelectorAll('.bk[data-id]').forEach(el =>
    el.addEventListener('click', () => {
      const e = entryById(el.dataset.id);
      if (e) {
        const idx = homeVisible.findIndex(h => h.id === e.id);
        openModal(e, idx >= 0 ? { list: homeVisible, idx } : null);
      }
    }));
  // "See all" now lands on the matching status filter — it used to just switch to
  // Library and leave whatever filter happened to be selected last.
  document.querySelectorAll('.more[data-goto]').forEach(el =>
    el.addEventListener('click', () => {
      const filter = el.dataset.filter;
      if (filter) {
        libFilter = filter;
        libCollFilter = null; // status filters and collections are exclusive views
        libSelId = null;
        document.querySelectorAll('.fitem[data-filter]').forEach(f =>
          f.classList.toggle('on', f.dataset.filter === filter));
        renderCollectionsSidebar();
        renderLibrary();
      }
      switchView(el.dataset.goto);
    }));

  wireShelfArrows();
}

// Shelves hold every title in their category and scroll sideways; the arrows show
// only when there's actually more than fits, so a wide window just shows more.
function wireShelfArrows() {
  document.querySelectorAll('.shelf-strip').forEach(strip => {
    const row = strip.querySelector('.shelf-row');
    const left = strip.querySelector('.shelf-arrow-l');
    const right = strip.querySelector('.shelf-arrow-r');
    if (!row || !left || !right) return;
    const sync = () => {
      const overflow = row.scrollWidth - row.clientWidth > 4;
      left.hidden  = !overflow || row.scrollLeft <= 2;
      right.hidden = !overflow || row.scrollLeft >= row.scrollWidth - row.clientWidth - 2;
    };
    const step = () => Math.max(row.clientWidth * 0.8, 200);
    left.addEventListener('click', () => row.scrollBy({ left: -step(), behavior: 'smooth' }));
    right.addEventListener('click', () => row.scrollBy({ left: step(), behavior: 'smooth' }));
    row.addEventListener('scroll', sync);
    // Re-check when the window resizes, so arrows appear/disappear as space changes.
    if (!wireShelfArrows._resizeHooked) {
      window.addEventListener('resize', () => document.querySelectorAll('.shelf-strip').forEach(s => {
        s.dispatchEvent(new Event('shelf-resync'));
      }));
      wireShelfArrows._resizeHooked = true;
    }
    strip.addEventListener('shelf-resync', sync);
    requestAnimationFrame(sync);
  });
}

// Force-stop a running VN. When the game can't be found (it was already closed,
// or it's running somewhere Tsundoku can't see), say so — Stop used to do
// nothing silently, so clicking it again and again looked broken.
async function stopVN(id) {
  let stopped = false;
  try { stopped = await window.api.stopVN(id); } catch {}
  if (!stopped) {
    runningVNIds.delete(id);
    alert("Couldn't find the running game to stop it. If it's still open, close it from inside the game.");
    await loadEntries();
  }
}

// ── LIBRARY ───────────────────────────────────────────────────────────────────
function renderLibrary() {
  let lib = entries.filter(e => e.library);
  if (!settings.showExcluded) lib = lib.filter(e => !e.excluded);
  if (settings.nsfwHideLibrary) lib = lib.filter(e => !isNsfw(e));

  const counts = { all: lib.length };
  STATUS_LIST.forEach(s => {
    counts[s] = lib.filter(e => (e.status || 'unplayed') === s).length;
  });
  ['all', ...STATUS_LIST].forEach(s => {
    const el = document.getElementById(`f-count-${s}`);
    if (el) el.textContent = counts[s];
  });

  let filtered = lib;
  if (libFilter !== 'all') filtered = lib.filter(e => (e.status || 'unplayed') === libFilter);
  if (libSearch.trim()) {
    const q = libSearch.toLowerCase();
    filtered = filtered.filter(e => (e.title || '').toLowerCase().includes(q));
  }
  if (libTagFilters.length) {
    filtered = filtered.filter(e => {
      const tags = (e.tags || []).map(t => (t || '').toLowerCase());
      return libTagFilters.every(f => tags.some(t => t.includes(f.name.toLowerCase())));
    });
  }
  if (libCollFilter !== null) {
    const coll = (settings.collections || []).find(c => c.id === libCollFilter);
    if (coll) filtered = filtered.filter(e => coll.vnIds.includes(e.id));
    else libCollFilter = null;
  }
  // Apply sort
  const sortFns = {
    added:  byNewest,
    played: (a, b) => (b.last_played || 0) - (a.last_played || 0),
    alpha:  (a, b) => (a.title || '').localeCompare(b.title || ''),
    year:   (a, b) => (b.released || '').localeCompare(a.released || ''),
  };
  filtered.sort(sortFns[libSort] || byNewest);

  const onDevice  = filtered.filter(e => e.exe_path);
  const offDevice = filtered.filter(e => !e.exe_path);

  // Collection view: the heading becomes the collection's name and the
  // "Add to collection" button appears (collections are a view, not a filter).
  const activeColl = libCollFilter ? (settings.collections || []).find(c => c.id === libCollFilter) : null;
  const headingEl = document.getElementById('lib-heading');
  if (headingEl) headingEl.textContent = activeColl ? activeColl.name : 'Your shelf';
  const addCollBtn = document.getElementById('lib-addcoll');
  if (addCollBtn) addCollBtn.classList.toggle('hidden', !activeColl);

  const countEl = document.getElementById('lib-count');
  if (countEl) countEl.textContent = `${filtered.length} visual novel${filtered.length !== 1 ? 's' : ''}`;

  const sections   = document.getElementById('lib-sections');
  const emptyEl    = document.getElementById('lib-empty');
  const emptyTitle = document.getElementById('lib-empty-title');
  const emptySub   = document.getElementById('lib-empty-sub');

  if (filtered.length === 0) {
    libVisible = [];
    sections.innerHTML = '';
    emptyEl.classList.remove('hidden');
    if (emptyTitle) {
      emptyTitle.textContent = lib.length === 0
        ? 'Your library is empty'
        : activeColl
          ? 'This collection is empty'
          : libSearch.trim()
            ? `No results for “${libSearch}”`
            : 'No visual novels match this filter';
    }
    if (emptySub) {
      emptySub.innerHTML = lib.length === 0
        ? 'Browse VNDB to add visual novels<br />or scan your games folder in Settings.'
        : activeColl
          ? 'Click “Add to collection” above to add titles from your library.'
          : 'Try a different filter or search term.';
    }
    document.getElementById('lib-preview').classList.add('hidden');
    return;
  }
  emptyEl.classList.add('hidden');

  if (libSelId && !filtered.find(e => e.id === libSelId)) libSelId = null;
  if (!libSelId && filtered.length > 0) libSelId = filtered[0].id;

  // Reflect the active view on the grid/list toggle.
  const isList = (settings.libView || 'grid') === 'list';
  document.querySelectorAll('#lib-view-toggle .lvt-btn').forEach(b =>
    b.classList.toggle('on', b.dataset.libview === (isList ? 'list' : 'grid')));

  libVisible = [...onDevice, ...offDevice];

  const makeSection = isList ? makeListSection : makeSGSection;
  sections.innerHTML = [
    onDevice.length  && makeSection(icon('folder', 13), 'On this PC',   onDevice.length,  onDevice),
    offDevice.length && makeSection(icon('clock',  13), 'Not installed', offDevice.length, offDevice),
  ].filter(Boolean).join('');

  document.querySelectorAll('.sg[data-id], .lib-row[data-id]').forEach(el => {
    el.addEventListener('click', () => {
      // On narrow windows the detail panel is collapsed (CSS), so open the modal
      // instead of selecting into a panel the user can't see.
      if (window.matchMedia('(max-width: 900px)').matches) {
        const entry = entryById(el.dataset.id);
        if (entry) {
          const idx = libVisible.findIndex(e => e.id === entry.id);
          openModal(entry, idx >= 0 ? { list: libVisible, idx } : null);
        }
        return;
      }
      libSelId = el.dataset.id;
      document.querySelectorAll('.sg, .lib-row').forEach(s => s.classList.remove('sel'));
      el.classList.add('sel');
      renderLibPreview(entryById(libSelId));
    });
  });

  // List-view inline launch buttons.
  document.querySelectorAll('.lr-launch').forEach(el => {
    el.addEventListener('click', async e => {
      e.stopPropagation();
      const entry = entryById(el.dataset.id);
      if (!entry || !entry.exe_path) return;
      if (runningVNIds.has(entry.id)) return;
      try {
        await window.api.launchVN(entry.exe_path, entry.id);
        runningVNIds.add(entry.id);
        await loadEntries();
        renderLibrary();
      } catch (err) { alert('Could not launch: ' + err.message); }
    });
  });

  document.querySelectorAll(`.sg[data-id="${libSelId}"], .lib-row[data-id="${libSelId}"]`).forEach(el => el.classList.add('sel'));
  renderLibPreview(libSelId ? entryById(libSelId) : null);
}

// Library LIST view: a rich row per title (cover thumb · title · status · meta ·
// playtime · launch). Same data-id contract as the grid cards.
function makeListSection(iconHtml, label, count, items) {
  const rows = items.map(e => {
    const url    = imgUrl(e.image, e.id);
    const nsfw   = isNsfw(e);
    const rating = ratingStr(e.rating);
    const yr     = e.released ? e.released.slice(0, 4) : null;
    const len    = formatLength(e);
    const status = e.status || 'unplayed';
    const pt     = formatPlaytime(e.playtime_seconds);
    const onDev  = !!e.exe_path;
    const meta = [];
    if (rating) meta.push(`<span class="bi-score">★ ${escHtml(rating)}</span>`);
    if (yr)  meta.push(`<span>${escHtml(yr)}</span>`);
    if (len) meta.push(`<span>${escHtml(len)}</span>`);
    if (e.developer) meta.push(`<span>${escHtml(e.developer)}</span>`);
    return `<div class="lib-row" data-id="${escHtml(e.id)}">
      <div class="lr-thumb">${makePoster(url, 6, nsfw, settings.nsfwBlurLibrary)}</div>
      <div class="lr-main">
        <div class="lr-title">${escHtml(e.title)}</div>
        <div class="lr-meta">${meta.join('<span class="lr-dot">·</span>')}</div>
      </div>
      ${statusPill(status)}
      <div class="lr-playtime">${pt ? escHtml(pt) + ' played' : ''}</div>
      <div class="lr-actions">
        ${onDev
          ? `<div class="btn-sm pri lr-launch" data-id="${escHtml(e.id)}">${icon('play', 12, true)} ${status === 'reading' ? 'Continue' : 'Launch'}</div>`
          : `<span class="lr-noinstall">not installed</span>`}
      </div>
    </div>`;
  }).join('');

  return `<div class="lib-section">
    <div class="lib-section-head">
      ${iconHtml}
      <span class="lsh-label">${escHtml(label)}</span>
      <span class="lsh-cnt">${count} title${count !== 1 ? 's' : ''}</span>
    </div>
    <div class="lib-list">${rows}</div>
  </div>`;
}

async function setLibView(v) {
  await setSetting('libView', v);
  renderLibrary();
}

function makeSGSection(iconHtml, label, count, items) {
  const cards = items.map(e => {
    const url    = imgUrl(e.image, e.id);
    const nsfw   = isNsfw(e);
    const yr     = e.released ? e.released.slice(0, 4) : null;
    const dev    = e.developer || null;
    const rating = ratingStr(e.rating);
    const onDev  = !!e.exe_path;
    const len    = formatLength(e);
    // Build meta: highlighted rating, then year (or dev when no year).
    const metaBits = [];
    if (rating) metaBits.push(`<span class="bi-score">★ ${escHtml(rating)}</span>`);
    if (yr) metaBits.push(`<span>${escHtml(yr)}</span>`);
    else if (dev) metaBits.push(`<span>${escHtml(dev)}</span>`);
    const metaLine = metaBits.join(' · ');
    return `<div class="sg" data-id="${escHtml(e.id)}">
      <div class="pv2-wrap">
        ${makePoster(url, 11, nsfw, settings.nsfwBlurLibrary)}
        <div class="sg-play-overlay">
          <div class="sg-play-icon">${icon('play', 20, true)}</div>
        </div>
        ${!onDev ? `<span style="position:absolute;bottom:7px;right:7px;z-index:4;font-size:12px;font-weight:700;background:var(--panel);color:var(--faint);padding:2px 6px;border-radius:5px;border:1px solid var(--line-2)">not installed</span>` : ''}
      </div>
      <div class="sg-t">${escHtml(e.title)}</div>
      <div class="sg-m"><span>${metaLine}</span>${len ? `<span class="card-len">${escHtml(len)}</span>` : ''}</div>
    </div>`;
  }).join('');

  return `<div class="lib-section">
    <div class="lib-section-head">
      ${iconHtml}
      <span class="lsh-label">${escHtml(label)}</span>
      <span class="lsh-cnt">${count} title${count !== 1 ? 's' : ''}</span>
    </div>
    <div class="sgrid">${cards}</div>
  </div>`;
}

function renderLibPreview(entry) {
  const panel = document.getElementById('lib-preview');
  if (!entry) { panel.classList.add('hidden'); return; }
  panel.classList.remove('hidden');

  const url      = imgUrl(entry.image, entry.id);
  const onDev    = !!entry.exe_path;
  const status   = entry.status || 'unplayed';
  const rating   = ratingStr(entry.rating);
  const pt       = formatPlaytime(entry.playtime_seconds);
  const lp       = formatLastPlayed(entry.last_played);
  const yr       = entry.released ? entry.released.slice(0, 4) : null;
  const dev      = entry.developer || null;
  const nsfw     = isNsfw(entry);
  const lenH     = entry.length_minutes ? `${Math.round(entry.length_minutes / 60)}h avg` : null;
  const isExcluded = !!entry.excluded;
  const isRunning  = runningVNIds.has(entry.id);

  panel.innerHTML = `
    <div style="display:flex;justify-content:center;padding:14px 14px 0">
      <div class="pv2${nsfw && settings.nsfwBlurLibrary ? ' nsfw-blur' : ''}" style="width:62%;aspect-ratio:2/3;border-radius:12px;border:var(--card-line);box-shadow:var(--card-edge);overflow:hidden;flex-shrink:0">
        ${url
          ? `<img src="${escHtml(url)}" style="width:100%;height:100%;object-fit:cover;display:block;" />`
          : `<div style="width:100%;height:100%;background:var(--panel);display:flex;align-items:center;justify-content:center;color:var(--mut);font-size:12px;">No Image</div>`}
      </div>
    </div>

    <div class="pv-status" style="margin-top:10px">
      ${statusPill(status)}
      ${rating ? `<span class="mono" style="font-size:12px;color:var(--mut)">★ ${rating}</span>` : ''}
      ${onDev
        ? `<span class="mono" style="font-size:12px;color:var(--read-deep);margin-left:auto;display:inline-flex;align-items:center;gap:6px"><span class="dev-dot"></span>on device</span>`
        : `<span class="mono" style="font-size:12px;color:var(--faint);margin-left:auto;display:inline-flex;align-items:center;gap:6px"><span class="dev-dot off"></span>not installed</span>`}
    </div>

    <div class="pv-title">${escHtml(entry.title)}</div>
    ${(settings.titleLang === 'kanji' && (entry.title_orig || entry.title_en)) ? `<div class="pv-alttitle">${escHtml(entry.title_orig || entry.title_en)}</div>` : ''}

    <div class="pv-meta">
      ${yr  ? `<div class="m"><span class="mk">Year</span><span class="mv">${escHtml(yr)}</span></div>` : ''}
      ${lenH ? `<div class="m"><span class="mk">Length</span><span class="mv">${escHtml(lenH)}</span></div>` : ''}
      ${dev ? `<div class="m" style="grid-column:1/-1"><span class="mk">Developer</span><span class="mv" style="font-size:12px">${escHtml(dev)}</span></div>` : ''}
      ${entry.started_at ? `<div class="m"><span class="mk">Started</span><span class="mv" style="font-size:12px">${escHtml(formatDate(entry.started_at))}</span></div>` : ''}
      ${entry.finished_at ? `<div class="m"><span class="mk">Finished</span><span class="mv" style="font-size:12px">${escHtml(formatDate(entry.finished_at))}</span></div>` : ''}
      <div class="m" style="grid-column:1/-1">
        <span class="mk">Status</span>
        <select class="pv-status-sel" id="pv-status-sel">
          ${STATUS_LIST.map(s =>
            `<option value="${s}" ${status === s ? 'selected' : ''}>${capitalize(s)}</option>`).join('')}
        </select>
      </div>
    </div>

    ${(pt || lp) ? `<div class="pv-playtime">
      ${pt ? `<span class="pt-total">${pt} played</span>` : ''}
      ${lp ? `<span class="pt-last">last played: ${lp}</span>` : ''}
    </div>` : ''}

    <div id="pv-tags-area">${(entry.tags && entry.tags.length)
      ? `<div class="pv-tags">${entry.tags.slice(0, 10).map(t => `<span class="pv-tag">${escHtml(t.name || t)}</span>`).join('')}</div>`
      : ''}</div>

    <div class="pv-actions-stack">
      <div class="pv-actions-row">
        ${isRunning
          ? `<div class="btn-sm pri btn-stop pv-btn-main" id="pv-action">■ Stop</div>`
          : onDev
            ? `<div class="btn-sm pri pv-btn-main" id="pv-action">${icon('play', 13, true)} ${status === 'reading' ? 'Continue' : 'Launch'}</div>`
            : `<div class="btn-sm sec pv-btn-main" id="pv-action">${icon('folder', 13)} Locate</div>`}
        <div class="btn-sm sec pv-btn-side" id="pv-details">Details</div>
      </div>
    </div>`;

  panel.scrollTop = 0;

  // Async backfill: fetch full VNDB details, persist missing metadata, refresh.
  const wasMissingMeta = !entry.released || !entry.developer || !entry.length_minutes || !entry.alttitle;
  window.api.vndbGet(entry.id).then(async data => {
    if (!data.results?.length) return;
    const full = data.results[0];
    // Bail if the user has since selected a different entry
    if (libSelId !== entry.id) return;
    const enrichMeta = {
      id:             entry.id,
      alttitle:       full.alttitle || null,
      title_en:       pickVndbTitle(full, 'en'),
      title_ja:       pickVndbTitle(full, 'ja'),
      title_orig:     full.title || null,
      released:       full.released || null,
      developer:      devName(full),
      length_minutes: full.length_minutes || null,
      description:    full.description ? stripBBCode(full.description) : null,
      nsfw:           isNsfw(full),
      nsfwRuleVersion: NSFW_RULE_VERSION,
    };
    const changed = await window.api.entryEnrich(enrichMeta);
    if (changed) {
      await loadEntries();
      if (libSelId !== entry.id) return;
      // Re-render the panel with the now-complete data (one-shot; meta won't be missing again)
      if (wasMissingMeta) { renderLibPreview(entryById(entry.id)); return; }
    }
    // Just inject tags into the current panel
    const tagsArea = document.getElementById('pv-tags-area');
    if (!tagsArea || libSelId !== entry.id) return;
    const tags = (full.tags || []).slice(0, 10);
    if (tags.length) {
      tagsArea.innerHTML = `<div class="pv-tags">${tags.map(t => `<span class="pv-tag">${escHtml(t.name || t)}</span>`).join('')}</div>`;
    }
  }).catch(() => {});

  document.getElementById('pv-status-sel').addEventListener('change', async e => {
    await window.api.libraryUpdateStatus(entry.id, e.target.value);
    await loadEntries();
    libSelId = entry.id;
    renderLibrary();
  });

  document.getElementById('pv-action')?.addEventListener('click', async () => {
    if (runningVNIds.has(entry.id)) {
      if (confirm('Save your game first! Force-stop the process?')) {
        await stopVN(entry.id);
      }
      return;
    }
    if (onDev) {
      try {
        await window.api.launchVN(entry.exe_path, entry.id);
        runningVNIds.add(entry.id);
        await loadEntries();           // reflect auto unplayed→reading
        libSelId = entry.id;
        renderLibrary();               // refresh grid (status section may change)
      } catch (err) { alert('Could not launch: ' + err.message); }
    } else {
      const p = await window.api.pickExe();
      if (p) {
        await window.api.libraryUpdateExe(entry.id, p);
        await loadEntries(); libSelId = entry.id; renderLibrary();
      }
    }
  });

  document.getElementById('pv-details')?.addEventListener('click', () => {
    const idx = libVisible.findIndex(e => e.id === entry.id);
    openModal(entry, idx >= 0 ? { list: libVisible, idx } : null);
  });
}

// ── COLLECTIONS SIDEBAR ───────────────────────────────────────────────────────
function renderCollectionsSidebar() {
  const list = document.getElementById('fcoll-list');
  if (!list) return;
  const colls = settings.collections || [];
  list.innerHTML = colls.map(c => {
    const on = libCollFilter === c.id;
    return `<div class="fitem fcoll-item${on ? ' on' : ''}" data-coll-id="${escHtml(c.id)}">
      <span style="flex:1">${escHtml(c.name)}</span>
      <span class="n">${c.vnIds ? c.vnIds.length : 0}</span>
      <span class="fcoll-del" data-del-coll="${escHtml(c.id)}" title="Delete">✕</span>
    </div>`;
  }).join('');

  list.querySelectorAll('.fcoll-item').forEach(el => {
    el.addEventListener('click', e => {
      if (e.target.dataset.delColl) return;
      libCollFilter = (libCollFilter === el.dataset.collId) ? null : el.dataset.collId;
      // Entering a collection resets the status filter to All (exclusive views).
      libFilter = 'all';
      document.querySelectorAll('.fitem[data-filter]').forEach(f =>
        f.classList.toggle('on', f.dataset.filter === 'all'));
      libSelId = null;
      renderCollectionsSidebar();
      renderLibrary();
    });
  });

  list.querySelectorAll('[data-del-coll]').forEach(el => {
    el.addEventListener('click', e => {
      e.stopPropagation();
      const coll = (settings.collections || []).find(c => c.id === el.dataset.delColl);
      if (coll) confirmDeleteCollection(coll);
    });
  });
}

async function toggleVnInCollection(collId, vnId) {
  const colls = settings.collections || [];
  const coll = colls.find(c => c.id === collId);
  if (!coll) return;
  const idx = coll.vnIds.indexOf(vnId);
  if (idx === -1) coll.vnIds.push(vnId);
  else coll.vnIds.splice(idx, 1);
  settings.collections = colls;
  await window.api.writeSetting('collections', colls);
  renderCollectionsSidebar();
}

// ── Reusable styled dialog (name input OR confirm) ─────────────────────────────
// opts: { title, message?, input?, placeholder?, confirmLabel?, cancelLabel?,
//         danger?, onConfirm(value) }. Enter confirms, Esc/backdrop cancels.
function appDialog(opts) {
  if (document.getElementById('app-dialog-backdrop')) return;
  const { title, message, input, placeholder, confirmLabel = 'Done',
          cancelLabel = 'Cancel', danger = false, onConfirm } = opts;
  const backdrop = document.createElement('div');
  backdrop.id = 'app-dialog-backdrop';
  backdrop.className = 'app-dialog-backdrop';
  backdrop.innerHTML = `
    <div class="app-dialog">
      <div class="app-dialog-title">${escHtml(title)}</div>
      ${message ? `<div class="app-dialog-msg">${message}</div>` : ''}
      ${input ? `<input class="app-dialog-input" id="app-dialog-input" type="text" placeholder="${escHtml(placeholder || '')}" maxlength="40" />` : ''}
      <div class="app-dialog-actions">
        <div class="app-dialog-btn" id="app-dialog-cancel">${escHtml(cancelLabel)}</div>
        <div class="app-dialog-btn ${danger ? 'danger' : 'pri'}" id="app-dialog-confirm">${escHtml(confirmLabel)}</div>
      </div>
    </div>`;
  // Append inside .app2 (the themed root) so the dialog inherits the theme CSS
  // variables — they're scoped to .app2, not :root, so a body-level node renders
  // with an undefined (transparent) background.
  (document.getElementById('app') || document.body).appendChild(backdrop);
  const field = document.getElementById('app-dialog-input');

  const close = () => { document.removeEventListener('keydown', onKey, true); backdrop.remove(); };
  const doConfirm = () => {
    const val = field ? field.value.trim() : true;
    close();
    if (onConfirm) onConfirm(val);
  };
  const onKey = e => {
    if (e.key === 'Enter')      { e.preventDefault(); e.stopPropagation(); doConfirm(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
  };
  document.addEventListener('keydown', onKey, true);
  document.getElementById('app-dialog-confirm').addEventListener('click', doConfirm);
  document.getElementById('app-dialog-cancel').addEventListener('click', close);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
  if (field) field.focus();
}

function showCollDialog() {
  appDialog({
    title: 'New Collection',
    input: true,
    placeholder: 'Collection name…',
    confirmLabel: 'Create',
    onConfirm: async name => {
      if (!name) return;
      const colls = settings.collections || [];
      colls.push({ id: `coll_${Date.now()}`, name, vnIds: [] });
      settings.collections = colls;
      await window.api.writeSetting('collections', colls);
      renderCollectionsSidebar();
    },
  });
}

function confirmDeleteCollection(coll) {
  appDialog({
    title: 'Delete collection?',
    message: `<b>${escHtml(coll.name)}</b> will be removed. The visual novels in it stay in your library.`,
    confirmLabel: 'Delete',
    danger: true,
    onConfirm: async () => {
      settings.collections = (settings.collections || []).filter(c => c.id !== coll.id);
      if (libCollFilter === coll.id) libCollFilter = null;
      await window.api.writeSetting('collections', settings.collections);
      renderCollectionsSidebar();
      renderLibrary();
    },
  });
}

// Add-to-collection picker: every library title with a checkbox reflecting
// membership in the active collection. Clicking a row toggles it live.
function openCollectionPicker(collId) {
  const coll = (settings.collections || []).find(c => c.id === collId);
  if (!coll || document.getElementById('app-dialog-backdrop')) return;

  let lib = entries.filter(e => e.library);
  if (!settings.showExcluded) lib = lib.filter(e => !e.excluded);
  if (settings.nsfwHideLibrary) lib = lib.filter(e => !isNsfw(e));
  lib.sort((a, b) => (a.title || '').localeCompare(b.title || ''));

  const backdrop = document.createElement('div');
  backdrop.id = 'app-dialog-backdrop';
  backdrop.className = 'app-dialog-backdrop';
  backdrop.innerHTML = `
    <div class="app-dialog coll-picker">
      <div class="app-dialog-title">Add to “${escHtml(coll.name)}”</div>
      <input class="coll-picker-search" id="coll-picker-search" type="text" placeholder="Search your library…" />
      <div class="coll-picker-list" id="coll-picker-list"></div>
      <div class="app-dialog-actions">
        <div class="app-dialog-btn pri" id="coll-picker-done">Done</div>
      </div>
    </div>`;
  // Append inside .app2 (the themed root) so the dialog inherits the theme CSS
  // variables — they're scoped to .app2, not :root, so a body-level node renders
  // with an undefined (transparent) background.
  (document.getElementById('app') || document.body).appendChild(backdrop);

  const listEl   = document.getElementById('coll-picker-list');
  const searchEl = document.getElementById('coll-picker-search');
  let q = '';
  const renderRows = () => {
    const rows = lib.filter(e => !q || (e.title || '').toLowerCase().includes(q));
    if (!rows.length) { listEl.innerHTML = `<div class="coll-picker-empty">No titles match.</div>`; return; }
    listEl.innerHTML = rows.map(e => {
      const on  = coll.vnIds.includes(e.id);
      const url = imgUrl(e.image, e.id);
      return `<div class="coll-picker-row${on ? ' on' : ''}" data-id="${escHtml(e.id)}">
        <div class="coll-picker-check">✓</div>
        <div class="coll-picker-thumb">${url ? `<img src="${escHtml(url)}" loading="lazy" />` : ''}</div>
        <div class="coll-picker-name">${escHtml(e.title)}</div>
      </div>`;
    }).join('');
    listEl.querySelectorAll('.coll-picker-row').forEach(row =>
      row.addEventListener('click', async () => {
        await toggleVnInCollection(coll.id, row.dataset.id);
        row.classList.toggle('on');
      }));
  };
  renderRows();

  const close = () => {
    document.removeEventListener('keydown', onKey, true);
    backdrop.remove();
    renderCollectionsSidebar();
    renderLibrary();
  };
  const onKey = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
  document.addEventListener('keydown', onKey, true);
  searchEl.addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); renderRows(); });
  document.getElementById('coll-picker-done').addEventListener('click', close);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
  searchEl.focus();
}

// Bulk library manager: multi-select titles, then Hide/Unhide (exclude from the
// library view, keeps history) or Remove (drop from library) all at once.
function openBatchManager() {
  if (document.getElementById('batch-backdrop')) return;
  // Always include hidden (excluded) entries so users can unhide them from here.
  let lib = entries.filter(e => e.library);
  if (settings.nsfwHideLibrary) lib = lib.filter(e => !isNsfw(e));
  lib.sort((a, b) => (a.title || '').localeCompare(b.title || ''));

  const selected = new Set();
  let q = '';

  const backdrop = document.createElement('div');
  backdrop.id = 'batch-backdrop';
  backdrop.className = 'app-dialog-backdrop';
  backdrop.innerHTML = `
    <div class="app-dialog coll-picker">
      <div class="app-dialog-title">Manage library</div>
      <input class="coll-picker-search" id="batch-search" type="text" placeholder="Search your library…" />
      <div class="coll-picker-list" id="batch-list"></div>
      <div class="batch-footer">
        <span class="batch-count" id="batch-count">0 selected</span>
        <div class="app-dialog-btn" id="batch-hide">Hide selected</div>
        <div class="app-dialog-btn" id="batch-unhide">Unhide selected</div>
        <div class="app-dialog-btn danger" id="batch-remove" style="margin-left:auto">Remove selected</div>
      </div>
    </div>`;
  // Append inside .app2 (the themed root) so the dialog inherits the theme CSS
  // variables — they're scoped to .app2, not :root, so a body-level node renders
  // with an undefined (transparent) background.
  (document.getElementById('app') || document.body).appendChild(backdrop);

  const listEl    = document.getElementById('batch-list');
  const searchEl  = document.getElementById('batch-search');
  const countEl   = document.getElementById('batch-count');
  const hideBtn   = document.getElementById('batch-hide');
  const unhideBtn = document.getElementById('batch-unhide');
  const removeBtn = document.getElementById('batch-remove');

  const updateFooter = () => {
    countEl.textContent = `${selected.size} selected`;
    const none = selected.size === 0;
    const hasVisible = [...selected].some(id => !lib.find(e => e.id === id)?.excluded);
    const hasHidden  = [...selected].some(id =>  lib.find(e => e.id === id)?.excluded);
    hideBtn.classList.toggle('disabled', none || !hasVisible);
    unhideBtn.classList.toggle('disabled', none || !hasHidden);
    removeBtn.classList.toggle('disabled', none);
  };
  const renderRows = () => {
    const rows = lib.filter(e => !q || (e.title || '').toLowerCase().includes(q));
    if (!rows.length) { listEl.innerHTML = `<div class="coll-picker-empty">No titles match.</div>`; return; }
    listEl.innerHTML = rows.map(e => {
      const on  = selected.has(e.id);
      const url = imgUrl(e.image, e.id);
      return `<div class="coll-picker-row${on ? ' on' : ''}" data-id="${escHtml(e.id)}">
        <div class="coll-picker-check">✓</div>
        <div class="coll-picker-thumb">${url ? `<img src="${escHtml(url)}" loading="lazy" />` : ''}</div>
        <div class="coll-picker-name-wrap">
          <span class="coll-picker-name">${escHtml(e.title)}</span>
          ${e.excluded ? `<span class="coll-picker-hidden-badge">hidden</span>` : ''}
        </div>
      </div>`;
    }).join('');
    listEl.querySelectorAll('.coll-picker-row').forEach(row =>
      row.addEventListener('click', () => {
        const id = row.dataset.id;
        if (selected.has(id)) selected.delete(id); else selected.add(id);
        row.classList.toggle('on');
        updateFooter();
      }));
  };
  renderRows();
  updateFooter();

  const close = () => { document.removeEventListener('keydown', onKey, true); backdrop.remove(); };
  const onKey = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
  document.addEventListener('keydown', onKey, true);
  searchEl.addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); renderRows(); });
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });

  hideBtn.addEventListener('click', async () => {
    if (!selected.size) return;
    for (const id of selected) {
      if (!lib.find(e => e.id === id)?.excluded) await window.api.libraryExclude(id);
    }
    close();
    libSelId = null;
    await loadEntries();
    renderLibrary();
  });
  unhideBtn.addEventListener('click', async () => {
    if (!selected.size) return;
    for (const id of selected) {
      if (lib.find(e => e.id === id)?.excluded) await window.api.libraryUnexclude(id);
    }
    close();
    libSelId = null;
    await loadEntries();
    renderLibrary();
  });
  removeBtn.addEventListener('click', () => {
    if (!selected.size) return;
    const n = selected.size;
    appDialog({
      title: 'Remove from library?',
      message: `<b>${n}</b> title${n !== 1 ? 's' : ''} will be removed from your library. Playtime history is kept.`,
      confirmLabel: 'Remove',
      danger: true,
      onConfirm: async () => {
        for (const id of selected) await window.api.removeFromList(id, 'library');
        close();
        libSelId = null;
        await loadEntries();
        renderLibrary();
      },
    });
  });
  searchEl.focus();
}

// ── WISHLIST ALERTS ───────────────────────────────────────────────────────────
function updateWishBadge() {
  const nav = document.querySelector('.tnav[data-view="wishlist"]');
  if (!nav) return;
  let badge = nav.querySelector('.tnav-badge');
  const n = wishlistAlerts.length;
  if (n > 0) {
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'tnav-badge';
      nav.appendChild(badge);
    }
    badge.textContent = n;
  } else if (badge) {
    badge.remove();
  }
}

async function checkWishlistAlerts() {
  const wishItems = entries.filter(e => e.wishlist && !e.library);
  if (!wishItems.length) { wishlistAlerts = []; updateWishBadge(); return; }

  const seen = settings.wishlistSeenReleases || {};
  const ids = wishItems.map(e => e.id);

  let releaseMap = {};
  try { releaseMap = await window.api.wishlistGetReleases(ids); } catch { return; }

  wishlistAlerts = [];
  for (const [vnId, rels] of Object.entries(releaseMap)) {
    const newRels = rels.filter(r => !seen[r.id]);
    if (!newRels.length) continue;
    const vn = wishItems.find(e => e.id === vnId);
    if (!vn) continue;
    wishlistAlerts.push({ vnId, vnTitle: vn.title, releases: newRels });
  }

  settings.wishlistLastCheck = Date.now();
  await window.api.writeSetting('wishlistLastCheck', settings.wishlistLastCheck);
  updateWishBadge();
  if (activeView === 'wishlist') renderWishlist();
}

async function dismissWishlistAlerts() {
  const seen = settings.wishlistSeenReleases || {};
  for (const alert of wishlistAlerts) {
    for (const r of alert.releases) seen[r.id] = true;
  }
  settings.wishlistSeenReleases = seen;
  await window.api.writeSetting('wishlistSeenReleases', seen);
  wishlistAlerts = [];
  updateWishBadge();
  renderWishlist();
}

// ── BROWSE ────────────────────────────────────────────────────────────────────
// Keep the "Allow 18+" chip in sync with the effective browse-NSFW state. On =
// adult titles shown (i.e. hiding is OFF). Callable from anywhere the state changes.
function syncAllowNsfwChip() {
  const btn = document.getElementById('allow-nsfw');
  if (btn) btn.classList.toggle('on', !browseNsfwOn);
}

function initBrowse() {
  const browseSearch    = document.getElementById('browse-search');
  const browseSearchBtn = document.getElementById('browse-search-btn');

  // Sort chips
  document.querySelectorAll('.bchip[data-sort]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.bchip[data-sort]').forEach(c => c.classList.remove('on'));
      chip.classList.add('on');
      browseSort = chip.dataset.sort;
      if (browseIsSearch && browseSearch.value.trim()) {
        runBrowseSearch();          // re-run active search with the new sort
      } else {
        browseSearch.value = '';
        browseIsSearch = false;
        resetBrowse(); loadBrowse();
      }
    });
  });

  // NSFW filter: init from settings (chip removed; now controlled via Settings)
  browseNsfwOn = settings.browseNsfwFilter ?? true;

  // Year decade chips
  document.querySelectorAll('.decade-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const isActive = chip.classList.contains('on');
      document.querySelectorAll('.decade-chip').forEach(c => c.classList.remove('on'));
      if (!isActive) {
        chip.classList.add('on');
        browseYearFrom = parseInt(chip.dataset.from);
        browseYearTo   = parseInt(chip.dataset.to);
      } else {
        browseYearFrom = null; browseYearTo = null;
      }
      const fromEl = document.getElementById('year-from');
      const toEl   = document.getElementById('year-to');
      if (fromEl) fromEl.value = browseYearFrom || '';
      if (toEl)   toEl.value   = browseYearTo   || '';
      reapplyBrowse();
    });
  });

  // Year inputs
  document.getElementById('year-from')?.addEventListener('change', e => {
    browseYearFrom = e.target.value ? parseInt(e.target.value) : null;
    document.querySelectorAll('.decade-chip').forEach(c => c.classList.remove('on'));
    reapplyBrowse();
  });
  document.getElementById('year-to')?.addEventListener('change', e => {
    browseYearTo = e.target.value ? parseInt(e.target.value) : null;
    document.querySelectorAll('.decade-chip').forEach(c => c.classList.remove('on'));
    reapplyBrowse();
  });

  // Clear year
  document.getElementById('year-clear')?.addEventListener('click', () => {
    browseYearFrom = null; browseYearTo = null;
    document.querySelectorAll('.decade-chip').forEach(c => c.classList.remove('on'));
    const fromEl = document.getElementById('year-from');
    const toEl   = document.getElementById('year-to');
    if (fromEl) fromEl.value = '';
    if (toEl)   toEl.value   = '';
    reapplyBrowse();
  });

  // ── Rating / length / developer / tag filters ──────────────────────────────
  // Rating: type a number (7 or 7.5) on the 0–10 scale → VNDB's 10–100 internally.
  document.getElementById('rating-min')?.addEventListener('change', e => {
    const v = parseFloat(e.target.value);
    if (isNaN(v) || v <= 0) { browseRatingMin = null; e.target.value = ''; }
    else {
      const clamped = Math.min(10, Math.max(0, Math.round(v * 10) / 10));
      browseRatingMin = Math.round(clamped * 10);
      e.target.value = String(clamped);
    }
    reapplyBrowse();
  });
  document.querySelectorAll('.length-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const was = chip.classList.contains('on');
      document.querySelectorAll('.length-chip').forEach(c => c.classList.remove('on'));
      if (!was) { chip.classList.add('on'); browseLength = parseInt(chip.dataset.length); }
      else browseLength = null;
      reapplyBrowse();
    });
  });
  // Developer: resolve the typed name to a specific VNDB producer id (like Tag),
  // so "key" matches the studio Key, not every studio with "key" in its name.
  document.getElementById('filter-dev')?.addEventListener('change', async e => {
    const name = e.target.value.trim();
    if (!name) { browseDevId = null; reapplyBrowse(); return; }
    const dev = await window.api.vndbProducerSearch(name).catch(() => null);
    browseDevId = dev ? dev.id : null;
    if (dev && dev.name) e.target.value = dev.name; // snap to the matched studio
    if (!dev) showBrowseStatus(`No studio matching “${name}”.`);
    reapplyBrowse();
  });
  // Tag: type a tag name + Enter to add it as a filter chip. Multiple tags AND
  // together (a title must carry all of them). Each resolves to a VNDB tag id.
  const tagInput = document.getElementById('filter-tag');
  const addBrowseTag = async () => {
    const name = tagInput.value.trim();
    if (!name) return;
    const origPlaceholder = tagInput.placeholder;
    tagInput.disabled = true;
    tagInput.placeholder = 'Searching…';
    const tag = await window.api.vndbTagSearch(name).catch(() => ({ error: true }));
    tagInput.disabled = false;
    tagInput.placeholder = origPlaceholder;
    tagInput.focus();
    if (tag && tag.error) { showBrowseStatus(`VNDB search failed (${tag.message || 'unknown error'}) — try again.`); return; }
    if (!tag) { showBrowseStatus(`No tag matching “${name}”.`); return; }
    if (browseTagIds.some(t => t.id === tag.id)) { tagInput.value = ''; return; }
    browseTagIds.push({ id: tag.id, name: tag.name });
    tagInput.value = '';
    renderBrowseTags();
    reapplyBrowse();
  };
  tagInput?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addBrowseTag(); } });
  renderBrowseTags();
  document.getElementById('filter-clear')?.addEventListener('click', () => {
    browseRatingMin = null; browseLength = null; browseDevId = null; browseTagIds = [];
    browseYearFrom = null; browseYearTo = null; browseScreenshotsOnly = false;
    document.querySelectorAll('.length-chip, .decade-chip').forEach(c => c.classList.remove('on'));
    document.getElementById('filter-screenshots')?.classList.remove('on');
    ['filter-dev', 'filter-tag', 'year-from', 'year-to', 'rating-min'].forEach(id => {
      const el = document.getElementById(id); if (el) el.value = '';
    });
    renderBrowseTags();
    reapplyBrowse();
  });

  // "Screenshots only" — re-queries with screenshots.url requested and drops any
  // title with none (see screenshotsOnly threading in main.js's buildVnQuery).
  document.getElementById('filter-screenshots')?.addEventListener('click', function () {
    browseScreenshotsOnly = !browseScreenshotsOnly;
    this.classList.toggle('on', browseScreenshotsOnly);
    reapplyBrowse();
  });

  // "Allow 18+" — inline shortcut for the "Hide 18+ in Browse" setting. Active (on)
  // means adult titles are shown. Kept in sync with settings.browseNsfwFilter.
  const allowNsfwBtn = document.getElementById('allow-nsfw');
  syncAllowNsfwChip();
  allowNsfwBtn?.addEventListener('click', async () => {
    browseNsfwOn = !browseNsfwOn;
    await setSetting('browseNsfwFilter', browseNsfwOn);
    syncAllowNsfwChip();
    renderBrowseGrid(browseVns);
  });

  // Collapsible filter drawer — keeps Browse uncluttered; filters live behind it.
  document.getElementById('filters-toggle')?.addEventListener('click', function () {
    const drawer = document.getElementById('filter-drawer');
    if (!drawer) return;
    drawer.classList.toggle('hidden');
    this.classList.toggle('on', !drawer.classList.contains('hidden'));
  });

  // Search
  browseSearchBtn.addEventListener('click', runBrowseSearch);
  browseSearch.addEventListener('keydown', e => { if (e.key === 'Enter') runBrowseSearch(); });

  // Refresh — reloads the current browse view from page 1 (recovers if it gets stuck).
  const browseRefreshBtn = document.getElementById('browse-refresh');
  if (browseRefreshBtn) {
    browseRefreshBtn.innerHTML = icon('refresh', 14);
    browseRefreshBtn.addEventListener('click', () => {
      const q = browseSearch.value.trim();
      browseRefreshBtn.classList.add('spinning');
      setTimeout(() => browseRefreshBtn.classList.remove('spinning'), 600);
      // Clear any stuck in-flight state first — a hung load is the whole reason to
      // hit refresh, and loadBrowse/runBrowseSearch bail out if these stay true.
      browseLoading = false;
      browseFilling = false;
      if (q) { browseIsSearch = true; runBrowseSearch(); }
      else { browseIsSearch = false; resetBrowse(); loadBrowse(); }
    });
  }

  // Manual "Load more" — same recovery value as Refresh (clears any stuck in-flight
  // flags) but continues from the current page instead of resetting to page 1, so a
  // stalled infinite-scroll doesn't cost you your scroll position.
  document.getElementById('browse-load-more')?.addEventListener('click', () => {
    browseLoading = false;
    browseFilling = false;
    loadBrowse(true);
  });

  // Infinite scroll: observer + direct scroll fallback. The fallback matters when
  // layout changes while the sentinel is already visible, which may not emit a new
  // IntersectionObserver transition.
  const sentinel = document.getElementById('browse-sentinel');
  if (sentinel) {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) requestBrowseFill();
    }, { root: null, threshold: 0 });
    obs.observe(sentinel);
  }
  for (const sel of ['.browse-wrap', '.browse-results']) {
    const el = document.querySelector(sel);
    if (el) el.addEventListener('scroll', () => {
      if (!browseMore || browseIsSearch || browseLoading) return;
      const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
      if (remaining < 700) requestBrowseFill();
    }, { passive: true });
  }
}

function resetBrowse() {
  browseLoadGen++; // invalidate any in-flight load — its results no longer match current filters
  browsePage = 1; browseMore = true; browseVns = [];
  document.getElementById('browse-grid').innerHTML = '';
  document.getElementById('browse-status').classList.add('hidden');
  updateLoadMoreBtn();
}

function showBrowseStatus(text) {
  const grid   = document.getElementById('browse-grid');
  const status = document.getElementById('browse-status');
  if (!browseVns.length) grid.innerHTML = '';
  status.querySelector('p').textContent = text;
  status.classList.remove('hidden');
}

// Keep loading pages until the sentinel is pushed below the visible scroll area.
// Needed because IntersectionObserver only fires on in/out-of-view CHANGES: with
// small cards (many per row) the first page is short, the sentinel stays in view,
// and the observer never re-fires — so nothing more loads on scroll.
let browseFillQueued = false;
function requestBrowseFill() {
  if (browseFillQueued) return;
  browseFillQueued = true;
  requestAnimationFrame(() => {
    browseFillQueued = false;
    browseFill();
  });
}

let browseFilling = false;
async function browseFill() {
  if (browseFilling) return;
  browseFilling = true;
  try {
    const sentinel = document.getElementById('browse-sentinel');
    if (!sentinel) return;
    const wrap = document.querySelector('.browse-wrap');
    const scroller = (wrap?.classList.contains('browse-side-mode')
      ? document.querySelector('.browse-results') : wrap) || wrap;
    while (browseMore && !browseIsSearch && !browseLoading) {
      const top    = sentinel.getBoundingClientRect().top;
      const bottom = scroller ? scroller.getBoundingClientRect().bottom : window.innerHeight;
      if (top > bottom + 300) break; // sentinel comfortably below the view → stop
      await loadBrowse(true);
    }
  } finally { browseFilling = false; }
}

function updateLoadMoreBtn() {
  const btn = document.getElementById('browse-load-more');
  if (!btn) return;
  const show = !browseIsSearch && browseMore && !browseLoading && browseVns.length > 0;
  btn.style.display = show ? '' : 'none';
  btn.textContent = browseLoading ? 'Loading…' : 'Load more';
}

async function loadBrowse(append = false) {
  if (browseLoading) return;
  browseLoading = true;
  const myGen = browseLoadGen;
  updateLoadMoreBtn();
  if (!append) showBrowseStatus('Loading…');
  let stale = false;
  try {
    const opts = { page: browsePage, ...currentFilterOpts() };
    const data = await window.api.vndbBrowse(browseSort, opts);
    // Filters/sort/search changed while this request was in flight (e.g. it was
    // slow under a VNDB rate-limit) — its results are for the OLD filter set, so
    // discard them instead of repainting the grid with a mismatched list.
    if (myGen !== browseLoadGen) { stale = true; return; }
    document.getElementById('browse-status').classList.add('hidden');
    const results = data.results || [];
    if (!data.more && results.length < 30) browseMore = false;
    browseVns = append ? [...browseVns, ...results] : results;
    browsePage = browsePage + 1;
    renderBrowseGrid(browseVns);
    if (!results.length && !append) showBrowseStatus('Nothing to show.');
    setTimeout(requestBrowseFill, 0); // top up if the page didn't fill the view
  } catch (err) {
    if (myGen !== browseLoadGen) { stale = true; return; }
    showBrowseStatus('Error: ' + err.message);
  } finally {
    browseLoading = false;
    updateLoadMoreBtn();
    // A discarded stale response means the freshest reload never actually ran
    // (it bailed out earlier via the browseLoading guard) — run it now.
    if (stale) loadBrowse(false);
  }
}

async function runBrowseSearch() {
  const q = document.getElementById('browse-search').value.trim();
  if (!q) { browseIsSearch = false; resetBrowse(); loadBrowse(); return; }
  browseIsSearch = true;
  resetBrowse();
  showBrowseStatus('Searching…');
  try {
    // Most title searches drop the vote floor (minVotes:0) to surface niche titles you
    // typed. But "Most Relevant" (searchrank) is meant to surface NOTABLE matches, so
    // it keeps a modest floor — otherwise an obscure, unrated same-named title can
    // outrank the well-known one.
    const minVotes = browseSort === 'relevant' ? 50 : 0;
    const data = await window.api.vndbSearch(q, browseSort, { ...currentFilterOpts(), minVotes, simpleFloor: browseSort === 'relevant' });
    document.getElementById('browse-status').classList.add('hidden');
    browseVns = data.results || [];
    renderBrowseGrid(browseVns);
    if (!browseVns.length) showBrowseStatus('No results found.');
  } catch (err) {
    showBrowseStatus('Error: ' + err.message);
  }
}

// Tags that are never acceptable — titles carrying these are removed entirely.
// Matched by VNDB tag id, mirrors main.js's BLOCKED_TAG_IDS (kept as a separate
// client-side check for defense in depth).
const BLOCKED_TAG_IDS = new Set([
  'g2023', 'g184', 'g2046', 'g2047', 'g1354', 'g2824', 'g3016',
  'g156', 'g2272', 'g3159', 'g2823', 'g3015', 'g3017',
  'g3123', 'g183', 'g3392', 'g1300', 'g747', 'g1145',
]);

const BLOCKED_TAG_EXCEPTIONS = new Set([
  'v27519',
  'v3770',
]);

function hasBlockedTag(vn) {
  const id = String(vn.id || '').trim().toLowerCase();

  // Exception titles bypass blocked tag removal.
  if (BLOCKED_TAG_EXCEPTIONS.has(id)) {
    return false;
  }

  // Same strength bar as main.js: require the tag to be strongly applied
  // (avg rating >= 2.0/3), not just present from a weak/incidental mention.
  return (vn.tags || []).some(t => BLOCKED_TAG_IDS.has(String(t?.id || '').trim()) && Number(t?.rating) >= 2.0);
}
// Tags the user has chosen to auto-hide from discovery, keyed by both VNDB id and
// lowercased name (ids are stable; names cover entries saved without one).
// Empty when the master "Blocked tags" toggle is off, without touching the saved list.
function hiddenTagSet() {
  if (settings.hiddenTagsEnabled === false) return new Set();
  const set = new Set();
  for (const t of settings.hiddenTags || []) {
    if (t.id) set.add(String(t.id).trim());
    if (t.name) set.add(t.name.toLowerCase());
  }
  return set;
}

// True if a VN strongly carries any user-hidden tag (so it's hidden from
// Browse/Search). Uses the same >= 2.0 strength bar as every other tag check —
// presence alone hid titles over a single weakly applied or disputed vote.
function hasHiddenTag(vn, set = hiddenTagSet()) {
  if (!set.size) return false;
  return (vn.tags || []).some(t => t && Number(t.rating) >= 2.0 &&
    (set.has(String(t.id || '').trim()) || set.has((t.name || '').toLowerCase())));
}

function renderBrowseGrid(vns) {
  // When the browse 18+ filter is on, hide adult titles from BOTH browse lists
  // and search results. Also drop anything the user explicitly hid, plus anything
  // carrying a user-blocked tag.
  const tagSet = hiddenTagSet();
  let display = vns.filter(vn => !hasBlockedTag(vn) && !entryById(vn.id)?.hidden && !hasHiddenTag(vn, tagSet));
  if (browseNsfwOn) display = display.filter(vn => !isNsfw(vn));
  // Extreme content is hidden from discovery entirely by default (not just
  // blurred) — Settings → Hidden can turn this off to reveal them instead,
  // still with the heavier blur + warning label so it's never unlabeled.
  if (settings.extremeContentWarnings !== false) display = display.filter(vn => !isExtreme(vn));

  const grid = document.getElementById('browse-grid');
  grid.innerHTML = display.map(vn => {
    const url    = imgUrl(vn.image, vn.id);
    const rating = ratingStr(vn.rating);
    const entry  = entryById(vn.id);
    const inLib  = !!(entry?.library && !entry?.excluded);
    const inWish = !!entry?.wishlist;
    const nsfw   = isNsfw(vn);
    // Anything reaching this point already survived the extreme hide-filter above
    // (or the toggle is off) — if it's still extreme, blur it and label it, unless
    // the user has separately turned off extremeContentShowWarning.
    const extreme = settings.extremeContentShowWarning !== false && isExtreme(vn);
    const yr     = vn.released ? vn.released.slice(0, 4) : '';
    const len    = formatLength(vn);

    return `<div class="browse-item" data-id="${escHtml(vn.id)}">
      <div class="bi-poster">
        ${makePoster(url, 12, nsfw, settings.nsfwBlurBrowse, extreme)}
        ${inLib  ? `<span class="cover-badge lib">in library</span>` : ''}
        ${!inLib && inWish ? `<span class="cover-badge wish">wishlisted</span>` : ''}
        <div class="bi-overlay">
          ${!inLib
            ? `<div class="btn-sm pri bi-addlib" data-id="${escHtml(vn.id)}">${icon('plus', 13)} Add to library</div>`
            : `<div class="btn-sm sec" style="opacity:0.8;pointer-events:none">${icon('check', 13)} In library</div>`}
          <div class="btn-sm sec bi-wish" data-id="${escHtml(vn.id)}"
            style="${inWish ? 'color:var(--coral-deep)' : ''}">
            ${icon('heart', 13)} ${inWish ? 'Wishlisted' : 'Wishlist'}
          </div>
        </div>
      </div>
      <div class="bi-t">${escHtml(displayTitle(vn))}</div>
      <div class="bi-m">
        ${rating ? `<span class="bi-score">★ ${rating}</span>` : ''}
        ${rating && yr ? `<span>·</span>` : ''}
        ${yr ? `<span>${escHtml(yr)}</span>` : ''}
        ${len ? `<span class="card-len">${escHtml(len)}</span>` : ''}
      </div>
    </div>`;
  }).join('');

  // click card → open modal (overlay is pointer-events:none; buttons stopPropagation)
  grid.querySelectorAll('.browse-item').forEach(el => {
    el.addEventListener('click', () => {
      const idx = vns.findIndex(v => v.id === el.dataset.id);
      const vn  = vns[idx];
      if (vn) openModal({ ...metaOf(vn), tags: vn.tags, ...(entryById(vn.id) || {}) }, { list: vns, idx });
    });
  });

  grid.querySelectorAll('.bi-addlib').forEach(el => {
    el.addEventListener('click', async e => {
      e.stopPropagation();
      const vn = vns.find(v => v.id === el.dataset.id);
      if (!vn) return;
      await window.api.addToList(metaOf(vn), 'library');
      await loadEntries();
    });
  });

  grid.querySelectorAll('.bi-wish').forEach(el => {
    el.addEventListener('click', async e => {
      e.stopPropagation();
      const vn = vns.find(v => v.id === el.dataset.id);
      if (!vn) return;
      const entry = entryById(vn.id);
      if (entry?.wishlist) await window.api.removeFromList(vn.id, 'wishlist');
      else await window.api.addToList(metaOf(vn), 'wishlist');
      await loadEntries();
    });
  });
}

// ── WISHLIST ──────────────────────────────────────────────────────────────────
function renderWishlist() {
  const isPrivate = wishView === 'private';
  const locked = isPrivate && isPrivateWishlistLocked();
  const lockEl     = document.getElementById('wishlist-lock');
  const lockNowBtn = document.getElementById('wish-lock-now');
  const searchEl   = document.getElementById('wish-search');

  if (locked) {
    const hasPin = !!settings.privacyPinHash;
    lockEl?.classList.remove('hidden');
    document.getElementById('wishlist-grid')?.classList.add('hidden');
    document.getElementById('wishlist-empty')?.classList.add('hidden');
    document.getElementById('wish-alerts')?.classList.add('hidden');
    lockNowBtn?.classList.add('hidden');
    searchEl?.classList.add('hidden');
    const countTop = document.getElementById('wish-count');
    if (countTop) countTop.textContent = '';
    const pinGroup = document.querySelector('[data-pin-group="wl-pin"]');
    const pinSub   = document.getElementById('wl-pin-sub');
    if (pinGroup) { pinGroup.classList.toggle('hidden', !hasPin); if (hasPin) clearPinSlots('wl-pin'); }
    if (pinSub) pinSub.textContent = hasPin ? 'Enter your PIN to unlock.' : 'Click to unlock.';
    const errEl = document.getElementById('wl-pin-error');
    if (errEl) errEl.textContent = '';
    wishVisible = [];
    return;
  }
  lockEl?.classList.add('hidden');
  document.getElementById('wishlist-grid')?.classList.remove('hidden');
  searchEl?.classList.remove('hidden');
  lockNowBtn?.classList.toggle('hidden', !(isPrivate && settings.privacyLockEnabled));

  const flag = isPrivate ? 'wishlistPrivate' : 'wishlist';
  let items = entries.filter(e => e[flag]).sort(byNewest);
  // Don't NSFW-hide the Private list — that's exactly where private/18+ titles live.
  if (!isPrivate && settings.nsfwHideLibrary) items = items.filter(e => !isNsfw(e));
  const savedTotal = items.length;
  if (wishSearch.trim()) {
    const q = wishSearch.toLowerCase();
    items = items.filter(e => (e.title || '').toLowerCase().includes(q));
  }
  wishVisible = items;

  const countEl   = document.getElementById('wish-count');
  const grid      = document.getElementById('wishlist-grid');
  const empty     = document.getElementById('wishlist-empty');
  const alertsEl  = document.getElementById('wish-alerts');

  // Alerts strip (release alerts apply to the public wishlist only)
  if (alertsEl) {
    if (!isPrivate && wishlistAlerts.length) {
      alertsEl.classList.remove('hidden');
      alertsEl.innerHTML = `
        <div class="wish-alert-head">
          <div>
            <div class="wish-alert-title">New English releases on your wishlist</div>
            <div class="wish-alert-sub">${wishlistAlerts.length} title${wishlistAlerts.length !== 1 ? 's' : ''} got a new English release</div>
          </div>
          <span class="wish-alert-dismiss" id="wish-alert-dismiss">Dismiss all</span>
        </div>
        <div class="wish-alert-list">
          ${wishlistAlerts.map(a => `
            <div class="wish-alert-item" data-id="${escHtml(a.vnId)}">
              <div class="wish-alert-vn">${escHtml(a.vnTitle)}</div>
              <div>
                ${a.releases.map(r => `
                  <div class="wish-alert-rel">${escHtml(r.patch ? 'Patch' : 'Release')}: ${escHtml(r.title)} ${r.released ? `· ${escHtml(r.released)}` : ''}</div>
                `).join('')}
              </div>
              ${a.releases.length ? `<span class="wish-alert-badge">New</span>` : ''}
            </div>`).join('')}
        </div>`;
      document.getElementById('wish-alert-dismiss')?.addEventListener('click', dismissWishlistAlerts);
      alertsEl.querySelectorAll('.wish-alert-item[data-id]').forEach(el => {
        el.addEventListener('click', () => {
          const e = entryById(el.dataset.id);
          if (e) openModal(e);
        });
      });
    } else {
      alertsEl.classList.add('hidden');
      alertsEl.innerHTML = '';
    }
  }

  if (countEl) countEl.textContent = wishSearch.trim()
    ? `${items.length} of ${savedTotal}`
    : `${savedTotal} title${savedTotal !== 1 ? 's' : ''} saved`;

  if (items.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    const et = empty.querySelector('.em-title');
    const es = empty.querySelector('.em-sub');
    if (savedTotal > 0 && wishSearch.trim()) {
      if (et) et.textContent = `No results for "${wishSearch}"`;
      if (es) es.innerHTML = 'Try a different search term.';
    } else {
      if (et) et.textContent = isPrivate ? 'Your private wishlist is empty' : 'Nothing on your wishlist';
      if (es) es.innerHTML = isPrivate
        ? 'Open any title and use the lock button<br />to add it here, privately.'
        : 'Browse VNDB and hover a cover<br />to wishlist titles for later.';
    }
    return;
  }
  empty.classList.add('hidden');

  grid.innerHTML = items.map(e => {
    const url    = imgUrl(e.image, e.id);
    const rating = ratingStr(e.rating);
    const inLib  = !!(e.library && !e.excluded);
    const nsfw   = isNsfw(e);
    const len    = formatLength(e);
    const yr     = e.released ? e.released.slice(0, 4) : '';

    return `<div class="wish-item" data-id="${escHtml(e.id)}">
      <div class="wi-poster">
        ${makePoster(url, 12, nsfw, settings.nsfwBlurLibrary)}
        ${inLib ? `<span class="cover-badge lib">in library</span>` : ''}
        <div class="wi-overlay">
          ${!inLib
            ? `<div class="btn-sm pri wi-addlib" data-id="${escHtml(e.id)}">${icon('plus', 13)} Add to library</div>`
            : `<div class="btn-sm sec" style="opacity:0.8;pointer-events:none">${icon('check', 13)} In library</div>`}
          <div class="btn-sm sec wi-remove" data-id="${escHtml(e.id)}">${icon('trash', 13)} Remove</div>
        </div>
      </div>
      <div class="wi-t">${escHtml(e.title)}</div>
      <div class="wi-m">
        ${rating ? `<span class="bi-score">★ ${escHtml(rating)}</span>` : ''}
        ${rating && yr ? `<span>·</span>` : ''}
        ${yr ? `<span>${escHtml(yr)}</span>` : ''}
        ${len ? `<span class="card-len">${escHtml(len)}</span>` : ''}
      </div>
    </div>`;
  }).join('');

  // click card → open modal (overlay is pointer-events:none; buttons stopPropagation)
  grid.querySelectorAll('.wish-item').forEach(el => {
    el.addEventListener('click', () => {
      const entry = entryById(el.dataset.id);
      if (entry) {
        const idx = wishVisible.findIndex(e => e.id === entry.id);
        openModal(entry, idx >= 0 ? { list: wishVisible, idx } : null);
      }
    });
  });

  grid.querySelectorAll('.wi-addlib').forEach(el => {
    el.addEventListener('click', async e => {
      e.stopPropagation();
      const entry = entryById(el.dataset.id);
      if (entry) { await window.api.addToList(metaOf(entry), 'library'); await loadEntries(); renderWishlist(); }
    });
  });

  grid.querySelectorAll('.wi-remove').forEach(el => {
    el.addEventListener('click', async e => {
      e.stopPropagation();
      await window.api.removeFromList(el.dataset.id, flag);
      await loadEntries(); renderWishlist();
    });
  });
}

// Read-only counterpart of the manual time boxes: today's sunrise and sunset.
function sunTimesHtml() {
  const t = Sun.times(new Date());
  if (t.polar) return `<div class="settings-sub">${t.polar === 'day' ? 'The sun stays up all day today' : 'The sun doesn’t rise today'}</div>`;
  const hm = ms => { const d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  return `<div class="auto-time-row" title="${escHtml(t.city)}">
            <div class="auto-time">Sunrise<span class="sun-time">${hm(t.rise)}</span></div>
            <div class="auto-time">Sunset<span class="sun-time">${hm(t.set)}</span></div>
          </div>`;
}

// ── SETTINGS ──────────────────────────────────────────────────────────────────
function renderSettings() { renderSettingsSection(settingsSection); }

async function renderSettingsSection(section) {
  const content = document.getElementById('settings-content');
  if (!content) return;

  if (section === 'Appearance') {
    const zoom = settings.zoom || 100;
    const bySun = autoBySun();
    content.innerHTML = `
      <div class="settings-section">
        <div class="settings-h">Appearance</div>

        <div class="settings-row">
          <div><div class="settings-label">Theme</div><div class="settings-sub">Light, dark, or automatic by time of day</div></div>
          <div class="settings-toggle">
            <div class="stog-btn ${themeMode === 'light' ? 'on' : ''}" id="stog-light">Light</div>
            <div class="stog-btn ${themeMode === 'dark'  ? 'on' : ''}" id="stog-dark">Dark</div>
            <div class="stog-btn ${themeMode === 'auto'  ? 'on' : ''}" id="stog-auto">Auto</div>
          </div>
        </div>

        ${themeMode === 'auto' ? `
        <div class="settings-row">
          <div><div class="settings-label">Auto schedule</div><div class="settings-sub">${
            bySun ? 'Light from sunrise to sunset, worked out from your device’s time zone'
            : 'Light mode between these times — dark the rest of the day'}</div></div>
          <div class="auto-sched">
          ${sunAvailable() ? `<div class="settings-toggle">
            <div class="stog-btn ${bySun ? 'on' : ''}" data-autosource="sun">Sunrise / sunset</div>
            <div class="stog-btn ${bySun ? '' : 'on'}" data-autosource="manual">Manual</div>
          </div>` : ''}
          ${bySun ? sunTimesHtml() : `<div class="auto-time-row">
            <label class="auto-time">Light from<input type="text" id="auto-light" value="${autoLight}" placeholder="HH:MM" maxlength="5"></label>
            <label class="auto-time">Dark from<input type="text" id="auto-dark" value="${autoDark}" placeholder="HH:MM" maxlength="5"></label>
          </div>`}
          </div>
        </div>` : ''}

        <div class="settings-row">
          <div><div class="settings-label">Color palette</div><div class="settings-sub">Background tint and accent color</div></div>
          <div class="accent-swatches">
            ${PALETTES.map(p => `<div class="accent-swatch${palette === p.k ? ' on' : ''}" data-palette="${p.k}" style="background:${p.color}" title="${p.name || p.k}"></div>`).join('')}
          </div>
        </div>

        <div class="settings-row">
          <div><div class="settings-label">Title language</div><div class="settings-sub">English when available, romanized (romaji), or the original Japanese</div></div>
          <div class="settings-toggle">
            <div class="stog-btn ${(settings.titleLang || 'en') === 'en' ? 'on' : ''}" id="tlang-en">English</div>
            <div class="stog-btn ${settings.titleLang === 'romaji' ? 'on' : ''}" id="tlang-romaji">Romaji</div>
            <div class="stog-btn ${settings.titleLang === 'kanji' ? 'on' : ''}" id="tlang-kanji">Japanese</div>
          </div>
        </div>

        <div class="settings-row">
          <div><div class="settings-label">Card size</div><div class="settings-sub">Cover size in Library, Browse and Wishlist</div></div>
          <div class="settings-toggle">
            ${[['small', 'Small'], ['cozy', 'Cozy'], ['comfortable', 'Comfortable'], ['large', 'Large']].map(([k, label]) =>
              `<div class="stog-btn ${cardSizeKey() === k ? 'on' : ''}" data-cardsize="${k}">${label}</div>`).join('')}
          </div>
        </div>

        <div class="settings-row">
          <div><div class="settings-label">Browse controls</div><div class="settings-sub">Sort &amp; filters across the top, or in a compact sidebar that stays put as you scroll</div></div>
          <div class="settings-toggle">
            <div class="stog-btn ${(settings.browseLayout || 'side') === 'top' ? 'on' : ''}" data-browselayout="top">Top bar</div>
            <div class="stog-btn ${(settings.browseLayout || 'side') === 'side' ? 'on' : ''}" data-browselayout="side">Sidebar</div>
          </div>
        </div>

        <div class="settings-row">
          <div><div class="settings-label">Zoom</div><div class="settings-sub">Scale the entire interface</div></div>
          <div class="zoom-options">
            ${ZOOM_LEVELS.map(z => `<div class="zoom-btn${zoom === z ? ' on' : ''}" data-zoom="${z}">${z}%</div>`).join('')}
          </div>
        </div>
      </div>`;

    document.getElementById('stog-light').addEventListener('click', () => setThemeMode('light'));
    document.getElementById('stog-dark').addEventListener('click', () => setThemeMode('dark'));
    document.getElementById('stog-auto').addEventListener('click', () => setThemeMode('auto'));
    content.querySelectorAll('[data-autosource]').forEach(el =>
      el.addEventListener('click', () => setAutoSource(el.dataset.autosource)));
    const isValidTime = v => { const m = v.match(/^(\d{1,2}):(\d{2})$/); return m && +m[1] < 24 && +m[2] < 60; };
    const fmtTimeInput = e => {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
      if (digits.length === 4)      e.target.value = digits.slice(0,2) + ':' + digits.slice(2);
      else if (digits.length === 3) e.target.value = digits[0] + ':' + digits.slice(1);
      else                          e.target.value = digits;
    };
    const saveTime = (e, light) => {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
      let v;
      if      (digits.length === 4) v = digits.slice(0,2) + ':' + digits.slice(2);
      else if (digits.length === 3) v = digits[0] + ':' + digits.slice(1);
      else if (digits.length >= 1)  v = digits.padStart(2,'0') + ':00';
      else                          v = e.target.value;
      if (isValidTime(v)) { e.target.value = v; if (light) setAutoTimes(v, null); else setAutoTimes(null, v); }
      else e.target.value = light ? autoLight : autoDark;
    };
    document.getElementById('auto-light')?.addEventListener('input', fmtTimeInput);
    document.getElementById('auto-dark')?.addEventListener('input', fmtTimeInput);
    document.getElementById('auto-light')?.addEventListener('blur', e => saveTime(e, true));
    document.getElementById('auto-dark')?.addEventListener('blur', e => saveTime(e, false));
    document.getElementById('auto-light')?.addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });
    document.getElementById('auto-dark')?.addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });
    content.querySelectorAll('.accent-swatch').forEach(el =>
      el.addEventListener('click', () => setPalette(el.dataset.palette)));
    document.getElementById('tlang-en')?.addEventListener('click', () => setTitleLang('en'));
    document.getElementById('tlang-romaji')?.addEventListener('click', () => setTitleLang('romaji'));
    document.getElementById('tlang-kanji')?.addEventListener('click', () => setTitleLang('kanji'));
    content.querySelectorAll('[data-cardsize]').forEach(el =>
      el.addEventListener('click', () => setCardSize(el.dataset.cardsize)));
    content.querySelectorAll('[data-browselayout]').forEach(el =>
      el.addEventListener('click', () => setBrowseLayout(el.dataset.browselayout)));
    content.querySelectorAll('.zoom-btn').forEach(el =>
      el.addEventListener('click', async () => {
        await setSetting('zoom', parseInt(el.dataset.zoom));
        applyZoom();
        renderSettingsSection('Appearance');
      }));

  } else if (section === 'NSFW') {
    content.innerHTML = `
      <div class="settings-section">
        <div class="settings-h">NSFW / 18+</div>

        <div class="settings-row">
          <div><div class="settings-label">Blur 18+ covers in Browse</div><div class="settings-sub">Blur adult-rated cover images in browse and search</div></div>
          <div class="toggle-switch ${settings.nsfwBlurBrowse ? 'on' : ''}" id="tog-blur-browse"></div>
        </div>

        <div class="settings-row">
          <div><div class="settings-label">Blur 18+ screenshots in Browse</div><div class="settings-sub">Blur adult-rated character art and screenshots in the detail modal, opened from Browse</div></div>
          <div class="toggle-switch ${settings.nsfwBlurBrowseImages ? 'on' : ''}" id="tog-blur-browse-images"></div>
        </div>

        <div class="settings-row">
          <div><div class="settings-label">Hide 18+ in Browse</div><div class="settings-sub">Filter adult-rated titles out of browse lists and search results</div></div>
          <div class="toggle-switch ${(settings.browseNsfwFilter ?? true) ? 'on' : ''}" id="tog-browse-nsfw"></div>
        </div>

        <div class="settings-row">
          <div><div class="settings-label">Blur 18+ covers in your library</div><div class="settings-sub">Blur adult-rated cover images in Home, Library and Wishlist</div></div>
          <div class="toggle-switch ${settings.nsfwBlurLibrary ? 'on' : ''}" id="tog-blur-lib"></div>
        </div>

        <div class="settings-row">
          <div><div class="settings-label">Blur 18+ screenshots in your library</div><div class="settings-sub">Blur adult-rated character art and screenshots in the detail modal, opened from Home/Library/Wishlist</div></div>
          <div class="toggle-switch ${settings.nsfwBlurLibraryImages ? 'on' : ''}" id="tog-blur-lib-images"></div>
        </div>

        <div class="settings-row">
          <div><div class="settings-label">Hide 18+ in your library</div><div class="settings-sub">Remove adult-rated titles from Home, Library and Wishlist</div></div>
          <div class="toggle-switch ${settings.nsfwHideLibrary ? 'on' : ''}" id="tog-nsfw-lib"></div>
        </div>

        <div class="settings-note">
          18+ detection uses VNDB sexual-content tags (≥ 2 strong tags), so titles with only mild or optional content aren't flagged.
        </div>
      </div>`;

    document.getElementById('tog-blur-browse').addEventListener('click', async function() {
      this.classList.toggle('on');
      await setSetting('nsfwBlurBrowse', this.classList.contains('on'));
      renderBrowseGrid(browseVns);
    });
    document.getElementById('tog-blur-browse-images')?.addEventListener('click', async function() {
      this.classList.toggle('on');
      await setSetting('nsfwBlurBrowseImages', this.classList.contains('on'));
    });
    document.getElementById('tog-blur-lib').addEventListener('click', async function() {
      this.classList.toggle('on');
      await setSetting('nsfwBlurLibrary', this.classList.contains('on'));
      renderHome(); renderLibrary(); renderWishlist();
    });
    document.getElementById('tog-blur-lib-images')?.addEventListener('click', async function() {
      this.classList.toggle('on');
      await setSetting('nsfwBlurLibraryImages', this.classList.contains('on'));
    });
    document.getElementById('tog-browse-nsfw').addEventListener('click', async function() {
      this.classList.toggle('on');
      browseNsfwOn = this.classList.contains('on');
      await setSetting('browseNsfwFilter', browseNsfwOn);
      syncAllowNsfwChip(); // keep the Browse "Allow 18+" chip in agreement
      if (!browseIsSearch) { resetBrowse(); loadBrowse(); }
      else renderBrowseGrid(browseVns);
    });
    document.getElementById('tog-nsfw-lib').addEventListener('click', async function() {
      this.classList.toggle('on');
      await setSetting('nsfwHideLibrary', this.classList.contains('on'));
      renderHome(); renderLibrary(); renderWishlist();
    });

  } else if (section === 'Library') {
    const s = await window.api.getSettings().catch(() => ({}));
    const scanDirs = (Array.isArray(s.scanDirs) && s.scanDirs.length) ? s.scanDirs : (s.scanDir ? [s.scanDir] : []);
    content.innerHTML = `
      <div class="settings-section">
        <div class="settings-h">Library</div>

        <div class="settings-row">
          <div><div class="settings-label">Library view</div><div class="settings-sub">Show your shelf as a grid of covers or a detailed list</div></div>
          <div class="settings-toggle">
            <div class="stog-btn ${(settings.libView || 'grid') === 'grid' ? 'on' : ''}" data-set-libview="grid">Grid</div>
            <div class="stog-btn ${settings.libView === 'list' ? 'on' : ''}" data-set-libview="list">List</div>
          </div>
        </div>


        <div class="settings-row">
          <div>
            <div class="settings-label">Show excluded entries</div>
            <div class="settings-sub">Reveal entries you've excluded from the library view</div>
          </div>
          <div class="toggle-switch ${settings.showExcluded ? 'on' : ''}" id="tog-excluded"></div>
        </div>

        <div class="settings-row">
          <div style="flex:1;min-width:0">
            <div class="settings-label">Scan directories</div>
            <div class="settings-sub">Folders scanned for VN executables — add as many as you like</div>
            <div id="scan-dirs-list" style="margin-top:12px;display:flex;flex-direction:column;gap:8px">
              ${scanDirs.length
                ? scanDirs.map(d => `
                  <div class="scan-dir-item">
                    <div class="settings-path">${escHtml(d)}</div>
                    <div class="btn-sm sec scan-dir-remove" data-dir="${escHtml(d)}">${icon('x', 12)} Remove</div>
                  </div>`).join('')
                : `<div class="settings-sub">No directories added yet.</div>`}
            </div>
            <div class="btn-sm sec" id="add-dir-btn" style="margin-top:12px">${icon('plus', 12)} Add directory</div>
          </div>
        </div>

        <div class="settings-row">
          <div>
            <div class="settings-label">Scan for games</div>
            <div class="settings-sub" id="scan-desc">Detect VN executables across all directories and match them to VNDB entries.</div>
          </div>
          <div class="btn-sm pri" id="settings-scan-btn">${icon('scan', 13)} Scan now</div>
        </div>
      </div>`;

    content.querySelectorAll('[data-set-libview]').forEach(el =>
      el.addEventListener('click', async () => {
        await setLibView(el.dataset.setLibview);
        renderSettingsSection('Library');
      }));
    document.getElementById('tog-excluded').addEventListener('click', async function() {
      this.classList.toggle('on');
      await setSetting('showExcluded', this.classList.contains('on'));
      renderLibrary();
    });
    document.getElementById('add-dir-btn').addEventListener('click', async () => {
      await window.api.addScanDir();
      renderSettingsSection('Library');
    });
    content.querySelectorAll('.scan-dir-remove').forEach(el =>
      el.addEventListener('click', async () => {
        await window.api.removeScanDir(el.dataset.dir);
        renderSettingsSection('Library');
      }));
    document.getElementById('settings-scan-btn').addEventListener('click', runScan);

  } else if (section === 'Sync') {
    const [info, s] = await Promise.all([
      window.api.syncGetInfo().catch(() => ({ connected: false, folder: null, lastSyncAt: null })),
      window.api.getSettings().catch(() => ({})),
    ]);
    const { connected, folder, lastSyncAt } = info;
    const lastSyncStr = lastSyncAt ? new Date(lastSyncAt).toLocaleString() : null;
    const opts = { library: true, hidden: true, preferences: true, appearance: true, history: true, ...(s.syncOptions || {}) };

    const syncOptsHtml = `
      <div class="settings-row" style="margin-top:18px">
        <div>
          <div class="settings-label">What to sync</div>
          <div class="settings-sub">Controls what gets merged from and written by this PC.</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;flex-shrink:0">
          <label class="sync-opt-row"><div class="toggle-switch ${opts.library     ? 'on' : ''}" data-syncopt="library"></div><span>Library, wishlist &amp; collections</span></label>
          <label class="sync-opt-row"><div class="toggle-switch ${opts.hidden      ? 'on' : ''}" data-syncopt="hidden"></div><span>Hidden tags &amp; titles</span></label>
          <label class="sync-opt-row"><div class="toggle-switch ${opts.preferences ? 'on' : ''}" data-syncopt="preferences"></div><span>Preferences</span></label>
          <label class="sync-opt-row"><div class="toggle-switch ${opts.appearance  ? 'on' : ''}" data-syncopt="appearance"></div><span>Color palette</span></label>
          <label class="sync-opt-row"><div class="toggle-switch ${opts.history     ? 'on' : ''}" data-syncopt="history"></div><span>Stats &amp; achievements</span></label>
        </div>
      </div>`;

    content.innerHTML = `
      <div class="settings-section">
        <div class="settings-h">Device Sync</div>
        <div class="settings-sub" style="margin-bottom:20px">Keep your library in sync across PCs via a shared cloud folder (Google Drive, Dropbox, OneDrive, etc.). Point all your PCs at the same folder and changes sync automatically.</div>

        ${connected ? `
        <div class="settings-row">
          <div>
            <div class="settings-label">Sync folder</div>
            <div class="settings-sub" style="word-break:break-all">${escHtml(folder || '')}</div>
          </div>
          <div style="display:flex;gap:8px;flex-shrink:0">
            <div class="btn-sm sec" id="btn-sync-change">Change</div>
            <div class="btn-sm sec" id="btn-sync-remove">Remove</div>
          </div>
        </div>
        <div class="settings-sub" style="margin-top:6px" id="sync-last-line">${lastSyncStr ? `Last synced: ${escHtml(lastSyncStr)}` : 'Not yet synced'} · Syncs automatically when the file changes</div>
        ${syncOptsHtml}
        <div style="margin-top:14px"><div class="btn-sm pri" id="btn-sync-now">Sync now</div></div>
        <div class="settings-sub" id="sync-status-msg" style="margin-top:8px;min-height:14px"></div>
        ` : `
        <div class="settings-row" style="align-items:flex-start">
          <div>
            <div class="settings-label">Pick a sync folder</div>
            <div class="settings-sub">Select a folder that all your PCs can access — your Google Drive, Dropbox or OneDrive folder works perfectly. Tsundoku writes a single small file there.</div>
          </div>
          <div class="btn-sm pri" id="btn-sync-pick" style="flex-shrink:0">Pick folder</div>
        </div>
        ${syncOptsHtml}
        <div class="settings-sub" id="sync-status-msg" style="margin-top:12px;min-height:14px"></div>
        `}
      </div>

      <div class="settings-section" style="margin-top:34px">
        <div class="settings-h">VNDB</div>
        <div class="settings-row" style="align-items:flex-start">
          <div>
            <div class="settings-label">Sync from VNDB</div>
            <div class="settings-sub">Import a VNDB list — statuses, wishlist and start/finish dates carry over; you pick which titles to add. Public list: enter a username. Private list: paste a read token (VNDB → Settings → Applications). Re-run any time.</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;flex-shrink:0;width:210px">
            <input type="text" id="vndb-user" placeholder="VNDB username" autocomplete="off" value="${escHtml(s.vndbUsername || '')}"
              style="height:30px;background:var(--panel);border:1.5px solid var(--line-2);border-radius:9px;color:var(--ink);font-size:12px;padding:0 10px;outline:none" />
            <input type="password" id="vndb-token" placeholder="API token (private lists)" autocomplete="off" value="${escHtml(s.vndbToken || '')}"
              style="height:30px;background:var(--panel);border:1.5px solid var(--line-2);border-radius:9px;color:var(--ink);font-size:12px;padding:0 10px;outline:none" />
            <div class="btn-sm pri" id="btn-vndb-fetch">${icon('plus', 12)} Fetch list</div>
          </div>
        </div>
        <div class="settings-sub" id="vndb-import-status" style="margin-top:8px"></div>

        <div class="settings-row">
          <div>
            <div class="settings-label">When importing, prioritize</div>
            <div class="settings-sub">Which side wins when an import and your existing entry disagree.</div>
          </div>
          <div class="settings-toggle">
            <div class="stog-btn ${(s.importPriority || 'vndb') === 'vndb' ? 'on' : ''}" data-importpri="vndb">VNDB</div>
            <div class="stog-btn ${s.importPriority === 'tsundoku' ? 'on' : ''}" data-importpri="tsundoku">Tsundoku</div>
          </div>
        </div>

      </div>`;

    // ── Sync from VNDB ──
    // Built-in VNDB label ids → Tsundoku (1 Playing, 2 Finished, 3 Stalled, 4 Dropped,
    // 5 Wishlist, 6 Blacklist → hidden). Voted (7)/custom labels are ignored.
    const VNDB_LABEL_STATUS = { 1: 'reading', 2: 'finished', 3: 'paused', 4: 'dropped' };
    const mapUlistItem = (it) => {
      const ids = (it.labels || []).map(l => l.id);
      const statusId = [2, 4, 3, 1].find(id => ids.includes(id)); // finished/dropped/paused/reading
      const isWish   = ids.includes(5);
      const isBlack  = ids.includes(6);
      if (!statusId && !isWish && !isBlack) return null;           // only Voted/custom → skip
      if (hasBlockedTag(it.vn)) return null;
      const meta = metaOf({ ...it.vn, id: it.id });
      const dates = { started_at: it.started || null, finished_at: it.finished || null };
      if (statusId) return { meta, list: 'library', status: VNDB_LABEL_STATUS[statusId], ...dates };
      if (isWish)   return { meta, list: 'wishlist', ...dates };
      return { meta, list: 'blacklist', ...dates };                // Blacklist → Tsundoku hidden
    };

    const userInput  = document.getElementById('vndb-user');
    const tokenInput = document.getElementById('vndb-token');
    const ist  = document.getElementById('vndb-import-status');

    const runVndbFetch = async () => {
      const name  = userInput.value.trim();
      const token = tokenInput.value.trim();
      if (!name && !token) { userInput.focus(); return; }
      const fetchBtn = document.getElementById('btn-vndb-fetch');
      fetchBtn.style.pointerEvents = 'none'; fetchBtn.style.opacity = '0.6';
      ist.textContent = `Fetching ${token ? 'your' : (name + "'s")} list from VNDB…`;
      const r = await window.api.vndbImportFetch({ user: name, token }).catch(e => ({ ok: false, error: e.message }));
      fetchBtn.style.pointerEvents = ''; fetchBtn.style.opacity = '';
      if (!r?.ok) { ist.textContent = '✕ ' + (r?.error || 'Could not fetch list.'); return; }
      // Remember the resolved username (and token, if given) for one-click re-sync.
      await setSetting('vndbUsername', r.username || name);
      if (token) await setSetting('vndbToken', token);
      userInput.value = r.username || name;
      const batch = (r.items || []).map(mapUlistItem).filter(Boolean);
      if (!batch.length) {
        ist.textContent = `No importable titles for ${r.username}. (The list may be private — paste a token — or it only holds voted titles.)`;
        return;
      }
      ist.textContent = '';
      openVndbImport(batch, r.username); // review + confirm in a modal, like the folder scan
    };
    document.getElementById('btn-vndb-fetch')?.addEventListener('click', runVndbFetch);
    userInput?.addEventListener('keydown', e => { if (e.key === 'Enter') runVndbFetch(); });
    tokenInput?.addEventListener('keydown', e => { if (e.key === 'Enter') runVndbFetch(); });
    document.querySelectorAll('[data-importpri]').forEach(btn =>
      btn.addEventListener('click', async function() {
        document.querySelectorAll('[data-importpri]').forEach(b => b.classList.remove('on'));
        this.classList.add('on');
        await setSetting('importPriority', this.dataset.importpri);
      }));

    // Sync option toggles (shared between connected/disconnected state)
    content.querySelectorAll('[data-syncopt]').forEach(tog => {
      tog.addEventListener('click', async () => {
        tog.classList.toggle('on');
        const newOpts = {
          library:     content.querySelector('[data-syncopt="library"]')?.classList.contains('on')     ?? true,
          hidden:      content.querySelector('[data-syncopt="hidden"]')?.classList.contains('on')      ?? true,
          preferences: content.querySelector('[data-syncopt="preferences"]')?.classList.contains('on') ?? true,
          appearance:  content.querySelector('[data-syncopt="appearance"]')?.classList.contains('on')  ?? true,
          history:     content.querySelector('[data-syncopt="history"]')?.classList.contains('on')     ?? true,
        };
        await setSetting('syncOptions', newOpts);
      });
    });

    const pickFolder = async () => {
      const btn = document.getElementById('btn-sync-pick') || document.getElementById('btn-sync-change');
      if (btn) { btn.style.pointerEvents = 'none'; btn.style.opacity = '0.6'; }
      const r = await window.api.syncSetFolder().catch(e => ({ ok: false, error: e.message }));
      if (btn) { btn.style.pointerEvents = ''; btn.style.opacity = ''; }
      if (r?.ok) {
        await loadEntries();
        renderSettingsSection('Sync');
      } else if (r?.error) {
        const st = document.getElementById('sync-status-msg');
        if (st) st.textContent = '✕ ' + r.error;
      }
    };

    document.getElementById('btn-sync-pick')?.addEventListener('click', pickFolder);
    document.getElementById('btn-sync-change')?.addEventListener('click', pickFolder);
    document.getElementById('btn-sync-remove')?.addEventListener('click', async () => {
      await window.api.syncClearFolder();
      renderSettingsSection('Sync');
    });
    document.getElementById('btn-sync-now')?.addEventListener('click', async () => {
      const btn = document.getElementById('btn-sync-now');
      const st  = document.getElementById('sync-status-msg');
      if (btn) { btn.style.pointerEvents = 'none'; btn.style.opacity = '0.6'; }
      await window.api.syncNow().catch(() => {});
      if (btn) { btn.style.pointerEvents = ''; btn.style.opacity = ''; }
      if (st) { st.textContent = '✓ Synced'; setTimeout(() => { if (st) st.textContent = ''; }, 2000); }
    });

  } else if (section === 'Privacy') {
    const pinfo = await window.api.privacyGetInfo().catch(() => ({ lockEnabled: false, hasPin: false, unlockMins: 0 }));
    const DURATIONS = [[5, '5 min'], [15, '15 min'], [30, '30 min'], [60, '1 hour'], [0, 'Until closed']];
    content.innerHTML = `
      <div class="settings-section">
        <h3>Privacy</h3>

        <div class="settings-row">
          <div><div class="settings-label">Lock Private wishlist</div><div class="settings-sub">Require unlocking before viewing your Private wishlist tab</div></div>
          <div class="toggle-switch ${pinfo.lockEnabled ? 'on' : ''}" id="tog-privacy-lock"></div>
        </div>

        <div class="settings-row">
          <div><div class="settings-label">Stay unlocked for</div><div class="settings-sub">How long it stays unlocked while you're on this tab. Switching to Public or leaving Wishlist always re-locks it immediately.</div></div>
          <div class="settings-toggle">
            ${DURATIONS.map(([mins, label]) =>
              `<div class="stog-btn ${(pinfo.unlockMins || 0) === mins ? 'on' : ''}" data-unlockmins="${mins}">${label}</div>`).join('')}
          </div>
        </div>

        <div class="settings-row" style="flex-direction:column;align-items:stretch;justify-content:flex-start;gap:12px">
          <div style="margin-bottom:12px;flex:none"><div class="settings-label">PIN</div><div class="settings-sub">${pinfo.hasPin ? 'A PIN is required to unlock' : 'Optional — without one, unlocking is a single click'}</div></div>
          ${!pinfo.hasPin ? `
            <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
              ${pinSlotsHtml('privacy-pin-new')}
              <div class="btn-sm pri" id="privacy-pin-save">Set PIN</div>
            </div>
          ` : privacyPinStep === 'confirmChange' ? `
            <div class="settings-sub" style="margin-bottom:8px">Enter your current PIN to continue.</div>
            <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
              ${pinSlotsHtml('privacy-pin-verify')}
              <div class="btn-sm pri" id="privacy-pin-verify-btn">Continue</div>
              <div class="btn-sm sec" id="privacy-pin-cancel">Cancel</div>
            </div>
            <div class="settings-sub" id="privacy-pin-error" style="color:var(--coral-deep);margin-top:8px"></div>
          ` : privacyPinStep === 'newPin' ? `
            <div class="settings-sub" style="margin-bottom:8px">Enter a new PIN.</div>
            <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
              ${pinSlotsHtml('privacy-pin-new')}
              <div class="btn-sm pri" id="privacy-pin-save">Save</div>
              <div class="btn-sm sec" id="privacy-pin-cancel">Cancel</div>
            </div>
          ` : privacyPinStep === 'confirmRemove' ? `
            <div class="settings-sub" style="margin-bottom:8px">Enter your current PIN to remove it.</div>
            <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
              ${pinSlotsHtml('privacy-pin-verify')}
              <div class="btn-sm danger" id="privacy-pin-remove-btn">Remove PIN</div>
              <div class="btn-sm sec" id="privacy-pin-cancel">Cancel</div>
            </div>
            <div class="settings-sub" id="privacy-pin-error" style="color:var(--coral-deep);margin-top:8px"></div>
          ` : `
            <div style="display:flex;gap:8px">
              <div class="btn-sm sec" id="privacy-pin-start-change">Change PIN</div>
              <div class="btn-sm sec" id="privacy-pin-start-remove">Remove PIN</div>
            </div>
          `}
        </div>

        <div class="settings-note">The PIN is optional. Without one, unlocking your Private wishlist is just a deliberate click — enough to avoid an accidental glance while sharing your screen, not real access control.</div>
      </div>`;

    document.getElementById('tog-privacy-lock')?.addEventListener('click', async function() {
      this.classList.toggle('on');
      const enabled = this.classList.contains('on');
      settings.privacyLockEnabled = enabled;
      await window.api.privacySetLockEnabled(enabled);
      // Re-enabling should lock immediately, not silently stay unlocked from a
      // stale session flag; disabling should stop gating even if it was mid-lock.
      privacyUnlockedUntil = enabled ? null : Infinity;
      if (activeView === 'wishlist') renderWishlist();
    });
    content.querySelectorAll('[data-unlockmins]').forEach(el =>
      el.addEventListener('click', async () => {
        const mins = parseInt(el.dataset.unlockmins);
        settings.privacyUnlockMins = mins;
        await window.api.privacySetUnlockMins(mins);
        renderSettingsSection('Privacy');
      }));

    if (!pinfo.hasPin) {
      // No PIN yet — set one directly, no verification needed.
      wirePinSlots('privacy-pin-new', () => {});
      document.getElementById('privacy-pin-save')?.addEventListener('click', async () => {
        const val = getPinValue('privacy-pin-new');
        if (val.length !== 4) return;
        settings.privacyPinHash = 'set';
        await window.api.privacySetPin(val);
        renderSettingsSection('Privacy');
      });
    } else if (privacyPinStep === 'confirmChange' || privacyPinStep === 'confirmRemove') {
      const verify = async (pinArg) => {
        const pin = pinArg !== undefined ? pinArg : getPinValue('privacy-pin-verify');
        if (pin.length !== 4) return;
        const ok = await window.api.privacyVerifyPin(pin).catch(() => false);
        const errEl = document.getElementById('privacy-pin-error');
        if (!ok) {
          if (errEl) errEl.textContent = 'Wrong PIN.';
          clearPinSlots('privacy-pin-verify');
          return;
        }
        privacyPinStep = privacyPinStep === 'confirmChange' ? 'newPin' : 'confirmRemove-verified';
        if (privacyPinStep === 'confirmRemove-verified') {
          settings.privacyPinHash = null;
          await window.api.privacySetPin(null);
          privacyPinStep = null;
        }
        renderSettingsSection('Privacy');
      };
      wirePinSlots('privacy-pin-verify', verify);
      document.getElementById('privacy-pin-verify-btn')?.addEventListener('click', () => verify());
      document.getElementById('privacy-pin-remove-btn')?.addEventListener('click', () => verify());
      document.getElementById('privacy-pin-cancel')?.addEventListener('click', () => {
        privacyPinStep = null;
        renderSettingsSection('Privacy');
      });
    } else if (privacyPinStep === 'newPin') {
      wirePinSlots('privacy-pin-new', () => {});
      document.getElementById('privacy-pin-save')?.addEventListener('click', async () => {
        const val = getPinValue('privacy-pin-new');
        if (val.length !== 4) return;
        settings.privacyPinHash = 'set';
        await window.api.privacySetPin(val);
        privacyPinStep = null;
        renderSettingsSection('Privacy');
      });
      document.getElementById('privacy-pin-cancel')?.addEventListener('click', () => {
        privacyPinStep = null;
        renderSettingsSection('Privacy');
      });
    } else {
      document.getElementById('privacy-pin-start-change')?.addEventListener('click', () => {
        privacyPinStep = 'confirmChange';
        renderSettingsSection('Privacy');
      });
      document.getElementById('privacy-pin-start-remove')?.addEventListener('click', () => {
        privacyPinStep = 'confirmRemove';
        renderSettingsSection('Privacy');
      });
    }

  } else if (section === 'About') {
    const [version, installPath, dataPath] = await Promise.all([
      window.api.getVersion().catch(() => '?'),
      window.api.getInstallPath().catch(() => null),
      window.api.getDataPath().catch(() => null),
    ]);
    content.innerHTML = `
      <div class="settings-section">
        <div class="settings-h">About</div>
        <div class="settings-row">
          <div><div class="settings-label">Version</div><div class="settings-sub update-status" id="update-status-line"></div></div>
          <div style="display:flex;gap:8px;align-items:center">
            <span style="font-size:13px;font-weight:700;color:var(--ink)">${escHtml(String(version))}</span>
            ${IS_LINUX_ALPHA ? `<span class="platform-alpha" title="Linux support is early and less tested than Windows">Linux alpha</span>` : ''}
            <button class="btn-sm sec" id="btn-restart-update" style="display:none">Restart &amp; install</button>
            <button class="btn-sm pri" id="btn-check-update">Check for updates</button>
          </div>
        </div>
        ${installPath ? `<div class="settings-row">
          <div><div class="settings-label">Install location</div></div>
          <div class="path-open" data-path="${escHtml(installPath)}" title="Open in Explorer" style="font-size:12px;color:var(--accent-deep);word-break:break-all;cursor:pointer">${escHtml(installPath)}</div>
        </div>` : ''}
        ${dataPath ? `<div class="settings-row">
          <div><div class="settings-label">Data location</div></div>
          <div class="path-open" data-path="${escHtml(dataPath)}" title="Open in Explorer" style="font-size:12px;color:var(--accent-deep);word-break:break-all;cursor:pointer">${escHtml(dataPath)}</div>
        </div>` : ''}
        <div class="settings-row">
          <div><div class="settings-label">Releases</div><div class="settings-sub">Download builds &amp; changelog</div></div>
          <div class="about-link" data-url="https://github.com/snxwss/tsundoku-releases/releases" style="font-size:12px;font-weight:700;color:var(--accent-deep);cursor:pointer" title="Open in browser">github.com/snxwss/tsundoku-releases</div>
        </div>
        <div class="settings-row">
          <div><div class="settings-label">VNDB</div><div class="settings-sub">All metadata sourced from vndb.org</div></div>
          <div class="about-link" data-url="https://vndb.org" style="font-size:12px;font-weight:700;color:var(--accent-deep);cursor:pointer" title="Open in browser">vndb.org</div>
        </div>
        <div class="settings-row">
          <div><div class="settings-label">Built with</div></div>
          <div style="font-size:12px;color:var(--mut)">Electron · VNDB API · JSON</div>
        </div>
      </div>`;
    const checkBtn = document.getElementById('btn-check-update');
    if (checkBtn) checkBtn.addEventListener('click', async () => {
      try { await window.api.checkForUpdates(); } catch {}
      paintUpdateStatus();
    });
    const restartBtn = document.getElementById('btn-restart-update');
    if (restartBtn) restartBtn.addEventListener('click', () => window.api.quitAndInstall());
    paintUpdateStatus();

    content.querySelectorAll('.path-open').forEach(el =>
      el.addEventListener('click', () => window.api.openPath(el.dataset.path)));
    content.querySelectorAll('.about-link[data-url]').forEach(el =>
      el.addEventListener('click', () => window.api.openExternal(el.dataset.url)));

  } else if (section === 'Hidden') {
    const hiddenItems = entries.filter(e => e.hidden);
    const blockedTags = settings.hiddenTags || [];
    content.innerHTML = `
      <div class="settings-section">
        <div class="settings-h">Hidden from browse</div>

        <div class="settings-row" style="padding-top:0">
          <div><div class="settings-label">Hide extreme content</div><div class="settings-sub">Titles strongly tagged with extreme content are hidden from Browse &amp; Search entirely. Turn off to show them like anything else</div></div>
          <div class="toggle-switch ${settings.extremeContentWarnings !== false ? 'on' : ''}" id="tog-extreme-warnings"></div>
        </div>

        <div class="settings-row">
          <div><div class="settings-label">Show warning for extreme content</div><div class="settings-sub">Only matters if the above is off. Blurs covers and requires clicking "Proceed" before opening one</div></div>
          <div class="toggle-switch ${settings.extremeContentShowWarning !== false ? 'on' : ''}" id="tog-extreme-show-warning"></div>
        </div>

        <div class="settings-row">
          <div><div class="settings-label">Blocked tags</div><div class="settings-sub">Turn off to temporarily allow everything, without losing your blocked list</div></div>
          <div class="toggle-switch ${settings.hiddenTagsEnabled !== false ? 'on' : ''}" id="tog-hidden-tags-enabled"></div>
        </div>

        <div class="settings-sub" style="margin:4px 0 12px">Auto-hide any title carrying a tag you block — applies across Browse &amp; Search.</div>
        <div class="hidden-tag-row">
          <input class="filter-input" id="hide-tag-input" type="text" placeholder="Tag name…" style="flex:1" />
          <div class="btn-sm pri" id="hide-tag-add">${icon('plus', 12)} Block tag</div>
        </div>
        <div class="settings-sub" id="hide-tag-status" style="margin-top:8px;min-height:14px"></div>
        <div class="hidden-tag-list" id="hidden-tag-list">
          ${blockedTags.length
            ? blockedTags.map(t => `<span class="hidden-tag-chip">${escHtml(t.name)}<span class="htc-x" data-id="${escHtml(t.id)}" title="Remove">✕</span></span>`).join('')
            : `<span class="settings-sub">No blocked tags yet.</span>`}
        </div>

        <div class="settings-label" style="margin-top:30px">Hidden titles</div>
        <div class="settings-sub" style="margin:4px 0 16px">Individual titles you hid from a detail page. Unhide to let one appear again.</div>
        ${hiddenItems.length
          ? `<div class="hidden-list">${hiddenItems.map(e => `
              <div class="hidden-item">
                <img class="hidden-thumb" src="${escHtml(imgUrl(e.image, e.id) || '')}" alt="" />
                <div class="hidden-meta">
                  <div class="hidden-title">${escHtml(e.title)}</div>
                  <div class="settings-sub">${escHtml([e.developer, e.released ? e.released.slice(0, 4) : null].filter(Boolean).join(' · '))}</div>
                </div>
                <div class="btn-sm sec hidden-unhide" data-id="${escHtml(e.id)}">↩ Unhide</div>
              </div>`).join('')}</div>`
          : `<div class="settings-sub">Nothing hidden individually. Use “Hide from browse” on a title’s detail page.</div>`}
      </div>`;

    content.querySelectorAll('.hidden-unhide').forEach(el =>
      el.addEventListener('click', async () => {
        await window.api.unhideEntry(el.dataset.id);
        await loadEntries();
        renderSettingsSection('Hidden');
      }));

    // ── Blocked-tag rules ──
    // Re-filtering the cached results applies the new rule instantly; switchView
    // also re-filters on the next Browse open, so no refetch is needed.
    const refreshBrowseForTags = () => {
      if (activeView === 'browse') renderBrowseGrid(browseVns);
    };
    document.getElementById('tog-extreme-warnings')?.addEventListener('click', async function() {
      this.classList.toggle('on');
      const enabled = this.classList.contains('on');
      settings.extremeContentWarnings = enabled;
      await window.api.writeSetting('extremeContentWarnings', enabled);
      refreshBrowseForTags();
    });
    document.getElementById('tog-extreme-show-warning')?.addEventListener('click', async function() {
      this.classList.toggle('on');
      const enabled = this.classList.contains('on');
      settings.extremeContentShowWarning = enabled;
      await window.api.writeSetting('extremeContentShowWarning', enabled);
      refreshBrowseForTags();
    });
    document.getElementById('tog-hidden-tags-enabled')?.addEventListener('click', async function() {
      this.classList.toggle('on');
      const enabled = this.classList.contains('on');
      settings.hiddenTagsEnabled = enabled;
      await window.api.writeSetting('hiddenTagsEnabled', enabled);
      refreshBrowseForTags();
    });
    const addBlockedTag = async () => {
      const input    = document.getElementById('hide-tag-input');
      const statusEl = document.getElementById('hide-tag-status');
      const name = input.value.trim();
      if (!name) return;
      statusEl.textContent = 'Looking up tag…';
      const tag = await window.api.vndbTagSearch(name).catch(() => ({ error: true }));
      if (tag && tag.error) { statusEl.textContent = `VNDB search failed (${tag.message || 'unknown error'}) — try again.`; return; }
      if (!tag) { statusEl.textContent = `No VNDB tag matching “${name}”.`; return; }
      const list = settings.hiddenTags || [];
      if (list.some(t => t.id === tag.id)) { statusEl.textContent = `“${tag.name}” is already blocked.`; input.value = ''; return; }
      list.push({ id: tag.id, name: tag.name });
      settings.hiddenTags = list;
      await window.api.writeSetting('hiddenTags', list);
      refreshBrowseForTags();
      renderSettingsSection('Hidden');
    };
    document.getElementById('hide-tag-add')?.addEventListener('click', addBlockedTag);
    document.getElementById('hide-tag-input')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') addBlockedTag();
    });
    content.querySelectorAll('.htc-x').forEach(el =>
      el.addEventListener('click', async () => {
        settings.hiddenTags = (settings.hiddenTags || []).filter(t => t.id !== el.dataset.id);
        await window.api.writeSetting('hiddenTags', settings.hiddenTags);
        refreshBrowseForTags();
        renderSettingsSection('Hidden');
      }));

  } else if (section === 'System') {
    const s = await window.api.getSettings().catch(() => ({}));
    content.innerHTML = `
      <div class="settings-section">
        <div class="settings-h">System</div>

        <div class="settings-row">
          <div data-no-i18n>
            <div class="settings-label">Language · 言語</div>
            <div class="settings-sub">Interface language · 表示言語</div>
          </div>
          <div class="settings-toggle" data-no-i18n>
            <div class="stog-btn ${s.uiLang !== 'ja' ? 'on' : ''}" data-uilang="en">English</div>
            <div class="stog-btn ${s.uiLang === 'ja' ? 'on' : ''}" data-uilang="ja">日本語</div>
          </div>
        </div>

        <div class="settings-row">
          <div>
            <div class="settings-label">Minimize to tray on close</div>
            <div class="settings-sub">Keep Tsundoku running in the background when you close the window. Quit fully from the tray icon. Recommended so playtime keeps tracking while you read.</div>
          </div>
          <div class="toggle-switch ${s.minimizeOnClose !== false ? 'on' : ''}" id="tog-min-close"></div>
        </div>

        <div class="settings-row">
          <div>
            <div class="settings-label">${window.api.platform === 'win32' || !window.api.platform ? 'Start with Windows' : 'Start on login'} (background)</div>
            <div class="settings-sub">Launch Tsundoku hidden in the tray at login, so it automatically tracks your reading time even for games started from Steam or the desktop.</div>
          </div>
          <div class="toggle-switch ${s.startWithWindows !== false ? 'on' : ''}" id="tog-autostart"></div>
        </div>

        <div class="settings-row" style="margin-top:18px">
          <div>
            <div class="settings-label">Backup &amp; restore</div>
            <div class="settings-sub">Save your library and preferences to a file, or restore one on another PC. Install paths stay local.</div>
          </div>
          <div style="display:flex;gap:8px;flex-shrink:0">
            <div class="btn-sm sec" id="btn-export">${icon('folder', 12)} Export</div>
            <div class="btn-sm pri" id="btn-import">${icon('plus', 12)} Import</div>
          </div>
        </div>
        <div class="settings-sub" id="backup-status" style="margin-top:8px;min-height:14px"></div>
      </div>

      <div class="settings-section danger-zone">
        <div class="settings-h">Danger zone</div>
        <div class="settings-row">
          <div><div class="settings-label">Restore default settings</div><div class="settings-sub">Reset appearance and preferences to their defaults. Your library and stats are kept.</div></div>
          <div id="dz-restore-ctrl"><div class="btn-sm sec dz-btn" id="dz-restore">Restore defaults</div></div>
        </div>
        <div class="settings-row">
          <div><div class="settings-label">Clear offline cache</div><div class="settings-sub">Delete locally cached cover images and character data. Re-cached automatically when you open a title online.</div></div>
          <div id="dz-cache-ctrl"><div class="btn-sm sec dz-btn" id="dz-cache">Clear cache</div></div>
        </div>
        <div class="settings-row">
          <div><div class="settings-label">Wipe data</div><div class="settings-sub">Erase your library and reading stats from this PC. Backup files aren't touched, so you can re-import one afterwards.</div></div>
          <div id="dz-wipe-ctrl"><div class="btn-sm sec dz-btn" id="dz-wipe">Wipe data</div></div>
        </div>
        <div class="settings-row" id="uninstall-row">
          <div><div class="settings-label">Uninstall Tsundoku</div><div class="settings-sub">Remove Tsundoku from this PC.</div></div>
          <div id="uninstall-ctrl"><div class="btn-sm sec dz-btn" id="btn-uninstall">Uninstall</div></div>
        </div>
      </div>`;

    document.getElementById('tog-min-close').addEventListener('click', async function() {
      this.classList.toggle('on');
      await setSetting('minimizeOnClose', this.classList.contains('on'));
    });
    document.getElementById('tog-autostart').addEventListener('click', async function() {
      this.classList.toggle('on');
      const on = this.classList.contains('on');
      settings.startWithWindows = on;
      await window.api.setAutoStart(on);
    });
    document.getElementById('btn-export')?.addEventListener('click', async () => {
      const st = document.getElementById('backup-status');
      st.textContent = 'Choose where to save…';
      const r = await window.api.exportData().catch(e => ({ ok: false, error: e.message }));
      if (r?.ok) st.textContent = `✓ Exported ${r.count} title${r.count !== 1 ? 's' : ''} → ${r.path}`;
      else if (r?.error) st.textContent = 'Export failed: ' + r.error;
      else st.textContent = '';
    });
    document.getElementById('btn-import')?.addEventListener('click', async () => {
      const st = document.getElementById('backup-status');
      st.textContent = 'Choose a backup file…';
      const r = await window.api.importData().catch(e => ({ ok: false, error: e.message }));
      if (r?.ok) {
        st.textContent = `✓ Imported — ${r.added} added, ${r.updated} updated${r.settingsApplied ? ', preferences restored' : ''}. Install paths unchanged.`;
        // Pull the restored settings back in BEFORE loadEntries(): loadEntries runs the
        // achievement auto-unlocker, which would otherwise re-earn the just-restored
        // achievements with today's date (because the in-memory copy is still stale).
        // Color prefs are mirrored to localStorage (first-paint cache), so sync those too.
        if (r.settingsApplied) {
          settings = await window.api.getSettings().catch(() => settings);
          if (settings.themeMode) { themeMode = settings.themeMode; localStorage.setItem('tsund-theme-mode', themeMode); }
          if (settings.palette)   { palette   = settings.palette;   localStorage.setItem('tsund-palette', palette); }
          if (settings.autoLight) { autoLight = settings.autoLight; localStorage.setItem('tsund-auto-light', autoLight); }
          if (settings.autoDark)  { autoDark  = settings.autoDark;  localStorage.setItem('tsund-auto-dark', autoDark); }
          applyTheme(); applyCardSize(); applyZoom();
        }
        await loadEntries();
        if (r.settingsApplied) renderSettingsSection('System');
      } else if (r?.error) st.textContent = 'Import failed: ' + r.error;
      else st.textContent = '';
    });

    // Switching language reloads the window, so everything re-renders in it.
    content.querySelectorAll('[data-uilang]').forEach(el => el.addEventListener('click', async () => {
      const next = el.dataset.uilang;
      if ((settings.uiLang === 'ja' ? 'ja' : 'en') === next) return;
      await setSetting('uiLang', next);
      // The reload would otherwise land on Home; come back to this page.
      try { sessionStorage.setItem('tsund-return', JSON.stringify({ view: 'settings', section: settingsSection })); } catch {}
      location.reload();
    }));
    // ── Danger zone ──
    // Single inline "Are you sure?" confirm (buttons on top, prompt below) before
    // running a destructive action.
    const dzConfirm = (ctrlId, btnId, yesLabel, onYes) => {
      document.getElementById(btnId)?.addEventListener('click', () => {
        const ctrl = document.getElementById(ctrlId);
        ctrl.innerHTML = `
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
            <div style="display:flex;gap:6px">
              <div class="btn-sm sec" data-dz="cancel">Cancel</div>
              <div class="btn-sm sec dz-btn" data-dz="yes">${yesLabel}</div>
            </div>
            <span style="font-size:12px;color:var(--coral-deep);font-weight:600">Are you sure?</span>
          </div>`;
        ctrl.querySelector('[data-dz=cancel]').addEventListener('click', () => renderSettingsSection('System'));
        ctrl.querySelector('[data-dz=yes]').addEventListener('click', onYes);
      });
    };

    dzConfirm('dz-cache-ctrl', 'dz-cache', 'Yes, clear', async () => {
      await window.api.clearAllOfflineCache();
      dzFlash = { id: 'dz-cache-ctrl', msg: 'Cache cleared!' };
      renderSettingsSection('System');
    });

    dzConfirm('dz-restore-ctrl', 'dz-restore', 'Yes, restore', async () => {
      await window.api.restoreDefaultSettings();
      // The renderer caches appearance in localStorage for first paint — clear it so
      // the defaults actually take effect.
      ['tsund-theme-mode', 'tsund-palette', 'tsund-auto-light', 'tsund-auto-dark', 'tsund-sun-flip'].forEach(k => localStorage.removeItem(k));
      themeMode = 'light'; palette = 'banana'; autoLight = '07:00'; autoDark = '19:00'; sunFlip = null;
      settings = await window.api.getSettings().catch(() => settings);
      applyTheme(); applyCardSize(); applyZoom(); applyBrowseLayout();
      dzFlash = { id: 'dz-restore-ctrl', msg: 'Settings reset!' };
      renderSettingsSection('System');
    });

    dzConfirm('dz-wipe-ctrl', 'dz-wipe', 'Yes, wipe', async () => {
      await window.api.wipeLibraryData();
      settings = await window.api.getSettings().catch(() => settings);
      await loadEntries();
      updateAchBadge();
      dzFlash = { id: 'dz-wipe-ctrl', msg: 'Data wiped!' };
      renderSettingsSection('System');
    });

    // Uninstall keeps its two-step confirm (it can also delete library data).
    document.getElementById('btn-uninstall')?.addEventListener('click', () => {
      let deleteData = false;
      const ctrl = document.getElementById('uninstall-ctrl');
      ctrl.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
          <div style="display:flex;gap:6px">
            <div class="btn-sm sec" id="uninst-cancel">Cancel</div>
            <div class="btn-sm sec dz-btn" id="uninst-confirm1">Yes, uninstall</div>
          </div>
          <span style="font-size:12px;color:var(--coral-deep);font-weight:600">Are you sure?</span>
          <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mut);cursor:pointer;-webkit-app-region:no-drag">
            <input type="checkbox" id="uninst-deldata" style="cursor:pointer" /> Also delete my library data
          </label>
        </div>`;
      document.getElementById('uninst-deldata').addEventListener('change', e => { deleteData = e.target.checked; });
      document.getElementById('uninst-cancel').addEventListener('click', () => renderSettingsSection('System'));
      document.getElementById('uninst-confirm1').addEventListener('click', () => {
        const warn = deleteData
          ? 'Really? This permanently deletes the app and your library data.'
          : 'Really? This permanently deletes all app files.';
        // Same layout as the first confirm: buttons on top, warning right-aligned below.
        ctrl.innerHTML = `
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
            <div style="display:flex;gap:6px">
              <div class="btn-sm sec" id="uninst-cancel2">Cancel</div>
              <div class="btn-sm sec dz-btn" id="uninst-confirm2">Yes, remove it</div>
            </div>
            <span style="font-size:12px;color:var(--coral-deep);font-weight:600;text-align:right">${warn}</span>
          </div>`;
        document.getElementById('uninst-cancel2').addEventListener('click', () => renderSettingsSection('System'));
        document.getElementById('uninst-confirm2').addEventListener('click', () => window.api.uninstallApp(deleteData));
      });
    });

    // One-shot green success flash after a Danger-zone action (set just before the
    // re-render that lands us back here). Fades out after a few seconds.
    if (dzFlash) {
      const ctrl = document.getElementById(dzFlash.id);
      if (ctrl) {
        const f = document.createElement('div');
        f.textContent = '✓ ' + dzFlash.msg;
        f.style.cssText = 'font-size:12px;color:var(--read-deep);font-weight:600;margin-top:6px;text-align:right';
        ctrl.appendChild(f);
        setTimeout(() => f.remove(), 4000);
      }
      dzFlash = null;
    }
  }
}

// Map the main-process update state to a one-line message for the About page.
function updateStatusText(s) {
  if (!s) return '';
  switch (s.state) {
    case 'unsupported': return 'Updates apply to the installed app only.';
    case 'checking':    return 'Checking for updates…';
    case 'available':   return `Update v${s.version || ''} found — downloading…`;
    case 'downloading': return `Downloading update… ${s.percent || 0}%`;
    case 'ready':       return `Update v${s.version || ''} downloaded — restart to install.`;
    case 'current':     return "You're on the latest version.";
    case 'error':       return s.error ? `Update check failed: ${s.error}` : 'Update check failed. Check your connection.';
    default:            return '';
  }
}

// Repaint the About update line + buttons (no-op if About isn't on screen).
function paintUpdateStatus() {
  const line = document.getElementById('update-status-line');
  if (!line) return;
  const s = updateStatusState;
  line.textContent = updateStatusText(s);
  line.classList.toggle('err', !!(s && s.state === 'error'));
  line.classList.toggle('ok',  !!(s && s.state === 'current'));
  const btn = document.getElementById('btn-check-update');
  if (btn) btn.disabled = !!(s && (s.state === 'checking' || s.state === 'downloading'));
  const restart = document.getElementById('btn-restart-update');
  if (restart) restart.style.display = (s && s.state === 'ready') ? '' : 'none';
}

// Interstitial shown before an extreme-content title's real modal renders (see
// the gate in openModal). "Don't show again" both proceeds this once and turns
// off extremeContentShowWarning, which also controls the Browse/Search cover blur.
function renderExtremeWarningGate(item, onProceed) {
  const modalBox = document.getElementById('modal');
  const left  = document.getElementById('modal-left');
  const right = document.getElementById('modal-right');
  modalBox?.classList.add('gate-mode');
  left.innerHTML = '';
  right.innerHTML = `
    <div class="extreme-gate">
      ${icon('warning', 64)}
      <div class="extreme-gate-heading">Content Warning</div>
      <div class="extreme-gate-msg">The following content may contain highly disturbing fetish material. Proceed at your own discretion.</div>
      <div class="btn-sm pri" id="extreme-gate-proceed">Proceed</div>
      <div class="extreme-gate-dontshow" id="extreme-gate-dontshow">Don't show again</div>
    </div>`;
  document.getElementById('extreme-gate-proceed')?.addEventListener('click', () => {
    modalBox?.classList.remove('gate-mode');
    onProceed();
  });
  document.getElementById('extreme-gate-dontshow')?.addEventListener('click', async () => {
    settings.extremeContentShowWarning = false;
    await window.api.writeSetting('extremeContentShowWarning', false);
    if (activeView === 'browse') renderBrowseGrid(browseVns);
    modalBox?.classList.remove('gate-mode');
    onProceed();
  });
}

// ── DETAIL MODAL ──────────────────────────────────────────────────────────────
async function openModal(item, nav = null) {
  modalNav = nav;
  const token   = ++modalToken;
  const overlay = document.getElementById('modal-overlay');
  const left    = document.getElementById('modal-left');
  const right   = document.getElementById('modal-right');
  document.getElementById('modal')?.classList.remove('gate-mode'); // reset from any prior gate

  overlay.classList.remove('hidden');

  // Extreme-content titles opened from Browse/Search get an interstitial you must
  // explicitly click through before the real modal renders (Library/Wishlist/Home
  // skip this — you already know what you added). "Don't show again" both proceeds
  // this once AND turns off the setting, so future opens (and the cover blur, which
  // shares the same setting) go back to normal.
  if (activeView === 'browse' && isExtreme(item) && settings.extremeContentShowWarning !== false) {
    renderExtremeWarningGate(item, () => renderModalContent());
    return;
  }
  renderModalContent();

  function renderModalContent() {
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');
  if (prevBtn) prevBtn.classList.toggle('hidden', !nav || nav.idx <= 0);
  if (nextBtn) nextBtn.classList.toggle('hidden', !nav || nav.idx >= nav.list.length - 1);

  // Render instantly with the data we already have (browse/library entries carry
  // title, cover, rating, year, tags, length, usually description). Enrich with the
  // full VNDB detail — mainly external links — in the background, so the modal no
  // longer sits on a blank "Loading…" while a serialized request resolves.
  let charsData = null, steamData = null, vndbShots = null, currentNsfw = false, cacheImages = false;

  function paint(full) {
    if (token !== modalToken) return;
    const entry      = entryById(full.id) || {};
  const inLib      = !!entry.library;
  const inWish     = !!entry.wishlist;
  cacheImages       = inLib || inWish; // own it → cache portraits/shots for offline viewing
  const inWishPriv = !!entry.wishlistPrivate;
  const onDevice   = !!entry.exe_path;
  const isExcluded = !!entry.excluded;
  const isHidden   = !!entry.hidden;
  const isRunning  = runningVNIds.has(full.id);
  const url      = imgUrl(full.image, full.id);
  const rating   = ratingStr(full.rating);
  const released = full.released ? full.released.slice(0, 4) : '—';
  const lengthH  = full.length_minutes ? `${Math.round(full.length_minutes / 60)}h avg` : (formatLength(full) || '—');
  const dev      = devName(full);
  // In kanji mode show the romaji/English reference below; in English/romaji mode no subtitle.
  const alttitle = (settings.titleLang === 'kanji') ? (full.title || null) : null;
  // Show the strongest content/sexual tags first (drop technical ones, which aren't
  // about the story). Any tag you filtered Browse by is ALWAYS included (even if it
  // ranks lower) and highlighted, so you can see exactly why a title matched.
  const filterTagNames = activeView === 'browse'
    ? new Set(browseTagIds.map(t => (t.name || '').toLowerCase()))
    : new Set();
  // The tech-category drop must NOT exclude a tag you actively filtered by (e.g.
  // "Otome Game" is category 'tech') — otherwise it can never appear or highlight
  // at all, defeating the "always included" guarantee below before it even runs.
  const contentTags = (full.tags || [])
    .filter(t => t && (t.category !== 'tech' || filterTagNames.has((t.name || '').toLowerCase())))
    .sort((a, b) => (b.rating || 0) - (a.rating || 0));
  const shownTags = contentTags.slice(0, 26);
  for (const t of contentTags.slice(26)) {
    if (filterTagNames.has((t.name || '').toLowerCase())) shownTags.push(t);
  }
  const tags = shownTags
    .map(t => `<span class="modal-tag${filterTagNames.has((t.name || '').toLowerCase()) ? ' on' : ''}"${t.id ? ` data-url="https://vndb.org/${escHtml(t.id)}"` : ''}>${escHtml(t.name || t)}</span>`)
    .join('');
  // External links: VNDB page (always) + only English Wikipedia and
  // HowLongToBeat when present — one of each, no duplicates.
  const WANT_LINKS = ['enwiki', 'howlongtobeat'];
  const pickedLinks = {};
  for (const l of (full.extlinks || [])) {
    if (l && l.url && WANT_LINKS.includes(l.name) && !pickedLinks[l.name]) pickedLinks[l.name] = l;
  }
  const extLinks = [
    { label: 'VNDB', url: `https://vndb.org/${full.id}` },
    ...WANT_LINKS.filter(n => pickedLinks[n]).map(n => pickedLinks[n]),
  ];
  const linksHtml = extLinks.map(l =>
    `<span class="modal-link" data-url="${escHtml(l.url)}">${icon('browse', 11)} ${escHtml(l.label || l.name || 'link')}</span>`
  ).join('');
  const desc     = stripBBCode(full.description || '');
  const pt       = formatPlaytime(entry.playtime_seconds);
  const lp       = formatLastPlayed(entry.last_played);
  const nsfw     = isNsfw(full);
  currentNsfw    = nsfw;

  const reopen = async () => {
    await loadEntries();
    if (token === modalToken) openModal(full, nav);
  };

  // ── Left panel ──
  left.innerHTML = `
    <div class="modal-cover-wrap">${makePoster(url, 14, nsfw, activeView === 'browse' ? settings.nsfwBlurBrowse : settings.nsfwBlurLibrary)}</div>

    <div class="modal-left-actions">
      ${inLib && onDevice && isRunning ? `<div class="btn-sm pri btn-stop" id="m-launch">■ Stop</div>` : ''}
      ${inLib && onDevice && !isRunning ? `<div class="btn-sm pri" id="m-launch">${icon('play', 13, true)} ${entry.status === 'reading' ? 'Continue' : 'Launch'}</div>` : ''}
      ${inLib && !onDevice ? `<div class="btn-sm sec" id="m-locate">${icon('folder', 13)} Locate on device</div>` : ''}
      <div class="btn-sm ${inLib ? 'sec' : 'pri'}" id="m-library">
        ${icon(inLib ? 'check' : 'plus', 13)} ${inLib ? 'In Library' : 'Add to Library'}
      </div>
      <div class="btn-sm sec" id="m-wishlist" style="${inWish ? 'color:var(--coral-deep)' : ''}">
        ${icon('heart', 13)} ${inWish ? 'Wishlisted' : 'Wishlist'}
      </div>
      <div class="btn-sm sec" id="m-wishlist-priv" style="${inWishPriv ? 'color:var(--coral-deep)' : ''}">
        🔒 ${inWishPriv ? 'In private list' : 'Private wishlist'}
      </div>
      ${!inLib ? `<div class="btn-sm sec" id="m-hide" style="color:var(--mut)">${icon('exclude', 13)} ${isHidden ? 'Unhide' : 'Hide from browse'}</div>` : ''}
      ${inLib && onDevice ? `<div class="btn-sm sec" id="m-change-exe">${icon('folder', 13)} Change EXE</div>` : ''}
      ${inLib && !isExcluded ? `<div class="btn-sm sec" id="m-exclude" style="color:var(--mut)">${icon('exclude', 13)} Exclude from library</div>` : ''}
      ${inLib && isExcluded ? `<div class="btn-sm sec" id="m-unexclude">↩ Include back</div>` : ''}
      ${inLib ? `<div class="btn-sm danger" id="m-remove-lib">${icon('trash', 13)} Remove from library</div>` : ''}
    </div>

    ${(pt || lp) ? `<div class="pv-playtime">
      ${pt ? `<span class="pt-total">${pt} played</span>` : ''}
      ${lp ? `<span class="pt-last">last: ${lp}</span>` : ''}
    </div>` : ''}

    <div class="modal-left-score">${rating ? `★ ${rating}` : ''} ${released !== '—' ? '· ' + released : ''}</div>`;

  // ── Right panel ──
  right.innerHTML = `
    <div class="modal-kicker">Visual Novel</div>
    <div class="modal-title">${escHtml(displayTitle(full))}</div>
    ${alttitle ? `<div class="modal-alttitle">${escHtml(alttitle)}</div>` : ''}

    <div class="modal-meta-grid">
      <div class="modal-meta-cell"><div class="mk">Year</div><div class="mv">${escHtml(released)}</div></div>
      <div class="modal-meta-cell"><div class="mk">Length</div><div class="mv">${escHtml(lengthH)}</div></div>
      <div class="modal-meta-cell"><div class="mk">Score</div><div class="mv">${rating ? '★ ' + rating : '—'}</div></div>
      ${dev ? `<div class="modal-meta-cell" style="grid-column:1/-1"><div class="mk">Developer</div><div class="mv" style="font-size:13px">${escHtml(dev)}</div></div>` : ''}
      ${entry.started_at ? `<div class="modal-meta-cell"><div class="mk">Started</div><div class="mv" style="font-size:13px">${escHtml(formatDate(entry.started_at))}</div></div>` : ''}
      ${entry.finished_at ? `<div class="modal-meta-cell"><div class="mk">Finished</div><div class="mv" style="font-size:13px">${escHtml(formatDate(entry.finished_at))}</div></div>` : ''}
    </div>

    ${linksHtml ? `<div class="modal-links-row">
      <div class="mk">Links</div>
      <div class="modal-links">${linksHtml}<span id="m-store-links"></span></div>
    </div>` : ''}

    ${desc ? `<div class="modal-desc">${escHtml(desc).replace(/\n/g, '<br>')}</div>` : ''}
    <div id="m-characters" class="modal-chars"></div>
    ${tags ? `<div class="modal-tags">${tags}</div>` : ''}

    <div id="m-steam" class="modal-steam"></div>

    ${inLib ? `
    <div class="modal-status-row">
      <span class="modal-status-label">Status</span>
      <select class="modal-status-sel" id="m-status">
        ${STATUS_LIST.map(s =>
          `<option value="${s}" ${(entry.status||'unplayed') === s ? 'selected' : ''}>${capitalize(s)}</option>`).join('')}
      </select>
    </div>` : ''}`;

  // wire
  document.getElementById('m-library')?.addEventListener('click', async () => {
    if (inLib) await window.api.removeFromList(full.id, 'library');
    else await window.api.addToList(metaOf(full), 'library');
    reopen();
  });
  // Wishlist toggles update the button in place (no modal re-render) to avoid a flash.
  let wishOn = inWish;
  const wishBtn = document.getElementById('m-wishlist');
  wishBtn?.addEventListener('click', async () => {
    wishOn = !wishOn;
    wishBtn.style.color = wishOn ? 'var(--coral-deep)' : '';
    wishBtn.innerHTML = `${icon('heart', 13)} ${wishOn ? 'Wishlisted' : 'Wishlist'}`;
    if (wishOn) await window.api.addToList(metaOf(full), 'wishlist');
    else await window.api.removeFromList(full.id, 'wishlist');
    await loadEntries();
  });
  let privOn = inWishPriv;
  const privBtn = document.getElementById('m-wishlist-priv');
  privBtn?.addEventListener('click', async () => {
    privOn = !privOn;
    privBtn.style.color = privOn ? 'var(--coral-deep)' : '';
    privBtn.innerHTML = `🔒 ${privOn ? 'In private list' : 'Private wishlist'}`;
    if (privOn) await window.api.addToList(metaOf(full), 'wishlistPrivate');
    else await window.api.removeFromList(full.id, 'wishlistPrivate');
    await loadEntries();
  });
  document.getElementById('m-hide')?.addEventListener('click', async () => {
    if (isHidden) {
      await window.api.unhideEntry(full.id);
      await loadEntries();
      reopen();
    } else {
      await window.api.hideEntry(metaOf(full));
      await loadEntries();
      closeModal();
      renderBrowseGrid(browseVns); // drop it from the current grid, no re-fetch
    }
  });
  document.getElementById('m-status')?.addEventListener('change', async e => {
    await window.api.libraryUpdateStatus(full.id, e.target.value);
    await loadEntries();
  });
  right.querySelectorAll('.modal-link[data-url]').forEach(el =>
    el.addEventListener('click', () => window.api.openExternal(el.dataset.url)));
  right.querySelectorAll('.modal-tag[data-url]').forEach(el =>
    el.addEventListener('click', () => window.api.openExternal(el.dataset.url)));

  renderChars();
  renderSteam();
  document.getElementById('m-launch')?.addEventListener('click', async () => {
    if (isRunning) {
      if (confirm('Save your game first! Force-stop the process?')) {
        await stopVN(full.id);
      }
      return;
    }
    try {
      await window.api.launchVN(entry.exe_path, full.id);
      runningVNIds.add(full.id);
      reopen();
    } catch (err) { alert('Could not launch: ' + err.message); }
  });
  document.getElementById('m-locate')?.addEventListener('click', async () => {
    const p = await window.api.pickExe();
    if (p) { await window.api.libraryUpdateExe(full.id, p); reopen(); }
  });
  document.getElementById('m-change-exe')?.addEventListener('click', async () => {
    const p = await window.api.pickExe();
    if (p) { await window.api.libraryUpdateExe(full.id, p); reopen(); }
  });
  document.getElementById('m-exclude')?.addEventListener('click', async () => {
    await window.api.libraryExclude(full.id);
    closeModal();
    libSelId = null;
    await loadEntries();
    if (activeView === 'library') renderLibrary();
  });
  document.getElementById('m-unexclude')?.addEventListener('click', async () => {
    await window.api.libraryUnexclude(full.id);
    await loadEntries();
    reopen();
  });
  document.getElementById('m-remove-lib')?.addEventListener('click', async () => {
    await window.api.removeFromList(full.id, 'library');
    closeModal();
    libSelId = null;
    await loadEntries();
    if (activeView === 'library') renderLibrary();
  });
  } // end paint

  // Fetch failed AND there's no cached fallback to fall back to — previously this
  // just left the section silently empty (no error, no retry), indistinguishable
  // from "this title genuinely has no characters/screenshots". Now it says so.
  function renderFetchError(boxId, label, retry) {
    if (token !== modalToken) return;
    const box = document.getElementById(boxId);
    if (!box) return;
    box.innerHTML = `
      <div class="mk">${escHtml(label)}</div>
      <div class="modal-fetch-error">Couldn't load — <span class="modal-retry-link">retry</span></div>`;
    box.querySelector('.modal-retry-link')?.addEventListener('click', () => { box.innerHTML = ''; retry(); });
  }

  function loadChars() {
    // Cache-first: anything viewed online before renders immediately from disk and
    // keeps working while offline / rate-limited. The live fetch below only
    // refreshes it, so a failed request never blanks out content we already have.
    window.api.getCachedChars(item.id).then(cached => {
      if (token !== modalToken || charsData || !cached || !cached.length) return;
      charsData = cached; renderChars();
    }).catch(() => {});

    window.api.vndbCharacters(item.id)
      .then(c => {
        if (token !== modalToken) return;
        if (c && c.length) { charsData = c; renderChars(); }
        const e = entryById(item.id);
        if (e && (e.library || e.wishlist || e.wishlistPrivate)) {
          window.api.cacheChars(item.id, c).catch(() => {});
        }
      })
      .catch(async () => {
        if (token !== modalToken || (charsData && charsData.length)) return; // cached copy already shown
        const cached = await window.api.getCachedChars(item.id).catch(() => null);
        if (token !== modalToken) return;
        if (cached && cached.length) { charsData = cached; renderChars(); }
        else renderFetchError('m-characters', 'Characters', loadChars);
      });
  }

  // ── Characters: main/primary cast strip (lazy, cached in main) ──
  function renderChars() {
    if (token !== modalToken || !charsData || !charsData.length) return;
    const box = document.getElementById('m-characters');
    if (!box) return;
    const blur = activeView === 'browse' ? settings.nsfwBlurBrowseImages : settings.nsfwBlurLibraryImages;
    box.innerHTML = `
      <div class="mk">Characters</div>
      <div class="modal-chars-strip">
        <button class="char-arrow char-arrow-l" title="Scroll left" hidden>‹</button>
        <div class="modal-chars-row">
          ${charsData.map(c => `
            <div class="modal-char char-link" data-url="https://vndb.org/${escHtml(c.id)}" title="Open on VNDB">
              <div class="modal-char-img${(blur && c.sexual >= 1) ? ' nsfw-blur' : ''}">${c.image ? `<img src="${escHtml(charImgUrl(c.image, cacheImages))}" loading="lazy" alt="" />` : ''}</div>
              <div class="modal-char-name">${escHtml(c.name)}</div>
            </div>`).join('')}
        </div>
        <button class="char-arrow char-arrow-r" title="Scroll right" hidden>›</button>
      </div>`;
    box.querySelectorAll('.char-link[data-url]').forEach(el =>
      el.addEventListener('click', () => window.api.openExternal(el.dataset.url)));
    // Not cached (Browse) and offline/unreachable → say so instead of a blank/broken image.
    box.querySelectorAll('.modal-char-img img').forEach(img =>
      img.addEventListener('error', () => img.closest('.modal-char-img')?.classList.add('img-load-error'), { once: true }));
    // Arrow controls: scroll the strip and show/hide arrows at the edges.
    const row    = box.querySelector('.modal-chars-row');
    const arrowL = box.querySelector('.char-arrow-l');
    const arrowR = box.querySelector('.char-arrow-r');
    const syncArrows = () => {
      const overflow = row.scrollWidth - row.clientWidth > 4;
      arrowL.hidden = !overflow || row.scrollLeft <= 2;
      arrowR.hidden = !overflow || row.scrollLeft >= row.scrollWidth - row.clientWidth - 2;
    };
    const step = () => Math.max(row.clientWidth * 0.8, 160);
    arrowL.addEventListener('click', () => row.scrollBy({ left: -step(), behavior: 'smooth' }));
    arrowR.addEventListener('click', () => row.scrollBy({ left:  step(), behavior: 'smooth' }));
    row.addEventListener('scroll', syncArrows);
    requestAnimationFrame(syncArrows);
  }

  // ── Screenshots: Steam gallery when available, VNDB screenshots as fallback ──
  function renderSteam() {
    if (token !== modalToken) return;
    const box = document.getElementById('m-steam');
    if (!box) return;
    const steamShots = (steamData && steamData.screenshots) || [];
    const onSteam = !!(steamData && steamData.storeUrl);
    // 18+ titles use VNDB's own screenshots (Steam store pages are SFW-only and
    // rarely represent the actual content); everything else prefers Steam's gallery.
    const shots = currentNsfw
      ? ((vndbShots && vndbShots.length) ? vndbShots : steamShots)
      : (steamShots.length ? steamShots : (vndbShots || []));
    if (!onSteam && !shots.length) { box.innerHTML = ''; return; }
    const blur = activeView === 'browse' ? settings.nsfwBlurBrowseImages : settings.nsfwBlurLibraryImages;
    box.innerHTML = `
      <div class="modal-steam-head">
        <span class="mk">${onSteam ? 'Steam' : 'Screenshots'}</span>
        ${onSteam ? `<span class="modal-link modal-steam-link" data-url="${escHtml(steamData.storeUrl)}">${icon('browse', 11)} View on Steam</span>` : ''}
      </div>
      ${shots.length ? `<div class="modal-steam-shots">${shots.map(s =>
        `<img class="modal-steam-shot${blur && s.sexual >= 1 ? ' nsfw-blur' : ''}" src="${escHtml(shotImgUrl(s.thumb, cacheImages))}" data-full="${escHtml(s.full)}" alt="" loading="lazy" />`
      ).join('')}</div>` : ''}`;
    box.querySelector('.modal-steam-link')?.addEventListener('click', () =>
      window.api.openExternal(steamData.storeUrl));
    const fullUrls  = shots.map(s => shotImgUrl(s.full, cacheImages));
    const blurFlags = shots.map(s => blur && s.sexual >= 1);
    box.querySelectorAll('.modal-steam-shot').forEach((img, i) => {
      img.addEventListener('click', () => openLightbox(fullUrls, i, blurFlags));
      // Not cached (Browse) and offline/unreachable → say so instead of a blank/broken
      // image. ::after generated content doesn't render on <img> (a replaced element),
      // so swap it for a placeholder div instead of just toggling a class.
      img.addEventListener('error', () => {
        const ph = document.createElement('div');
        ph.className = 'modal-steam-shot img-load-error';
        ph.textContent = 'Connection error';
        img.replaceWith(ph);
      }, { once: true });
    });
  }

  paint(item); // instant render with the data already on hand

  // Lazy extras (cached in main): fetch once, re-apply on every paint.
  loadChars(); // fetch live, cache for library/wishlist, fall back to cache when offline

  // Idempotent — reads from steamData rather than a one-shot argument, so it can
  // safely be re-run after paint() regenerates #m-store-links (paint() runs again
  // once vndbGet resolves, which can land before OR after steamAppDetails).
  function renderStoreLinks() {
    if (token !== modalToken || !steamData) return;
    const box = document.getElementById('m-store-links');
    if (!box) return;
    const storeLinks = [];
    if (steamData.storeUrl) storeLinks.push({ label: 'Steam', url: steamData.storeUrl });
    if (steamData.jastUrl)  storeLinks.push({ label: 'JAST',  url: steamData.jastUrl });
    box.innerHTML = storeLinks.map(l =>
      `<span class="modal-link" data-url="${escHtml(l.url)}">${icon('browse', 11)} ${escHtml(l.label)}</span>`
    ).join('');
    box.querySelectorAll('.modal-link[data-url]').forEach(el =>
      el.addEventListener('click', () => window.api.openExternal(el.dataset.url)));
  }

  // Screenshots come from two independent sources (Steam gallery, VNDB screenshots
  // via the detail fetch) — a title can legitimately have neither, so "both failed
  // to even respond" needs to be distinguished from "responded, just nothing there"
  // before showing a retry state instead of a normal empty section.
  let steamFailed = false, shotsFailed = false;
  function maybeRenderShotsError() {
    if (!steamFailed || !shotsFailed) return;
    if ((vndbShots && vndbShots.length) || (steamData && steamData.screenshots?.length)) return;
    renderFetchError('m-steam', 'Screenshots', () => { steamFailed = false; shotsFailed = false; loadSteam(); loadVndbDetail(); });
  }
  // Persist the screenshot list / store links for titles you own, so a later
  // failure (or just being offline) can still render them — the image FILES are
  // already cached, but without this metadata we wouldn't know what to render.
  const cacheDetail = patch => {
    if (!cacheImages) return; // library/wishlist only, same rule as the image cache
    window.api.cacheDetail(item.id, patch).catch(() => {});
  };

  // Cache-first, same as characters: render what we already have on disk right
  // away so a slow/failed refresh never leaves these sections empty.
  function loadCachedDetail() {
    window.api.getCachedDetail(item.id).then(cached => {
      if (token !== modalToken || !cached) return;
      let changed = false;
      if (!vndbShots && Array.isArray(cached.screenshots) && cached.screenshots.length) {
        vndbShots = cached.screenshots; changed = true;
      }
      if (!steamData && cached.steam) { steamData = cached.steam; changed = true; }
      if (changed) { renderSteam(); renderStoreLinks(); }
    }).catch(() => {});
  }

  function loadSteam() {
    window.api.steamAppDetails(item.id).then(s => {
      if (token !== modalToken) return;
      steamData = s;
      renderSteam();
      renderStoreLinks();
      if (s) cacheDetail({ steam: s });
    }).catch(async () => {
      const cached = await window.api.getCachedDetail(item.id).catch(() => null);
      if (token !== modalToken) return;
      if (cached && cached.steam) {
        steamData = cached.steam;
        renderSteam();
        renderStoreLinks();
        return;
      }
      steamFailed = true; maybeRenderShotsError();
    });
  }
  // Background enrich: full VNDB detail (external links + meta + screenshots).
  // Store extlinks in the entry so the modal can show them offline next time.
  function loadVndbDetail() {
    window.api.vndbGet(item.id).then(data => {
      if (token !== modalToken) return;
      if (!data.results?.length) return;
      const full = data.results[0];
      paint({ ...item, ...full });
      renderStoreLinks();
      if (Array.isArray(full.screenshots)) {
        vndbShots = full.screenshots
          .filter(s => s && s.url)
          .map(s => ({ thumb: s.thumbnail || s.url, full: s.url, sexual: Number(s.sexual || 0) }));
        renderSteam();
        cacheDetail({ screenshots: vndbShots });
      }
      const e = entryById(item.id);
      if (e && (e.library || e.wishlist || e.wishlistPrivate) && Array.isArray(full.extlinks)) {
        window.api.entryEnrich({ id: item.id, extlinks: full.extlinks }).catch(() => {});
      }
    }).catch(async () => {
      const cached = await window.api.getCachedDetail(item.id).catch(() => null);
      if (token !== modalToken) return;
      // A cached entry that legitimately has zero screenshots is still a real
      // answer — render it as an empty section rather than a failure.
      if (cached && Array.isArray(cached.screenshots)) {
        vndbShots = cached.screenshots;
        renderSteam();
        return;
      }
      shotsFailed = true; maybeRenderShotsError();
    });
  }
  loadCachedDetail();
  loadSteam();
  loadVndbDetail();
  } // end renderModalContent
}

function navModal(dir) {
  if (!modalNav) return;
  const newIdx = modalNav.idx + dir;
  if (newIdx < 0 || newIdx >= modalNav.list.length) return;
  const raw = modalNav.list[newIdx];
  openModal({ ...metaOf(raw), tags: raw.tags, ...(entryById(raw.id) || {}) }, { list: modalNav.list, idx: newIdx });
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
  modalToken++;
  modalNav = null;
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');
  if (prevBtn) prevBtn.classList.add('hidden');
  if (nextBtn) nextBtn.classList.add('hidden');
}

// Gallery lightbox: openLightbox(urlArray, startIndex, blurFlags?).
// X button, prev/next arrows, Esc/ArrowLeft/ArrowRight navigation.
// blurFlags (optional, same length as shots): images flagged true stay blurred
// behind a "click to reveal" gate, re-asked each time you navigate to them.
let _lbShots    = [];
let _lbIdx      = 0;
let _lbBlur     = [];
let _lbRevealed = new Set();

function openLightbox(shots, idx, blurFlags) {
  _lbShots    = Array.isArray(shots) ? shots : [shots];
  _lbIdx      = idx || 0;
  _lbBlur     = Array.isArray(blurFlags) ? blurFlags : [];
  _lbRevealed = new Set();
  let lb = document.getElementById('img-lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'img-lightbox';
    lb.className = 'img-lightbox hidden';
    lb.innerHTML = `
      <div class="lb-close" id="lb-close">✕</div>
      <div class="lb-prev" id="lb-prev">&#8249;</div>
      <div class="lb-img-wrap">
        <img class="img-lightbox-img" alt="" decoding="sync" />
        <div class="lb-reveal-gate" id="lb-reveal-gate"><div class="lb-reveal-btn">Click to reveal</div></div>
      </div>
      <div class="lb-next" id="lb-next">&#8250;</div>
      <div class="lb-counter" id="lb-counter"></div>`;
    lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
    // .lb-img-wrap fills the whole lightbox (so nav arrows/counter can sit on it),
    // which means the letterboxed padding around a narrower image is technically
    // inside the wrap, not the backdrop — so the click-outside check above alone
    // never fires there. Catch that area too.
    lb.querySelector('.lb-img-wrap').addEventListener('click', e => {
      if (e.target === e.currentTarget) closeLightbox();
    });
    lb.querySelector('#lb-close').addEventListener('click', closeLightbox);
    lb.querySelector('#lb-prev').addEventListener('click', e => { e.stopPropagation(); lbNav(-1); });
    lb.querySelector('#lb-next').addEventListener('click', e => { e.stopPropagation(); lbNav(1); });
    lb.querySelector('#lb-reveal-gate').addEventListener('click', e => {
      e.stopPropagation(); _lbRevealed.add(_lbIdx); _lbRender();
    });
    document.body.appendChild(lb);
  }
  _lbRender();
  lb.classList.remove('hidden');
}

function closeLightbox() {
  const lb = document.getElementById('img-lightbox');
  if (lb) lb.classList.add('hidden');
}

function lbNav(dir) {
  if (_lbShots.length < 2) return;
  _lbIdx = (_lbIdx + dir + _lbShots.length) % _lbShots.length;
  _lbRender();
}

function _lbRender() {
  const lb = document.getElementById('img-lightbox');
  if (!lb) return;
  lb.querySelector('.img-lightbox-img').src = _lbShots[_lbIdx] || '';
  const multi = _lbShots.length > 1;
  lb.querySelector('#lb-prev').style.display    = multi ? '' : 'none';
  lb.querySelector('#lb-next').style.display    = multi ? '' : 'none';
  lb.querySelector('#lb-counter').style.display = multi ? '' : 'none';
  if (multi) lb.querySelector('#lb-counter').textContent = `${_lbIdx + 1} / ${_lbShots.length}`;
  const gated = !!_lbBlur[_lbIdx] && !_lbRevealed.has(_lbIdx);
  lb.querySelector('.img-lightbox-img').classList.toggle('lb-blurred', gated);
  lb.querySelector('#lb-reveal-gate').classList.toggle('hidden', !gated);
}

// ── SCAN ──────────────────────────────────────────────────────────────────────

// Normalize a title/folder name for fuzzy comparison (lowercase, alphanumerics only).
function normTitle(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function titleWords(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter(Boolean);
}

// Does any consecutive run of WHOLE words in `words`, starting at a real word
// boundary, concatenate to exactly `target`? Rejects a match that only lines up
// because it happens to fall mid-word (e.g. "overwatch" is a literal substring of
// "loverwatch", but "loverwatch" isn't made of a "l" word + an "overwatch" word).
function wordBoundaryContains(words, target) {
  for (let start = 0; start < words.length; start++) {
    let acc = '';
    for (let end = start; end < words.length; end++) {
      acc += words[end];
      if (acc === target) return true;
      if (acc.length > target.length) break;
    }
  }
  return false;
}

// Does a scanned folder name plausibly match a VNDB candidate title? Used to avoid
// auto-selecting loose matches (e.g. a "Dead by Daylight" game folder → the
// "Hooked on You: A Dead by Daylight Dating Sim" VN, or a Steam "Overwatch" folder
// → the unrelated VN "Loverwatch"). Confident only when the normalized names are
// equal, or one fully contains the other at an actual WORD boundary (not merely
// as a run of matching characters) AND the shorter is at least 60% of the
// longer's length.
function scanNameMatches(name, title) {
  const a = normTitle(name), b = normTitle(title);
  if (!a || !b) return false;
  if (a === b) return true;
  const aIsShorter = a.length <= b.length;
  const shorter = aIsShorter ? a : b;
  const longer  = aIsShorter ? b : a;
  // A short generic word ("Portal", "Overwatch") is collision-prone even when it
  // genuinely lines up as its own word in an unrelated title ("Xi-Portal") — so
  // require it to be almost the WHOLE title, not just a comfortable majority of
  // it. Longer, more specific names keep the more lenient 60% bar.
  const minRatio = shorter.length < 10 ? 0.85 : 0.6;
  if (shorter.length / longer.length < minRatio) return false;
  const longerSrc = aIsShorter ? title : name;
  return wordBoundaryContains(titleWords(longerSrc), shorter);
}

// VNDB's main `title` field often carries a full subtitle ("Neko Para Extra:
// Koneko no Hi no Yakusoku") that a terse local folder name ("NEKOPARA Extra")
// will never clear the 60% length bar against, even though it's clearly the
// right match. Also try every other title variant VNDB returns (alttitle, and
// each per-language title) — a plain official title without the added subtitle
// is common and usually much closer to how folders actually get named.
function scanNameMatchesAny(name, vn) {
  const titles = [vn.title, vn.alttitle, ...(Array.isArray(vn.titles) ? vn.titles.map(t => t && t.title) : [])]
    .filter(Boolean);
  return titles.some(t => scanNameMatches(name, t));
}

// Exact-only version (no fuzzy ratio/word-boundary tolerance at all) — used for
// folders confirmed to be a real Steam title (see m.steamAppId), where a name
// that's merely CLOSE to an unrelated VN (a same-name parody/riff title, e.g. a
// "Terraria 2" doujin VN) shouldn't be enough to auto-confirm.
function exactNameMatchesAny(name, vn) {
  const a = normTitle(name);
  if (!a) return false;
  const titles = [vn.title, vn.alttitle, ...(Array.isArray(vn.titles) ? vn.titles.map(t => t && t.title) : [])]
    .filter(Boolean);
  return titles.some(t => normTitle(t) === a);
}

// Annotate a scan candidate with whether its VNDB id is already a library/wishlist
// entry on this PC.
const isKnownId = id => !!(entryById(id)?.library || entryById(id)?.wishlist);

// Find a library/wishlist entry whose title matches a scanned folder name — so a
// backup-imported game (not yet installed here) is still recognised even when
// VNDB's folder-name search doesn't surface it in the top results.
function findLibraryMatchByName(name) {
  const q = normTitle(name);
  if (q.length < 4) return null;
  let substr = null;
  for (const e of entries) {
    if (!(e.library || e.wishlist)) continue;
    for (const t of [e.title, e.alttitle]) {
      const nt = normTitle(t);
      if (nt.length < 4) continue;
      if (nt === q) return e; // exact normalized match wins outright
      // Substring only when the shorter side is long enough to be unambiguous.
      if (!substr && Math.min(nt.length, q.length) >= 6 && (nt.includes(q) || q.includes(nt))) {
        substr = e;
      }
    }
  }
  return substr;
}

// Reconcile a scan match against the local library: flag candidates already known,
// inject a missed library entry, and sort known matches first so the DEFAULT
// selection reconnects to existing history (and its exe path) instead of creating a
// duplicate. This makes scan order-independent of import.
function reconcileScanMatch(m) {
  let candidates = (m.candidates || []).map(c => ({ ...c, inLibrary: isKnownId(c.id) }));
  if (!candidates.some(c => c.inLibrary)) {
    const hit = findLibraryMatchByName(m.query || m.folderName);
    if (hit && !candidates.some(c => c.id === hit.id)) {
      candidates.unshift({ ...hit, image: imgUrl(hit.image), inLibrary: true });
    }
  }
  // VNDB's search ranking is fuzzy full-text relevance, not name-similarity — the
  // literal best name match can rank below an unrelated title further down the
  // list. Re-sort with: (2) already-owned AND a real name match, (1) any real name
  // match, (0) everything else — each tier keeping VNDB's original relative order.
  // Blindly promoting any inLibrary hit (old behavior) risked silently "reconnecting"
  // to a completely wrong game you happen to separately already own.
  const nameMatches = c => scanNameMatchesAny(m.query, c) || scanNameMatchesAny(m.folderName, c);
  const score = c => (c.inLibrary && nameMatches(c)) ? 2 : (nameMatches(c) ? 1 : 0);
  candidates = candidates
    .map((c, i) => ({ c, i, s: score(c) }))
    .sort((x, y) => y.s - x.s || x.i - y.i)
    .map(x => x.c);
  return candidates;
}

// Build scanState from a scan result and open the review modal. Shared by the
// manual "Scan now" button and the startup "new games found" alert.
function openScanResults(result) {
  if (!result) return;
  // Folders whose match the user explicitly left unchecked on a previous scan —
  // keep them deselected so a rescan doesn't re-suggest something already rejected.
  const dismissed = new Set(settings.dismissedScans || []);
  scanState = result.matches.map(m => {
    const candidates = reconcileScanMatch(m);
    const top = candidates[0];
    // Auto-check only confident NEW matches (or library reconnects), so the user just
    // confirms them. Weak matches stay unchecked so they opt in (avoids Steam games
    // being added as VNs), and anything previously deselected stays deselected. A
    // verified Steam title needs an EXACT name match, not just a close one — a
    // real mainstream game can have a same-named niche VN riffing on it.
    const nameOk = m.steamAppId
      ? (exactNameMatchesAny(m.query, top || {}) || exactNameMatchesAny(m.folderName, top || {}))
      : (!!top && (scanNameMatchesAny(m.query, top) || scanNameMatchesAny(m.folderName, top)));
    const confident = !!top && (top.inLibrary || nameOk);
    // "Ignored" = either explicitly unchecked/skipped on a PRIOR scan (persisted
    // via settings.dismissedScans), or a folder with no VNDB match at all (nothing
    // actionable to review) — distinct from a fresh, real new match to confirm.
    // A folder whose VNDB search itself failed (timeout/rate-limit, not "no such
    // VN") is NOT the same as a genuine no-match — burying it in Ignored would
    // make a real title silently vanish. Route it to Low confidence instead, so
    // it stays visible and the user can hit "Search" to retry.
    const rejected = (dismissed.has(m.exePath) && !(top && top.inLibrary)) || (!candidates.length && !m.searchFailed);
    return {
      folderName: m.folderName,
      exePath:    m.exePath,
      query:      m.query,
      candidates,
      selectedId: top ? top.id : '',
      include:    confident && !rejected,
      ignored:    rejected,
      searchFailed: !!m.searchFailed,
      // Stable classification for the tabs, independent of the checkbox toggle
      // state below (which the user can freely flip without moving the row
      // between tabs).
      confident:  confident && !rejected,
    };
  });
  const noExeNote = result.noExe.length ? ` ${result.noExe.length} folder(s) had no exe and were skipped.` : '';
  scanSubtitleBase = `Found ${scanState.length} game folder(s) in ${result.root}.${noExeNote}`;

  scanTab = 'new';
  document.querySelectorAll('#scan-tabs [data-scantab]').forEach(b =>
    b.classList.toggle('on', b.dataset.scantab === 'new'));
  updateScanTabCounts();

  renderScanList();
  document.getElementById('scan-overlay').classList.remove('hidden');
}

// Recomputes and repaints the scan-tab counts + subtitle notes from the current
// scanState. Called after the initial scan and again any time a row's
// ignored/confident classification changes (e.g. the "Ignore" button).
function updateScanTabCounts() {
  const reconnects = scanState.filter(isReconnectRow).length;
  const ignoredCnt = scanState.filter(r => r.ignored).length;
  const weak       = scanState.filter(r => !r.ignored && !isReconnectRow(r) && !r.confident).length;
  const newCount   = scanState.length - reconnects - ignoredCnt - weak;
  const tabAll    = document.querySelector('#scan-tabs [data-scantab="all"]');
  const tabNew    = document.querySelector('#scan-tabs [data-scantab="new"]');
  const tabWeak   = document.querySelector('#scan-tabs [data-scantab="lowconf"]');
  const tabRecon  = document.querySelector('#scan-tabs [data-scantab="reconnect"]');
  const tabIgnore = document.querySelector('#scan-tabs [data-scantab="ignored"]');
  if (tabAll)    tabAll.textContent    = `All (${scanState.length})`;
  if (tabNew)    tabNew.textContent    = `New matches (${newCount})`;
  if (tabWeak)   tabWeak.textContent   = `Low confidence (${weak})`;
  if (tabRecon)  tabRecon.textContent  = `Reconnects (${reconnects})`;
  if (tabIgnore) tabIgnore.textContent = `Ignored (${ignoredCnt})`;
  const reconNote = reconnects ? ` ${reconnects} reconnect to titles already in your library.` : '';
  const weakNote  = weak ? ` ${weak} low-confidence match(es) — check the Low confidence tab.` : '';
  const sub = document.getElementById('scan-subtitle');
  if (sub) sub.textContent = scanSubtitleBase + reconNote + weakNote;
}

// Shared guard so the automatic startup check (below) never overlaps a manual
// scan — running both at once doubles VNDB search traffic for the same folders
// right after launch, which is exactly when a burst is most likely to get 429'd.
let scanInFlight = false;

async function runScan() {
  const btn = document.getElementById('settings-scan-btn');
  if (btn) { btn.disabled = true; btn.innerHTML = `${icon('clock', 13)} Scanning…`; }
  scanInFlight = true;
  try {
    const result = await window.api.scanFolder();
    openScanResults(result);
  } catch (err) {
    alert('Scan failed: ' + err.message);
  } finally {
    scanInFlight = false;
    if (btn) { btn.disabled = false; btn.innerHTML = `${icon('scan', 13)} Scan now`; }
  }
}

// Startup check: silently scan the saved folders and, if there are NEW confident
// matches that aren't in the library and weren't previously dismissed, show a
// dismissible strip offering to review + add them. Covers newly installed Steam
// games when the Steam library is one of the scan folders.
async function checkNewGames() {
  if (scanInFlight) return; // a manual scan is already covering the same folders
  let result;
  try { result = await window.api.scanFolderSilent(); } catch { return; }
  if (!result || !result.matches || !result.matches.length) return;
  const dismissed = new Set(settings.dismissedScans || []);
  const fresh = result.matches.filter(m => {
    const top = reconcileScanMatch(m)[0];
    if (!top || isKnownId(top.id) || dismissed.has(m.exePath)) return false;
    if (m.steamAppId) return exactNameMatchesAny(m.query, top) || exactNameMatchesAny(m.folderName, top);
    return scanNameMatchesAny(m.query, top) || scanNameMatchesAny(m.folderName, top);
  });
  if (fresh.length) showNewGamesStrip(fresh.length, result);
}

function showNewGamesStrip(count, result) {
  document.getElementById('newgames-strip')?.remove();
  const strip = document.createElement('div');
  strip.id = 'newgames-strip';
  strip.className = 'newgames-strip';
  strip.innerHTML = `
    <span class="ngs-text">🎮 ${count} new game${count !== 1 ? 's' : ''} found in your folders</span>
    <div class="ngs-actions">
      <div class="btn-sm pri" id="ngs-review">Review &amp; add</div>
      <div class="btn-sm sec" id="ngs-dismiss">Dismiss</div>
    </div>`;
  (document.getElementById('app') || document.body).appendChild(strip);
  document.getElementById('ngs-review').addEventListener('click', () => {
    strip.remove();
    openScanResults(result);
  });
  document.getElementById('ngs-dismiss').addEventListener('click', () => strip.remove());
}

// A row "reconnects" if its currently-selected candidate is already in your
// library; otherwise (incl. unmatched/skip) it counts as a "new" match.
const isReconnectRow = row => !!row.candidates.find(c => c.id === row.selectedId)?.inLibrary;

function renderScanList() {
  const scanList = document.getElementById('scan-list');
  scanList.innerHTML = '';
  const visible = scanState.filter(row => {
    if (scanTab === 'all')       return true;
    if (scanTab === 'reconnect') return isReconnectRow(row);
    if (scanTab === 'ignored')   return !!row.ignored;
    if (scanTab === 'lowconf')   return !isReconnectRow(row) && !row.ignored && !row.confident;
    return !isReconnectRow(row) && !row.ignored && row.confident; // 'new'
  });
  visible.forEach(row => {
    const selected = row.candidates.find(c => c.id === row.selectedId);
    const cover    = selected ? imgUrl(selected.image, selected.id) : null;
    // These are freshly-discovered candidates being reviewed, not existing library
    // covers — blur follows the Browse setting (on by default) so 18+ titles aren't
    // shown in the clear before you've even decided whether to add them.
    // A reconnect is already-known content (something you already own/added), not
    // a new discovery — don't apply the discovery-blur treatment to it.
    const blur     = selected && !selected.inLibrary && isNsfw(selected) && settings.nsfwBlurBrowse;

    const el = document.createElement('div');
    el.className = 'scan-row' + (row.include && row.selectedId ? '' : ' skipped');
    el.innerHTML = `
      <input type="checkbox" class="scan-check" ${row.include && row.selectedId ? 'checked' : ''} />
      ${cover
        ? `<img class="scan-cover${blur ? ' nsfw-blur' : ''}" src="${escHtml(cover)}" />`
        : `<div class="scan-cover"></div>`}
      <div class="scan-info">
        <div class="scan-folder">📁 ${escHtml(row.folderName)}${selected && selected.inLibrary ? ` <span class="scan-known">↩ in your library</span>` : ''}</div>
        <select class="scan-match">
          ${row.candidates.map(c =>
            `<option value="${escHtml(c.id)}" ${c.id === row.selectedId ? 'selected' : ''}>${escHtml(displayTitle(c))}${c.rating ? ` (★${ratingStr(c.rating)})` : ''}${c.inLibrary ? ' ✓ in library' : ''}</option>`
          ).join('')}
          <option value="" ${row.selectedId === '' ? 'selected' : ''}>— skip this folder —</option>
        </select>
        <div class="scan-research">
          <input class="scan-q" placeholder="Wrong match? Search VNDB…" />
          <button class="scan-q-btn">Search</button>
          <button class="scan-ignore-btn" title="Move to Ignored">Ignore</button>
        </div>
        <div class="scan-exe">▶ ${escHtml(row.exePath)}</div>
      </div>`;

    el.querySelector('.scan-check').addEventListener('change', e => {
      row.include = e.target.checked;
      el.classList.toggle('skipped', !(row.include && row.selectedId));
      updateScanCount();
    });
    // Click a blurred cover to reveal it — you're actively reviewing this match,
    // not idly browsing, so a deliberate click is enough to see what it actually is.
    el.querySelector('.scan-cover.nsfw-blur')?.addEventListener('click', function() {
      this.classList.remove('nsfw-blur');
    });
    el.querySelector('.scan-match').addEventListener('change', e => {
      row.selectedId = e.target.value;
      row.include = row.selectedId !== '';
      renderScanList();
    });

    const qInput = el.querySelector('.scan-q');
    const runResearch = async () => {
      const q = qInput.value.trim();
      if (!q) return;
      const btn = el.querySelector('.scan-q-btn');
      btn.textContent = '…';
      try {
        // Scanner matches OWNED games (may be niche) — bypass the vote floor
        const data = await window.api.vndbSearch(q, 'rating', { minVotes: 0 });
        row.candidates = (data.results || []).map(c => ({ ...c, inLibrary: isKnownId(c.id) }));
        row.selectedId = row.candidates[0] ? row.candidates[0].id : '';
        row.include = !!row.candidates[0];
      } catch (err) { alert('Search failed: ' + err.message); }
      renderScanList();
    };
    el.querySelector('.scan-q-btn').addEventListener('click', runResearch);
    qInput.addEventListener('keydown', e => { if (e.key === 'Enter') runResearch(); });

    el.querySelector('.scan-ignore-btn').addEventListener('click', () => {
      row.ignored = true;
      row.include = false;
      updateScanTabCounts();
      renderScanList();
    });

    scanList.appendChild(el);
  });
  updateScanCount();
}

function updateScanCount() {
  const n = scanState.filter(r => r.include && r.selectedId).length;
  const scanCount = document.getElementById('scan-count');
  const scanAdd   = document.getElementById('scan-add');
  if (scanCount) scanCount.textContent = `${n} of ${scanState.length} selected`;
  if (scanAdd)   scanAdd.disabled = n === 0;
}

// ── VNDB import review modal (mirrors the folder-scan review) ───────────────────
function openVndbImport(batch, username) {
  vndbImportState = batch.map(b => {
    const alreadyHidden = !!entryById(b.meta.id)?.hidden;
    const isBlack = b.list === 'blacklist';
    // Blacklisted titles map to "hidden" — checked by default so they get hidden.
    // Titles you've already hidden in Tsundoku still appear (they're on your VNDB
    // list) but start unchecked, so a re-sync won't silently un-hide / re-pull them.
    return { ...b, alreadyHidden, isBlack, include: isBlack ? true : !alreadyHidden };
  });
  const lib   = batch.filter(b => b.list === 'library').length;
  const wish  = batch.filter(b => b.list === 'wishlist').length;
  const black = batch.filter(b => b.list === 'blacklist').length;
  const hid   = vndbImportState.filter(r => r.alreadyHidden && !r.isBlack).length;
  const parts = [`${lib} library`, `${wish} wishlist`];
  if (black) parts.push(`${black} blacklisted → hidden`);
  if (hid)   parts.push(`${hid} already-hidden (unchecked)`);
  document.getElementById('vndb-subtitle').innerHTML =
    `Found ${batch.length} title${batch.length !== 1 ? 's' : ''} for ${escHtml(username)} — ${parts.join(', ')}. Untick anything you don't want.` +
    `<span class="vndb-mini" id="vndb-all">Select all</span><span class="vndb-mini" id="vndb-none">Select none</span>`;
  document.getElementById('vndb-all').addEventListener('click', () => setAllVndb(true));
  document.getElementById('vndb-none').addEventListener('click', () => setAllVndb(false));
  renderVndbImportList();
  document.getElementById('vndb-overlay').classList.remove('hidden');
}

function setAllVndb(on) {
  vndbImportState.forEach(r => { r.include = on; });
  renderVndbImportList();
}

function renderVndbImportList() {
  const listEl = document.getElementById('vndb-import-list');
  listEl.innerHTML = '';
  vndbImportState.forEach((row, i) => {
    const cover = imgUrl(row.meta.image, row.meta.id);
    const blur  = row.meta.nsfw && settings.nsfwBlurLibrary; // match the library blur setting
    const badge = row.list === 'wishlist'  ? 'Wishlist'
                : row.list === 'blacklist' ? 'Blacklist → hidden'
                : capitalize(row.status || 'unplayed');
    const badgeCls = row.list === 'blacklist' ? 'vndb-badge vndb-badge-hidden' : 'vndb-badge';
    const dates = [
      row.started_at  ? `started ${row.started_at}`   : '',
      row.finished_at ? `finished ${row.finished_at}` : '',
    ].filter(Boolean).join('  ·  ');
    const el = document.createElement('div');
    el.className = 'scan-row' + (row.include ? '' : ' skipped');
    el.innerHTML = `
      <input type="checkbox" class="scan-check" ${row.include ? 'checked' : ''} />
      ${cover ? `<img class="scan-cover${blur ? ' nsfw-blur' : ''}" src="${escHtml(cover)}" />` : `<div class="scan-cover"></div>`}
      <div class="scan-info">
        <div class="vndb-row-name">${escHtml(displayTitle(row.meta))}</div>
        <span class="${badgeCls}">${badge}</span>${row.alreadyHidden && !row.isBlack ? ` <span class="vndb-badge vndb-badge-hidden">hidden</span>` : ''}
        ${dates ? `<div class="vndb-row-dates">${escHtml(dates)}</div>` : ''}
      </div>`;
    el.querySelector('.scan-check').addEventListener('change', e => {
      row.include = e.target.checked;
      el.classList.toggle('skipped', !row.include);
      updateVndbImportCount();
    });
    listEl.appendChild(el);
  });
  updateVndbImportCount();
}

function updateVndbImportCount() {
  const n = vndbImportState.filter(r => r.include).length;
  const countEl = document.getElementById('vndb-count');
  const addEl   = document.getElementById('vndb-add');
  if (countEl) countEl.textContent = `${n} of ${vndbImportState.length} selected`;
  if (addEl)   addEl.disabled = n === 0;
}

// ── INIT ──────────────────────────────────────────────────────────────────────
async function init() {
  measureScrollbarWidth();
  // Load settings first
  settings = await window.api.getSettings().catch(() => ({}));
  // Interface language (renderer/i18n.js) — before anything renders.
  if (window.I18N) I18N.start(settings.uiLang);

  // Theme prefs: settings.json is the durable source of truth (localStorage can
  // reset between builds). Adopt any saved values, then re-mirror to localStorage.
  if (settings.themeMode) themeMode = settings.themeMode;
  if (settings.autoLight) autoLight = settings.autoLight;
  if (settings.autoDark)  autoDark  = settings.autoDark;
  if (settings.palette)   palette   = settings.palette;
  // Legacy palette renames: yellow → banana, green/mint → clover, lav → lavender,
  // gray → stone. (Long ago 'mint' meant the yellow palette; it has since been the
  // green one, now renamed Clover. Mapping it to banana here used to run on every
  // launch and reset the green palette to Banana after each restart.)
  const savedPalette = palette;
  if (palette === 'yellow') palette = 'banana';
  else if (palette === 'green' || palette === 'mint') palette = 'clover';
  else if (palette === 'lav') palette = 'lavender';
  else if (palette === 'gray') palette = 'stone';
  // Green schemes that only ever existed in a dev build → their closest match.
  else if (['softmint', 'teal', 'sage', 'seafoam'].includes(palette)) palette = 'clover';
  // Anything else unknown would leave no palette class at all (bare default
  // colours), so fall back to the real default instead.
  if (!PALETTE_MAP[palette]) palette = 'banana';
  // Save the new name so the rename happens once, and synced devices get it too.
  if (palette !== savedPalette) window.api.writeSetting('palette', palette);
  // titleLang 'ja' used to mean romaji; 'ja' is now unused (kanji uses 'kanji').
  if (settings.titleLang === 'ja') { settings.titleLang = 'romaji'; window.api.writeSetting('titleLang', 'romaji'); }
  // Persist the Browse 18+ default (hide) once, so the filter, the Settings toggle
  // and the "Allow 18+" chip all read the same value instead of disagreeing.
  if (settings.browseNsfwFilter === undefined) { settings.browseNsfwFilter = true; window.api.writeSetting('browseNsfwFilter', true); }
  try {
    localStorage.setItem('tsund-theme-mode', themeMode);
    localStorage.setItem('tsund-auto-light', autoLight);
    localStorage.setItem('tsund-auto-dark',  autoDark);
    localStorage.setItem('tsund-palette',    palette);
  } catch {}

  applyTheme();
  applyZoom();
  applyCardSize();
  applyBrowseLayout();
  initWindowControls();

  // Auto theme: re-evaluate every minute so it flips at the scheduled times.
  setInterval(() => { if (themeMode === 'auto') applyTheme(); }, 60000);

  // Re-lock the Private wishlist once its unlock timer expires, even if the
  // user hasn't interacted with the tab since unlocking it.
  setInterval(() => {
    if (activeView === 'wishlist' && wishView === 'private' &&
        privacyUnlockedUntil && privacyUnlockedUntil !== Infinity && Date.now() >= privacyUnlockedUntil) {
      renderWishlist();
    }
  }, 15000);

  // Surface VNDB rate-limit state proactively (Browse sidebar badge) instead of
  // the user only finding out after a search/match silently fails somewhere.
  setInterval(async () => {
    const badge = document.getElementById('vndb-status-badge');
    if (!badge) return;
    const status = await window.api.vndbStatus().catch(() => null);
    badge.classList.toggle('hidden', !status || !status.throttled);
  }, 4000);

  renderWindowIcon();   // upgrade taskbar icon to the real 積 kanji (Windows)

  // Settings icon
  const settingsNav = document.getElementById('settings-nav');
  if (settingsNav) settingsNav.innerHTML = icon('settings', 17);

  // Top bar nav
  document.querySelectorAll('.tnav').forEach(el =>
    el.addEventListener('click', () => switchView(el.dataset.view)));
  document.getElementById('theme-toggle')?.addEventListener('click', toggleThemeShortcut);
  settingsNav?.addEventListener('click', () => switchView('settings'));

  // Library filters — selecting a status filter exits any active collection view.
  document.querySelectorAll('.fitem[data-filter]').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.fitem[data-filter]').forEach(f => f.classList.remove('on'));
      el.classList.add('on');
      libFilter = el.dataset.filter;
      libCollFilter = null;       // status filters and collections are exclusive views
      libSelId  = null;
      renderCollectionsSidebar(); // clear the collection highlight
      renderLibrary();
    });
  });

  // Library search
  document.getElementById('lib-search')?.addEventListener('input', e => {
    libSearch = e.target.value;
    libSelId  = null;
    renderLibrary();
  });
  // Library tag filter: type a tag + Enter to add a chip; chips AND together.
  // Resolves to a canonical VNDB tag (same path as Browse) rather than matching
  // whatever raw text was typed.
  const libTagInput = document.getElementById('lib-tag-filter');
  const addLibTag = async () => {
    const name = libTagInput.value.trim();
    if (!name) return;
    libTagInput.disabled = true;
    const tag = await window.api.vndbTagSearch(name, { nsfw: settings.browseNsfwFilter ?? true }).catch(() => ({ error: true }));
    libTagInput.disabled = false;
    libTagInput.focus();
    if (tag && tag.error) { libTagInput.value = ''; libTagInput.placeholder = `VNDB search failed (${tag.message || 'unknown error'})`; return; }
    if (!tag) { libTagInput.value = ''; libTagInput.placeholder = `No tag matching “${name}”`; return; }
    libTagInput.placeholder = 'Add a tag, press Enter…';
    if (!libTagFilters.some(t => t.id === tag.id)) {
      libTagFilters.push({ id: tag.id, name: tag.name });
      libSelId = null;
      renderLibTagChips();
      renderLibrary();
    }
    libTagInput.value = '';
  };
  libTagInput?.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); addLibTag(); }
  });
  renderLibTagChips();

  // Wishlist search
  document.getElementById('wish-search')?.addEventListener('input', e => {
    wishSearch = e.target.value;
    renderWishlist();
  });
  // Public / Private wishlist toggle
  document.querySelectorAll('#wish-view-toggle [data-wishview]').forEach(el => {
    el.addEventListener('click', () => {
      const leavingPrivate = wishView === 'private' && el.dataset.wishview !== 'private';
      wishView = el.dataset.wishview;
      if (leavingPrivate) privacyUnlockedUntil = null; // re-lock the moment you switch away
      document.querySelectorAll('#wish-view-toggle [data-wishview]').forEach(b =>
        b.classList.toggle('on', b.dataset.wishview === wishView));
      renderWishlist();
    });
  });

  // Private wishlist lock: PIN entry (or a plain click if no PIN is set)
  const tryUnlockPrivateWishlist = async (pinArg) => {
    const errEl = document.getElementById('wl-pin-error');
    const pin = pinArg !== undefined ? pinArg : getPinValue('wl-pin');
    const ok = await window.api.privacyVerifyPin(pin).catch(() => false);
    if (!ok) {
      if (errEl) errEl.textContent = 'Wrong PIN.';
      clearPinSlots('wl-pin');
      return;
    }
    if (errEl) errEl.textContent = '';
    const mins = settings.privacyUnlockMins || 0;
    privacyUnlockedUntil = mins > 0 ? Date.now() + mins * 60000 : Infinity;
    renderWishlist();
  };
  document.getElementById('wl-unlock-btn')?.addEventListener('click', () => tryUnlockPrivateWishlist());
  wirePinSlots('wl-pin', tryUnlockPrivateWishlist);
  document.getElementById('wish-lock-now')?.addEventListener('click', () => {
    privacyUnlockedUntil = null;
    renderWishlist();
  });

  // Library sort
  document.querySelectorAll('.fsort-item').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.fsort-item').forEach(s => s.classList.remove('on'));
      el.classList.add('on');
      libSort = el.dataset.libsort;
      renderLibrary();
    });
  });

  // Library grid/list view toggle
  document.querySelectorAll('#lib-view-toggle .lvt-btn').forEach(btn => {
    btn.innerHTML = icon(btn.dataset.libview, 15);
    btn.addEventListener('click', () => setLibView(btn.dataset.libview));
  });

  // VN process detected as started (auto-tracking) → reflect "now playing".
  window.api.onVNStarted(async id => {
    runningVNIds.add(id);
    await loadEntries();
  });

  // VN process stopped → reload so the just-written playtime/status shows.
  window.api.onVNStopped(async id => {
    runningVNIds.delete(id);
    await loadEntries();
  });

  // Window re-shown from tray → reload in case data changed while hidden.
  window.api.onWindowShown(() => { loadEntries(); });

  // entries.json changed on disk externally (e.g. Syncthing) → live reload.
  window.api.onEntriesChanged(() => { loadEntries(); });

  // Sync file changed (merged from another device) or we wrote to it → refresh if on screen.
  window.api.onSyncStatus((s) => {
    if (s?.ok) loadEntries();
    if (activeView === 'settings' && settingsSection === 'Sync') {
      if (s?.ok) {
        renderSettingsSection('Sync');
      } else if (s?.error) {
        const el = document.getElementById('sync-status-msg');
        if (el) el.textContent = '✕ ' + s.error;
      }
    }
  });

  // Auto-update status — register once, repaint About line if it's on screen.
  window.api.onUpdateStatus(s => { updateStatusState = s; paintUpdateStatus(); });
  window.api.getUpdateState().then(s => { updateStatusState = s; paintUpdateStatus(); }).catch(() => {});

  // Browse
  initBrowse();

  // Settings sidebar
  document.querySelectorAll('.settings-nav-item').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.settings-nav-item').forEach(s => s.classList.remove('on'));
      el.classList.add('on');
      settingsSection = el.dataset.section;
      renderSettingsSection(settingsSection);
    });
  });

  // Detail modal close + nav arrows
  document.getElementById('modal-close')?.addEventListener('click', closeModal);
  document.getElementById('modal-overlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });
  document.getElementById('modal-prev')?.addEventListener('click', () => navModal(-1));
  document.getElementById('modal-next')?.addEventListener('click', () => navModal(1));

  // Keyboard: lightbox navigation + modal dismiss + modal prev/next
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' && e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const lb = document.getElementById('img-lightbox');
    const lbOpen = lb && !lb.classList.contains('hidden');
    if (lbOpen) {
      if (e.key === 'Escape')     { closeLightbox(); e.preventDefault(); }
      if (e.key === 'ArrowLeft')  { lbNav(-1); e.preventDefault(); }
      if (e.key === 'ArrowRight') { lbNav(1); e.preventDefault(); }
    } else {
      const sessOverlay = document.getElementById('session-overlay');
      if (e.key === 'Escape' && sessOverlay && !sessOverlay.classList.contains('hidden')) {
        closeSessionModal(); e.preventDefault(); return;
      }
      const overlay = document.getElementById('modal-overlay');
      const modalOpen = overlay && !overlay.classList.contains('hidden');
      if (e.key === 'Escape' && modalOpen) { closeModal(); e.preventDefault(); }
      if (e.key === 'ArrowLeft'  && modalOpen && modalNav) { navModal(-1); e.preventDefault(); }
      if (e.key === 'ArrowRight' && modalOpen && modalNav) { navModal(1);  e.preventDefault(); }
    }
  });

  // Scan modal
  document.querySelectorAll('#scan-tabs [data-scantab]').forEach(el => {
    el.addEventListener('click', () => {
      scanTab = el.dataset.scantab;
      document.querySelectorAll('#scan-tabs [data-scantab]').forEach(b =>
        b.classList.toggle('on', b.dataset.scantab === scanTab));
      renderScanList();
    });
  });
  document.getElementById('scan-close')?.addEventListener('click', () =>
    document.getElementById('scan-overlay').classList.add('hidden'));
  document.getElementById('scan-overlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('scan-overlay'))
      document.getElementById('scan-overlay').classList.add('hidden');
  });
  document.getElementById('session-close')?.addEventListener('click', closeSessionModal);
  document.getElementById('session-overlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('session-overlay')) closeSessionModal();
  });
  document.getElementById('scan-add')?.addEventListener('click', async () => {
    const btn = document.getElementById('scan-add');
    btn.disabled = true;
    // Remember decisions: added folders are cleared from the dismissed set; folders
    // with a real match that the user left unchecked are remembered so a future rescan
    // keeps them deselected.
    const dismissed = new Set(settings.dismissedScans || []);
    for (const row of scanState) {
      if (row.include && row.selectedId) {
        const cand = row.candidates.find(c => c.id === row.selectedId);
        if (cand) await window.api.libraryAddScanned(metaOf(cand), row.exePath);
        dismissed.delete(row.exePath);
      } else if (row.selectedId === '') {
        // Only remember an EXPLICIT "— skip this folder —" choice. A weak match
        // that was simply left unchecked (its default state, so you can opt in)
        // is not a rejection — dismissing it here would make it silently vanish
        // from "New matches" on every future scan even though it's still new.
        dismissed.add(row.exePath);
      }
    }
    await setSetting('dismissedScans', [...dismissed]);
    document.getElementById('scan-overlay').classList.add('hidden');
    await loadEntries();
    switchView('library');
  });

  // VNDB import review modal
  const closeVndb = () => document.getElementById('vndb-overlay').classList.add('hidden');
  document.getElementById('vndb-close')?.addEventListener('click', closeVndb);
  document.getElementById('vndb-overlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('vndb-overlay')) closeVndb();
  });
  document.getElementById('vndb-add')?.addEventListener('click', async () => {
    const chosen = vndbImportState.filter(r => r.include);
    if (!chosen.length) return;
    const btn = document.getElementById('vndb-add');
    btn.disabled = true; btn.textContent = 'Adding…';
    const res = await window.api.libraryImportBatch(chosen).catch(e => ({ error: e.message }));
    btn.textContent = 'Add Selected to Library';
    if (res?.error) { btn.disabled = false; alert('Import failed: ' + res.error); return; }
    closeVndb();
    const ist = document.getElementById('vndb-import-status');
    if (ist) ist.textContent = `✓ Synced — ${res.added} added, ${res.updated} updated. Your playtime and install paths are unchanged.`;
    await loadEntries();
    switchView('library');
  });

  // New collection — styled popup dialog (showCollDialog is module-level)
  document.getElementById('fcoll-group')?.addEventListener('click', e => {
    if (e.target.id === 'fcoll-new' || e.target.closest('#fcoll-new')) showCollDialog();
  });

  // "Add to collection" header button → checkbox picker for the active collection
  document.getElementById('lib-addcoll')?.addEventListener('click', () => {
    if (libCollFilter) openCollectionPicker(libCollFilter);
  });

  // "Manage" header button → bulk hide / remove
  document.getElementById('lib-manage')?.addEventListener('click', openBatchManager);

  await loadEntries();
  renderCollectionsSidebar();
  updateWishBadge();
  // After a reload that asked to come back (the language switch), reopen that page.
  try {
    const ret = JSON.parse(sessionStorage.getItem('tsund-return') || 'null');
    sessionStorage.removeItem('tsund-return');
    if (ret && ret.view) {
      if (ret.section) {
        settingsSection = ret.section;
        document.querySelectorAll('.settings-nav-item').forEach(n => n.classList.toggle('on', n.dataset.section === ret.section));
      }
      switchView(ret.view);
    }
  } catch {}
  // Check for new English releases on wishlisted VNs (fire-and-forget)
  setTimeout(checkWishlistAlerts, 3000);
  setTimeout(checkNewGames, 5000); // detect newly installed games in scan folders
  backfillMeta(); // fire-and-forget background metadata enrichment
}

document.addEventListener('DOMContentLoaded', init);
