// The privacy policy and the terms share one layout: a summary, a list of contents that stays in view, and numbered clauses.
import Check from '@mui/icons-material/Check';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Fragment, type ReactNode } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { TextLink } from '@/components/ui/links';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { type Clause, LEGAL } from '@/content/legal';
import { longDate } from '@/lib/dates';
import { LIST } from '@/lib/styles';
import { COLOR } from '@/lib/tokens';

/** [words](address) becomes a link and **words** become bold. */
const rich = (text: string): ReactNode =>
  text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <TextLink key={i} href={link[2]} sx={{ overflowWrap: 'anywhere' }}>
          {link[1]}
        </TextLink>
      );
    return part.startsWith('**') ? <b key={i}>{part.slice(2, -2)}</b> : <Fragment key={i}>{part}</Fragment>;
  });

const Table = ({ head, rows }: NonNullable<Clause['table']>) => (
  <Box
    component="table"
    sx={{
      width: '100%',
      mt: 3,
      borderCollapse: 'collapse',
      display: { xs: 'block', sm: 'table' },
      '& thead': { display: { xs: 'none', sm: 'table-header-group' } },
      '& tbody': { display: { xs: 'grid', sm: 'table-row-group' }, gap: 1.5 },
      '& tr': {
        display: { xs: 'block', sm: 'table-row' },
        bgcolor: { xs: COLOR.panel, sm: 'transparent' },
        p: { xs: 2, sm: 0 },
        borderRadius: '4px',
      },
      '& th, & td': {
        display: { xs: 'block', sm: 'table-cell' },
        textAlign: 'left',
        verticalAlign: 'top',
        px: { xs: 0, sm: 2 },
        py: { xs: 0.5, sm: 1.5 },
        borderBottom: { sm: `1px solid ${COLOR.line}` },
        fontWeight: 400,
      },
      '& thead th': { bgcolor: 'primary.main', color: '#fff', fontWeight: 700 },
    }}
  >
    <thead>
      <tr>
        {head.map((h) => (
          <th key={h} scope="col">
            {h}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((r) => (
        <tr key={r[0]}>
          {r.map((c, i) => (
            <td key={i}>
              <Box component="b" sx={{ display: { sm: 'none' } }}>
                {head[i]}:{' '}
              </Box>
              {c}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </Box>
);

export const LegalPage = ({
  name,
  heading,
  marked,
  answer,
  short,
  clauses,
  extra,
}: {
  name: string;
  heading: string;
  marked: string;
  answer: string;
  short: string[];
  clauses: Clause[];
  /** Something to use inside a clause, by its id. */ extra?: Record<string, ReactNode>;
}) => (
  <>
    <PageIntro
      trail={[{ name }]}
      heading={heading}
      marked={marked}
      answer={answer}
      visual={
        <Reveal>
          <Box
            component="section"
            aria-label="In short"
            sx={{ bgcolor: 'primary.main', color: '#fff', borderRadius: '6px', p: { xs: 2.5, sm: 4 } }}
          >
            <Typography variant="h3" component="h2">
              In short
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 1.5, p: 0 }}>
              {short.map((s) => (
                <Box
                  component="li"
                  key={s}
                  sx={{ display: 'flex', gap: 1.5, py: 1.25, borderTop: '1px solid rgba(183,201,210,.22)' }}
                >
                  <Check aria-hidden sx={{ color: 'secondary.main' }} />
                  {s}
                </Box>
              ))}
            </Box>
            <Typography variant="body2" sx={{ mt: 1.5, color: COLOR.inkSoft }}>
              This is a summary. The full text below is what counts.
            </Typography>
          </Box>
        </Reveal>
      }
    >
      <Box sx={{ color: 'text.secondary' }}>
        Last updated <time dateTime={LEGAL.updated}>{longDate(LEGAL.updated)}</time>
      </Box>
    </PageIntro>
    <Section tone="white">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { md: '1fr 2.4fr' },
          gap: { xs: 5, md: 6, lg: 9 },
          alignItems: 'start',
        }}
      >
        <Box
          component="nav"
          aria-label="On this page"
          className="no-print"
          sx={{
            position: { md: 'sticky' },
            top: '6rem',
            maxHeight: { md: 'calc(100vh - 7rem)' },
            overflowY: { md: 'auto' },
            bgcolor: COLOR.panel,
            borderRadius: '6px',
            p: { xs: 2.5, md: 3 },
          }}
        >
          <Box sx={{ fontWeight: 800, mb: 1 }}>On this page</Box>
          <Box component="ol" sx={{ ...LIST }}>
            {clauses.map((c, i) => (
              <Box component="li" key={c.id} sx={{ display: 'grid', gridTemplateColumns: '1.9rem 1fr' }}>
                <Box
                  component="span"
                  aria-hidden
                  sx={{ py: { xs: 1.1, md: 0.5 }, color: COLOR.note, fontVariantNumeric: 'tabular-nums' }}
                >
                  {i + 1}
                </Box>
                <TextLink
                  href={`#${c.id}`}
                  color="inherit"
                  underline="hover"
                  sx={{ py: { xs: 1.1, md: 0.5 }, lineHeight: 1.4 }}
                >
                  {c.title}
                </TextLink>
              </Box>
            ))}
          </Box>
        </Box>
        <Box sx={{ minWidth: 0, maxWidth: '56rem' }}>
          {clauses.map((c, i) => (
            <Box
              component="section"
              key={c.id}
              id={c.id}
              sx={{
                scrollMarginTop: '6rem',
                pt: i ? 5 : 0,
                mt: i ? 5 : 0,
                borderTop: i ? `1px solid ${COLOR.line}` : 0,
              }}
            >
              <Typography variant="h2" sx={{ fontSize: 'clamp(1.35rem, 1.15rem + 0.9vw, 2rem)' }}>
                {i + 1}. {c.title}
              </Typography>
              <Box
                component="p"
                sx={{
                  m: 0,
                  mt: 1.5,
                  px: 1.5,
                  py: 0.9,
                  bgcolor: COLOR.goldSoft,
                  color: 'primary.main',
                  fontWeight: 700,
                  borderRadius: '4px',
                }}
              >
                {c.short}
              </Box>
              {c.body.map((b, k) =>
                typeof b === 'string' ? (
                  <Typography key={k} sx={{ mt: 2 }}>
                    {rich(b)}
                  </Typography>
                ) : (
                  <Box
                    key={k}
                    component="ul"
                    sx={{
                      mt: 2,
                      mb: 0,
                      pl: 2.75,
                      lineHeight: 1.62,
                      '& li': { py: 0.5, pl: 0.5 },
                      '& li::marker': { color: COLOR.steel },
                    }}
                  >
                    {b.map((l) => (
                      <li key={l}>{rich(l)}</li>
                    ))}
                  </Box>
                ),
              )}
              {c.table ? <Table {...c.table} /> : null}
              {extra?.[c.id]}
            </Box>
          ))}
        </Box>
      </Box>
    </Section>
  </>
);
