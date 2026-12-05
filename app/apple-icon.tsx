import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#081735',
          borderBottom: '18px solid #FF8A00',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            color: '#FFB600',
            lineHeight: 1,
          }}
        >
          L
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: '#FFFFFF',
            marginTop: 6,
            letterSpacing: 1,
          }}
        >
          WARD 32
        </div>
      </div>
    ),
    { ...size }
  );
}
