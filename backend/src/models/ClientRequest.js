import mongoose from 'mongoose';

const clientRequestSchema = new mongoose.Schema(
  {
    requestId: { type: String, required: true, unique: true, index: true },
    companyName: { type: String, required: true, trim: true },
    contactPerson: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    location: { type: String, required: true, trim: true },
    serviceType: { type: String, required: true, trim: true },
    guardsRequired: { type: Number, required: true, min: 1, max: 500 },
    requestType: {
      type: String,
      enum: ['Quotation', 'Demo', 'Consultation', 'Immediate Deployment'],
      default: 'Quotation',
    },
    estimatedMonthlyINR: { type: Number, default: 0 },
    requirements: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Site Visit Scheduled', 'Proposal Sent', 'Confirmed', 'Closed'],
      default: 'New',
      index: true,
    },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

export const ClientRequest = mongoose.model('ClientRequest', clientRequestSchema);
