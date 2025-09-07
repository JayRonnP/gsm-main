import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

async function testBeneficiariesAPI() {
  console.log('🧪 Testing Beneficiaries API Endpoints...\n');
  
  try {
    // Test 1: Health check
    console.log('1️⃣ Testing health check...');
    const healthResponse = await axios.get(`${API_BASE_URL}/health`);
    console.log('✅ Health check:', healthResponse.data.message);
    
    // Test 2: Get all beneficiaries
    console.log('\n2️⃣ Testing GET /api/beneficiaries...');
    const beneficiariesResponse = await axios.get(`${API_BASE_URL}/beneficiaries`);
    console.log('✅ Beneficiaries count:', beneficiariesResponse.data.data.length);
    console.log('📋 Sample beneficiary:', beneficiariesResponse.data.data[0]);
    
    // Test 3: Create new beneficiary
    console.log('\n3️⃣ Testing POST /api/beneficiaries...');
    const newBeneficiary = {
      name: 'Test User',
      age: 30,
      family_size: 4,
      address: 'Test Address, Test City',
      contact_number: '09123456789',
      notes: 'Test beneficiary',
      zone: 'North Caloocan'
    };
    
    const createResponse = await axios.post(`${API_BASE_URL}/beneficiaries`, newBeneficiary);
    console.log('✅ Created beneficiary:', createResponse.data.data.name);
    const newId = createResponse.data.data.id;
    
    // Test 4: Get specific beneficiary
    console.log('\n4️⃣ Testing GET /api/beneficiaries/:id...');
    const getResponse = await axios.get(`${API_BASE_URL}/beneficiaries/${newId}`);
    console.log('✅ Retrieved beneficiary:', getResponse.data.data.name);
    
    // Test 5: Update beneficiary
    console.log('\n5️⃣ Testing PUT /api/beneficiaries/:id...');
    const updateData = { ...newBeneficiary, name: 'Updated Test User' };
    const updateResponse = await axios.put(`${API_BASE_URL}/beneficiaries/${newId}`, updateData);
    console.log('✅ Updated beneficiary:', updateResponse.data.data.name);
    
    // Test 6: Search beneficiaries
    console.log('\n6️⃣ Testing GET /api/beneficiaries/search/:term...');
    const searchResponse = await axios.get(`${API_BASE_URL}/beneficiaries/search/Test`);
    console.log('✅ Search results:', searchResponse.data.data.length, 'found');
    
    // Test 7: Get beneficiaries by zone
    console.log('\n7️⃣ Testing GET /api/beneficiaries/zone/:zone...');
    const zoneResponse = await axios.get(`${API_BASE_URL}/beneficiaries/zone/North Caloocan`);
    console.log('✅ Zone results:', zoneResponse.data.data.length, 'beneficiaries in North Caloocan');
    
    // Test 8: Delete beneficiary
    console.log('\n8️⃣ Testing DELETE /api/beneficiaries/:id...');
    const deleteResponse = await axios.delete(`${API_BASE_URL}/beneficiaries/${newId}`);
    console.log('✅ Deleted beneficiary:', deleteResponse.data.data.name);
    
    console.log('\n🎉 All API tests passed successfully!');
    
  } catch (error) {
    console.error('❌ API test failed:', error.response?.data || error.message);
  }
}

// Run the tests
testBeneficiariesAPI();
