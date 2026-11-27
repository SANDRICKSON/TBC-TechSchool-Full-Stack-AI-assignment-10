const express = require('express');
const userRoutes = require('./routes/userRoutes');
const projectsRoutes = require('./routes/projectsRoutes');
const skillsRoutes = require('./routes/skillsRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Body parser middleware (JSON მოთხოვნების დასამუშავებლად)
app.use(express.json());

// CORS headers (ხელს უწყობს Frontend-თან და გარე კლიენტებთან შეუფერხებელ კავშირს)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

// Root endpoint - API-ის ინფორმაცია და ხელმისაწვდომი რესურსები
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to Sandro Katamadze Portfolio CRUD REST API',
    resources: {
      user: {
        base: '/api/user',
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        single: '/api/user/:id'
      },
      projects: {
        base: '/api/projects',
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        single: '/api/projects/:id'
      },
      skills: {
        base: '/api/skills',
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        single: '/api/skills/:id'
      }
    }
  });
});

// Routes-ის ინტეგრაცია
app.use('/api/user', userRoutes);
app.use('/api/users', userRoutes); // მხარდაჭერილია როგორც მხოლობითი, ისე მრავლობითი ფორმა
app.use('/api/projects', projectsRoutes);
app.use('/api/skills', skillsRoutes);

// 404 Not Found Middleware (არარსებული მისამართების დამუშავება)
app.use((req, res, next) => {
  res.status(404).json({
    status: 404,
    message: 'მოთხოვნილი მისამართი არ არსებობს (Endpoint not found)'
  });
});

// General Error Handling Middleware (500 Internal Server Error)
app.use((err, req, res, next) => {
  console.error('სერვერის შეცდომა:', err);
  res.status(err.status || 500).json({
    status: err.status || 500,
    message: err.message || 'სერვერის შიდა შეცდომა (Internal Server Error)',
    error: err.message
  });
});

// სერვერის გაშვება
const server = app.listen(PORT, () => {
  console.log(`სერვერი წარმატებით გაეშვა პორტზე http://localhost:${PORT}`);
});

module.exports = app;
