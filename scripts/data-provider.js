// loads the json data files so the routers can use them
const fs = require('fs');
const path = require('path');
 
const paintingsFile = fs.readFileSync(path.join(__dirname, '../data/paintings-nested.json'), 'utf8');
const artistsFile = fs.readFileSync(path.join(__dirname, '../data/artists.json'), 'utf8');
const galleriesFile = fs.readFileSync(path.join(__dirname, '../data/galleries.json'), 'utf8');
 
const paintings = JSON.parse(paintingsFile);
const artists = JSON.parse(artistsFile);
const galleries = JSON.parse(galleriesFile);
 
module.exports = { paintings, artists, galleries };
 