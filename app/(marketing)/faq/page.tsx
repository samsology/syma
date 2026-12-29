import { StudentFaqSection } from '@/components/sections/home/StudentFaqSection';
import { publicMetadata } from '@/lib/seo';

export const metadata = publicMetadata('/faq', 'Programme Frequently Asked Questions', 'Find answers about Syma Tech programme entry requirements, learning time, payments and certificates.');

export default function FaqPage() {
  return <><h1 className="sr-only">Programme frequently asked questions</h1><StudentFaqSection /></>;
}
