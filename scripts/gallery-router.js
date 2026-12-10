const express = require('express');
const { galleries } = require('./data-provider');
const { sendResults } = require('./helpers');

const router = express.Router();

// all galleries
router.get('/galleries', (req, res) => {
  res.json(galleries);
});

// galleries in a country
router.get('/galleries/:country', (req, res) => {
  const country = req.params.country.toLowerCase();
  const results = galleries.filter(g => g.GalleryCountry.toLowerCase() == country);
  sendResults(res, results, 'No galleries found in ' + req.params.country);
});

module.exports = router;
