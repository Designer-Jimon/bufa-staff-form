function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getActiveSheet() || ss.getSheetByName('Sheet1');

  const data = e.parameter;
  sheet.appendRow([
    new Date(),
    data.staffName,
    data.staffPhone,
    data.staffAddress,
    data.kinName,
    data.kinPhone,
    data.kinAddress
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'success' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return HtmlService.createHtmlOutput('Service is running.');
}
