# Google Cloud Integration

This project sets up API access to Gmail, Calendar, Slides, Sheets, and Docs using Google Cloud APIs.

## Setup Instructions

### 1. Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Note your project ID

### 2. Enable Required APIs

Enable the following APIs in your Google Cloud project:

1. Go to **APIs & Services** > **Library**
2. Search for and enable each of these APIs:
   - Gmail API
   - Google Calendar API
   - Google Slides API
   - Google Sheets API
   - Google Docs API

### 3. Create OAuth 2.0 Credentials

1. Go to **APIs & Services** > **Credentials**
2. Click **Create Credentials** > **OAuth client ID**
3. If prompted, configure the OAuth consent screen:
   - Choose **External** (unless you have a Google Workspace account)
   - Fill in required fields (App name, user support email, developer email)
   - Add test users if needed
   - Add the following scopes:
     - `https://www.googleapis.com/auth/gmail.readonly`
     - `https://www.googleapis.com/auth/gmail.send`
     - `https://www.googleapis.com/auth/calendar`
     - `https://www.googleapis.com/auth/presentations`
     - `https://www.googleapis.com/auth/spreadsheets`
     - `https://www.googleapis.com/auth/documents`
4. Create OAuth client ID:
   - Application type: **Desktop app**
   - Name: `g-integration` (or any name you prefer)
5. Download the credentials JSON file
6. Save it as `credentials.json` in this project directory

### 4. Install Dependencies

```bash
npm install
```

### 5. Authenticate

Run the authentication script to generate your access token:

```bash
npm run auth
```

This will:
- Open your browser for Google authentication
- Create a `token.json` file with your credentials
- You only need to do this once (unless you revoke access)

### 6. Test the Integration

Run example scripts to test each API:

```bash
npm run test-gmail      # List recent emails
npm run test-calendar   # List upcoming events
npm run test-sheets     # Read from a spreadsheet
npm run test-slides     # List presentations
npm run test-docs       # List documents
```

## Project Structure

```
g-integration/
├── auth.js              # Authentication setup
├── examples/
│   ├── gmail.js         # Gmail API examples
│   ├── calendar.js      # Calendar API examples
│   ├── sheets.js        # Sheets API examples
│   ├── slides.js        # Slides API examples
│   └── docs.js          # Docs API examples
├── credentials.json     # Your OAuth credentials (DO NOT COMMIT)
├── token.json          # Generated access token (DO NOT COMMIT)
└── package.json
```

## Security Notes

- Never commit `credentials.json` or `token.json` to version control
- These files are already in `.gitignore`
- Keep your credentials secure and private

## Troubleshooting

If you get authentication errors:
1. Delete `token.json`
2. Run `npm run auth` again
3. Make sure all required APIs are enabled in Google Cloud Console
4. Check that your OAuth consent screen is properly configured
