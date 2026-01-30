import fs from 'fs/promises';
import { authenticate } from '@google-cloud/local-auth';
import { google } from 'googleapis';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Scopes for all Google services we want to access
const SCOPES = [
  'https://www.googleapis.com/auth/gmail.readonly',
  'https://www.googleapis.com/auth/gmail.send',
  'https://www.googleapis.com/auth/gmail.modify',
  'https://www.googleapis.com/auth/calendar',
  'https://www.googleapis.com/auth/calendar.events',
  'https://www.googleapis.com/auth/presentations',
  'https://www.googleapis.com/auth/presentations.readonly',
  'https://www.googleapis.com/auth/spreadsheets',
  'https://www.googleapis.com/auth/spreadsheets.readonly',
  'https://www.googleapis.com/auth/documents',
  'https://www.googleapis.com/auth/documents.readonly',
  'https://www.googleapis.com/auth/drive.readonly',
];

const TOKEN_PATH = path.join(__dirname, 'token.json');
const CREDENTIALS_PATH = path.join(__dirname, 'credentials.json');

/**
 * Load saved credentials if they exist
 */
async function loadSavedCredentialsIfExist() {
  try {
    const content = await fs.readFile(TOKEN_PATH);
    const credentials = JSON.parse(content);
    return google.auth.fromJSON(credentials);
  } catch (err) {
    return null;
  }
}

/**
 * Save credentials to token.json
 */
async function saveCredentials(client) {
  const content = await fs.readFile(CREDENTIALS_PATH);
  const keys = JSON.parse(content);
  const key = keys.installed || keys.web;
  const payload = JSON.stringify({
    type: 'authorized_user',
    client_id: key.client_id,
    client_secret: key.client_secret,
    refresh_token: client.credentials.refresh_token,
  });
  await fs.writeFile(TOKEN_PATH, payload);
}

/**
 * Authorize and authenticate with Google
 */
async function authorize() {
  let client = await loadSavedCredentialsIfExist();
  if (client) {
    console.log('✓ Using existing credentials from token.json');
    return client;
  }

  console.log('No existing credentials found. Starting authentication flow...');
  client = await authenticate({
    scopes: SCOPES,
    keyfilePath: CREDENTIALS_PATH,
  });

  if (client.credentials) {
    await saveCredentials(client);
    console.log('✓ Credentials saved to token.json');
  }

  return client;
}

// Run authentication
authorize()
  .then((auth) => {
    console.log('\n✓ Authentication successful!');
    console.log('\nYou can now run the example scripts:');
    console.log('  npm run test-gmail');
    console.log('  npm run test-calendar');
    console.log('  npm run test-sheets');
    console.log('  npm run test-slides');
    console.log('  npm run test-docs');
  })
  .catch((error) => {
    console.error('\n✗ Authentication failed:', error.message);
    console.log('\nMake sure you have:');
    console.log('1. Created a credentials.json file in this directory');
    console.log('2. Enabled all required APIs in Google Cloud Console');
    console.log('3. Configured the OAuth consent screen');
  });

export { authorize };
