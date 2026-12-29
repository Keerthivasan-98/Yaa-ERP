import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { MomentPicture } from '@/components/illustrations/MomentPicture';
import { GoArrow } from '@/components/ui/GoArrow';
import { TextLink } from '@/components/ui/links';
import { ModuleIcon } from '@/components/ui/ModuleIcon';
import { FLOORS } from '@/content/floor';
import { findModule, modulePath } from '@/content/modules';
import { COLOR } from '@/lib/tokens';
import { Floor } from './Floor';
import s from './SuiteFloor.module.css';

/** The parts of a suite in the rooms where they are used. */
export const SuiteFloor = ({ suite }: { suite: keyof typeof FLOORS }) => (
  <Floor
    shape={suite === 'sale-management' ? 'shop' : 'office'}
    events={FLOORS[suite].events}
    rooms={FLOORS[suite].rooms.map(({ slugs, picture, ...room }) => ({
      ...room,
      picture: picture ? <MomentPicture kind={picture} /> : undefined,
      parts: slugs.map((slug) => {
        const m = findModule(slug);
        return (
          <div key={slug} className={s.part}>
            <Box
              className={`lift ${s.card}`}
              sx={{
                display: 'grid',
                gridTemplateColumns: 'auto minmax(0, 1fr) auto',
                columnGap: 1.5,
                alignItems: 'center',
                height: '100%',
                bgcolor: '#fff',
                border: `1px solid ${COLOR.lineCool}`,
                borderRadius: '6px',
                p: 1.5,
              }}
            >
              <ModuleIcon slug={slug} />
              <Box className={s.what}>
                <TextLink
                  className="stretch"
                  href={modulePath(m)}
                  color="inherit"
                  underline="hover"
                  sx={{ fontWeight: 700, fontSize: '1.08rem', lineHeight: 1.3 }}
                >
                  {m.name}
                </TextLink>
                <Typography variant="body2" sx={{ mt: 0.25, color: 'text.secondary' }}>
                  {m.summary}
                </Typography>
              </Box>
              <GoArrow sx={{ color: 'primary.main', fontSize: '1.3rem', justifySelf: 'end' }} />
            </Box>
          </div>
        );
      }),
    }))}
  />
);
