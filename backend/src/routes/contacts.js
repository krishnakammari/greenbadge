import express from 'express';
import { ContactMessage } from '../models/ContactMessage.js';
import { getDbMode } from '../db/connect.js';
import { readLocalStore, writeLocalStore, makeId } from '../db/localStore.js';
import { contactMessageSchema, normalizeIndianMobile } from '../validators/schemas.js';

const router = express.Router();

function makeTicketId(count) {
  const num = 3001 + count + Math.floor(Math.random() * 50);
  return `GBT-2026-${num}`;
}

router.post('/', async (req, res, next) => {
  try {
    const parsed = contactMessageSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Please check the form fields.',
        issues: parsed.error.issues,
      });
    }

    const data = parsed.data;
    const mobile = normalizeIndianMobile(data.mobile);

    if (getDbMode() === 'mongo') {
      const count = await ContactMessage.countDocuments();
      const created = await ContactMessage.create({
        ticketId: makeTicketId(count),
        name: data.name,
        mobile,
        email: data.email,
        subject: data.subject,
        channel: data.channel,
        message: data.message,
        status: 'Open',
      });

      return res.status(201).json({
        message: 'Your message has been received. Our support team will reach out shortly.',
        ticketId: created.ticketId,
        record: created,
      });
    }

    const store = readLocalStore();
    const now = new Date().toISOString();
    const record = {
      _id: makeId(),
      ticketId: makeTicketId(store.contacts.length),
      name: data.name,
      mobile,
      email: data.email.toLowerCase(),
      subject: data.subject,
      channel: data.channel,
      message: data.message,
      status: 'Open',
      notes: '',
      createdAt: now,
      updatedAt: now,
    };
    store.contacts.unshift(record);
    writeLocalStore(store);

    return res.status(201).json({
      message: 'Your message has been received. Our support team will reach out shortly.',
      ticketId: record.ticketId,
      record,
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
