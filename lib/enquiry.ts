import { z } from 'zod';

/** These two get a confirmation by email, so they need an address. */
export const confirms = (form: string) => form === 'demo' || form === 'trial';

export const enquirySchema = z
  .object({
    form: z.enum(['demo', 'trial', 'contact', 'pricing']),
    name: z.string().trim().min(2, 'Enter your name').max(100),
    phone: z.string().regex(/^[0-9]{10}$/, 'Enter a 10-digit phone number'),
    email: z.union([z.literal(''), z.email('Enter an email like name@example.com')]),
    business: z.string().trim().max(150),
    message: z.string().trim().max(2000),
    /** What the visitor picked above the fields: things to see, a subject, or the size of the business. */
    topics: z.array(z.string().max(60)).max(12).default([]),
  })
  .refine((x) => x.email || !confirms(x.form), {
    path: ['email'],
    message: 'Enter your email, so we can confirm',
    // Together with the other mistakes, not after they are put right.
    when: ({ value }) => typeof value === 'object' && value !== null,
  });

export type Enquiry = z.infer<typeof enquirySchema>;
