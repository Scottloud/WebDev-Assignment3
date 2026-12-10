const express = require('express');
const { artists } = require('./data-provider');
const { sendResults } = require('./helpers');

const router = express.Router();

// all artists
router.get('/artists', (req, res) => {
  res.json(artists);
});

// artists from a country
router.get('/artists/:country', (req, res) => {
  const country = req.params.country.toLowerCase();
  const results = artists.filter(a => a.Nationality.toLowerCase() == country);
  sendResults(res, results, 'No artists found from ' + req.params.country);
});

module.exports = router;
