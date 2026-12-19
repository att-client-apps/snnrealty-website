/**
 * SNN Realty - lead capture web app.
 *
 * Receives every enquiry from the website (home page form and all property
 * page forms) and stores it as one row in the "Leads" sheet.
 *
 * Setup: see README.md in this folder.
 */

var SHEET_NAME = "Leads";
var NOTIFY_EMAIL = "manjunath@snnrealty.com"; // every new lead is also emailed here (clear it to turn alerts off)
var TIMEZONE = "Asia/Kolkata";

var HEADERS = [
  "Ref",
  "Received (IST)",
  "Name",
  "Phone",
  "Interest",
  "Budget",
  "Property",
  "Message",
  "Source",
  "Page",
  "Referrer",
  "UTM source",
  "UTM medium",
  "UTM campaign",
  "Device",
  "Status",
  "Notes",
];
var STATUS_OPTIONS = ["New", "Contacted", "Site visit", "Negotiation", "Closed", "Not interested"];
var COL_PHONE = HEADERS.indexOf("Phone") + 1;
var COL_STATUS = HEADERS.indexOf("Status") + 1;

/** Run once from the editor: creates the sheet, header row, formats and dropdowns. */
function setup() {
  var sheet = getSheet_();
  var header = sheet.getRange(1, 1, 1, HEADERS.length);
  header
    .setValues([HEADERS])
    .setFontWeight("bold")
    .setFontColor("#ffffff")
    .setBackground("#1a2b3c")
    .setVerticalAlignment("middle");
  sheet.setFrozenRows(1);
  sheet.getRange(2, COL_PHONE, sheet.getMaxRows() - 1, 1).setNumberFormat("@");
  sheet.getRange(2, 8, sheet.getMaxRows() - 1, 1).setWrap(true);

  var statusRange = sheet.getRange(2, COL_STATUS, sheet.getMaxRows() - 1, 1);
  statusRange.setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(STATUS_OPTIONS, true).build()
  );
  sheet.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("New")
      .setBackground("#fff3cd")
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("Closed")
      .setBackground("#d1f2dc")
      .setRanges([statusRange])
      .build(),
  ]);
  var widths = [150, 160, 150, 130, 190, 120, 260, 280, 190, 260, 200, 100, 100, 120, 80, 120, 240];
  widths.forEach(function (w, i) {
    sheet.setColumnWidth(i + 1, w);
  });
}

/** Website -> Sheet. Called with a JSON body sent as text/plain. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    var data = parse_(e);
    if (!data) return json_({ ok: false, error: "bad_request" });
    if (data.website) return json_({ ok: true }); // honeypot field filled: a bot

    var name = clean_(data.name, 80);
    var phone = String(data.phone || "").replace(/[^\d+ ]/g, "").slice(0, 20);
    if (!name || !phone) return json_({ ok: false, error: "missing_fields" });

    var ref = clean_(data.ref, 30) || makeRef_();
    var sheet = getSheet_();
    if (refExists_(sheet, ref)) return json_({ ok: true, ref: ref, duplicate: true });

    var row = [
      ref,
      Utilities.formatDate(new Date(), TIMEZONE, "dd MMM yyyy, hh:mm a"),
      name,
      phone,
      clean_(data.interest, 80),
      clean_(data.budget, 40),
      clean_(data.property, 120),
      clean_(data.message, 1000),
      clean_(data.source, 80),
      clean_(data.page, 300),
      clean_(data.referrer, 300),
      clean_(data.utm_source, 60),
      clean_(data.utm_medium, 60),
      clean_(data.utm_campaign, 80),
      clean_(data.device, 20),
      "New",
      "",
    ];
    var rowNumber = sheet.getLastRow() + 1;
    sheet.getRange(rowNumber, COL_PHONE).setNumberFormat("@");
    sheet.getRange(rowNumber, 1, 1, row.length).setValues([row]);

    notify_(row);
    return json_({ ok: true, ref: ref });
  } catch (err) {
    return json_({ ok: false, error: "server_error" });
  } finally {
    lock.releaseLock();
  }
}

/** Health check: open the /exec URL in a browser to confirm the deployment works. */
function doGet() {
  return json_({ ok: true, service: "SNN Realty leads" });
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  return sheet;
}

function parse_(e) {
  try {
    return JSON.parse(e.postData.contents);
  } catch (err) {
    return null;
  }
}

/** Trims, limits length and neutralises spreadsheet formulas ("=", "+", "-", "@"). */
function clean_(value, max) {
  var text = String(value == null ? "" : value)
    .replace(/[\u0000-\u001f]+/g, " ")
    .trim()
    .slice(0, max);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function refExists_(sheet, ref) {
  var last = sheet.getLastRow();
  if (last < 2) return false;
  return !!sheet.getRange(2, 1, last - 1, 1).createTextFinder(ref).matchEntireCell(true).findNext();
}

function makeRef_() {
  return "SNN-" + Utilities.formatDate(new Date(), TIMEZONE, "yyMMdd") + "-" + Math.floor(Math.random() * 9000 + 1000);
}

function notify_(row) {
  if (!NOTIFY_EMAIL) return;
  try {
    MailApp.sendEmail(
      NOTIFY_EMAIL,
      "New SNN Realty lead: " + row[2] + " (" + row[3] + ")",
      HEADERS.map(function (h, i) {
        return h + ": " + row[i];
      }).join("\n")
    );
  } catch (err) {
    // a mail failure must never lose the lead
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
