/**
 * Kollam 2027 – registration collector
 * Paste this into Extensions → Apps Script of a Google Sheet, then Deploy → New deployment → Web app
 * (Execute as: Me, Who has access: Anyone). Copy the web-app URL into FORM_ENDPOINT in index.html.
 * Each person becomes one row; people in the same group share a Group ID.
 */
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Submitted', 'Group ID', 'Group size', 'Person #', 'Name', 'Email', 'Phone', 'Notes', 'Paid?']);
  }
  const d = JSON.parse(e.postData.contents);
  const group = Utilities.getUuid().slice(0, 8);
  const people = (d.people || []).slice(0, 10);
  people.forEach(function (p, i) {
    sheet.appendRow([new Date(), group, d.groupSize, i + 1,
      clean(p.name), clean(p.email), clean(p.phone), i === 0 ? clean(d.notes) : '']);
  });
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Stop spreadsheet formula injection (values starting with = + - @)
function clean(v) {
  v = String(v || '').slice(0, 500);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
