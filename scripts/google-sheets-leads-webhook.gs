/**
 * Google Apps Script Web App for Samiir Halady Website Leads
 * Paste this inside your new Website Leads Google Sheet:
 * Extensions -> Apps Script -> paste -> Deploy -> New deployment -> Web app (Who has access: Anyone).
 * Creates each inquiry sub-sheet automatically with dedicated clean columns.
 */

var TAB_BY_FORM_TYPE = {
  solopreneur_24x7_offer: "Solopreneur Offer",
  solopreneur_wheel_spin_update: "Solopreneur Offer",
  iconic_wheel_10_spoke_diagnostic: "10-Spoke Wheel",
  async_2min_review: "2-Min Voice Review",
  contact_page: "Contact Inquiries",
  paid_consulting_intent: "Paid Consulting",
  whatsapp_smart_gate: "WhatsApp Smart Gate",
  masterclass_prompt_builder: "Masterclass Prompts",
};

var SOLOPRENEUR_HEADERS = [
  "Timestamp (IST)",
  "Lead ID",
  "Name",
  "Email",
  "WhatsApp",
  "Profession",
  "Recommended Package",
  "Base Price (INR)",
  "Discount Won (%)",
  "Final Price (INR)",
  "Current Assets",
  "Primary Goals",
  "Launch Timeline",
  "Networking Group",
  "UTM Campaign",
];

var WHEEL_HEADERS = [
  "Timestamp (IST)",
  "Lead ID",
  "Name",
  "Email",
  "WhatsApp",
  "Business / Website",
  "Wheel Balance (/100)",
  "Wheel Status",
  "AI Readiness (/100)",
  "Central Theme",
  "Business Profile",
  "All 10 Spoke Ratings",
  "UTM Campaign",
];

var STANDARD_HEADERS = [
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

function getHeadersForTab(tabName) {
  if (tabName === "Solopreneur Offer") return SOLOPRENEUR_HEADERS;
  if (tabName === "10-Spoke Wheel") return WHEEL_HEADERS;
  return STANDARD_HEADERS;
}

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

function formatList(val) {
  if (Array.isArray(val)) return val.join(", ");
  return val ? String(val) : "";
}

function getOrCreateTab(ss, tabName) {
  var headers = getHeadersForTab(tabName);
  var sheet = ss.getSheetByName(tabName);
  if (!sheet) {
    sheet = ss.insertSheet(tabName);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#2B6495");
    headerRange.setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function handleSolopreneurSpinUpdate(sheet, data, istTime) {
  var meta = data.metadata || {};
  var parentLeadId = meta.parentLeadId ? String(meta.parentLeadId).trim() : "";
  var email = data.email ? String(data.email).trim().toLowerCase() : "";
  var discountLabel =
    meta.discountPercent !== undefined && meta.discountPercent !== ""
      ? String(meta.discountPercent) + "%"
      : "";
  var finalPrice =
    meta.finalPriceInr !== undefined && meta.finalPriceInr !== ""
      ? meta.finalPriceInr
      : "";

  var lastRow = sheet.getLastRow();
  var targetRow = -1;

  if (lastRow > 1) {
    var values = sheet.getRange(2, 1, lastRow - 1, 5).getValues();
    if (parentLeadId) {
      for (var i = values.length - 1; i >= 0; i--) {
        if (String(values[i][1]).trim() === parentLeadId) {
          targetRow = i + 2;
          break;
        }
      }
    }
    if (targetRow === -1 && email) {
      for (var j = values.length - 1; j >= 0; j--) {
        if (String(values[j][3]).trim().toLowerCase() === email) {
          targetRow = j + 2;
          break;
        }
      }
    }
  }

  if (targetRow !== -1) {
    sheet.getRange(targetRow, 9).setValue(discountLabel);
    sheet.getRange(targetRow, 10).setValue(finalPrice);
    return;
  }

  sheet.appendRow([
    istTime,
    parentLeadId || data.leadId || "",
    data.name || "",
    data.email || "",
    data.whatsapp || "",
    meta.professionLabel || meta.professionKey || "",
    meta.packageName || "",
    meta.basePriceInr || "",
    discountLabel,
    finalPrice,
    formatList(meta.assets),
    formatList(meta.goals),
    meta.timeline || "",
    meta.network || "",
    formatKeyValueMap(data.utm),
  ]);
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
    var meta = data.metadata || {};

    if (formType === "solopreneur_wheel_spin_update") {
      handleSolopreneurSpinUpdate(sheet, data, istTime);
    } else if (formType === "solopreneur_24x7_offer") {
      sheet.appendRow([
        istTime,
        data.leadId || "",
        data.name || "",
        data.email || "",
        data.whatsapp || "",
        meta.professionLabel || meta.professionKey || "",
        meta.packageName || "",
        meta.basePriceInr || "",
        "Pending Spin",
        meta.basePriceInr || "",
        formatList(meta.assets),
        formatList(meta.goals),
        meta.timeline || "",
        meta.network || "",
        formatKeyValueMap(data.utm),
      ]);
    } else if (formType === "iconic_wheel_10_spoke_diagnostic") {
      var profileSummary = [
        meta.businessModel || "",
        meta.growthStage || "",
        meta.primaryGoal || "",
      ]
        .filter(Boolean)
        .join(" | ");
      sheet.appendRow([
        istTime,
        data.leadId || "",
        data.name || "",
        data.email || "",
        data.whatsapp || "",
        data.website || "",
        meta.overallScore !== undefined ? meta.overallScore : "",
        meta.wheelStatus || "",
        meta.aiReadinessScore !== undefined ? meta.aiReadinessScore : "",
        meta.themeClarity || "",
        profileSummary,
        formatKeyValueMap(meta.ratings),
        formatKeyValueMap(data.utm),
      ]);
    } else {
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
        formatKeyValueMap(meta),
      ]);
    }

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
    JSON.stringify({
      ok: true,
      status: "Samiir Halady multi-tab lead webhook active",
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
