// Sunrise/sunset for the Auto theme. The location is approximated by the main city
// of the device's time zone (sun-zones.js), so it works offline, needs no location
// permission, and follows the device when its time zone changes.
(function () {
  const RAD = Math.PI / 180, MIN = 60000, DAY = 86400000;
  let table = null;

  function place() {
    if (!table) {
      table = {};
      for (const row of (window.SUN_ZONES || '').trim().split('\n')) {
        const [zone, lat, lon] = row.split(' ');
        table[zone] = { lat: +lat, lon: +lon };
      }
    }
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const p = table[zone];
    return p ? { ...p, zone, city: zone.split('/').pop().replace(/_/g, ' ') } : null;
  }

  // NOAA solar position: declination (rad) and equation of time (minutes).
  function solar(ms) {
    const T = (ms / DAY + 2440587.5 - 2451545) / 36525;
    const L = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360 * RAD;
    const M = (357.52911 + T * (35999.05029 - 0.0001537 * T)) * RAD;
    const e = 0.016708634 - T * 0.000042037;
    const C = (1.914602 - T * 0.004817) * Math.sin(M) + 0.019993 * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
    const om = (125.04 - 1934.136 * T) * RAD;
    const lam = L + (C - 0.00569 - 0.00478 * Math.sin(om)) * RAD;
    const eps = (23.439291 - 0.0130042 * T + 0.00256 * Math.cos(om)) * RAD;
    const y = Math.tan(eps / 2) ** 2;
    const eot = 4 / RAD * (y * Math.sin(2 * L) - 2 * e * Math.sin(M) + 4 * e * y * Math.sin(M) * Math.cos(2 * L)
      - 0.5 * y * y * Math.sin(4 * L) - 1.25 * e * e * Math.sin(2 * M));
    return { decl: Math.asin(Math.sin(eps) * Math.sin(lam)), eot };
  }

  // Sun times for the local calendar day containing `date`.
  // → { rise, set } as ms timestamps, { polar: 'day'|'night' } when the sun doesn't
  //   cross the horizon, or null when the time zone has no known place.
  function times(date) {
    const p = place();
    if (!p) return null;
    const localNoon = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12).getTime();
    let noon = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 12) - p.lon * 4 * MIN;
    noon += Math.round((localNoon - noon) / DAY) * DAY; // zones across the date line
    const solve = dir => {
      let t = noon;
      for (let i = 0; i < 4; i++) {
        const { decl, eot } = solar(t);
        const c = (Math.cos(90.833 * RAD) - Math.sin(p.lat * RAD) * Math.sin(decl)) / (Math.cos(p.lat * RAD) * Math.cos(decl));
        if (c > 1) return 'night';
        if (c < -1) return 'day';
        t = noon - eot * MIN + dir * Math.acos(c) / RAD * 4 * MIN;
      }
      return t;
    };
    const rise = solve(-1), set = solve(1);
    const polar = [rise, set].find(v => typeof v === 'string');
    return polar ? { polar, city: p.city } : { rise, set, city: p.city };
  }

  // Is the sun up, and when does that next change (null if not within a few days)?
  function state(now) {
    const t = times(now);
    if (!t) return null;
    const ms = now.getTime(), changes = [];
    for (let i = -1; i <= 2; i++) {
      const d = times(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, 12));
      if (!d.polar) changes.push([d.rise, true], [d.set, false]);
    }
    changes.sort((a, b) => a[0] - b[0]);
    const next = changes.find(c => c[0] > ms);
    return { up: t.polar ? t.polar === 'day' : next ? !next[1] : false, next: next ? next[0] : null };
  }

  window.Sun = { times, state };
})();
