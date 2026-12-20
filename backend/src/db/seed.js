import 'dotenv/config';
import { connectDatabase, getDbMode } from './connect.js';

async function run() {
  await connectDatabase();
  console.log(`Seed complete using mode: ${getDbMode()}`);
  process.exit(0);
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
