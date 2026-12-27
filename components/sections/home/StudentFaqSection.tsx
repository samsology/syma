'use client';

import * as React from 'react';
import Link from 'next/link';
import { HelpCircle, ChevronDown, MessageSquare, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: 'Do I need any previous coding, computer science, or advanced math background?',
    answer:
      'Entry requirements vary by programme. Check the programme level and learning outcomes before enrolling, or contact our team for guidance.',
  },
  {
    question: 'What software or laptop specifications do I need to get started?',
    answer:
      'A laptop and internet access are useful for practical work. Software requirements vary by programme. Contact our team if you need help choosing a setup.',
  },
  {
    question: 'How do payments work? Can I pay in Nigerian Naira (NGN)?',
    answer:
      'Review the fee and currency on your programme and checkout pages. Paid enrolments use Paystack. If access does not appear after confirmation, contact support with your order number.',
  },
  {
    question: 'How much time do I need to commit each week?',
    answer:
      'Programme duration and learning activities vary. Check the programme details and curriculum to plan your time.',
  },
  {
    question: 'Will I receive a verified certificate upon completion?',
    answer:
      'Certificate availability and requirements may vary. Contact our team for the details of your chosen programme.',
  },
];

export function StudentFaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section className="bg-white py-20 lg:py-28 border-b border-slate-200/80">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-cerulean/30 bg-brand-cerulean/10 px-3.5 py-1 text-xs font-bold text-brand-navy mb-3">
            <HelpCircle className="h-3.5 w-3.5 text-brand-cerulean" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-slate-950 tracking-tight">
            Got Questions? We Have <span className="text-brand-cerulean">Answers.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans leading-relaxed">
            Everything you need to know about starting your data analytics journey with Syma Tech.
          </p>
        </div>

        {/* Accordion FAQ list */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 shadow-xs hover:border-brand-cerulean/40"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={'student-faq-' + idx}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between p-5 sm:p-6 text-left font-heading text-base sm:text-lg font-bold text-slate-900 transition-colors hover:text-brand-cerulean"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-brand-cerulean' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div id={'student-faq-' + idx} className="px-5 pb-6 sm:px-6 text-sm text-slate-600 font-sans leading-relaxed border-t border-slate-100 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-12 text-center">
          <p className="text-sm font-semibold text-slate-600">
            Still have questions about courses or corporate training?
          </p>
          <div className="mt-3 flex justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy hover:text-brand-cerulean transition-colors"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Speak to an Advisor</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
