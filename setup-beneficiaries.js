import { query, testConnection } from './database.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: './config.env' });

async function setupBeneficiaries() {
  try {
    console.log('🚀 Setting up beneficiaries database...');
    
    // Test connection first
    const isConnected = await testConnection();
    if (!isConnected) {
      console.error('❌ Database connection failed. Please check your PostgreSQL connection.');
      process.exit(1);
    }

    // Create beneficiaries table
    console.log('📋 Creating beneficiaries table...');
    await query(`
      CREATE TABLE IF NOT EXISTS beneficiaries (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        age INTEGER NOT NULL,
        family_size INTEGER NOT NULL,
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
    console.log('📝 Inserting sample data...');
    const sampleData = [
      {
        name: 'Maria Santos',
        age: 45,
        family_size: 5,
        address: 'Barangay San Jose, North Caloocan',
        contact_number: '0917-123-4567',
        last_distribution: '2024-01-15',
        notes: 'Family of 5, children ages 8, 12, 15',
        zone: 'North Caloocan'
      },
      {
        name: 'Pedro Cruz',
        age: 62,
        family_size: 2,
        address: 'Barangay Maligaya, South Caloocan',
        contact_number: '0923-456-7890',
        last_distribution: '2024-01-14',
        notes: 'Lives with disabled wife',
        zone: 'South Caloocan'
      },
      {
        name: 'Ana Rodriguez',
        age: 38,
        family_size: 4,
        address: 'Barangay Bagong Silang, North Caloocan',
        contact_number: '0918-789-0123',
        last_distribution: '2024-01-16',
        notes: 'Single mother with 3 children',
        zone: 'North Caloocan'
      },
      {
        name: 'Juan Dela Cruz',
        age: 55,
        family_size: 3,
        address: 'Barangay Poblacion, South Caloocan',
        contact_number: '0927-345-6789',
        last_distribution: '2024-01-13',
        notes: 'Senior citizen with health issues',
        zone: 'South Caloocan'
      }
    ];

    for (const beneficiary of sampleData) {
      await query(
        `INSERT INTO beneficiaries (name, age, family_size, address, contact_number, last_distribution, notes, zone) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [beneficiary.name, beneficiary.age, beneficiary.family_size, beneficiary.address, 
         beneficiary.contact_number, beneficiary.last_distribution, beneficiary.notes, beneficiary.zone]
      );
    }
    console.log('✅ Sample data inserted successfully!');

    // Verify data
    const result = await query('SELECT COUNT(*) as count FROM beneficiaries');
    console.log(`📊 Total beneficiaries in database: ${result.rows[0].count}`);

    console.log('🎉 Beneficiaries database setup completed successfully!');
    console.log('💡 You can now start your server with: npm run dev:server');
    console.log('🌐 Then visit your React app to see the real data!');

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    process.exit(1);
  }
}

// Run the setup
setupBeneficiaries();
