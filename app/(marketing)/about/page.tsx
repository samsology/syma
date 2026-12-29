import { publicMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { AboutHero } from '@/components/sections/about/AboutHero';
import { AboutMissionVision } from '@/components/sections/about/AboutMissionVision';
import { AboutLeadership } from '@/components/sections/about/AboutLeadership';
import { AboutValues } from '@/components/sections/about/AboutValues';
import { AboutTimeline } from '@/components/sections/about/AboutTimeline';
import { AboutCta } from '@/components/sections/about/AboutCta';

export const metadata: Metadata = publicMetadata('/about', 'About Syma Tech', 'Learn about Syma Tech Solutions and its work in analytics, research and professional education.');

export default function AboutPage() {
  return (
    <div className="bg-white text-slate-900 font-sans min-h-screen">
      <AboutHero />
      <AboutMissionVision />
      <AboutLeadership />
      <AboutValues />
      <AboutTimeline />
      <AboutCta />
    </div>
  );
}
