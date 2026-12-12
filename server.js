import config from './client/config/config.js';
import app from './server/express.js';
import mongoose from 'mongoose';
import User from './server/models/user.model.js';

const seedAdmin = async () => {
  const { adminEmail, adminPassword } = config;
  if (!adminEmail || !adminPassword || adminPassword.length < 8) {
    throw new Error('Set both ADMIN_EMAIL and ADMIN_PASSWORD (at least 8 characters).');
  }

  const existingAdmin = await User.findOne({ email: adminEmail });
  if (existingAdmin) {
    if (!existingAdmin.authenticate(adminPassword)) {
      throw new Error('ADMIN_EMAIL already exists with a different password.');
    }
    if (existingAdmin.role !== 'admin' || existingAdmin.isModified('hashed_password')) {
      existingAdmin.role = 'admin';
      await existingAdmin.save();
    }
    return;
  }

  const admin = new User({
    name: 'Portfolio Administrator',
    email: adminEmail,
    password: adminPassword,
    role: 'admin'
  });
  await admin.save();
  console.info('Seeded administrator account.');
};

const start = async () => {
  if (!config.mongoUri) {
    throw new Error('MONGODB_URI is required. Add it to the root .env file.');
  }
  if (!config.jwtSecret || config.jwtSecret.length < 32) {
    throw new Error('JWT_SECRET is required and must be at least 32 characters.');
  }
  if (!config.adminEmail || !config.adminPassword || config.adminPassword.length < 8) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD (at least 8 characters) are required.');
  }

  await mongoose.connect(config.mongoUri);
  console.info('Connected to the database.');
  await seedAdmin();

  app.get('/', (req, res) => {
    res.json({ message: 'Portfolio API is running.' });
  });
  await new Promise((resolve, reject) => {
    const server = app.listen(config.port);
    server.once('listening', resolve);
    server.once('error', reject);
  });
  console.info(`Server started on port ${config.port}.`);
};

start().catch(async (error) => {
  console.error('Application startup failed:', error);
  try {
    await mongoose.disconnect();
  } catch (disconnectError) {
    console.error('Could not close the database connection:', disconnectError.message);
  }
  process.exitCode = 1;
});