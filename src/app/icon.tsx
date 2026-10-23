import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', background: '#244b36', color: '#fbf9f3', fontSize: 19, fontWeight: 600 }}>RR</div>,
    size,
  );
}
