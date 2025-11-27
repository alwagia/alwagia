const express = require('express');
const cors = require('cors');
const venues = require('./venues.json');
const games = require('./games.json');
const fs = require('fs');
const path = require('path');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Venues API
app.get('/api/venues', (req, res) => {
  res.json(venues);
});

app.get('/api/venues/:id', (req, res) => {
  const venue = venues.find(v => v.id === parseInt(req.params.id));
  if (venue) {
    res.json(venue);
  } else {
    res.status(404).send('Venue not found');
  }
});

// Social Games API
app.get('/api/games', (req, res) => {
  res.json(games);
});

app.post('/api/games', (req, res) => {
  const newGame = {
    id: games.length + 1,
    ...req.body,
  };
  games.push(newGame);
  fs.writeFileSync(path.join(__dirname, 'games.json'), JSON.stringify(games, null, 2));
  res.status(201).json(newGame);
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
