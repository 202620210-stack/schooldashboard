import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

// Load initial data
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_PETITIONS,
  INITIAL_MEAL,
  INITIAL_CALENDAR_EVENTS
} from './src/data';

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), 'db.json');

app.use(express.json());

// Load data store
let dataStore = {
  announcements: INITIAL_ANNOUNCEMENTS,
  petitions: INITIAL_PETITIONS,
  meal: INITIAL_MEAL,
  events: INITIAL_CALENDAR_EVENTS
};

// Clean meal reviews on startup if they were already saved with old reviews
if (dataStore.meal && Array.isArray(dataStore.meal.reviews)) {
  dataStore.meal.reviews = dataStore.meal.reviews.filter(
    (r: any) => r.id !== 'rev-1' && r.id !== 'rev-2' && r.id !== 'rev-3'
  );
}

function loadDB() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      
      // Merge with parsed to ensure structure is intact
      if (parsed.announcements) dataStore.announcements = parsed.announcements;
      if (parsed.petitions) dataStore.petitions = parsed.petitions;
      if (parsed.meal) dataStore.meal = parsed.meal;
      if (parsed.events) dataStore.events = parsed.events;

      // Ensure meal reviews are clean of default review examples
      if (dataStore.meal && Array.isArray(dataStore.meal.reviews)) {
        dataStore.meal.reviews = dataStore.meal.reviews.filter(
          (r: any) => r.id !== 'rev-1' && r.id !== 'rev-2' && r.id !== 'rev-3'
        );
      }
    } else {
      saveDB();
    }
  } catch (err) {
    console.error('Failed to load database, using initial data:', err);
  }
}

function saveDB() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(dataStore, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save database:', err);
  }
}

loadDB();

// --- REST API Endpoints ---

// 1. Announcements API
app.get('/api/announcements', (req, res) => {
  res.json(dataStore.announcements);
});

app.post('/api/announcements', (req, res) => {
  const newAnn = req.body;
  const ann = {
    ...newAnn,
    id: `ann-${Date.now()}`,
    date: new Date().toISOString()
  };
  dataStore.announcements = [ann, ...dataStore.announcements];
  saveDB();
  res.status(201).json(ann);
});

app.put('/api/announcements/:id', (req, res) => {
  const { id } = req.params;
  const updatedFields = req.body;
  dataStore.announcements = dataStore.announcements.map((ann) =>
    ann.id === id ? { ...ann, ...updatedFields } : ann
  );
  saveDB();
  const updated = dataStore.announcements.find((ann) => ann.id === id);
  res.json(updated);
});

app.delete('/api/announcements/:id', (req, res) => {
  const { id } = req.params;
  dataStore.announcements = dataStore.announcements.filter((ann) => ann.id !== id);
  saveDB();
  res.json({ success: true, id });
});

// 2. Petitions API
app.get('/api/petitions', (req, res) => {
  res.json(dataStore.petitions);
});

app.post('/api/petitions', (req, res) => {
  const newPet = req.body;
  const pet = {
    ...newPet,
    id: `pet-${Date.now()}`,
    likes: 0,
    date: new Date().toISOString()
  };
  dataStore.petitions = [pet, ...dataStore.petitions];
  saveDB();
  res.status(201).json(pet);
});

app.post('/api/petitions/:id/like', (req, res) => {
  const { id } = req.params;
  dataStore.petitions = dataStore.petitions.map((pet) =>
    pet.id === id ? { ...pet, likes: pet.likes + 1 } : pet
  );
  saveDB();
  const updated = dataStore.petitions.find((pet) => pet.id === id);
  res.json(updated);
});

app.delete('/api/petitions/:id', (req, res) => {
  const { id } = req.params;
  dataStore.petitions = dataStore.petitions.filter((pet) => pet.id !== id);
  saveDB();
  res.json({ success: true, id });
});

// 3. Meals API
app.get('/api/meal', (req, res) => {
  res.json(dataStore.meal);
});

app.post('/api/meal/reviews', (req, res) => {
  const { rating, comment, author } = req.body;
  const review = {
    id: `rev-${Date.now()}`,
    rating,
    comment,
    author,
    date: new Date().toISOString()
  };
  dataStore.meal.reviews = [review, ...dataStore.meal.reviews];
  saveDB();
  res.status(201).json(review);
});

app.delete('/api/meal/reviews/:id', (req, res) => {
  const { id } = req.params;
  dataStore.meal.reviews = dataStore.meal.reviews.filter((rev) => rev.id !== id);
  saveDB();
  res.json({ success: true, id });
});

// 4. Academic Calendar Events API
app.get('/api/events', (req, res) => {
  res.json(dataStore.events);
});

app.post('/api/events', (req, res) => {
  const newEvent = req.body;
  const ev = {
    ...newEvent,
    id: `ev-${Date.now()}`
  };
  dataStore.events = [...dataStore.events, ev];
  saveDB();
  res.status(201).json(ev);
});

app.delete('/api/events/:id', (req, res) => {
  const { id } = req.params;
  dataStore.events = dataStore.events.filter((ev) => ev.id !== id);
  saveDB();
  res.json({ success: true, id });
});


// --- Vite Middleware & Asset Serving ---

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
