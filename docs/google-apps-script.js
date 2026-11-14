// Paste into script.google.com bound to your Google Sheet, then Deploy > Web app (Anyone). Put the URL in VITE_SHEETS_URL.
// One tab per lead "type" is created automatically (career-assessment, booking, contact, ...).
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(data.type) || ss.insertSheet(data.type);
  var keys = Object.keys(data);
  if (sheet.getLastRow() === 0) sheet.appendRow(keys);
  var header = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  keys.forEach(function (k) { if (header.indexOf(k) === -1) { sheet.getRange(1, header.length + 1).setValue(k); header.push(k); } });
  sheet.appendRow(header.map(function (h) { var v = data[h]; return typeof v === 'object' ? JSON.stringify(v) : (v === undefined ? '' : v); }));
  return ContentService.createTextOutput('ok');
}
