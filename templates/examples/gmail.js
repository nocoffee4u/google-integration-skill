import { google } from 'googleapis';
import { authorize } from '../auth.js';

/**
 * List recent emails from Gmail
 */
async function listEmails(auth) {
  const gmail = google.gmail({ version: 'v1', auth });

  try {
    const res = await gmail.users.messages.list({
      userId: 'me',
      maxResults: 10,
    });

    const messages = res.data.messages || [];

    if (messages.length === 0) {
      console.log('No messages found.');
      return;
    }

    console.log(`\nFound ${messages.length} recent emails:\n`);

    for (const message of messages) {
      const msg = await gmail.users.messages.get({
        userId: 'me',
        id: message.id,
      });

      const headers = msg.data.payload.headers;
      const subject = headers.find(h => h.name === 'Subject')?.value || '(No subject)';
      const from = headers.find(h => h.name === 'From')?.value || '(Unknown sender)';
      const date = headers.find(h => h.name === 'Date')?.value || '';

      console.log(`From: ${from}`);
      console.log(`Subject: ${subject}`);
      console.log(`Date: ${date}`);
      console.log('---');
    }
  } catch (error) {
    console.error('Error fetching emails:', error.message);
  }
}

/**
 * Send an email via Gmail
 */
async function sendEmail(auth, to, subject, message) {
  const gmail = google.gmail({ version: 'v1', auth });

  const email = [
    `To: ${to}`,
    'Content-Type: text/html; charset=utf-8',
    'MIME-Version: 1.0',
    `Subject: ${subject}`,
    '',
    message,
  ].join('\n');

  const encodedEmail = Buffer.from(email)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  try {
    const res = await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: encodedEmail,
      },
    });

    console.log('Email sent successfully!');
    console.log('Message ID:', res.data.id);
    return res.data;
  } catch (error) {
    console.error('Error sending email:', error.message);
    throw error;
  }
}

// Run the example
authorize()
  .then(listEmails)
  .catch(console.error);

export { listEmails, sendEmail };
