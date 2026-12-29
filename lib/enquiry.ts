import { z } from 'zod';

export const enquirySchema = z.object({
  form: z.enum(['demo', 'contact', 'pricing']),
  name: z.string().trim().min(2, 'Enter your name').max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ]{10,15}$/, 'Enter a phone number with at least 10 digits'),
  email: z.union([z.literal(''), z.email('Enter an email like name@example.com')]),
  business: z.string().trim().max(150),
  message: z.string().trim().max(2000),
  /** What the visitor picked above the fields: things to see, a subject, or the size of the business. */
  topics: z.array(z.string().max(60)).max(12).default([]),
});

export type Enquiry = z.infer<typeof enquirySchema>;
