# Google Integration Setup Skill

This skill guides you through setting up Google Cloud API access for Gmail, Calendar, Slides, Sheets, and Docs with Claude Code.

## What This Skill Does

Helps you:
1. Set up a Google Cloud project (or use an existing one)
2. Enable required Google APIs (Gmail, Calendar, Sheets, Slides, Docs, Drive)
3. Configure OAuth 2.0 authentication
4. Create a Node.js project with working examples for all APIs
5. Test the integration

## Prerequisites

- Google account
- Node.js and npm (skill will help install if needed)
- Homebrew (on macOS - skill will help install if needed)

## Instructions

When this skill is invoked, follow these steps:

### 1. Create Project Structure

Create a new project directory and initialize it with:
- `package.json` with googleapis dependencies
- `auth.js` for authentication
- `examples/` directory with example scripts for each API
- `.gitignore` to protect credentials
- `README.md` and `SETUP_GUIDE.md` for documentation

Required scopes:
```
https://www.googleapis.com/auth/gmail.readonly
https://www.googleapis.com/auth/gmail.send
https://www.googleapis.com/auth/gmail.modify
https://www.googleapis.com/auth/calendar
https://www.googleapis.com/auth/calendar.events
https://www.googleapis.com/auth/presentations
https://www.googleapis.com/auth/presentations.readonly
https://www.googleapis.com/auth/spreadsheets
https://www.googleapis.com/auth/spreadsheets.readonly
https://www.googleapis.com/auth/documents
https://www.googleapis.com/auth/documents.readonly
https://www.googleapis.com/auth/drive.readonly
```

### 2. Guide User Through Google Cloud Console Setup

**Enable APIs:**
- Gmail API
- Google Calendar API
- Google Slides API
- Google Sheets API
- Google Docs API
- Google Drive API

**Configure OAuth Consent Screen:**
- User type: External
- Add all required scopes (listed above)
- Add user's email as test user

**Create OAuth Credentials:**
- Application type: Desktop app
- Download credentials.json

### 3. Install Dependencies

If Node.js not installed:
- Check for Homebrew
- Install Homebrew if needed (requires user interaction for password)
- Use Homebrew to install Node.js

Then:
```bash
npm install
```

Dependencies needed:
- @google-cloud/local-auth
- googleapis
- open

### 4. Authentication

Guide user to:
1. Place credentials.json in project directory
2. Run authentication: `npm run auth`
3. Complete OAuth flow in browser
4. Verify token.json is created

### 5. Test All APIs

Run test scripts:
```bash
npm run test-gmail
npm run test-calendar
npm run test-sheets
npm run test-slides
npm run test-docs
```

Verify all APIs return successful responses (even if "No items found")

## Common Issues

### Error 403: access_denied
- Scopes not added to OAuth consent screen
- User not added as test user
- Solution: Add scopes and test user in Google Cloud Console

### API not enabled errors
- API not enabled in the specific project
- Solution: Enable APIs via provided links

### Insufficient Permission errors
- Missing Drive API scope for listing files
- Solution: Add drive.readonly scope and re-authenticate

## Files Created

Project structure:
```
project-name/
├── auth.js
├── package.json
├── .gitignore
├── README.md
├── SETUP_GUIDE.md
├── credentials.json (user provides)
├── token.json (auto-generated)
└── examples/
    ├── gmail.js
    ├── calendar.js
    ├── sheets.js
    ├── slides.js
    └── docs.js
```

## Security Notes

- Never commit credentials.json or token.json
- Both files are in .gitignore
- OAuth app in Testing mode only allows test users
- Credentials should be kept secure

## Usage After Setup

Users can:
- Run example scripts to interact with Google services
- Modify examples for custom use cases
- Build automation workflows
- Integrate with Claude Code for AI-powered operations

## Example Use Cases

- Read and send emails via Gmail
- Create and manage calendar events
- Read and write spreadsheet data
- Create and modify presentations
- Create and edit documents
- Automate cross-service workflows
