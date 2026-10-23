import { ImageResponse } from 'next/og';

export const alt = 'RootedRibbons — Their first steps. Our shared responsibility.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#fbf9f3', color: '#244b36', padding: '66px 80px', borderBottom: '20px solid #244b36' }}><div style={{ display: 'flex', fontSize: 34, fontFamily: 'serif' }}>RootedRibbons <span style={{ marginLeft: 28, fontSize: 15, alignSelf: 'center', letterSpacing: 3 }}>NURTURING FIRST STEPS</span></div><div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'serif', fontSize: 82, lineHeight: 1.05 }}><span>Their first steps.</span><span style={{ fontStyle: 'italic' }}>Our shared responsibility.</span></div><div style={{ display: 'flex', fontSize: 20 }}>Rooted in community. Wrapped in care. · Nigeria</div></div>, size);
}
