import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { FaqJsonLd } from '@/components/seo/FaqJsonLd';
import type { Faq } from '@/content/modules';
import { FaqItem } from './FaqItem';
import { TextLink } from './links';

/** Set `schema={false}` when a page has several lists, and add one FaqJsonLd for all of them. */
export const FaqList = ({
  items,
  title = 'Common questions',
  schema = true,
  note,
}: {
  items: Faq[];
  title?: string;
  schema?: boolean;
  note?: string;
}) => (
  <Box sx={{ display: 'grid', gridTemplateColumns: { md: '1fr 2fr' }, gap: { xs: 2, md: 6 } }}>
    <Box sx={{ position: { md: 'sticky' }, top: '6.5rem', alignSelf: 'start' }}>
      <Typography variant="h2">{title}</Typography>
      <Typography sx={{ mt: 2, color: 'text.secondary', maxWidth: '24rem' }}>
        {note ?? (
          <>
            Can’t find yours? <TextLink href="/contact">Ask us</TextLink>, and we’ll tell you plainly, even when the
            answer is no.
          </>
        )}
      </Typography>
    </Box>
    <Box>
      {items.map((f, i) => (
        <FaqItem key={f.q} {...f} open={!i} />
      ))}
    </Box>
    {schema ? <FaqJsonLd items={items} /> : null}
  </Box>
);
