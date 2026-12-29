import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const topics: Record<string, string> = {
  'data-literacy': 'Data Literacy', 'data-analytics': 'Data Analytics',
  'data-science': 'Data Science', 'healthcare-analytics': 'Healthcare Analytics',
};

export async function GET(request: Request) {
  const topic = topics[new URL(request.url).searchParams.get('topic') || ''] || 'Practical Data Learning';
  const logo = await readFile(join(process.cwd(), 'public/logo/logoo.png'));
  const logoUrl = `data:image/png;base64,${logo.toString('base64')}`;
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 70, background: '#08243a', color: '#fff' }}>
      <div style={{ display: 'flex', background: '#fff', borderRadius: 16, padding: '16px 24px', alignSelf: 'flex-start' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoUrl} width="230" height="46" alt="Syma Tech" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ fontSize: 24, color: '#63d5b0' }}>SYMA TECH LEARNING</div>
        <div style={{ fontSize: 60, fontWeight: 700 }}>{topic}</div>
        <div style={{ fontSize: 27, color: '#c8dce8' }}>Explore online programmes · symatechs.com</div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
