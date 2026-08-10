const express = require('express');
const router = express.Router();
const db = require('../db/pool');

// GET /api/properties/stats - homepage aggregate metrics
router.get('/stats', async (req, res) => {
  try {
    const totalRes = await db.query('SELECT COUNT(*) as count FROM properties');
    const availableRes = await db.query(
      "SELECT COUNT(*) as count FROM properties WHERE status IN ('Available', 'Listed for Rent')"
    );
    const citiesRes = await db.query(
      'SELECT DISTINCT city FROM properties WHERE city IS NOT NULL AND city != "" ORDER BY city'
    );
    const rentRes = await db.query(
      'SELECT AVG(current_monthly_rent) as avg_rent FROM properties WHERE current_monthly_rent IS NOT NULL'
    );
    const soldRes = await db.query(
      "SELECT SUM(sold_price) as total_sold FROM properties WHERE status = 'Sold' AND sold_price IS NOT NULL"
    );
    const yearRes = await db.query(
      'SELECT MIN(year_built) as min_year, MAX(year_built) as max_year FROM properties WHERE year_built IS NOT NULL'
    );

    const totalProperties = parseInt(totalRes.rows[0]?.count || 0, 10);
    const availableCount = parseInt(availableRes.rows[0]?.count || 0, 10);
    const citiesList = citiesRes.rows.map((r) => r.city);
    const citiesServedCount = citiesList.length;
    const avgCurrentRent = rentRes.rows[0]?.avg_rent
      ? Math.round(parseFloat(rentRes.rows[0].avg_rent))
      : 3450;
    const totalSoldValue = soldRes.rows[0]?.total_sold
      ? Math.round(parseFloat(soldRes.rows[0].total_sold))
      : 0;
    const minYearBuilt = yearRes.rows[0]?.min_year || 2020;
    const maxYearBuilt = yearRes.rows[0]?.max_year || 2026;

    res.json({
      totalProperties,
      availableCount,
      citiesServedCount,
      avgCurrentRent,
      totalSoldValue,
      minYearBuilt,
      maxYearBuilt,
      cities: citiesList,
    });
  } catch (err) {
    console.error('Error fetching property stats:', err);
    res.status(500).json({ error: 'Failed to compute property statistics' });
  }
});

// GET /api/properties/available - shortcut for available units only
router.get('/available', async (req, res) => {
  try {
    const result = await db.query(
      `SELECT * FROM properties 
       WHERE status IN ('Available', 'Listed for Rent') 
       ORDER BY current_monthly_rent ASC NULLS LAST, city ASC`
    );
    res.json(result.rows || []);
  } catch (err) {
    console.error('Error fetching available properties:', err);
    res.status(500).json({ error: 'Failed to fetch available properties' });
  }
});

// GET /api/properties/:id - single property detail
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query('SELECT * FROM properties WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Property not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching property by ID:', err);
    res.status(500).json({ error: 'Failed to fetch property details' });
  }
});

// GET /api/properties - full portfolio query with filters & pagination
router.get('/', async (req, res) => {
  try {
    const {
      status,
      city,
      type,
      minBeds,
      minBaths,
      maxRent,
      sortBy,
      search,
      page = 1,
      limit = 20,
    } = req.query;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(200, Math.max(1, parseInt(limit, 10) || 20));
    const offset = (pageNum - 1) * limitNum;

    let whereClauses = [];
    let queryParams = [];
    let paramIndex = 1;

    if (status && status !== 'All') {
      if (status === 'Available' || status === 'For Rent') {
        whereClauses.push(`status IN ('Available', 'Listed for Rent')`);
      } else if (status === 'Listing Removed' || status === 'Off Market') {
        whereClauses.push(`status IN ('Listing Removed', 'Off Market', 'Unverified')`);
      } else {
        whereClauses.push(`status = $${paramIndex++}`);
        queryParams.push(status);
      }
    }

    if (city && city !== 'All') {
      whereClauses.push(`city = $${paramIndex++}`);
      queryParams.push(city);
    }

    if (type && type !== 'All') {
      whereClauses.push(`property_type = $${paramIndex++}`);
      queryParams.push(type);
    }

    if (minBeds) {
      const beds = parseInt(minBeds, 10);
      if (!isNaN(beds)) {
        whereClauses.push(`bedrooms >= $${paramIndex++}`);
        queryParams.push(beds);
      }
    }

    if (maxRent) {
      const rent = parseFloat(maxRent);
      if (!isNaN(rent)) {
        whereClauses.push(`(current_monthly_rent <= $${paramIndex} OR (current_monthly_rent IS NULL AND initial_monthly_rent <= $${paramIndex}))`);
        paramIndex++;
        queryParams.push(rent);
      }
    }

    if (minBaths) {
      const minBathsValue = parseFloat(minBaths);
      if (!isNaN(minBathsValue)) {
        whereClauses.push(`bathrooms >= $${paramIndex++}`);
        queryParams.push(minBathsValue);
      }
    }

    if (search && search.trim()) {
      whereClauses.push(`(address_line1 LIKE $${paramIndex} OR city LIKE $${paramIndex} OR zip_code LIKE $${paramIndex})`);
      paramIndex++;
      queryParams.push(`%${search.trim()}%`);
    }

    const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';

    let orderSql = `
      ORDER BY 
        CASE 
          WHEN status IN ('Available', 'Listed for Rent') THEN 1 
          WHEN status = 'Unverified' THEN 2 
          WHEN status = 'Sold' THEN 3 
          ELSE 4 
        END,
        city ASC,
        id ASC
    `;

    if (sortBy === 'price_low') {
      orderSql = `ORDER BY COALESCE(current_monthly_rent, initial_monthly_rent, 0) ASC NULLS LAST, city ASC, id ASC`;
    } else if (sortBy === 'price_high') {
      orderSql = `ORDER BY COALESCE(current_monthly_rent, initial_monthly_rent, 0) DESC NULLS LAST, city ASC, id ASC`;
    }

    // Total count query
    const countSql = `SELECT COUNT(*) as total FROM properties ${whereSql}`;
    const countRes = await db.query(countSql, queryParams);
    const total = parseInt(countRes.rows[0]?.total || 0, 10);

    // Data query ordered by the requested sort order
    const dataSql = `
      SELECT * FROM properties 
      ${whereSql}
      ${orderSql}
      LIMIT $${paramIndex++} OFFSET $${paramIndex++}
    `;

    const dataParams = [...queryParams, limitNum, offset];
    const dataRes = await db.query(dataSql, dataParams);

    const totalPages = Math.ceil(total / limitNum) || 1;

    res.json({
      properties: dataRes.rows || [],
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages,
      },
    });
  } catch (err) {
    console.error('Error querying properties:', err);
    res.status(500).json({ error: 'Failed to retrieve properties' });
  }
});

module.exports = router;
