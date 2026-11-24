const express = require('express');
const user = require('./data/user');
const projects = require('./data/projects');
const skills = require('./data/skills');

const app = express();
const PORT = 3000;

// Body parser middleware
app.use(express.json());

// CORS headers (allows frontend to access the API without extra packages)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to Sandro Katamadze Portfolio API',
    endpoints: [
      '/api/user',
      '/api/projects',
      '/api/skills'
    ]
  });
});

// 1. GET /api/user - მომხმარებლის ინფორმაცია
app.get('/api/user', (req, res, next) => {
  try {
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});

// 2. GET /api/projects - პროექტების სია
app.get('/api/projects', (req, res, next) => {
  try {
    res.status(200).json(projects);
  } catch (error) {
    next(error);
  }
});

// 3. GET /api/skills - უნარების სია
app.get('/api/skills', (req, res, next) => {
  try {
    res.status(200).json(skills);
  } catch (error) {
    next(error);
  }
});

// 404 Not Found Middleware
app.use((req, res, next) => {
  res.status(404).json({
    status: 404,
    message: 'მოთხოვნილი მისამართი არ არსებობს (Endpoint not found)'
  });
});

// General Error Handling Middleware (500 Internal Server Error)
app.use((err, req, res, next) => {
  console.error('სერვერის შეცდომა:', err);
  res.status(500).json({
    status: 500,
    message: 'სერვერის შიდა შეცდომა (Internal Server Error)',
    error: err.message
  });
});

// Start server on port 3000
const server = app.listen(PORT, () => {
  console.log(`სერვერი წარმატებით გაეშვა პორტზე http://localhost:${PORT}`);
});

module.exports = app;

