
const express = require('express');
const { paintings, artists, galleries } = require('./scripts/data-provider');
const createPaintingRouter = require('./scripts/painting-router');
const createArtistRouter = require('./scripts/artist-router');
const createGalleryRouter = require('./scripts/gallery-router');

const app = express();
const port = process.env.PORT || 8080;

app.use('/api', createPaintingRouter(paintings));
app.use('/api', createArtistRouter(artists));
app.use('/api', createGalleryRouter(galleries));

// Simple landing route so the host's root URL shows something useful.
app.get('/', (req, res) => {
  res.json({
    message: 'COMP 3612 Assignment 3 API',
    endpoints: [
      '/api/paintings', '/api/painting/:id', '/api/painting/gallery/:id',
      '/api/painting/artist/:id', '/api/painting/year/:min/:max',
      '/api/painting/title/:text', '/api/painting/color/:name',
      '/api/artists', '/api/artists/:country',
      '/api/galleries', '/api/galleries/:country'
    ]
  });
});

// Any other URL gets a JSON 404 rather than Express's default HTML page.
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} does not exist` });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
