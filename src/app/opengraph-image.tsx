import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'RootedRibbons: A little care. A better beginning. Everyday essentials for mothers and newborns across the country.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/brand/rooted-ribbons-green.svg'));
  return new ImageResponse(<div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#faf8f1', color: '#203e35', padding: '54px 80px', borderBottom: '20px solid #203e35' }}><div style={{ display: 'flex' }}><img src={`data:image/svg+xml;base64,${logo.toString('base64')}`} width={300} height={111} alt="Rooted Ribbons" /></div><div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'serif', fontSize: 80, lineHeight: 1.05 }}><span>A little care.</span><span style={{ fontStyle: 'italic' }}>A better beginning.</span></div><div style={{ display: 'flex', fontSize: 24 }}>Everyday essentials for mothers and newborns across the country</div></div>, size);
}
