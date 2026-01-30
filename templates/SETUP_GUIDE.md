# Step-by-Step Setup Guide

Follow these detailed instructions to set up your Google Cloud integration.

## Step 1: Create Google Cloud Project

1. Open [Google Cloud Console](https://console.cloud.google.com/)
2. Click on the project dropdown at the top
3. Click "New Project"
4. Enter a project name (e.g., "g-integration")
5. Click "Create"
6. Wait for the project to be created, then select it

## Step 2: Enable Required APIs

You need to enable 5 APIs. For each API:

1. Go to **APIs & Services** > **Library** (left sidebar)
2. Search for the API name
3. Click on it
4. Click "Enable"

Enable these APIs:
- ✓ Gmail API
- ✓ Google Calendar API
- ✓ Google Slides API
- ✓ Google Sheets API
- ✓ Google Docs API

## Step 3: Configure OAuth Consent Screen

1. Go to **APIs & Services** > **OAuth consent screen**
2. Select **External** (unless you have Google Workspace)
3. Click "Create"

Fill in the required fields:
- **App name**: `g-integration` (or your preferred name)
- **User support email**: Your email address
- **Developer contact information**: Your email address

4. Click "Save and Continue"

### Add Scopes (Important!)

1. Click "Add or Remove Scopes"
2. Add these scopes manually by pasting the URLs:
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
   ```
3. Click "Update"
4. Click "Save and Continue"

### Add Test Users

1. Click "Add Users"
2. Add your Google account email
3. Click "Add"
4. Click "Save and Continue"

## Step 4: Create OAuth 2.0 Credentials

1. Go to **APIs & Services** > **Credentials**
2. Click **Create Credentials** > **OAuth client ID**
3. Application type: Select **Desktop app**
4. Name: `g-integration-desktop` (or any name)
5. Click "Create"

### Download Credentials

1. A dialog will appear with your credentials
2. Click "Download JSON"
3. Save the file as `credentials.json` in your project directory:
   ```
   /Users/grantslezak/Desktop/Claude Projects/g-integration/credentials.json
   ```

**Important**: Keep this file secure and never commit it to version control!

## Step 5: Install Dependencies

Open Terminal and navigate to your project:

```bash
cd "/Users/grantslezak/Desktop/Claude Projects/g-integration"
npm install
```

## Step 6: Authenticate

Run the authentication script:

```bash
npm run auth
```

This will:
1. Open your default browser
2. Ask you to sign in with Google
3. Show a list of permissions the app needs
4. Click "Allow"
5. You may see a warning that the app isn't verified - click "Advanced" then "Go to g-integration (unsafe)"
6. Grant all permissions

The script will create a `token.json` file with your access credentials.

## Step 7: Test the Integration

Run the example scripts:

```bash
# List recent emails
npm run test-gmail

# List upcoming calendar events
npm run test-calendar

# List your spreadsheets
npm run test-sheets

# List your presentations
npm run test-slides

# List your documents
npm run test-docs
```

## Troubleshooting

### "Access blocked: This app's request is invalid"

- Make sure you configured the OAuth consent screen
- Add your email as a test user
- Wait a few minutes for changes to propagate

### "The API is not enabled"

- Go back to APIs & Services > Library
- Make sure all 5 APIs are enabled

### "invalid_grant" error

- Delete `token.json`
- Run `npm run auth` again

### "Permission denied" errors

- Check that you added all the scopes in the OAuth consent screen
- Make sure you clicked "Allow" for all permissions during authentication

## Next Steps

Once everything is working, you can:
- Modify the example scripts to suit your needs
- Build custom integrations
- Automate tasks across Google services
- Integrate with Claude Code for AI-powered Google Workspace automation

## Security Reminder

- Keep `credentials.json` and `token.json` secure
- Never share these files or commit them to version control
- Both files are already in `.gitignore`
