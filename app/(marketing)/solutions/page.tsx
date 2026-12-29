import { publicMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import { SolutionsHero } from '@/components/sections/solutions/SolutionsHero';
import { SolutionsChallenges } from '@/components/sections/solutions/SolutionsChallenges';
import { SolutionsPillars } from '@/components/sections/solutions/SolutionsPillars';
import { SolutionsProcess } from '@/components/sections/solutions/SolutionsProcess';
import { SolutionsSecurity } from '@/components/sections/solutions/SolutionsSecurity';
import { SolutionsCta } from '@/components/sections/solutions/SolutionsCta';

export const metadata: Metadata = publicMetadata('/solutions', 'Analytics Solutions', 'Explore Syma Tech healthcare analytics, research intelligence and business intelligence services.');

export default function SolutionsPage() {
  return (
    <div className="bg-white text-slate-900 font-sans min-h-screen">
      <SolutionsHero />
      <SolutionsChallenges />
      <SolutionsPillars />
      <SolutionsProcess />
      <SolutionsSecurity />
      <SolutionsCta />
    </div>
  );
}
