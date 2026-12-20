import mongoose from 'mongoose';

const guardApplicationSchema = new mongoose.Schema(
  {
    applicationId: { type: String, required: true, unique: true, index: true },
    fullName: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    age: { type: Number, required: true, min: 18, max: 60 },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    education: { type: String, required: true, trim: true },
    experience: { type: String, required: true, trim: true },
    preferredLocation: { type: String, required: true, trim: true },
    photoUrl: { type: String, default: '' },
    photoPublicId: { type: String, default: '' },
    photoOriginalName: { type: String, default: '' },
    status: {
      type: String,
      enum: ['New', 'Under Review', 'Shortlisted', 'Selected', 'Rejected'],
      default: 'New',
      index: true,
    },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

export const GuardApplication = mongoose.model('GuardApplication', guardApplicationSchema);
