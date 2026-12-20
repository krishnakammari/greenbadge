import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { AdminUser } from '../models/AdminUser.js';
import { GuardApplication } from '../models/GuardApplication.js';
import { ClientRequest } from '../models/ClientRequest.js';
import { ContactMessage } from '../models/ContactMessage.js';
import { sampleGuards, sampleClients, sampleContacts } from './sampleData.js';
import { readLocalStore, writeLocalStore, makeId } from './localStore.js';

let dbMode = 'local'; // 'mongo' | 'local'

export function getDbMode() {
  return dbMode;
}

export async function connectDatabase() {
  const uri = (process.env.MONGO_URI || '').trim();

  if (uri) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
      dbMode = 'mongo';
      console.log('✓ Connected to MongoDB successfully');
      await ensureSeededMongo();
      return;
    } catch (err) {
      console.warn(`⚠ MongoDB connection failed (${err.message}).`);
      console.warn('  Falling back to persistent local JSON store at backend/data/greenbadge-local.json');
    }
  } else {
    console.log('ℹ MONGO_URI not set — using persistent local JSON store (backend/data/greenbadge-local.json)');
    console.log('  Add your MongoDB Atlas or local MongoDB URI to backend/.env anytime to switch to MongoDB.');
  }

  dbMode = 'local';
  await ensureSeededLocal();
}

export async function ensureSeededMongo() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@greenbadge.in').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'GreenBadge@2026';
  const adminName = process.env.ADMIN_NAME || 'Rajeshwar Reddy';

  const existingAdmin = await AdminUser.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await AdminUser.create({ name: adminName, email: adminEmail, passwordHash, role: 'superadmin' });
    console.log(`✓ Seeded admin account: ${adminEmail}`);
  }

  const guardCount = await GuardApplication.countDocuments();
  if (guardCount === 0) {
    await GuardApplication.insertMany(sampleGuards);
    console.log(`✓ Seeded ${sampleGuards.length} sample guard applications`);
  }

  const clientCount = await ClientRequest.countDocuments();
  if (clientCount === 0) {
    await ClientRequest.insertMany(sampleClients);
    console.log(`✓ Seeded ${sampleClients.length} sample client requests`);
  }

  const contactCount = await ContactMessage.countDocuments();
  if (contactCount === 0) {
    await ContactMessage.insertMany(sampleContacts);
    console.log(`✓ Seeded ${sampleContacts.length} sample contact enquiries`);
  }
}

export async function ensureSeededLocal() {
  const store = readLocalStore();
  let changed = false;

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@greenbadge.in').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'GreenBadge@2026';
  const adminName = process.env.ADMIN_NAME || 'Rajeshwar Reddy';

  if (!store.admins.some((a) => a.email === adminEmail)) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    const now = new Date().toISOString();
    store.admins.push({
      _id: makeId(),
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'superadmin',
      createdAt: now,
      updatedAt: now,
    });
    changed = true;
    console.log(`✓ Seeded local admin account: ${adminEmail}`);
  }

  if (store.guards.length === 0) {
    store.guards = sampleGuards.map((g) => ({ _id: makeId(), ...g }));
    changed = true;
    console.log(`✓ Seeded ${store.guards.length} sample guard applications`);
  }

  if (store.clients.length === 0) {
    store.clients = sampleClients.map((c) => ({ _id: makeId(), ...c }));
    changed = true;
    console.log(`✓ Seeded ${store.clients.length} sample client requests`);
  }

  if (store.contacts.length === 0) {
    store.contacts = sampleContacts.map((m) => ({ _id: makeId(), ...m }));
    changed = true;
    console.log(`✓ Seeded ${store.contacts.length} sample contact enquiries`);
  }

  if (changed) {
    writeLocalStore(store);
  }
}
