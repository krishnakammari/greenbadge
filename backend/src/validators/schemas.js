import { z } from 'zod';

const indianMobileRegex = /^(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;

export function normalizeIndianMobile(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  const ten = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  if (ten.length === 10) {
    return `+91 ${ten.slice(0, 5)} ${ten.slice(5)}`;
  }
  return String(raw || '').trim();
}

export const guardRegistrationSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(100),
  mobile: z.string().trim().regex(indianMobileRegex, 'Enter a valid 10-digit Indian mobile number (+91)'),
  email: z.string().trim().email('Enter a valid email address'),
  age: z.coerce.number().int().min(18, 'Minimum age is 18 years (PSARA norm)').max(60, 'Maximum age is 60 years'),
  address: z.string().trim().min(5, 'Please enter your complete address').max(300),
  city: z.string().trim().min(2, 'Please enter your city / area').max(100).default('Hyderabad'),
  education: z.string().trim().min(2, 'Select your education qualification').max(100),
  experience: z.string().trim().min(2, 'Select your experience level').max(100),
  preferredLocation: z.string().trim().min(2, 'Select a preferred job location').max(120),
});

export const clientRegistrationSchema = z.object({
  companyName: z.string().trim().min(2, 'Company or organization name is required').max(150),
  contactPerson: z.string().trim().min(2, 'Contact person name is required').max(100),
  mobile: z.string().trim().regex(indianMobileRegex, 'Enter a valid 10-digit Indian mobile number (+91)'),
  email: z.string().trim().email('Enter a valid email address'),
  location: z.string().trim().min(2, 'Site location is required').max(150),
  serviceType: z.string().trim().min(3, 'Please select a security service type').max(120),
  guardsRequired: z.coerce.number().int().min(1, 'At least 1 guard is required').max(500, 'Contact us directly for 500+ deployments'),
  requestType: z
    .enum(['Quotation', 'Demo', 'Consultation', 'Immediate Deployment'])
    .default('Quotation'),
  requirements: z.string().trim().max(1500).optional().default(''),
});

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2, 'Name is required').max(100),
  mobile: z.string().trim().regex(indianMobileRegex, 'Enter a valid 10-digit Indian mobile number (+91)'),
  email: z.string().trim().email('Enter a valid email address'),
  subject: z.string().trim().min(3, 'Subject is required').max(150),
  channel: z.enum(['Contact Form', 'Support Desk', 'WhatsApp Callback']).optional().default('Contact Form'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(2000),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email('Valid email is required'),
  password: z.string().min(1, 'Password is required'),
});

export const guardStatusUpdateSchema = z.object({
  status: z.enum(['New', 'Under Review', 'Shortlisted', 'Selected', 'Rejected']).optional(),
  notes: z.string().max(1000).optional(),
});

export const clientStatusUpdateSchema = z.object({
  status: z.enum(['New', 'Contacted', 'Site Visit Scheduled', 'Proposal Sent', 'Confirmed', 'Closed']).optional(),
  notes: z.string().max(1000).optional(),
});

export const contactStatusUpdateSchema = z.object({
  status: z.enum(['Open', 'In Progress', 'Resolved']).optional(),
  notes: z.string().max(1000).optional(),
});
