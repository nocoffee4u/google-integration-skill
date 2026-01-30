import { google } from 'googleapis';
import { authorize } from '../auth.js';

/**
 * List upcoming calendar events
 */
async function listEvents(auth) {
  const calendar = google.calendar({ version: 'v3', auth });

  try {
    const res = await calendar.events.list({
      calendarId: 'primary',
      timeMin: new Date().toISOString(),
      maxResults: 10,
      singleEvents: true,
      orderBy: 'startTime',
    });

    const events = res.data.items || [];

    if (events.length === 0) {
      console.log('No upcoming events found.');
      return;
    }

    console.log(`\nUpcoming events (${events.length}):\n`);

    events.forEach((event) => {
      const start = event.start.dateTime || event.start.date;
      const end = event.end.dateTime || event.end.date;
      console.log(`${event.summary || '(No title)'}`);
      console.log(`  Start: ${start}`);
      console.log(`  End: ${end}`);
      if (event.location) console.log(`  Location: ${event.location}`);
      if (event.description) console.log(`  Description: ${event.description}`);
      console.log('---');
    });
  } catch (error) {
    console.error('Error fetching calendar events:', error.message);
  }
}

/**
 * Create a new calendar event
 */
async function createEvent(auth, summary, startDateTime, endDateTime, description = '', location = '') {
  const calendar = google.calendar({ version: 'v3', auth });

  const event = {
    summary,
    location,
    description,
    start: {
      dateTime: startDateTime,
      timeZone: 'America/Los_Angeles', // Adjust to your timezone
    },
    end: {
      dateTime: endDateTime,
      timeZone: 'America/Los_Angeles', // Adjust to your timezone
    },
  };

  try {
    const res = await calendar.events.insert({
      calendarId: 'primary',
      resource: event,
    });

    console.log('Event created successfully!');
    console.log('Event ID:', res.data.id);
    console.log('Link:', res.data.htmlLink);
    return res.data;
  } catch (error) {
    console.error('Error creating event:', error.message);
    throw error;
  }
}

// Run the example
authorize()
  .then(listEvents)
  .catch(console.error);

export { listEvents, createEvent };
