// Create this file in your project root as test-db.js
import connectDB from './lib/mongoose.js';

async function testConnection() {
  try {
    console.log('Testing MongoDB connection...');
    await connectDB();
    console.log('✅ MongoDB connected successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  }
}

testConnection();