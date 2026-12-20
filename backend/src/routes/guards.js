import express from 'express';
import { GuardApplication } from '../models/GuardApplication.js';
import { getDbMode } from '../db/connect.js';
import { readLocalStore, writeLocalStore, makeId } from '../db/localStore.js';
import { guardRegistrationSchema, normalizeIndianMobile } from '../validators/schemas.js';
import { uploadGuardPhoto, persistPhoto } from '../middleware/upload.js';

const router = express.Router();

function makeApplicationId(count) {
  const num = 1001 + count + Math.floor(Math.random() * 50);
  return `GBG-2026-${num}`;
}

router.post('/', (req, res, next) => {
  uploadGuardPhoto(req, res, async (uploadErr) => {
    if (uploadErr) {
      return res.status(400).json({ error: uploadErr.message || 'Photo upload failed.' });
    }

    try {
      const parsed = guardRegistrationSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          error: parsed.error.issues[0]?.message || 'Please check the form fields.',
          issues: parsed.error.issues,
        });
      }

      const photoMeta = await persistPhoto(req.file || null);
      const data = parsed.data;
      const mobile = normalizeIndianMobile(data.mobile);

      if (getDbMode() === 'mongo') {
        const count = await GuardApplication.countDocuments();
        const applicationId = makeApplicationId(count);
        const created = await GuardApplication.create({
          applicationId,
          fullName: data.fullName,
          mobile,
          email: data.email,
          age: data.age,
          address: data.address,
          city: data.city,
          education: data.education,
          experience: data.experience,
          preferredLocation: data.preferredLocation,
          photoUrl: photoMeta.url,
          photoPublicId: photoMeta.publicId,
          photoOriginalName: photoMeta.originalName,
          status: 'New',
        });
        return res.status(201).json({
          message: 'Your security guard registration has been submitted successfully.',
          applicationId: created.applicationId,
          record: created,
        });
      }

      const store = readLocalStore();
      const now = new Date().toISOString();
      const record = {
        _id: makeId(),
        applicationId: makeApplicationId(store.guards.length),
        fullName: data.fullName,
        mobile,
        email: data.email.toLowerCase(),
        age: data.age,
        address: data.address,
        city: data.city,
        education: data.education,
        experience: data.experience,
        preferredLocation: data.preferredLocation,
        photoUrl: photoMeta.url,
        photoPublicId: photoMeta.publicId,
        photoOriginalName: photoMeta.originalName,
        status: 'New',
        notes: '',
        createdAt: now,
        updatedAt: now,
      };
      store.guards.unshift(record);
      writeLocalStore(store);

      return res.status(201).json({
        message: 'Your security guard registration has been submitted successfully.',
        applicationId: record.applicationId,
        record,
      });
    } catch (err) {
      return next(err);
    }
  });
});

export default router;
