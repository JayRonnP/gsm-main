import express from 'express';
import cors from 'cors';
import { query, testConnection } from './database.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: './config.env' });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    const isConnected = await testConnection();
    if (isConnected) {
      res.json({ 
        success: true, 
        message: 'PostgreSQL connection is healthy',
        timestamp: new Date().toISOString()
      });
    } else {
      res.status(500).json({ 
        success: false, 
        error: 'PostgreSQL connection failed' 
      });
    }
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Health check failed',
      details: error.message 
    });
  }
});

// Get database info
app.get('/api/db-info', async (req, res) => {
  try {
    const versionResult = await query('SELECT version()');
    const dbResult = await query('SELECT current_database() as current_db');
    
    res.json({
      success: true,
      data: {
        version: versionResult.rows[0].version,
        currentDatabase: dbResult.rows[0].current_db,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to get database info',
      details: error.message
    });
  }
});

// Get all tables
app.get('/api/tables', async (req, res) => {
  try {
    const result = await query(`
      SELECT 
        table_name,
        table_type
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    
    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to get tables',
      details: error.message
    });
  }
});

// Create a sample table
app.post('/api/create-sample-table', async (req, res) => {
  try {
    await query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    res.json({
      success: true,
      message: 'Sample table "users" created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create table',
      details: error.message
    });
  }
});

// Insert sample data
app.post('/api/insert-sample-data', async (req, res) => {
  try {
    const { name, email } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        error: 'Name and email are required'
      });
    }
    
    const result = await query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
      [name, email]
    );
    
    res.json({
      success: true,
      data: result.rows[0],
      message: 'User created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to insert data',
      details: error.message
    });
  }
});

// Get all users
app.get('/api/users', async (req, res) => {
  try {
    const result = await query('SELECT * FROM users ORDER BY created_at DESC');
    
    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to get users',
      details: error.message
    });
  }
});

// ==================== BENEFICIARIES ROUTES ====================

// Get all beneficiaries
app.get('/api/beneficiaries', async (req, res) => {
  try {
    const result = await query(`
      SELECT 
        id,
        name,
        age,
        family_size,
        address,
        contact_number,
        last_distribution,
        notes,
        zone,
        created_at,
        updated_at
      FROM beneficiaries 
      ORDER BY created_at DESC
    `);
    
    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Error fetching beneficiaries:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get beneficiaries',
      details: error.message
    });
  }
});

// Get specific beneficiary by ID
app.get('/api/beneficiaries/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await query(
      'SELECT * FROM beneficiaries WHERE id = $1',
      [id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Beneficiary not found'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error fetching beneficiary:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get beneficiary',
      details: error.message
    });
  }
});

// Create new beneficiary
app.post('/api/beneficiaries', async (req, res) => {
  try {
    const { name, age, family_size, address, contact_number, last_distribution, notes, zone } = req.body;
    
    if (!name || !age || !family_size || !address || !contact_number) {
      return res.status(400).json({
        success: false,
        error: 'Name, age, family_size, address, and contact_number are required'
      });
    }
    
    const result = await query(
      `INSERT INTO beneficiaries (name, age, family_size, address, contact_number, last_distribution, notes, zone) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
       RETURNING *`,
      [name, age, family_size, address, contact_number, last_distribution, notes, zone]
    );
    
    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: 'Beneficiary created successfully'
    });
  } catch (error) {
    console.error('Error creating beneficiary:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create beneficiary',
      details: error.message
    });
  }
});

// Update beneficiary
app.put('/api/beneficiaries/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, age, family_size, address, contact_number, last_distribution, notes, zone } = req.body;
    
    const result = await query(
      `UPDATE beneficiaries 
       SET name = $1, age = $2, family_size = $3, address = $4, 
           contact_number = $5, last_distribution = $6, notes = $7, 
           zone = $8, updated_at = CURRENT_TIMESTAMP
       WHERE id = $9 
       RETURNING *`,
      [name, age, family_size, address, contact_number, last_distribution, notes, zone, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Beneficiary not found'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0],
      message: 'Beneficiary updated successfully'
    });
  } catch (error) {
    console.error('Error updating beneficiary:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update beneficiary',
      details: error.message
    });
  }
});

// Delete beneficiary
app.delete('/api/beneficiaries/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await query('DELETE FROM beneficiaries WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Beneficiary not found'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0],
      message: 'Beneficiary deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting beneficiary:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete beneficiary',
      details: error.message
    });
  }
});

// Get beneficiaries by zone
app.get('/api/beneficiaries/zone/:zone', async (req, res) => {
  try {
    const { zone } = req.params;
    const result = await query(
      'SELECT * FROM beneficiaries WHERE zone = $1 ORDER BY name',
      [zone]
    );
    
    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Error fetching beneficiaries by zone:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get beneficiaries by zone',
      details: error.message
    });
  }
});

// Search beneficiaries
app.get('/api/beneficiaries/search/:term', async (req, res) => {
  try {
    const { term } = req.params;
    const result = await query(
      `SELECT * FROM beneficiaries 
       WHERE name ILIKE $1 OR address ILIKE $1 OR contact_number ILIKE $1
       ORDER BY name`,
      [`%${term}%`]
    );
    
    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Error searching beneficiaries:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to search beneficiaries',
      details: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📋 Database info: http://localhost:${PORT}/api/db-info`);
  console.log(`📁 Tables: http://localhost:${PORT}/api/tables`);
  console.log(`👥 Beneficiaries: http://localhost:${PORT}/api/beneficiaries`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down gracefully...');
  process.exit(0);
});
