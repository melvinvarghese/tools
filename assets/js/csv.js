export function parseCsv(text, d, { strict = false } = {}) {
  const rows = [];
  let row = [], field = '', q = false, closed = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') { q = false; closed = true; }
      else field += c;
    } else if (strict && closed && c !== d && c !== '\n' && c !== '\r') {
      throw Error('A closing quote must be followed by a delimiter or a line break.');
    } else if (c === '"') {
      if (strict && field) throw Error('Quote the entire field when it contains a double quote.');
      q = true;
    }
    else if (c === d) { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
    if (!q && (c === d || c === '\n' || c === '\r')) closed = false;
  }
  if (strict && q) throw Error('Close the quoted field before exporting.');
  if (field || row.length || (strict && closed)) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.length > 1 || r[0] !== '');
}
