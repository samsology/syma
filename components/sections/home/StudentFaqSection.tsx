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
      'None at all! Our foundational tracks (Introduction to Data Literacy & Data Analytics) are designed specifically for complete beginners. If you know how to turn on a laptop and browse the web, we take you step-by-step into data mastery.',
  },
  {
    question: 'What software or laptop specifications do I need to get started?',
    answer:
      'Any standard laptop (Windows or macOS) with at least 4GB to 8GB of RAM. In the very first module, our instructors provide step-by-step guides to install and configure Excel, Power BI Desktop, PostgreSQL, and Python entirely for free.',
  },
  {
    question: 'How do payments work? Can I pay in Nigerian Naira (NGN)?',
    answer:
      'Yes! All tuition fees are quoted transparently in Nigerian Naira (NGN). We process payments securely through Paystack via Debit Card, Bank Transfer, or USSD. Once verified, your course access is activated instantly.',
  },
  {
    question: 'How much time do I need to commit each week?',
    answer:
      'Around 4 to 6 hours per week. Because our LMS is self-paced with weekly deadlines, you can watch video lessons, read annotated slides, take quizzes, and submit assignments whenever fits your personal or work schedule.',
  },
  {
    question: 'Will I receive a verified certificate upon completion?',
    answer:
      'Yes! After completing all weekly lessons, passing module quizzes, and submitting your capstone assignments, you will receive an official, verifiable Syma Tech Certificate of Completion to proudly showcase on LinkedIn.',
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
                  <div className="px-5 pb-6 sm:px-6 text-sm text-slate-600 font-sans leading-relaxed border-t border-slate-100 pt-4">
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
