'use client';
import Add from '@mui/icons-material/Add';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import type { Faq } from '@/content/modules';
import { track } from '@/lib/analytics';
import { title, whole } from '@/lib/text';

export const FaqItem = ({ q, a, open }: Faq & { open?: boolean }) => (
  <Accordion
    defaultExpanded={open}
    onChange={(_, open) => {
      if (open) track('faq_expand', { question: q.slice(0, 100) });
    }}
  >
    <AccordionSummary expandIcon={<Add />}>
      <Typography component="span" variant="h3">
        {title(q)}
      </Typography>
    </AccordionSummary>
    <AccordionDetails>
      <Typography sx={{ color: 'text.secondary' }}>{whole(a)}</Typography>
    </AccordionDetails>
  </Accordion>
);
