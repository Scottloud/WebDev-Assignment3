const express = require('express');
const { paintings } = require('./data-provider');
const { sendResults } = require('./helpers');

const router = express.Router();

// all paintings
router.get('/paintings', (req, res) => {
  res.json(paintings);
});

// paintings in a gallery
router.get('/painting/gallery/:id', (req, res) => {
  const results = paintings.filter(p => p.gallery.galleryID == req.params.id);
  sendResults(res, results, 'No paintings found for gallery ' + req.params.id);
});

// paintings by an artist
router.get('/painting/artist/:id', (req, res) => {
  const results = paintings.filter(p => p.artist.artistID == req.params.id);
  sendResults(res, results, 'No paintings found for artist ' + req.params.id);
});

// paintings between two years
router.get('/painting/year/:min/:max', (req, res) => {
  const min = parseInt(req.params.min);
  const max = parseInt(req.params.max);
  const results = paintings.filter(p => p.yearOfWork >= min && p.yearOfWork <= max);
  sendResults(res, results, 'No paintings found between ' + req.params.min + ' and ' + req.params.max);
});

// paintings with the text somewhere in the title
router.get('/painting/title/:text', (req, res) => {
  const text = req.params.text.toLowerCase();
  const results = paintings.filter(p => p.title.toLowerCase().includes(text));
  sendResults(res, results, 'No paintings found with "' + req.params.text + '" in the title');
});

// paintings that have a dominant color with this name
router.get('/painting/color/:name', (req, res) => {
  const name = req.params.name.toLowerCase();
  const results = paintings.filter(p => {
    const colors = p.details.annotation.dominantColors;
    return colors.some(c => c.name.toLowerCase() == name);
  });
  sendResults(res, results, 'No paintings found with the color ' + req.params.name);
});

// single painting by id (this one goes last so it doesn't catch the routes above)
router.get('/painting/:id', (req, res) => {
  const results = paintings.filter(p => p.paintingID == req.params.id);
  sendResults(res, results, 'No painting found with id ' + req.params.id);
});

module.exports = router;
