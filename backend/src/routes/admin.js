import express from 'express';
import { GuardApplication } from '../models/GuardApplication.js';
import { ClientRequest } from '../models/ClientRequest.js';
import { ContactMessage } from '../models/ContactMessage.js';
import { getDbMode } from '../db/connect.js';
import { readLocalStore, writeLocalStore, matchesSearch, sortByNewest } from '../db/localStore.js';
import { requireAdminAuth } from '../middleware/auth.js';
import { deleteStoredPhoto } from '../middleware/upload.js';
import {
  guardStatusUpdateSchema,
  clientStatusUpdateSchema,
  contactStatusUpdateSchema,
} from '../validators/schemas.js';

const router = express.Router();
router.use(requireAdminAuth);

function countByStatus(list) {
  return list.reduce((acc, item) => {
    const key = item.status || 'Unknown';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
}

// Dashboard KPIs & Overview
router.get('/stats', async (_req, res, next) => {
  try {
    let guards = [];
    let clients = [];
    let contacts = [];

    if (getDbMode() === 'mongo') {
      [guards, clients, contacts] = await Promise.all([
        GuardApplication.find().sort({ createdAt: -1 }).lean(),
        ClientRequest.find().sort({ createdAt: -1 }).lean(),
        ContactMessage.find().sort({ createdAt: -1 }).lean(),
      ]);
    } else {
      const store = readLocalStore();
      guards = sortByNewest(store.guards);
      clients = sortByNewest(store.clients);
      contacts = sortByNewest(store.contacts);
    }

    const totalGuardsRequested = clients.reduce((sum, c) => sum + (Number(c.guardsRequired) || 0), 0);
    const pipelineValueINR = clients
      .filter((c) => c.status !== 'Closed')
      .reduce((sum, c) => sum + (Number(c.estimatedMonthlyINR) || 0), 0);

    return res.json({
      dbMode: getDbMode(),
      totals: {
        guardApplications: guards.length,
        newGuards: guards.filter((g) => g.status === 'New').length,
        shortlistedOrSelected: guards.filter((g) => ['Shortlisted', 'Selected'].includes(g.status)).length,
        clientRequests: clients.length,
        newClients: clients.filter((c) => c.status === 'New').length,
        totalGuardsRequested,
        pipelineValueINR,
        contactEnquiries: contacts.length,
        openEnquiries: contacts.filter((m) => m.status !== 'Resolved').length,
      },
      breakdowns: {
        guards: countByStatus(guards),
        clients: countByStatus(clients),
        contacts: countByStatus(contacts),
      },
      recent: {
        guards: guards.slice(0, 4),
        clients: clients.slice(0, 4),
        contacts: contacts.slice(0, 4),
      },
    });
  } catch (err) {
    return next(err);
  }
});

// --- GUARDS ---
router.get('/guards', async (req, res, next) => {
  try {
    const { status, search } = req.query;
    if (getDbMode() === 'mongo') {
      const query = {};
      if (status && status !== 'All') query.status = status;
      if (search) {
        const rx = new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
        query.$or = [
          { fullName: rx },
          { applicationId: rx },
          { mobile: rx },
          { email: rx },
          { preferredLocation: rx },
          { city: rx },
        ];
      }
      const items = await GuardApplication.find(query).sort({ createdAt: -1 }).lean();
      return res.json({ items });
    }

    const store = readLocalStore();
    let items = sortByNewest(store.guards);
    if (status && status !== 'All') items = items.filter((g) => g.status === status);
    items = items.filter((g) =>
      matchesSearch(g, search, ['fullName', 'applicationId', 'mobile', 'email', 'preferredLocation', 'city', 'education'])
    );
    return res.json({ items });
  } catch (err) {
    return next(err);
  }
});

router.patch('/guards/:id', async (req, res, next) => {
  try {
    const parsed = guardStatusUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid update.' });
    }
    const update = {};
    if (parsed.data.status !== undefined) update.status = parsed.data.status;
    if (parsed.data.notes !== undefined) update.notes = parsed.data.notes;

    if (getDbMode() === 'mongo') {
      const updated = await GuardApplication.findByIdAndUpdate(req.params.id, update, { new: true }).lean();
      if (!updated) return res.status(404).json({ error: 'Guard application not found.' });
      return res.json({ item: updated });
    }

    const store = readLocalStore();
    const idx = store.guards.findIndex((g) => g._id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Guard application not found.' });
    store.guards[idx] = { ...store.guards[idx], ...update, updatedAt: new Date().toISOString() };
    writeLocalStore(store);
    return res.json({ item: store.guards[idx] });
  } catch (err) {
    return next(err);
  }
});

router.delete('/guards/:id', async (req, res, next) => {
  try {
    if (getDbMode() === 'mongo') {
      const deleted = await GuardApplication.findByIdAndDelete(req.params.id).lean();
      if (!deleted) return res.status(404).json({ error: 'Guard application not found.' });
      await deleteStoredPhoto(deleted.photoUrl, deleted.photoPublicId);
      return res.json({ deleted: true });
    }

    const store = readLocalStore();
    const target = store.guards.find((g) => g._id === req.params.id);
    if (!target) return res.status(404).json({ error: 'Guard application not found.' });
    store.guards = store.guards.filter((g) => g._id !== req.params.id);
    writeLocalStore(store);
    await deleteStoredPhoto(target.photoUrl, target.photoPublicId);
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
});

// --- CLIENTS ---
router.get('/clients', async (req, res, next) => {
  try {
    const { status, search } = req.query;
    if (getDbMode() === 'mongo') {
      const query = {};
      if (status && status !== 'All') query.status = status;
      if (search) {
        const rx = new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
        query.$or = [
          { companyName: rx },
          { contactPerson: rx },
          { requestId: rx },
          { mobile: rx },
          { email: rx },
          { location: rx },
          { serviceType: rx },
        ];
      }
      const items = await ClientRequest.find(query).sort({ createdAt: -1 }).lean();
      return res.json({ items });
    }

    const store = readLocalStore();
    let items = sortByNewest(store.clients);
    if (status && status !== 'All') items = items.filter((c) => c.status === status);
    items = items.filter((c) =>
      matchesSearch(c, search, ['companyName', 'contactPerson', 'requestId', 'mobile', 'email', 'location', 'serviceType', 'requestType'])
    );
    return res.json({ items });
  } catch (err) {
    return next(err);
  }
});

router.patch('/clients/:id', async (req, res, next) => {
  try {
    const parsed = clientStatusUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid update.' });
    }
    const update = {};
    if (parsed.data.status !== undefined) update.status = parsed.data.status;
    if (parsed.data.notes !== undefined) update.notes = parsed.data.notes;

    if (getDbMode() === 'mongo') {
      const updated = await ClientRequest.findByIdAndUpdate(req.params.id, update, { new: true }).lean();
      if (!updated) return res.status(404).json({ error: 'Client request not found.' });
      return res.json({ item: updated });
    }

    const store = readLocalStore();
    const idx = store.clients.findIndex((c) => c._id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Client request not found.' });
    store.clients[idx] = { ...store.clients[idx], ...update, updatedAt: new Date().toISOString() };
    writeLocalStore(store);
    return res.json({ item: store.clients[idx] });
  } catch (err) {
    return next(err);
  }
});

router.delete('/clients/:id', async (req, res, next) => {
  try {
    if (getDbMode() === 'mongo') {
      const deleted = await ClientRequest.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ error: 'Client request not found.' });
      return res.json({ deleted: true });
    }

    const store = readLocalStore();
    const before = store.clients.length;
    store.clients = store.clients.filter((c) => c._id !== req.params.id);
    if (store.clients.length === before) return res.status(404).json({ error: 'Client request not found.' });
    writeLocalStore(store);
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
});

// --- CONTACTS / SUPPORT ENQUIRIES ---
router.get('/contacts', async (req, res, next) => {
  try {
    const { status, search } = req.query;
    if (getDbMode() === 'mongo') {
      const query = {};
      if (status && status !== 'All') query.status = status;
      if (search) {
        const rx = new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
        query.$or = [{ name: rx }, { ticketId: rx }, { mobile: rx }, { email: rx }, { subject: rx }, { message: rx }];
      }
      const items = await ContactMessage.find(query).sort({ createdAt: -1 }).lean();
      return res.json({ items });
    }

    const store = readLocalStore();
    let items = sortByNewest(store.contacts);
    if (status && status !== 'All') items = items.filter((m) => m.status === status);
    items = items.filter((m) =>
      matchesSearch(m, search, ['name', 'ticketId', 'mobile', 'email', 'subject', 'channel', 'message'])
    );
    return res.json({ items });
  } catch (err) {
    return next(err);
  }
});

router.patch('/contacts/:id', async (req, res, next) => {
  try {
    const parsed = contactStatusUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid update.' });
    }
    const update = {};
    if (parsed.data.status !== undefined) update.status = parsed.data.status;
    if (parsed.data.notes !== undefined) update.notes = parsed.data.notes;

    if (getDbMode() === 'mongo') {
      const updated = await ContactMessage.findByIdAndUpdate(req.params.id, update, { new: true }).lean();
      if (!updated) return res.status(404).json({ error: 'Enquiry not found.' });
      return res.json({ item: updated });
    }

    const store = readLocalStore();
    const idx = store.contacts.findIndex((m) => m._id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Enquiry not found.' });
    store.contacts[idx] = { ...store.contacts[idx], ...update, updatedAt: new Date().toISOString() };
    writeLocalStore(store);
    return res.json({ item: store.contacts[idx] });
  } catch (err) {
    return next(err);
  }
});

router.delete('/contacts/:id', async (req, res, next) => {
  try {
    if (getDbMode() === 'mongo') {
      const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ error: 'Enquiry not found.' });
      return res.json({ deleted: true });
    }

    const store = readLocalStore();
    const before = store.contacts.length;
    store.contacts = store.contacts.filter((m) => m._id !== req.params.id);
    if (store.contacts.length === before) return res.status(404).json({ error: 'Enquiry not found.' });
    writeLocalStore(store);
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
});

export default router;
