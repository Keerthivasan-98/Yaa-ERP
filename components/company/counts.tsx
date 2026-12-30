import Box from '@mui/material/Box';
import { TextLink } from '@/components/ui/links';
import { modulePath, MODULES, SUITES } from '@/content/modules';
import { countOf, REPORT_COUNT, REPORT_GROUPS } from '@/content/reports';
import { COLOR } from '@/lib/tokens';
import type { Count } from './Tally';

const line = { py: 0.85, borderTop: '1px solid rgba(183, 201, 210, 0.25)', lineHeight: 1.4 };

const Pairs = ({ rows, numbered }: { rows: [string, string][]; numbered?: boolean }) => (
  <Box component={numbered ? 'ol' : 'ul'}>
    {rows.map(([name, text], i) => (
      <Box
        component="li"
        key={name}
        sx={{ ...line, display: 'grid', gridTemplateColumns: numbered ? '2rem minmax(0, 1fr)' : 'minmax(0, 1fr)' }}
      >
        {numbered ? (
          <Box component="b" aria-hidden sx={{ color: 'secondary.main' }}>
            {i + 1}
          </Box>
        ) : null}
        <Box>
          <b>{name}</b>
          <Box component="span" sx={{ display: 'block', color: COLOR.inkSoft }}>
            {text}
          </Box>
        </Box>
      </Box>
    ))}
  </Box>
);

const PAIR = ['sale-management', 'client-management'] as const;

const most = Math.max(...REPORT_GROUPS.map(countOf));

export const COUNTS: Count[] = [
  {
    n: PAIR.length,
    name: 'suites',
    title: 'One for goods and one for clients. Use either, or both.',
    list: (
      <Box component="ul">
        {PAIR.map((id) => (
          <Box component="li" key={id} sx={{ ...line, py: 2 }}>
            <TextLink href={SUITES[id].path} color="inherit" sx={{ fontWeight: 800, fontSize: '1.4rem' }}>
              {SUITES[id].name}
            </TextLink>
            <Box sx={{ mt: 0.5, color: 'secondary.main', fontWeight: 600 }}>{SUITES[id].for}</Box>
            <Box sx={{ mt: 0.75, color: COLOR.inkSoft }}>
              {MODULES.filter((m) => m.suite === id)
                .map((m) => m.name)
                .join(', ')}
            </Box>
          </Box>
        ))}
      </Box>
    ),
  },
  {
    n: MODULES.length,
    name: 'parts',
    title: 'Each one has its own page, so you can check what it does.',
    list: (
      <Box component="ul" sx={{ columnGap: 4, columns: { xs: 1, sm: 2 } }}>
        {MODULES.map((m) => (
          <Box component="li" key={m.slug} sx={{ breakInside: 'avoid' }}>
            <TextLink
              href={modulePath(m)}
              color="inherit"
              underline="hover"
              sx={{
                display: 'block',
                py: 0.8,
                fontWeight: 600,
                lineHeight: 1.35,
                borderTop: '1px solid rgba(183, 201, 210, 0.25)',
              }}
            >
              {m.name}
            </TextLink>
          </Box>
        ))}
      </Box>
    ),
  },
  {
    n: REPORT_COUNT,
    name: 'reports',
    title: 'In eight groups. Sales has the most.',
    list: (
      <Box component="ul">
        {REPORT_GROUPS.map((g) => (
          <Box component="li" key={g.name} sx={{ py: 0.6 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
              <span>{g.name}</span>
              <b>{countOf(g)}</b>
            </Box>
            <Box
              aria-hidden
              className="grow-x"
              sx={{
                mt: 0.4,
                height: '0.6rem',
                borderRadius: '0 4px 4px 0',
                bgcolor: countOf(g) === most ? 'secondary.main' : COLOR.sky,
              }}
              style={{ width: `${(countOf(g) / most) * 100}%` }}
            />
          </Box>
        ))}
        <Box component="li" sx={{ pt: 1.5 }}>
          <TextLink
            href="/sale-management/reports"
            color="inherit"
            sx={{ display: 'inline-block', py: 1, fontWeight: 700 }}
          >
            See the reports
          </TextLink>
        </Box>
      </Box>
    ),
  },
  {
    n: 7,
    name: 'papers in one sale',
    title: 'From the first price to the money back.',
    list: (
      <Pairs
        numbered
        rows={[
          ['Estimate', 'They ask for a price'],
          ['Proforma invoice', 'They need a paper to approve or pay against'],
          ['Sales order', 'They say yes'],
          ['Delivery challan', 'The goods leave'],
          ['Tax invoice', 'You bill the sale'],
          ['Payment receipt', 'The money arrives'],
          ['Sale return', 'Something comes back'],
        ]}
      />
    ),
  },
  {
    n: 4,
    name: 'levels of access',
    title: 'Each one sees its own part, and nothing above it.',
    list: (
      <Pairs
        numbered
        rows={[
          ['Organization', 'Every firm and every branch'],
          ['Sub-organization', 'Its own branches'],
          ['Branch', 'Its own sales and staff'],
          ['Staff', 'The modules their role allows'],
        ]}
      />
    ),
  },
  {
    n: 0,
    name: 'things to install',
    title: 'It opens in a web browser. This is all you need.',
    list: (
      <Pairs
        rows={[
          ['An internet connection', 'It doesn’t work offline'],
          ['A web browser', 'The one you’re reading this in will probably do'],
          ['Your mobile number', 'We send a one-time code to it when you start'],
        ]}
      />
    ),
  },
];
