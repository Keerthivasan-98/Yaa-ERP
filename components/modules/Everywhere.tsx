import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Reveal } from '@/components/motion/Reveal';
import { TextLink } from '@/components/ui/links';
import { ModuleIcon } from '@/components/ui/ModuleIcon';
import { EVERYWHERE } from '@/content/floor';
import { findModule, modulePath } from '@/content/modules';
import { LIST } from '@/lib/styles';
import { COLOR } from '@/lib/tokens';

/** What comes with every account, by the place where you meet it. */
export const Everywhere = () => (
  <Reveal
    component="ul"
    sx={{
      ...LIST,
      display: 'grid',
      gridTemplateColumns: { md: 'repeat(3, 1fr)' },
      gap: { xs: 1.5, lg: 2 },
    }}
  >
    {EVERYWHERE.map(([slug, where, why]) => {
      const m = findModule(slug);
      return (
        <Box
          component="li"
          key={slug}
          className="lift"
          sx={{
            display: 'grid',
            gridTemplateColumns: 'auto minmax(0, 1fr)',
            columnGap: 2,
            alignItems: 'start',
            bgcolor: 'primary.main',
            color: '#fff',
            borderRadius: '6px',
            p: { xs: 2.25, lg: 3.5 },
          }}
        >
          <Box sx={{ '& .ico': { bgcolor: 'primary.light', color: 'secondary.main' } }}>
            <ModuleIcon slug={slug} size="1.8rem" />
          </Box>
          <Box>
            <Box sx={{ color: 'secondary.main', fontWeight: 700 }}>{where}</Box>
            <Typography variant="h3" sx={{ mt: 0.25, fontSize: 'clamp(1.2rem, 1.05rem + 0.5vw, 1.6rem)' }}>
              <TextLink className="stretch" href={modulePath(m)} color="inherit" underline="hover">
                {m.name}
              </TextLink>
            </Typography>
            <Typography sx={{ mt: 1, color: COLOR.inkSoft }}>{why}</Typography>
          </Box>
        </Box>
      );
    })}
  </Reveal>
);
