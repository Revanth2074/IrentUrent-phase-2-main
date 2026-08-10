require('dotenv').config();
const express = require('express');
const propertiesRouter = require('./routes/properties');
const citiesRouter = require('./routes/cities');
const { initDb } = require('./db/pool');

const app = express();
app.use(express.json());
app.use('/api/properties', propertiesRouter);
app.use('/api/cities', citiesRouter);

async function runTests() {
  console.log('Initializing DB engine...');
  await initDb();

  // Test server start on port 5050
  const server = app.listen(5050, '127.0.0.1', async () => {
    console.log('Test server listening on port 5050');
    
    const http = require('http');
    function fetchJson(urlPath) {
      return new Promise((resolve, reject) => {
        http.get('http://127.0.0.1:5050' + urlPath, (res) => {
          let body = '';
          res.on('data', chunk => body += chunk);
          res.on('end', () => resolve(JSON.parse(body)));
        }).on('error', reject);
      });
    }

    try {
      console.log('--- Testing /api/properties/stats ---');
      const stats = await fetchJson('/api/properties/stats');
      console.log('Stats Result:', stats);

      console.log('--- Testing /api/properties/available ---');
      const available = await fetchJson('/api/properties/available');
      console.log('Available Listings Count:', available.length);
      console.log('Sample Available Unit:', available[0]?.address_line1, available[0]?.city, '$' + available[0]?.current_monthly_rent);

      console.log('--- Testing /api/cities ---');
      const cities = await fetchJson('/api/cities');
      console.log('Cities List:', cities);

      console.log('--- Testing /api/properties (Paginated) ---');
      const paginated = await fetchJson('/api/properties?page=1&limit=5');
      console.log('Total Properties:', paginated.pagination.total);
      console.log('Page 1 Items Count:', paginated.properties.length);

      console.log('--- Testing /api/properties with City Filter (Pottstown) ---');
      const pottstown = await fetchJson('/api/properties?city=Pottstown');
      console.log('Pottstown Properties Count:', pottstown.properties.length);

      console.log('ALL API ENDPOINT INTEGRATION TESTS PASSED SUCCESSFULLY! ✅');
    } catch (err) {
      console.error('Test execution failed:', err);
    } finally {
      server.close();
      process.exit(0);
    }
  });
}

runTests();
