import mongoose from 'mongoose';

const contactMessageSchema = new mongoose.Schema(
  {
    ticketId: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    subject: { type: String, required: true, trim: true },
    channel: {
      type: String,
      enum: ['Contact Form', 'Support Desk', 'WhatsApp Callback'],
      default: 'Contact Form',
    },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['Open', 'In Progress', 'Resolved'],
      default: 'Open',
      index: true,
    },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

export const ContactMessage = mongoose.model('ContactMessage', contactMessageSchema);
