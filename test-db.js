import { Pool } from 'pg';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: './config.env' });

const pool = new Pool({
  host: process.env.POSTGRES_HOST || 'localhost',
  user: process.env.POSTGRES_USER || 'postgres',
  password: process.env.POSTGRES_PASSWORD || 'postgres',
  database: process.env.POSTGRES_DATABASE || 'testdb',
  port: process.env.POSTGRES_PORT || 5432,
  connectionTimeoutMillis: 5000,
});

async function testConnection() {
  try {
    console.log('🔍 Testing PostgreSQL connection...');
    console.log(`Host: ${process.env.POSTGRES_HOST}`);
    console.log(`User: ${process.env.POSTGRES_USER}`);
    console.log(`Database: ${process.env.POSTGRES_DATABASE}`);
    console.log(`Port: ${process.env.POSTGRES_PORT}`);
    
    const client = await pool.connect();
    console.log('✅ Connected to PostgreSQL successfully!');
    
    // Test a simple query
    const result = await client.query('SELECT NOW() as current_time');
    console.log('📅 Current time:', result.rows[0].current_time);
    
    client.release();
    await pool.end();
    return true;
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    await pool.end();
    return false;
  }
}

testConnection();
