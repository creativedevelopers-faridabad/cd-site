/**
 * Creative Developers — Enquiry form receiver
 * Paste this into the Apps Script editor of a Google Sheet (see README.md).
 * It appends every form submission as a new row, creating the header
 * row automatically the first time it runs.
 */

const SHEET_NAME = "Enquiries";
const COLUMNS = [
  "Submitted At",
  "Name",
  "Email",
  "Contact",
  "College Name",
  "Course",
  "Semester",
  "Training Type",
  "Designation", "Department", "Students", "Dates", "Mode", "Message",
];

function doPost(e) {
  try {
    const sheet = getOrCreateSheet_();
    const data = JSON.parse(e.postData.contents);

    const row = COLUMNS.map((col) => data[col] || "");
    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0 || sheet.getLastColumn() < COLUMNS.length) {
    sheet.getRange(1, 1, 1, COLUMNS.length).setValues([COLUMNS]);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold");
  }
  return sheet;
}
