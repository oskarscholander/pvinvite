// Klistra in detta i ett Google-kalkylark: Tillägg → Apps Script.
// Byt ADMIN_PASSWORD nedan, spara, och välj Distribuera → Ny distribution → Webbapp
// (Kör som: Jag, Vem har åtkomst: Alla). Kopiera webbappens URL till ENDPOINT i index.html och svar.html.

const ADMIN_PASSWORD = 'BYT-MIG';
const HEAD = ['Tid', 'Namn', 'Kommer', 'Antal', 'Specialkost', 'Hälsning'];

function sheet_() {
  const s = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (s.getLastRow() === 0) s.appendRow(HEAD);
  return s;
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
// Hindra att text tolkas som formler i arket.
function safe_(v, max) {
  const t = String(v == null ? '' : v).trim().slice(0, max);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function doPost(e) {
  try {
    const b = JSON.parse(e.postData.contents || '{}');
    const kommer = b.kommer === true;
    const namn = safe_(b.namn, 200);
    if (!namn) return json_({ error: 'Namn saknas.' });
    const antal = kommer ? Math.min(20, Math.max(1, parseInt(b.antal, 10) || 1)) : 0;
    const lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      sheet_().appendRow([new Date(), namn, kommer ? 'Ja' : 'Nej', antal, kommer ? safe_(b.kost, 300) : '', safe_(b.halsning, 1000)]);
    } finally { lock.releaseLock(); }
    return json_({ ok: true });
  } catch (err) {
    return json_({ error: 'Kunde inte spara svaret.' });
  }
}

function doGet(e) {
  if ((e.parameter.pw || '') !== ADMIN_PASSWORD) return json_({ error: 'Fel lösenord.' });
  const rows = sheet_().getDataRange().getValues().slice(1);
  const strip = v => String(v).replace(/^'/, '');
  const svar = rows.filter(r => r[1]).map(r => ({
    tid: new Date(r[0]).toISOString(),
    namn: strip(r[1]),
    kommer: r[2] === 'Ja',
    antal: Number(r[3]) || 0,
    kost: strip(r[4]),
    halsning: strip(r[5])
  }));
  return json_({ svar });
}
