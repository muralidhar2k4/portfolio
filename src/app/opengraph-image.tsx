import { ImageResponse } from 'next/og';

// Route segment config
export const runtime = 'edge';

// Image metadata
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

// Image generation
export default function OGImage() {
  return new ImageResponse(
    (
      // ImageResponse render element
      <div
        style={{
          fontSize: 128,
          background: 'black',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'white', color: 'black', width: 240, height: 240, borderRadius: '50%', marginBottom: 20 }}>
          AM
        </div>
        <div style={{ fontSize: 48, marginTop: 20 }}>Muralidhar Reddy Aasireddy</div>
        <div style={{ fontSize: 32, opacity: 0.8 }}>Full Stack Web Developer</div>
      </div>
    ),
    // ImageResponse options
    {
      ...size,
    }
  );
}

