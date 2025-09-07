import { query, testConnection, closePool } from './database.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: './config.env' });

async function createBeneficiariesTable() {
  console.log('🚀 Creating beneficiaries table in PostgreSQL...\n');
  
  try {
    // Test connection first
    const isConnected = await testConnection();
    if (!isConnected) {
      console.log('❌ Cannot connect to database. Please check your configuration.');
      return;
    }

    // Create beneficiaries table
    console.log('📋 Creating beneficiaries table...');
    await query(`
      CREATE TABLE IF NOT EXISTS beneficiaries (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        age INTEGER NOT NULL CHECK (age > 0 AND age < 120),
        family_size INTEGER NOT NULL CHECK (family_size > 0),
        address TEXT NOT NULL,
        contact_number VARCHAR(20) NOT NULL,
        last_distribution DATE,
        notes TEXT,
        zone VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Beneficiaries table created successfully!');

    // Insert sample data
    console.log('📝 Inserting sample beneficiaries data...');
    const sampleData = [
      {
        name: 'Juan Dela Cruz',
        age: 45,
        family_size: 5,
        address: '123 Barangay 1, North Caloocan City',
        contact_number: '09123456789',
        last_distribution: '2024-01-15',
        notes: 'Family with 3 children, needs food assistance',
        zone: 'North Caloocan'
      },
      {
        name: 'Maria Santos',
        age: 38,
        family_size: 4,
        address: '456 Barangay 2, South Caloocan City',
        contact_number: '09234567890',
        last_distribution: '2024-01-10',
        notes: 'Single mother, elderly parent included',
        zone: 'South Caloocan'
      },
      {
        name: 'Pedro Rodriguez',
        age: 52,
        family_size: 6,
        address: '789 Barangay 3, North Caloocan City',
        contact_number: '09345678901',
        last_distribution: '2024-01-20',
        notes: 'Disabled veteran, needs medical assistance',
        zone: 'North Caloocan'
      },
      {
        name: 'Ana Garcia',
        age: 29,
        family_size: 3,
        address: '321 Barangay 4, North Caloocan City',
        contact_number: '09456789012',
        last_distribution: '2024-01-12',
        notes: 'Pregnant, needs nutritional support',
        zone: 'North Caloocan'
      },
      {
        name: 'Carlos Mendoza',
        age: 41,
        family_size: 7,
        address: '654 Barangay 5, North Caloocan City',
        contact_number: '09567890123',
        last_distribution: '2024-01-18',
        notes: 'Large family, construction worker',
        zone: 'North Caloocan'
      },
      {
        name: 'Rosa Flores',
        age: 35,
        family_size: 4,
        address: '987 Barangay 6, South Caloocan City',
        contact_number: '09678901234',
        last_distribution: '2024-01-14',
        notes: 'Teacher, lost job due to pandemic',
        zone: 'South Caloocan'
      },
      {
        name: 'Miguel Torres',
        age: 48,
        family_size: 5,
        address: '147 Barangay 7, South Caloocan City',
        contact_number: '09789012345',
        last_distribution: '2024-01-16',
        notes: 'Driver, family of 5',
        zone: 'South Caloocan'
      },
      {
        name: 'Elena Ramos',
        age: 42,
        family_size: 3,
        address: '258 Barangay 8, South Caloocan City',
        contact_number: '09890123456',
        last_distribution: '2024-01-11',
        notes: 'Widow with 2 children',
        zone: 'South Caloocan'
      }
    ];

    for (const beneficiary of sampleData) {
      await query(`
        INSERT INTO beneficiaries (name, age, family_size, address, contact_number, last_distribution, notes, zone) 
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        ON CONFLICT DO NOTHING
      `, [
        beneficiary.name,
        beneficiary.age,
        beneficiary.family_size,
        beneficiary.address,
        beneficiary.contact_number,
        beneficiary.last_distribution,
        beneficiary.notes,
        beneficiary.zone
      ]);
    }
    console.log('✅ Sample data inserted successfully!');

    // Verify the table
    console.log('🔍 Verifying table structure...');
    const result = await query(`
      SELECT column_name, data_type, is_nullable 
      FROM information_schema.columns 
      WHERE table_name = 'beneficiaries' 
      ORDER BY ordinal_position
    `);
    
    console.log('\n📊 Table Structure:');
    console.table(result.rows);

    // Show sample data
    const beneficiaries = await query('SELECT * FROM beneficiaries ORDER BY id');
    console.log('\n👥 Sample Beneficiaries:');
    console.table(beneficiaries.rows);

    console.log('\n🎉 Beneficiaries table setup completed successfully!');

  } catch (error) {
    console.error('❌ Error setting up beneficiaries table:', error.message);
  } finally {
    await closePool();
  }
}

// Run the setup
createBeneficiariesTable();
