import express from 'express';
import { ClientRequest } from '../models/ClientRequest.js';
import { getDbMode } from '../db/connect.js';
import { readLocalStore, writeLocalStore, makeId } from '../db/localStore.js';
import { estimateMonthlyINR } from '../db/sampleData.js';
import { clientRegistrationSchema, normalizeIndianMobile } from '../validators/schemas.js';

const router = express.Router();

function makeRequestId(count) {
  const num = 2001 + count + Math.floor(Math.random() * 50);
  return `GBC-2026-${num}`;
}

router.post('/', async (req, res, next) => {
  try {
    const parsed = clientRegistrationSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Please check the form fields.',
        issues: parsed.error.issues,
      });
    }

    const data = parsed.data;
    const mobile = normalizeIndianMobile(data.mobile);
    const estimatedMonthlyINR = estimateMonthlyINR(data.serviceType, data.guardsRequired);

    if (getDbMode() === 'mongo') {
      const count = await ClientRequest.countDocuments();
      const created = await ClientRequest.create({
        requestId: makeRequestId(count),
        companyName: data.companyName,
        contactPerson: data.contactPerson,
        mobile,
        email: data.email,
        location: data.location,
        serviceType: data.serviceType,
        guardsRequired: data.guardsRequired,
        requestType: data.requestType,
        estimatedMonthlyINR,
        requirements: data.requirements,
        status: 'New',
      });

      return res.status(201).json({
        message: 'Thank you! Our Hyderabad operations team will contact you within 2 business hours.',
        requestId: created.requestId,
        estimatedMonthlyINR,
        record: created,
      });
    }

    const store = readLocalStore();
    const now = new Date().toISOString();
    const record = {
      _id: makeId(),
      requestId: makeRequestId(store.clients.length),
      companyName: data.companyName,
      contactPerson: data.contactPerson,
      mobile,
      email: data.email.toLowerCase(),
      location: data.location,
      serviceType: data.serviceType,
      guardsRequired: data.guardsRequired,
      requestType: data.requestType,
      estimatedMonthlyINR,
      requirements: data.requirements,
      status: 'New',
      notes: '',
      createdAt: now,
      updatedAt: now,
    };
    store.clients.unshift(record);
    writeLocalStore(store);

    return res.status(201).json({
      message: 'Thank you! Our Hyderabad operations team will contact you within 2 business hours.',
      requestId: record.requestId,
      estimatedMonthlyINR,
      record,
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
