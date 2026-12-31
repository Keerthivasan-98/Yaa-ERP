// The words of the emails that the forms send. No imports here: scripts/cpanel.mjs also hands these words to the PHP version.
type Form = 'contact' | 'demo' | 'trial' | 'pricing';

/** What a message is, in its subject and heading. */
export const SUBJECT: Record<Form, string> = {
  contact: 'Message',
  demo: 'Demo request',
  trial: 'Free trial request',
  pricing: 'Price request',
};

/** The first line of the message to the team: what this person wants, and what to do about it. */
export const TODO: Record<Form, string> = {
  contact: 'Someone wrote to us from the website. Answer by phone, or reply to this email.',
  demo: 'Someone wants a demo. Call to fix a time, and prepare what they chose.',
  trial: 'Someone wants the 7-day free trial. Call to help them set up their account.',
  pricing: 'Someone asked for prices. Call, or reply to this email with a quote.',
};

/** What the visitor’s choices above the form are called. */
export const CHOSEN: Record<Form, string> = {
  contact: 'About',
  demo: 'Wants to see',
  trial: 'Wants to try',
  pricing: 'Business size',
};

/** What the confirmation says, for each of the two forms that send one. */
export const CONFIRM = {
  demo: {
    subject: 'We’ve received your demo request',
    lead: 'We’ve received your demo request.',
    call: 'to fix a time.',
    list: 'Your demo plan',
    next: [
      'We call you and agree on a time.',
      'You pick one real sale, or one client, to use as the example.',
      'We go through your plan in YAA ERP together.',
      'You try it yourself, free for 7 days, before you decide.',
    ],
  },
  trial: {
    subject: 'We’ve received your free trial request',
    lead: 'We’ve received your request for a 7-day free trial.',
    call: 'to help you start.',
    list: 'What you want to try',
    next: [
      'We call you and help you set up your account.',
      'You make a bill or add a client of your own.',
      'You use YAA ERP free for 7 days, and then decide.',
    ],
  },
};
