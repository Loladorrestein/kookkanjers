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

// 1. Slaat het gemaakte recept op met naam en datum
function slaReceptOp(id, titel, gebruiker) {
  if (!gebruiker) return;
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
  const bestaandeIds = haalGemaakteReceptenOp(gebruiker);
  
  if (!bestaandeIds.includes(Number(id))) {
    const datum = Utilities.formatDate(new Date(), "Europe/Amsterdam", "dd-MM-yyyy HH:mm");
    sheet.appendRow([id, titel, gebruiker.trim(), datum]);
  }
}

// 2. Haalt alleen de Recept-ID's op die bij déze gebruiker horen
function haalGemaakteReceptenOp(gebruiker) {
  if (!gebruiker) return [];
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
  const data = sheet.getDataRange().getValues();
  const ids = [];
  
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][2]).trim().toLowerCase() === String(gebruiker).trim().toLowerCase()) {
      ids.push(Number(data[i][0]));
    }
  }
  return ids;
}

// 3. Verwijdert bij een Reset alleen de rijen van déze gebruiker
function resetSpreadsheet(gebruiker) {
  if (!gebruiker) return;
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
  const data = sheet.getDataRange().getValues();
  
  for (let i = data.length - 1; i >= 1; i--) {
    if (String(data[i][2]).trim().toLowerCase() === String(gebruiker).trim().toLowerCase()) {
      sheet.deleteRow(i + 1);
    }
  }
}
// 3. Verwijdert bij een Reset alleen de rijen van déze gebruiker
function resetSpreadsheet(gebruiker) {
  if (!gebruiker) return;
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
  const data = sheet.getDataRange().getValues();
  
  for (let i = data.length - 1; i >= 1; i--) {
    if (String(data[i][2]).trim().toLowerCase() === String(gebruiker).trim().toLowerCase()) {
      sheet.deleteRow(i + 1);
    }
  }
}

// 4. Controleert of een gebruikersnaam al in de spreadsheet staat
function bestaatGebruikerAl(gebruiker) {
  if (!gebruiker) return false;
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
  const data = sheet.getDataRange().getValues();
  const gezochteNaam = String(gebruiker).trim().toLowerCase();

  for (let i = 1; i < data.length; i++) {
    if (String(data[i][2]).trim().toLowerCase() === gezochteNaam) {
      return true;
    }
  }
  return false;
}
