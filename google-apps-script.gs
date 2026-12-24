/**
 * Creative Developers — Enquiry form receiver (all forms, one sheet)
 * Matches each submitted field to the sheet's header row by name.
 * Any field that has no column yet is added as a new column at the end,
 * so existing columns and rows are never moved or overwritten.
 */
const SHEET_NAME = "Enquiries";
const BASE_COLUMNS = ["Submitted At", "Name", "Email", "Contact", "College Name", "Semester", "Course", "Training Type", "Source Page", "Programme", "Designation", "Department", "Students", "Dates", "Mode", "Message"];

function doPost(e) {
  try {
    const sheet = getOrCreateSheet_();
    const data = JSON.parse(e.postData.contents);
    delete data.website; // spam trap field

    let headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
    Object.keys(data).forEach((key) => {
      if (key && headers.indexOf(key) === -1) {
        sheet.getRange(1, headers.length + 1).setValue(key).setFontWeight("bold");
        headers.push(key);
      }
    });

    sheet.appendRow(headers.map((h) => data[h] || ""));
    return ContentService.createTextOutput(JSON.stringify({ result: "success" })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ result: "error", message: err.message })).setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, BASE_COLUMNS.length).setValues([BASE_COLUMNS]).setFontWeight("bold");
  }
  return sheet;
}