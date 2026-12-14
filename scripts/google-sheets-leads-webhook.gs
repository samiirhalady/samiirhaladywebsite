/**
 * Google Apps Script Web App for Samiir Halady Website Leads
 * Paste this inside your existing Solopreneurs Google Sheet:
 * Extensions -> Apps Script -> paste -> Deploy -> New deployment -> Web app (Who has access: Anyone).
 * Routes each inquiry type automatically into its own dedicated sub-sheet tab.
 */

var TAB_BY_FORM_TYPE = {
  solopreneur_24x7_offer: "Solopreneur Offer",
  iconic_wheel_10_spoke_diagnostic: "10-Spoke Wheel",
  async_2min_review: "2-Min Voice Review",
  contact_page: "Contact Inquiries",
  paid_consulting_intent: "Paid Consulting",
  whatsapp_smart_gate: "WhatsApp Smart Gate",
};

var HEADERS = [
  "Timestamp (IST)",
  "Lead ID",
  "Name",
  "Email",
  "WhatsApp",
  "Business / Website",
  "Source Page",
  "Message / Notes",
  "UTM Campaign",
  "Extra Details",
];

function formatKeyValueMap(obj) {
  if (!obj || typeof obj !== "object") return "";
  var parts = [];
  for (var key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
    var val = obj[key];
    if (val === null || val === undefined || val === "") continue;
    if (Array.isArray(val)) {
      parts.push(key + ": " + val.join(", "));
    } else if (typeof val === "object") {
      parts.push(key + ": " + JSON.stringify(val));
    } else {
      parts.push(key + ": " + String(val));
    }
  }
  return parts.join(" | ");
}

function getOrCreateTab(ss, tabName) {
  var sheet = ss.getSheetByName(tabName);
  if (!sheet) {
    sheet = ss.insertSheet(tabName);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#2B6495");
    headerRange.setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var data = JSON.parse(raw);

    var formType = data.formType || "other";
    var tabName = TAB_BY_FORM_TYPE[formType] || "Other Leads";
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = getOrCreateTab(ss, tabName);

    var now = data.receivedAt ? new Date(data.receivedAt) : new Date();
    var istTime = Utilities.formatDate(now, "Asia/Kolkata", "dd-MMM-yyyy hh:mm a");

    sheet.appendRow([
      istTime,
      data.leadId || "",
      data.name || "",
      data.email || "",
      data.whatsapp || "",
      data.website || "",
      data.sourcePath || "",
      data.message || "",
      formatKeyValueMap(data.utm),
      formatKeyValueMap(data.metadata),
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, tab: tabName })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, status: "Samiir Halady multi-tab lead webhook active" })
  ).setMimeType(ContentService.MimeType.JSON);
}
