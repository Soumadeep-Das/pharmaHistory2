import bcrypt from 'bcrypt';
import { query } from './src/config/database.js';
import { v4 as uuidv4 } from 'uuid';

async function createTestUser() {
  const phone = '+1234567890';
  const password = 'testpass123';
  const email = 'test@pharmahistory.com';

  const hashedPassword = await bcrypt.hash(password, 10);
  const userId = uuidv4();

  try {
    await query(
      'INSERT INTO users (id, phone, email, password) VALUES ($1, $2, $3, $4)',
      [userId, phone, email, hashedPassword]
    );
    console.log('✅ Test user created successfully!');
    console.log('Phone:', phone);
    console.log('Password:', password);
  } catch (error: any) {
    if (error.code === '23505') {
      console.log('⚠️  User already exists');
    } else {
      console.error('❌ Error:', error.message);
    }
  }
  process.exit(0);
}

createTestUser();
