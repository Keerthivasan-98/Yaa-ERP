import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { COLOR } from '@/lib/tokens';

export const dynamic = 'force-static';

export const alt = 'YAA ERP: billing, stock and clients in one login';

export const size = { width: 1200, height: 630 };

export const contentType = 'image/png';

export default async function Image() {
  const logo = await readFile(join(process.cwd(), 'public/logo-full.png'), 'base64');
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#ffffff' }}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src={`data:image/png;base64,${logo}`} width={860} height={223} alt="" />
      </div>
      <div
        style={{
          height: 150,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: COLOR.ink,
          color: '#ffffff',
          fontSize: 44,
        }}
      >
        Billing, stock and clients in one login
      </div>
    </div>,
    size,
  );
}
