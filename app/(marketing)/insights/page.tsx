import { publicMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { InsightsHero } from '@/components/sections/insights/InsightsHero';
import { InsightsContent } from '@/components/sections/insights/InsightsContent';

export const metadata: Metadata = publicMetadata('/insights', 'Analytics Insights', 'Explore Syma Tech insights on healthcare, data and research analytics.');

export default function InsightsPage() {
  return (
    <div className="bg-white text-slate-900 font-sans min-h-screen">
      <InsightsHero />
      <InsightsContent />
    </div>
  );
}
