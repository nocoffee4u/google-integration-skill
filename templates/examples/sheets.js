import { google } from 'googleapis';
import { authorize } from '../auth.js';

/**
 * List spreadsheets (first 10)
 */
async function listSpreadsheets(auth) {
  const drive = google.drive({ version: 'v3', auth });

  try {
    const res = await drive.files.list({
      q: "mimeType='application/vnd.google-apps.spreadsheet'",
      pageSize: 10,
      fields: 'files(id, name, createdTime, modifiedTime)',
      orderBy: 'modifiedTime desc',
    });

    const files = res.data.files || [];

    if (files.length === 0) {
      console.log('No spreadsheets found.');
      return;
    }

    console.log(`\nFound ${files.length} spreadsheets:\n`);

    files.forEach((file) => {
      console.log(`Name: ${file.name}`);
      console.log(`ID: ${file.id}`);
      console.log(`Modified: ${file.modifiedTime}`);
      console.log('---');
    });
  } catch (error) {
    console.error('Error listing spreadsheets:', error.message);
  }
}

/**
 * Read data from a spreadsheet
 */
async function readSheet(auth, spreadsheetId, range = 'Sheet1!A1:Z100') {
  const sheets = google.sheets({ version: 'v4', auth });

  try {
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range,
    });

    const rows = res.data.values || [];

    if (rows.length === 0) {
      console.log('No data found in the specified range.');
      return [];
    }

    console.log(`\nData from ${range}:\n`);
    rows.forEach((row, index) => {
      console.log(`Row ${index + 1}:`, row.join(', '));
    });

    return rows;
  } catch (error) {
    console.error('Error reading spreadsheet:', error.message);
    throw error;
  }
}

/**
 * Write data to a spreadsheet
 */
async function writeSheet(auth, spreadsheetId, range, values) {
  const sheets = google.sheets({ version: 'v4', auth });

  try {
    const res = await sheets.spreadsheets.values.update({
      spreadsheetId,
      range,
      valueInputOption: 'USER_ENTERED',
      resource: {
        values,
      },
    });

    console.log('Data written successfully!');
    console.log(`Updated ${res.data.updatedCells} cells`);
    return res.data;
  } catch (error) {
    console.error('Error writing to spreadsheet:', error.message);
    throw error;
  }
}

/**
 * Create a new spreadsheet
 */
async function createSpreadsheet(auth, title) {
  const sheets = google.sheets({ version: 'v4', auth });

  try {
    const res = await sheets.spreadsheets.create({
      resource: {
        properties: {
          title,
        },
      },
    });

    console.log('Spreadsheet created successfully!');
    console.log('Spreadsheet ID:', res.data.spreadsheetId);
    console.log('URL:', res.data.spreadsheetUrl);
    return res.data;
  } catch (error) {
    console.error('Error creating spreadsheet:', error.message);
    throw error;
  }
}

// Run the example
authorize()
  .then(listSpreadsheets)
  .catch(console.error);

export { listSpreadsheets, readSheet, writeSheet, createSpreadsheet };
