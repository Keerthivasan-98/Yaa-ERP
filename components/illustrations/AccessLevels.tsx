import Box from '@mui/material/Box';
import { COLOR } from '@/lib/tokens';
import { CaptionedScreen } from './Screen';
import { SMALL } from './styles';

export const AccessLevels = () => {
  const item = (name: string, sub: string, depth: number) => (
    <Box
      key={name}
      sx={{
        ml: { xs: depth * 1.75, sm: depth * 3.5 },
        mt: depth ? 1 : 0,
        px: 1.75,
        py: 1.2,
        borderLeft: `4px solid ${depth === 0 ? COLOR.gold : COLOR.sky}`,
        bgcolor: COLOR.mist,
      }}
    >
      <Box sx={{ fontWeight: 700 }}>{name}</Box>
      <Box sx={{ color: 'text.secondary', fontSize: SMALL }}>{sub}</Box>
    </Box>
  );
  return (
    <CaptionedScreen title="Who sees what">
      <Box className="seq" sx={{ p: 2.5 }}>
        {item('Organization', 'Admin sees every firm and branch', 0)}
        {item('Sub-organization', 'Admin sees its own branches', 1)}
        {item('Branch', 'Branch admin sees this branch', 2)}
        {item('Staff', 'See the modules their role allows', 3)}
      </Box>
    </CaptionedScreen>
  );
};
