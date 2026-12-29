// Reads what was typed into the latitude and longitude boxes. Takes a decimal point or comma,
// an optional N/S/E/W, or a "lat, lng" pair pasted into the first box.
(function (root) {
  const ONE = /^([+-]?\d+(?:[.,]\d+)?)\s*°?\s*([NSEW])?$/i;
  const clean = (t) => t.replace(/−/g, '-').trim();

  function one(text, hemispheres) {
    const m = clean(text).match(ONE);
    if (!m) return NaN;
    const n = parseFloat(m[1].replace(',', '.')), h = (m[2] || '').toUpperCase();
    if (!h) return n;
    if (!hemispheres.includes(h)) return NaN;
    return h === 'S' || h === 'W' ? -Math.abs(n) : Math.abs(n);
  }

  // A lone comma between digits with no spaces, as in "51,5", is a decimal and not a pair.
  function pair(text) {
    const t = clean(text);
    let bits = t.split(/\s*;\s*|,\s+/);
    if (bits.length !== 2 && t.includes('.')) bits = t.split(/\s*,\s*/);
    if (bits.length !== 2) {
      const m = t.match(/^([+-]?\d+(?:[.,]\d+)?\s*°?\s*[NS]?)\s+([+-]?\d+(?:[.,]\d+)?\s*°?\s*[EW]?)$/i);
      bits = m ? [m[1], m[2]] : [];
    }
    return bits.length === 2 ? bits : null;
  }

  function read(latText, lngText) {
    const both = pair(latText);
    const lat = one(both ? both[0] : latText, 'NS');
    const lng = one(both ? both[1] : lngText, 'EW');
    return Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : null;
  }

  const api = { read };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Coords = api;
})(typeof window !== 'undefined' ? window : globalThis);
