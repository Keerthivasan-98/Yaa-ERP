'use client';
// MUI components that navigate with next/link. They live in a client file because a component cannot be
// passed as a prop (`component={Link}`) from a server component.
import Button, { type ButtonProps } from '@mui/material/Button';
import MuiLink, { type LinkProps as MuiLinkProps } from '@mui/material/Link';
import NextLink from 'next/link';
import { track } from '@/lib/analytics';

type Target = { href: string; event?: string; place?: string };

const report = ({ href, event, place }: Target) =>
  event && track(event, { destination: href, location: place ?? 'page' });

export const ButtonLink = ({
  href,
  event = 'cta_click',
  place,
  children,
  ...rest
}: Target & Omit<ButtonProps, 'href'>) => (
  <Button component={NextLink} href={href} onClick={() => report({ href, event, place })} {...rest}>
    {children}
  </Button>
);

export const TextLink = ({ href, event, place, children, ...rest }: Target & Omit<MuiLinkProps, 'href'>) => (
  <MuiLink component={NextLink} href={href} onClick={() => report({ href, event, place })} {...rest}>
    {children}
  </MuiLink>
);
