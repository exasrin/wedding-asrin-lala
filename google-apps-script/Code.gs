// Google Apps Script untuk menerima dan menyimpan data RSVP
// Deploy sebagai Web App dengan akses "Anyone"

// Nama sheet di Google Sheets
const SHEET_NAME = 'RSVP';

// Handler untuk GET request (ambil data ucapan)
function doGet(e) {
  try {
    const sheet = getOrCreateSheet();
    const data = sheet.getDataRange().getValues();

    // Skip header row
    const wishes = data.slice(1).map(row => ({
      timestamp: row[0],
      name: row[1],
      attendance: row[2],
      guestCount: row[3],
      message: row[4],
      phone: row[5]
    })).reverse(); // Newest first

    return ContentService
      .createTextOutput(JSON.stringify({ wishes: wishes }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handler untuk POST request (simpan data RSVP)
function doPost(e) {
  try {
    const sheet = getOrCreateSheet();
    const data = JSON.parse(e.postData.contents);

    // Tambah row baru
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name,
      data.attendance,
      data.guestCount || 1,
      data.message,
      data.phone || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Helper function untuk create atau get sheet
function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  // Jika sheet belum ada, create dan tambah header
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'Timestamp',
      'Nama',
      'Kehadiran',
      'Jumlah Tamu',
      'Ucapan',
      'WhatsApp'
    ]);

    // Format header
    const headerRange = sheet.getRange(1, 1, 1, 6);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#382014');
    headerRange.setFontColor('#f2f1eb');

    // Set column widths
    sheet.setColumnWidth(1, 180); // Timestamp
    sheet.setColumnWidth(2, 200); // Nama
    sheet.setColumnWidth(3, 120); // Kehadiran
    sheet.setColumnWidth(4, 100); // Jumlah
    sheet.setColumnWidth(5, 400); // Ucapan
    sheet.setColumnWidth(6, 150); // WhatsApp
  }

  return sheet;
}
