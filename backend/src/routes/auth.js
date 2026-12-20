import express from 'express';
import bcrypt from 'bcryptjs';
import { AdminUser } from '../models/AdminUser.js';
import { getDbMode } from '../db/connect.js';
import { readLocalStore } from '../db/localStore.js';
import { adminLoginSchema } from '../validators/schemas.js';
import { signAdminToken, requireAdminAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', async (req, res, next) => {
  try {
    const parsed = adminLoginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid credentials format.' });
    }

    const email = parsed.data.email.toLowerCase();
    const { password } = parsed.data;

    let admin = null;
    if (getDbMode() === 'mongo') {
      admin = await AdminUser.findOne({ email }).lean();
    } else {
      const store = readLocalStore();
      admin = store.admins.find((a) => a.email === email) || null;
    }

    if (!admin) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const match = await bcrypt.compare(password, admin.passwordHash);
    if (!match) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = signAdminToken(admin);
    return res.json({
      token,
      admin: {
        id: String(admin._id),
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
      dbMode: getDbMode(),
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/me', requireAdminAuth, (req, res) => {
  return res.json({ admin: req.admin, dbMode: getDbMode() });
});

export default router;
