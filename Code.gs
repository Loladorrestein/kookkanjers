const SPREADSHEET_ID = '1VIiXUEMpzM-Q2qPock6QW-Z35-lqJFCmSeOrbyN7QEE';

function doGet(e) {
  var page = (e && e.parameter && e.parameter.page) ? e.parameter.page : 'index';
  return HtmlService.createTemplateFromFile(page)
    .evaluate()
    .setTitle('Kookkanjers - Samen makkelijk & veilig koken')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getScriptUrl() {
  return ScriptApp.getService().getUrl();
}

// 1. Slaat het gemaakte recept op in de spreadsheet
function slaReceptOp(receptId, receptTitel) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheets()[0];
  sheet.appendRow([receptId, receptTitel, new Date()]);
}

// 2. Haalt alle gemaakte Recept-ID's op uit de spreadsheet
function haalGemaakteReceptenOp() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheets()[0];
  const data = sheet.getDataRange().getValues();
  const ids = [];
  // Sla rij 1 (de koppen) over en verzamel alle ID's uit kolom A
  for (let i = 1; i < data.length; i++) {
    if (data[i][0]) {
      ids.push(Number(data[i][0]));
    }
  }
  return ids;
}

// 3. Maakt de spreadsheet weer leeg bij een Reset
function resetSpreadsheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheets()[0];
  if (sheet.getLastRow() > 1) {
    sheet.deleteRows(2, sheet.getLastRow() - 1);
  }
}
