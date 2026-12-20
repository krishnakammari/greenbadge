import multer from 'multer';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { v2 as cloudinary } from 'cloudinary';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const UPLOADS_ROOT = path.resolve(__dirname, '../../uploads');
const PHOTOS_DIR = path.join(UPLOADS_ROOT, 'photos');

if (!fs.existsSync(PHOTOS_DIR)) {
  fs.mkdirSync(PHOTOS_DIR, { recursive: true });
}

export function isCloudinaryConfigured() {
  return Boolean(
    (process.env.CLOUDINARY_CLOUD_NAME || '').trim() &&
      (process.env.CLOUDINARY_API_KEY || '').trim() &&
      (process.env.CLOUDINARY_API_SECRET || '').trim()
  );
}

export function getStorageMode() {
  return isCloudinaryConfigured() ? 'cloudinary' : 'local';
}

function configureCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME.trim(),
    api_key: process.env.CLOUDINARY_API_KEY.trim(),
    api_secret: process.env.CLOUDINARY_API_SECRET.trim(),
    secure: true,
  });
}

function makeSafeFilename(originalname) {
  const ext = path.extname(originalname || '').toLowerCase();
  const safeExt = ['.jpg', '.jpeg', '.png', '.webp'].includes(ext) ? ext : '';
  return `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${safeExt}`;
}

const fileFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname || '').toLowerCase();
  if (file.fieldname === 'photo') {
    const okMime = ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype);
    const okExt = ['.jpg', '.jpeg', '.png', '.webp'].includes(ext);
    if (!okMime || !okExt) {
      return cb(new Error('Photo must be a JPG, PNG, or WEBP image.'));
    }
    return cb(null, true);
  }
  return cb(new Error('Unexpected upload field.'));
};

// Keep photos in memory so we can seamlessly route them to Cloudinary or local disk.
export const uploadGuardPhoto = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
}).single('photo');

function uploadBufferToCloudinary(buffer, options) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
      if (error) return reject(error);
      return resolve(result);
    });
    stream.end(buffer);
  });
}

/**
 * Persist an uploaded guard passport photo.
 * - Uses Cloudinary when CLOUDINARY_* env vars are configured.
 * - Falls back to local backend/uploads/photos/ disk storage otherwise.
 */
export async function persistPhoto(file) {
  if (!file) {
    return { url: '', publicId: '', originalName: '' };
  }

  const originalName = file.originalname || '';

  if (isCloudinaryConfigured()) {
    configureCloudinary();
    const baseName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}`;
    const result = await uploadBufferToCloudinary(file.buffer, {
      folder: 'greenbadge/photos',
      public_id: baseName,
      resource_type: 'image',
      transformation: [
        { width: 800, height: 800, crop: 'limit' },
        { quality: 'auto', fetch_format: 'auto' },
      ],
    });
    return {
      url: result.secure_url,
      publicId: result.public_id,
      originalName,
    };
  }

  // Local disk fallback
  const filename = makeSafeFilename(originalName);
  await fs.promises.writeFile(path.join(PHOTOS_DIR, filename), file.buffer);
  return {
    url: `/uploads/photos/${filename}`,
    publicId: '',
    originalName,
  };
}

/**
 * Best-effort cleanup of a guard photo from Cloudinary or local disk.
 */
export async function deleteStoredPhoto(url, publicId) {
  try {
    if (publicId && isCloudinaryConfigured()) {
      configureCloudinary();
      await cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
      return;
    }
    if (url && url.startsWith('/uploads/')) {
      const localPath = path.join(UPLOADS_ROOT, url.replace('/uploads/', ''));
      if (localPath.startsWith(UPLOADS_ROOT) && fs.existsSync(localPath)) {
        await fs.promises.unlink(localPath);
      }
    }
  } catch (err) {
    console.warn('[Storage cleanup warning] Could not delete photo:', err.message);
  }
}
