/**
 * Quakes Coaches Hub – private data server (Google Apps Script).
 *
 * Serves the hub page from GitHub with the sheet data filled in on Google's
 * side, so the sheets no longer need to be "Published to the web".
 * Deploy as a Web app: Execute as = Me (an EAA account),
 * Who has access = Anyone within Elkhorn Athletic Association.
 * Hub code changes pushed to GitHub show up automatically (within ~5 min).
 */
const CONTENT_ID = '1nnlJAUnq8otGTH7Q3XfyW2dmhnqWeO-wIAWOdqPanaA'; // Quakes Coaches Hub Content
const DRILLS_ID  = '1yJP-yW5cS_z7UJ1kAjHgl7zR3s3vOxzDu8wa7wHN7xs'; // Drills (responses)
const PLANS_ID   = '1qb9V5IHDH3kidQSFXQSAk-2bl99P2ahOoaZKIpi_PE4'; // Practice Plans (responses)
const HUB_HTML   = 'https://raw.githubusercontent.com/bskramer79/quakes-coaches-hub/main/index.html';
const HUB_BASE   = 'https://bskramer79.github.io/quakes-coaches-hub/';

function toCsv_(sheet) {
  return sheet.getDataRange().getDisplayValues().map(function (row) {
    return row.map(function (c) {
      return /[",\n\r]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c;
    }).join(',');
  }).join('\n');
}

function doGet() {
  const html = UrlFetchApp.fetch(HUB_HTML).getContentText();
  const content = {};
  SpreadsheetApp.openById(CONTENT_ID).getSheets().forEach(function (s) {
    content[String(s.getSheetId())] = toCsv_(s);
  });
  const data = {
    content: content,
    drills: toCsv_(SpreadsheetApp.openById(DRILLS_ID).getSheets()[0]),
    plans: toCsv_(SpreadsheetApp.openById(PLANS_ID).getSheets()[0])
  };
  const inject = '<base href="' + HUB_BASE + '">' +
    '<script>window.HUB_DATA=' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>';
  return HtmlService.createHtmlOutput(html.replace('<head>', '<head>' + inject))
    .setTitle('Nebraska Quakes | Coaches Hub')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
