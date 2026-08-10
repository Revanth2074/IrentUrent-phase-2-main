require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const propertiesRouter = require('./routes/properties');
const citiesRouter = require('./routes/cities');
const { initDb } = require('./db/pool');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// REST API Routes
app.use('/api/properties', propertiesRouter);
app.use('/api/cities', citiesRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'I Rent U Rent REST API' });
});

// Serve frontend static build
const clientDistPath = path.join(__dirname, '../client/dist');
app.use(express.static(clientDistPath));

// Fallback for React SPA routing
app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  const indexPath = path.join(clientDistPath, 'index.html');
  if (require('fs').existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.send('I Rent U Rent API Server is running.');
  }
});

// Initialize Database & Start Server
async function startServer() {
  try {
    await initDb();

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`====================================================`);
      console.log(`I Rent U Rent Express API listening on http://0.0.0.0:${PORT}`);
      console.log(`Endpoints available:`);
      console.log(` - GET http://localhost:${PORT}/api/properties`);
      console.log(` - GET http://localhost:${PORT}/api/properties/available`);
      console.log(` - GET http://localhost:${PORT}/api/properties/stats`);
      console.log(` - GET http://localhost:${PORT}/api/cities`);
      console.log(`====================================================`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
  }
}

startServer();
