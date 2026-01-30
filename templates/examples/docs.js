import { google } from 'googleapis';
import { authorize } from '../auth.js';

/**
 * List documents (first 10)
 */
async function listDocuments(auth) {
  const drive = google.drive({ version: 'v3', auth });

  try {
    const res = await drive.files.list({
      q: "mimeType='application/vnd.google-apps.document'",
      pageSize: 10,
      fields: 'files(id, name, createdTime, modifiedTime)',
      orderBy: 'modifiedTime desc',
    });

    const files = res.data.files || [];

    if (files.length === 0) {
      console.log('No documents found.');
      return;
    }

    console.log(`\nFound ${files.length} documents:\n`);

    files.forEach((file) => {
      console.log(`Name: ${file.name}`);
      console.log(`ID: ${file.id}`);
      console.log(`Modified: ${file.modifiedTime}`);
      console.log('---');
    });
  } catch (error) {
    console.error('Error listing documents:', error.message);
  }
}

/**
 * Read document content
 */
async function readDocument(auth, documentId) {
  const docs = google.docs({ version: 'v1', auth });

  try {
    const res = await docs.documents.get({
      documentId,
    });

    const doc = res.data;

    console.log(`\nDocument: ${doc.title}`);
    console.log(`ID: ${doc.documentId}`);
    console.log(`\nContent:\n`);

    const content = doc.body.content;
    content.forEach((element) => {
      if (element.paragraph) {
        const paragraphText = element.paragraph.elements
          .map((e) => e.textRun?.content || '')
          .join('');
        if (paragraphText.trim()) {
          console.log(paragraphText);
        }
      }
    });

    return doc;
  } catch (error) {
    console.error('Error reading document:', error.message);
    throw error;
  }
}

/**
 * Create a new document
 */
async function createDocument(auth, title) {
  const docs = google.docs({ version: 'v1', auth });

  try {
    const res = await docs.documents.create({
      resource: {
        title,
      },
    });

    console.log('Document created successfully!');
    console.log('Document ID:', res.data.documentId);
    console.log('URL:', `https://docs.google.com/document/d/${res.data.documentId}/edit`);
    return res.data;
  } catch (error) {
    console.error('Error creating document:', error.message);
    throw error;
  }
}

/**
 * Add text to a document
 */
async function addTextToDocument(auth, documentId, text) {
  const docs = google.docs({ version: 'v1', auth });

  try {
    const res = await docs.documents.batchUpdate({
      documentId,
      resource: {
        requests: [
          {
            insertText: {
              location: {
                index: 1,
              },
              text,
            },
          },
        ],
      },
    });

    console.log('Text added successfully!');
    return res.data;
  } catch (error) {
    console.error('Error adding text to document:', error.message);
    throw error;
  }
}

// Run the example
authorize()
  .then(listDocuments)
  .catch(console.error);

export { listDocuments, readDocument, createDocument, addTextToDocument };
