const bcrypt = require('bcrypt');
const { Pool } = require('pg');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function createTestUser() {
  const phone = '+1234567890';
  const password = 'testpass123';
  const email = 'test@pharmahistory.com';

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuidv4();

    await pool.query(
      'INSERT INTO users (id, phone, email, password) VALUES ($1, $2, $3, $4)',
      [userId, phone, email, hashedPassword]
    );
    
    console.log('✅ Test user created successfully!');
    console.log('Phone:', phone);
    console.log('Password:', password);
  } catch (error) {
    if (error.code === '23505') {
      console.log('⚠️  User already exists');
    } else {
      console.error('❌ Error:', error.message);
    }
  }
  
  await pool.end();
  process.exit(0);
}

createTestUser();
