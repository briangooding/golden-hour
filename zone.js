// Calendar days and clock times in the time zone of the place being shown.
// A "day" here is a Date at the phone's noon that only carries a year, month and date.
// `tz` is an IANA name; undefined means the phone's own zone.
(function (root) {
  const formats = {};
  function parts(t, tz) {
    const f = formats[tz || ''] || (formats[tz || ''] = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    }));
    const p = {};
    for (const x of f.formatToParts(t)) p[x.type] = Number(x.value);
    return p;
  }
  // Offset of `tz` from UTC at instant `t`, in milliseconds.
  function offset(t, tz) {
    const p = parts(t, tz);
    return Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second) - Math.floor(t / 1000) * 1000;
  }
  const dayOf = (t, tz) => { const p = parts(t, tz); return new Date(p.year, p.month - 1, p.day, 12); };
  // The instant when the clock in `tz` reads h:m on that day.
  function instant(day, h, m, tz) {
    const wall = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), h, m);
    const guess = wall - offset(wall, tz);
    return new Date(wall - offset(guess, tz));
  }
  const addDays = (day, n) => new Date(day.getFullYear(), day.getMonth(), day.getDate() + n, 12);

  const api = { parts, offset, dayOf, instant, addDays };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Zone = api;
})(typeof window !== 'undefined' ? window : globalThis);
