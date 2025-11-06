const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8081;

// Middleware to parse JSON body
app.use(express.json());

// Path to JSON file
const dataPath = path.join(__dirname, 'data.json');

// Helper function to read data
function readData() {
  const jsonData = fs.readFileSync(dataPath);
  return JSON.parse(jsonData);
}

// Helper function to write data
function writeData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// GET all items
app.get('/users', (req, res) => {
  const users = readData();
  res.json(users);
});

// GET a single item by id
app.get('/users/:id', (req, res) => {
  const users = readData();
  const user = users.find(u => u.id === parseInt(req.params.id));
  user ? res.json(user) : res.status(404).json({ message: 'User not found' });
});

// POST create new user
app.post('/users', (req, res) => {
  const users = readData();
  const newUser = { id: Date.now(), ...req.body };
  users.push(newUser);
  writeData(users);
  res.status(201).json(newUser);
});

// PUT update user
app.put('/users/:id', (req, res) => {
  const users = readData();
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'User not found' });

  users[index] = { ...users[index], ...req.body };
  writeData(users);
  res.json(users[index]);
});

// DELETE user
app.delete('/users/:id', (req, res) => {
  const users = readData();
  const filtered = users.filter(u => u.id !== parseInt(req.params.id));
  writeData(filtered);
  res.json({ message: 'User deleted' });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
