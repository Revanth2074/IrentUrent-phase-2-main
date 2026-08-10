const express = require('express');
const router = express.Router();
const db = require('../db/pool');

// GET /api/cities - distinct list of cities
router.get('/', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT DISTINCT city FROM properties WHERE city IS NOT NULL AND city != "" ORDER BY city ASC'
    );
    const cities = result.rows.map((row) => row.city);
    res.json(cities);
  } catch (err) {
    console.error('Error fetching cities list:', err);
    res.status(500).json({ error: 'Failed to fetch cities' });
  }
});

module.exports = router;
