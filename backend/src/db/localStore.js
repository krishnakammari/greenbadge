import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../../data');
const DATA_FILE = path.join(DATA_DIR, 'greenbadge-local.json');

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function emptyStore() {
  return {
    admins: [],
    guards: [],
    clients: [],
    contacts: [],
  };
}

export function readLocalStore() {
  ensureDir();
  if (!fs.existsSync(DATA_FILE)) {
    const initial = emptyStore();
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2));
    return initial;
  }
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  } catch {
    return emptyStore();
  }
}

export function writeLocalStore(data) {
  ensureDir();
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

export function makeId() {
  return crypto.randomBytes(12).toString('hex');
}

export function matchesSearch(item, search, fields) {
  if (!search) return true;
  const q = search.toLowerCase().trim();
  return fields.some((field) => String(item[field] || '').toLowerCase().includes(q));
}

export function sortByNewest(items) {
  return [...items].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}
