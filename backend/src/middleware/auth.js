import jwt from 'jsonwebtoken';

const JWT_SECRET = () => process.env.JWT_SECRET || 'greenbadge_dev_jwt_secret_change_in_production_2026';

export function signAdminToken(admin) {
  return jwt.sign(
    { id: String(admin._id), email: admin.email, name: admin.name, role: admin.role },
    JWT_SECRET(),
    { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
  );
}

export function requireAdminAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Authentication required. Please sign in.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET());
    req.admin = decoded;
    return next();
  } catch {
    return res.status(401).json({ error: 'Session expired or invalid token. Please sign in again.' });
  }
}
