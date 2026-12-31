'use client';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { Check } from 'lucide-react';
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { TextLink } from '@/components/ui/links';
import { track } from '@/lib/analytics';
import type { Enquiry } from '@/lib/enquiry';
import { SITE } from '@/lib/site';

const EMPTY = { name: '', phone: '', email: '', business: '', message: '' };

type Values = typeof EMPTY;

/** What changes with the page the form stands on. */
const WORDS: Record<Enquiry['form'], { message: string; rows: number; button: string; thanks: string }> = {
  demo: { message: 'Anything to add? (optional)', rows: 2, button: 'Book a demo', thanks: ' to fix a time' },
  trial: {
    message: 'Anything to add? (optional)',
    rows: 2,
    button: 'Ask for a free trial',
    thanks: ' to help you start',
  },
  pricing: { message: 'Anything else? (optional)', rows: 2, button: 'Ask for prices', thanks: ' about prices' },
  contact: { message: 'Your message', rows: 4, button: 'Send message', thanks: '' },
};

/** Ten digits and nothing else. A number that is pasted or filled in by the browser may bring +91 or a 0, which stand in front of its last ten. */
const tenDigits = (value: string, before: string) => {
  const digits = value.replace(/\D/g, '').replace(/^0+/, '');
  return value.length > before.length + 1 ? digits.slice(-10) : digits.slice(0, 10);
};

/** `children` stand above the fields, inside the form, and `under` stands below the message. `topics` are sent along with them. */
export const EnquiryForm = ({
  form,
  topics = [],
  children,
  under,
  onChange,
  onSent,
}: {
  form: Enquiry['form'];
  topics?: string[];
  children?: ReactNode;
  under?: ReactNode;
  onChange?: (values: Values) => void;
  onSent?: () => void;
}) => {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  /** Whether a confirmation is on its way to the visitor’s mailbox. */
  const [confirmed, setConfirmed] = useState(false);
  const thanks = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (state === 'sent') thanks.current?.focus();
  }, [state]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === 'sending') return;
    const website = String(new FormData(e.currentTarget).get('website') ?? '');
    setState('sending');
    try {
      // The checks are a large download, and only people who send the form need them.
      const { enquirySchema } = await import('@/lib/enquiry');
      const parsed = enquirySchema.safeParse({ form, ...values, topics });
      if (!parsed.success) {
        const next: typeof errors = {};
        for (const issue of parsed.error.issues) next[issue.path[0] as keyof Values] ??= issue.message;
        setErrors(next);
        setState('idle');
        document.getElementById(`${form}-${Object.keys(next)[0]}`)?.focus();
        return;
      }
      setErrors({});
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...parsed.data, website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setConfirmed((await res.json()).confirmed === true);
      setState('sent');
      onSent?.();
      track('generate_lead', { form_id: form });
    } catch {
      setState('failed');
    }
  };

  const type = (name: keyof Values, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name]) setErrors((all) => ({ ...all, [name]: undefined }));
    onChange?.(next);
  };
  const field = (name: keyof Values, label: string, extra: object = {}) => (
    <TextField
      id={`${form}-${name}`}
      name={name}
      label={label}
      value={values[name]}
      onChange={(e) => type(name, name === 'phone' ? tenDigits(e.target.value, values.phone) : e.target.value)}
      error={!!errors[name]}
      helperText={errors[name]}
      fullWidth
      {...extra}
    />
  );
  const wide = { gridColumn: '1 / -1' };
  const words = WORDS[form];
  // They get a confirmation by email. The rule itself is in lib/enquiry.ts, which is fetched only when the form is sent.
  const needsEmail = form === 'demo' || form === 'trial';

  if (state === 'sent')
    return (
      <Box sx={{ py: { xs: 2, md: 4 } }}>
        <Box
          sx={{
            width: '4rem',
            height: '4rem',
            display: 'grid',
            placeItems: 'center',
            bgcolor: 'secondary.main',
            color: 'primary.main',
            borderRadius: '6px',
          }}
        >
          <Check aria-hidden className="draw" strokeWidth={3} size="2.4rem" />
        </Box>
        <Typography
          ref={thanks}
          tabIndex={-1}
          component="h2"
          variant="h2"
          sx={{
            mt: 2.5,
            scrollMarginTop: '7rem',
            '&&:focus': { outline: 0, boxShadow: 'none' },
            overflowWrap: 'anywhere',
          }}
        >
          Thank you, {values.name.trim()}.
        </Typography>
        <Typography sx={{ mt: 1.5, color: 'text.secondary' }}>
          We have your details and will contact you on {values.phone.trim()}
          {words.thanks}.
        </Typography>
        {confirmed ? (
          <Typography sx={{ mt: 1.5, color: 'text.secondary', overflowWrap: 'anywhere' }}>
            We’ve also sent a confirmation to {values.email.trim()}. If you don’t see it, look in your spam folder.
          </Typography>
        ) : null}
      </Box>
    );
  return (
    <Box
      component="form"
      noValidate
      onSubmit={submit}
      sx={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(max(min(100%, 13.5rem), 40%), 1fr))',
        columnGap: 2,
        rowGap: 2,
        alignItems: 'start',
      }}
    >
      {children ? <Box sx={wide}>{children}</Box> : null}
      {field('name', 'Your name', { required: true, autoComplete: 'name' })}
      {field('phone', 'Phone number', {
        required: true,
        autoComplete: 'tel',
        type: 'tel',
        slotProps: {
          htmlInput: { inputMode: 'numeric' },
          input: { startAdornment: <InputAdornment position="start">+91</InputAdornment> },
        },
      })}
      {field('business', 'Business name (optional)', { autoComplete: 'organization' })}
      {field('email', needsEmail ? 'Email' : 'Email (optional)', {
        required: needsEmail,
        autoComplete: 'email',
        type: 'email',
      })}
      {field('message', words.message, { multiline: true, minRows: words.rows, sx: wide })}
      {under ? <Box sx={wide}>{under}</Box> : null}
      <Box aria-hidden sx={{ position: 'absolute', left: -9999 }}>
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </Box>
      {state === 'failed' ? (
        <Alert severity="error" sx={wide}>
          Your message was not sent. Please try again, or email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </Alert>
      ) : null}
      <Button type="submit" variant="contained" size="large" loading={state === 'sending'} sx={wide}>
        {words.button}
      </Button>
      <Typography variant="body2" sx={{ ...wide, color: 'text.secondary' }}>
        We use these details only to get back to you. See our <TextLink href="/privacy">privacy policy</TextLink>.
      </Typography>
    </Box>
  );
};
