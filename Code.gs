function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const data = sheet.getDataRange().getValues();
  const wishes = data.map(row => row[0]).filter(item => item !== "");
  return ContentService.createTextOutput(JSON.stringify(wishes))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const payload = JSON.parse(e.postData.contents);

  if (payload.action === "add" && payload.wish) {
    sheet.appendRow([payload.wish, new Date()]);
  } else if (payload.action === "delete" && typeof payload.index === "number") {
    sheet.deleteRow(payload.index + 1);
  }

  return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}
