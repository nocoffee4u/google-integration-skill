import { google } from 'googleapis';
import { authorize } from '../auth.js';

/**
 * List presentations (first 10)
 */
async function listPresentations(auth) {
  const drive = google.drive({ version: 'v3', auth });

  try {
    const res = await drive.files.list({
      q: "mimeType='application/vnd.google-apps.presentation'",
      pageSize: 10,
      fields: 'files(id, name, createdTime, modifiedTime)',
      orderBy: 'modifiedTime desc',
    });

    const files = res.data.files || [];

    if (files.length === 0) {
      console.log('No presentations found.');
      return;
    }

    console.log(`\nFound ${files.length} presentations:\n`);

    files.forEach((file) => {
      console.log(`Name: ${file.name}`);
      console.log(`ID: ${file.id}`);
      console.log(`Modified: ${file.modifiedTime}`);
      console.log('---');
    });
  } catch (error) {
    console.error('Error listing presentations:', error.message);
  }
}

/**
 * Get presentation details
 */
async function getPresentationDetails(auth, presentationId) {
  const slides = google.slides({ version: 'v1', auth });

  try {
    const res = await slides.presentations.get({
      presentationId,
    });

    const presentation = res.data;

    console.log(`\nPresentation: ${presentation.title}`);
    console.log(`ID: ${presentation.presentationId}`);
    console.log(`Slides: ${presentation.slides.length}`);
    console.log(`\nSlide titles:`);

    presentation.slides.forEach((slide, index) => {
      const slideTitle = slide.slideProperties?.notesPage?.pageElements?.[0]?.shape?.text?.textElements?.[1]?.textRun?.content || `Slide ${index + 1}`;
      console.log(`  ${index + 1}. ${slideTitle.trim()}`);
    });

    return presentation;
  } catch (error) {
    console.error('Error getting presentation details:', error.message);
    throw error;
  }
}

/**
 * Create a new presentation
 */
async function createPresentation(auth, title) {
  const slides = google.slides({ version: 'v1', auth });

  try {
    const res = await slides.presentations.create({
      resource: {
        title,
      },
    });

    console.log('Presentation created successfully!');
    console.log('Presentation ID:', res.data.presentationId);
    console.log('URL:', `https://docs.google.com/presentation/d/${res.data.presentationId}/edit`);
    return res.data;
  } catch (error) {
    console.error('Error creating presentation:', error.message);
    throw error;
  }
}

/**
 * Add a slide with text to a presentation
 */
async function addSlideWithText(auth, presentationId, slideTitle, slideContent) {
  const slides = google.slides({ version: 'v1', auth });

  try {
    // Create a new slide
    const createSlideRes = await slides.presentations.batchUpdate({
      presentationId,
      resource: {
        requests: [
          {
            createSlide: {
              slideLayoutReference: {
                predefinedLayout: 'TITLE_AND_BODY',
              },
            },
          },
        ],
      },
    });

    const slideId = createSlideRes.data.replies[0].createSlide.objectId;

    // Add text to the slide
    await slides.presentations.batchUpdate({
      presentationId,
      resource: {
        requests: [
          {
            insertText: {
              objectId: slideId,
              text: slideTitle,
              insertionIndex: 0,
            },
          },
        ],
      },
    });

    console.log('Slide added successfully!');
    console.log('Slide ID:', slideId);
    return slideId;
  } catch (error) {
    console.error('Error adding slide:', error.message);
    throw error;
  }
}

// Run the example
authorize()
  .then(listPresentations)
  .catch(console.error);

export { listPresentations, getPresentationDetails, createPresentation, addSlideWithText };
