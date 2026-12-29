import Box from '@mui/material/Box';
import { Fragment } from 'react';
import { title as tidy } from '@/lib/text';

/** A heading whose words arrive one after another. The gold block, the same mark the app and the logo use, then runs in behind the last ones. `.unit` holds those words together; when they need two lines, each line gets its own block. */
export const Headline = ({ text, marked }: { text: string; marked?: string }) => {
  const words = (part: string, from: number) =>
    tidy(part)
      .split(' ')
      .map((word, i) => (
        <Fragment key={i}>
          {i ? ' ' : ''}
          <span className="word" style={{ '--i': from + i } as object}>
            {word}
          </span>
        </Fragment>
      ));
  const count = text.split(' ').length;
  return (
    <>
      {words(text, 0)}
      {marked ? (
        <>
          {' '}
          <span className="unit">
            <Box
              component="mark"
              className="gold"
              style={{ '--i': count } as object}
              sx={{ color: 'primary.main', px: '0.18em', pb: '0.06em', whiteSpace: { sm: 'nowrap' } }}
            >
              {words(marked, count)}
            </Box>
          </span>
        </>
      ) : null}
    </>
  );
};

/** A page heading that shares the width with a picture or a form. From 900px its column is narrow, so it starts smaller there. It is never a whole line wide, so it breaks in the same place before and after the font arrives. */
export const H1_BESIDE = {
  maxWidth: '12.2em',
  fontSize: { xs: 'clamp(1.85rem, 1.1rem + 2.5vw, 4rem)', md: 'clamp(1.9rem, 3.9vw - 0.13rem, 4rem)' },
  textWrap: 'balance',
  '& mark': { whiteSpace: 'normal' },
  '& .unit': { display: { sm: 'inline-block' } },
} as const;
