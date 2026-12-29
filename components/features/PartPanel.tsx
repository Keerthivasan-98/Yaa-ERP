import ArrowForward from '@mui/icons-material/ArrowForward';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Check } from 'lucide-react';
import { ProductVisual } from '@/components/illustrations/ProductVisual';
import { ButtonLink } from '@/components/ui/links';
import { type ModuleContent, modulePath } from '@/content/modules';
import { LIST } from '@/lib/styles';
import { COLOR } from '@/lib/tokens';

/** From here the picture and the points share the width. */
const HALVES = '@media (min-width: 700px)';

const TICK = { width: '1.25rem', height: '1.25rem', marginTop: '0.2rem' };

/** What a tile opens to: a picture, the promise, all four points, the old way beside the new one, and the way in. */
export const PartPanel = ({ m }: { m: ModuleContent }) => {
  const [before, now] = m.swaps[0];
  return (
    <Box
      sx={{
        display: 'grid',
        height: '100%',
        gridTemplateAreas: '"head" "picture" "points" "foot"',
        gridTemplateRows: { lg: 'auto 1fr auto' },
        columnGap: { xs: 3, lg: 4, xl: 6 },
        rowGap: { xs: 2.5, lg: 3 },
        '& > *': { minWidth: 0 },
        [HALVES]: {
          gridTemplateColumns: '1.1fr 1fr',
          gridTemplateAreas: '"head head" "picture points" "foot foot"',
        },
      }}
    >
      <Typography
        sx={{
          gridArea: 'head',
          fontWeight: 800,
          fontSize: 'clamp(1.3rem, 1.05rem + 1vw, 2.1rem)',
          letterSpacing: '-0.03em',
          lineHeight: 1.2,
          color: 'primary.main',
          textWrap: 'balance',
        }}
      >
        {m.benefit}
      </Typography>
      <Box sx={{ gridArea: 'picture', alignSelf: 'center' }}>
        <ProductVisual kind={m.visual} />
      </Box>
      <Box
        component="ul"
        sx={{
          gridArea: 'points',
          ...LIST,
          display: 'grid',
          gridTemplateColumns: { sm: '1fr 1fr' },
          columnGap: { xs: 3, lg: 4 },
          rowGap: { xs: 2, lg: 2.5 },
          alignContent: 'center',
          [HALVES]: { gridTemplateColumns: '1fr' },
        }}
      >
        {m.points.map((p) => (
          <Box
            component="li"
            key={p.title}
            sx={{ display: 'grid', gridTemplateColumns: '1.25rem 1fr', columnGap: 1.25 }}
          >
            <Check aria-hidden className="draw" strokeWidth={3} style={{ ...TICK, color: COLOR.good }} />
            <span>
              <b>{p.title}</b>
              <Box component="span" sx={{ display: 'block', mt: 0.25, fontSize: '0.96rem', color: 'text.secondary' }}>
                {p.text}
              </Box>
            </span>
          </Box>
        ))}
      </Box>
      <Box
        sx={{
          gridArea: 'foot',
          display: 'grid',
          gridTemplateColumns: { sm: '1fr auto', lg: '1fr', xl: '1fr auto' },
          gap: 2,
          alignItems: 'center',
          justifyItems: { lg: 'start', xl: 'stretch' },
        }}
      >
        <Box
          component="dl"
          sx={{
            m: 0,
            bgcolor: '#fff',
            borderRadius: '6px',
            display: 'grid',
            gridTemplateColumns: { sm: '1fr 1fr' },
            '& > div': { px: 2, py: 1.5 },
            '& dt': { fontWeight: 700, fontSize: '0.92rem' },
            '& dd': { m: 0, mt: 0.25, lineHeight: 1.45 },
          }}
        >
          <Box sx={{ color: 'text.secondary' }}>
            <dt>Before</dt>
            <dd>{before}</dd>
          </Box>
          <Box
            sx={{
              borderLeft: { sm: `1px solid ${COLOR.lineCool}` },
              borderTop: { xs: `1px solid ${COLOR.lineCool}`, sm: 0 },
            }}
          >
            <Box component="dt" sx={{ color: 'primary.main' }}>
              With YAA ERP
            </Box>
            <Box component="dd" sx={{ fontWeight: 600 }}>
              {now}
            </Box>
          </Box>
        </Box>
        <ButtonLink href={modulePath(m)} place="features_part" variant="contained" endIcon={<ArrowForward />}>
          See {m.name}
        </ButtonLink>
      </Box>
    </Box>
  );
};
