import Box from '@mui/material/Box';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE } from '@/lib/site';
import { TextLink } from './links';

export const Breadcrumbs = ({ trail }: { trail: { name: string; href?: string }[] }) => {
  const all = [{ name: 'Home', href: '/' as string | undefined }, ...trail];
  return (
    <>
      <Box component="nav" aria-label="Breadcrumb" sx={{ mb: 2.25 }}>
        <Box
          component="ol"
          sx={{
            listStyle: 'none',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            columnGap: 1,
            m: 0,
            p: 0,
            fontSize: '0.9rem',
            color: 'text.secondary',
          }}
        >
          {all.map((c, i) => (
            <Box component="li" key={c.name} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {i > 0 ? <span aria-hidden>/</span> : null}
              {c.href ? (
                <TextLink href={c.href} color="inherit" underline="hover" sx={{ display: 'inline-block', py: 0.75 }}>
                  {c.name}
                </TextLink>
              ) : (
                <span aria-current="page">{c.name}</span>
              )}
            </Box>
          ))}
        </Box>
      </Box>
      <JsonLd
        data={{
          '@type': 'BreadcrumbList',
          itemListElement: all.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.name,
            ...(c.href ? { item: SITE.url + c.href } : {}),
          })),
        }}
      />
    </>
  );
};
