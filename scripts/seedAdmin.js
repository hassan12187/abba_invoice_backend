require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/invoice_db';

async function seed() {
  await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  const email = process.env.ADMIN_EMAIL || 'admin@example.com';
  const password = process.env.ADMIN_PASSWORD || 'password';
  let user = await User.findOne({ email });
  if (user) { console.log('Admin exists'); process.exit(0); }
  user = new User({ name: 'Admin', email, password, role: 'admin' });
  await user.save();
  console.log('Admin user created:', email);
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
