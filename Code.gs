// DT Studio — receive student submissions into this Google Sheet.
// Paste in Extensions > Apps Script (opened FROM the Sheet), Save, then Deploy > Manage deployments > Edit > New version.
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var cap = function (x) { x = String(x == null ? '' : x); return x.length > 45000 ? x.slice(0, 45000) + ' …[cut]' : x; };
    var head = ['Received', 'Sent (device)', 'Student code', 'Group', 'Consent', 'Pack (text)', 'CSV', 'Raw data (JSON)'];
    var row = [new Date(), d.sent || '', d.code || '', d.group || '', d.consent ? 'Yes' : 'No', cap(d.pack), cap(d.csv), cap(JSON.stringify(d.data || {}))];

    // 1) Full log: every send is kept
    var log = ss.getSheetByName('Submissions') || ss.insertSheet('Submissions');
    if (log.getLastRow() === 0) log.appendRow(head);
    log.appendRow(row);

    // 2) Latest: one row per student code, overwritten on re-send
    var lat = ss.getSheetByName('Latest') || ss.insertSheet('Latest');
    if (lat.getLastRow() === 0) lat.appendRow(head);
    var codes = lat.getLastRow() > 1 ? lat.getRange(2, 3, lat.getLastRow() - 1, 1).getValues().flat() : [];
    var i = d.code ? codes.indexOf(d.code) : -1;
    if (i >= 0) lat.getRange(i + 2, 1, 1, head.length).setValues([row]); else lat.appendRow(row);

    return ContentService.createTextOutput('OK');
  } catch (err) {
    return ContentService.createTextOutput('ERR ' + err);
  } finally {
    lock.releaseLock();
  }
}
function doGet() { return ContentService.createTextOutput('DT Studio endpoint is live'); }
