import type { Metadata } from 'next';

export const SITE_ORIGIN = 'https://symatechs.com';

export function publicMetadata(path: string, title: string, description: string, imagePath = '/og'): Metadata {
  const url = new URL(path, SITE_ORIGIN).toString();
  const image = new URL(imagePath, SITE_ORIGIN).toString();
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName: 'Syma Tech Solutions', images: [{ url: image, width: 1200, height: 630, alt: 'Syma Tech Solutions learning' }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    robots: { index: true, follow: true },
  };
}
