import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/home/HeroSection';
import { AnalyticsStackSection } from '@/components/sections/home/AnalyticsStackSection';
import { AcademySection } from '@/components/sections/home/AcademySection';
import { StudentProjectsSection } from '@/components/sections/home/StudentProjectsSection';
import { WhySymaSection } from '@/components/sections/home/WhySymaSection';
import { StudentFaqSection } from '@/components/sections/home/StudentFaqSection';
import { TrustSection } from '@/components/sections/home/TrustSection';
import { ProblemsSection } from '@/components/sections/home/ProblemsSection';
import { SolutionsSection } from '@/components/sections/home/SolutionsSection';
import { ProcessSection } from '@/components/sections/home/ProcessSection';
import { CaseStudiesSection } from '@/components/sections/home/CaseStudiesSection';
import { InsightsSection } from '@/components/sections/home/InsightsSection';
import { CtaSection } from '@/components/sections/home/CtaSection';

export const metadata: Metadata = {
  title: {
    absolute: 'Syma Tech Solutions | Practical Data Analytics & Health Intelligence',
  },
  description:
    'Master in-demand Data Analytics skills in Excel, SQL, Power BI, and Python. Build real-world portfolio dashboards, learn with active mentors, and launch your career.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 1. Dynamic Hero with Interactive Analytics Simulator */}
      <HeroSection />

      {/* 2. The Modern Data Analytics Stack: Excel, SQL, Power BI, Python */}
      <AnalyticsStackSection />

      {/* 3. Practical Analytics Academy: Official Tracks & NGN Tuition */}
      <AcademySection />

      {/* 4. Real-world Portfolio Projects: What Students Build */}
      <StudentProjectsSection />

      {/* 5. The Syma Tech Advantage: Why Our Method Beats Boring Tutorials */}
      <WhySymaSection />

      {/* 6. Institutional Credibility & Domains */}
      <TrustSection />

      {/* 7. Problems Solved & Bottlenecks Addressed */}
      <ProblemsSection />

      {/* 8. Enterprise Solutions & Professional Services */}
      <SolutionsSection />

      {/* 9. 4-Stage Methodology */}
      <ProcessSection />

      {/* 10. Selected Work & Case Studies */}
      <CaseStudiesSection />

      {/* 11. Student FAQs & Guidance */}
      <StudentFaqSection />

      {/* 12. Technical Insights & Data Articles */}
      <InsightsSection />

      {/* 13. Final Conversion Banner */}
      <CtaSection />
    </div>
  );
}
