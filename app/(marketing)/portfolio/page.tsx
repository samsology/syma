import { publicMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { PortfolioHero } from '@/components/sections/portfolio/PortfolioHero';
import { PortfolioShowcaseBlock } from '@/components/sections/portfolio/PortfolioShowcaseBlock';
import { PortfolioCaseStudies } from '@/components/sections/portfolio/PortfolioCaseStudies';
import { PortfolioGraduates } from '@/components/sections/portfolio/PortfolioGraduates';
import { PortfolioCta } from '@/components/sections/portfolio/PortfolioCta';

export const metadata: Metadata = publicMetadata('/portfolio', 'Portfolio and Case Studies', 'Explore the Syma Tech portfolio and examples of analytics work.');

export default function PortfolioPage() {
  return (
    <div className="bg-white text-slate-900 font-sans min-h-screen">
      <PortfolioHero />
      <PortfolioShowcaseBlock />
      <PortfolioCaseStudies />
      <PortfolioGraduates />
      <PortfolioCta />
    </div>
  );
}
