import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Reveal } from '@/components/motion/Reveal';
import { GoArrow } from '@/components/ui/GoArrow';
import { TextLink } from '@/components/ui/links';
import { SlugIcon } from '@/components/ui/SlugIcon';
import { type Tool, toolPath, TOOLS } from '@/content/tools';
import { LIST } from '@/lib/styles';
import { COLOR } from '@/lib/tokens';

/** One card per tool, ending with a sum it has already done. */
export const ToolCards = ({ tools = TOOLS }: { tools?: Tool[] }) => (
  <Reveal
    component="ul"
    sx={{ ...LIST, display: 'grid', gridTemplateColumns: { sm: '1fr 1fr', lg: 'repeat(3, 1fr)' }, gap: 2 }}
  >
    {tools.map((t) => (
      <Box
        component="li"
        key={t.slug}
        className="lift"
        sx={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: '#fff',
          border: `1px solid ${COLOR.line}`,
          borderRadius: '6px',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ flex: 1, p: { xs: 2.5, md: 3.5 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <SlugIcon slug={t.slug} />
            <GoArrow sx={{ color: 'primary.main' }} />
          </Box>
          <Typography component="h3" variant="h3" sx={{ mt: 2 }}>
            <TextLink className="stretch" href={toolPath(t.slug)} color="inherit" underline="hover">
              {t.name}
            </TextLink>
          </Typography>
          <Typography sx={{ mt: 1, color: 'text.secondary' }}>{t.summary}</Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            columnGap: 2,
            bgcolor: COLOR.tint,
            color: 'primary.main',
            px: { xs: 2.5, md: 3.5 },
            py: 1.75,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          <span>{t.sample[0]}</span>
          <Box component="b" sx={{ fontSize: '1.15rem', fontWeight: 800 }}>
            {t.sample[1]}
          </Box>
        </Box>
      </Box>
    ))}
  </Reveal>
);
