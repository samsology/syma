'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  XCircle,
  CheckCircle2,
  Flame,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

const comparisons = [
  {
    topic: 'How You Learn',
    traditional: 'Passive 50-hour video lectures with minimal typing.',
    syma: 'Hands-on task sprints from Day 1. You write SQL and build dashboards.',
  },
  {
    topic: 'Datasets Used',
    traditional: 'Clean, sterile 10-row toy spreadsheets with zero real challenges.',
    syma: 'Messy, real-world multi-table business and healthcare datasets.',
  },
  {
    topic: 'When You Get Stuck',
    traditional: 'Searching dead forums or getting zero help from automated bots.',
    syma: 'Weekly mentor reviews, constructive code checks, and active peer cohort.',
  },
  {
    topic: 'Graduation Proof',
    traditional: 'A generic PDF certificate that recruiters ignore.',
    syma: 'An undeniable portfolio of 4+ published interactive dashboards & GitHub repos.',
  },
];

export function WhySymaSection() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28 border-b border-slate-200/80">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-coral/30 bg-brand-coral/10 px-3.5 py-1 text-xs font-bold text-brand-coral mb-3">
            <Flame className="h-3.5 w-3.5" />
            <span>THE SYMA TECH ADVANTAGE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-slate-950 tracking-tight">
            Why Our Graduates <span className="text-brand-cerulean">Stand Out.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans leading-relaxed">
            Most bootcamps teach you how to click buttons. We train you how to think like a professional data strategist and business analyst.
          </p>
        </div>

        {/* Comparison Table / Cards */}
        <div className="max-w-4xl mx-auto overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-slate-200">
            <div className="bg-slate-100/70 p-5 text-center font-heading text-sm font-bold text-slate-500 uppercase tracking-wider">
              Generic Online Courses & Tutorials
            </div>
            <div className="bg-brand-navy p-5 text-center font-heading text-sm font-extrabold text-brand-yellow uppercase tracking-wider flex items-center justify-center gap-2">
              <Zap className="h-4 w-4 text-brand-yellow" />
              <span>The Syma Tech Cohort Method</span>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {comparisons.map((row, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 p-6 sm:p-7 gap-6 items-center">
                <div className="flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                      {row.topic}
                    </span>
                    <p className="text-sm text-slate-500 font-sans leading-relaxed">
                      {row.traditional}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-sky-50/70 p-4 border border-sky-100 sm:bg-transparent sm:p-0 sm:border-0">
                  <CheckCircle2 className="h-5 w-5 text-brand-cerulean shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-cerulean block mb-0.5">
                      {row.topic}
                    </span>
                    <p className="text-sm font-bold text-slate-900 font-sans leading-relaxed">
                      {row.syma}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-brand-navy to-slate-900 p-6 sm:p-8 text-center text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <p className="text-base font-extrabold font-heading text-white">
                Ready to accelerate your career?
              </p>
              <p className="text-xs text-slate-300">
                Join our next cohort starting this month. Affordable tuition in Nigerian Naira.
              </p>
            </div>
            <Link href="/programs">
              <Button
                variant="cerulean"
                size="md"
                className="font-extrabold text-xs rounded-xl shadow-lg shadow-brand-cerulean/30 hover:shadow-cerulean-glow shrink-0"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Apply for Next Cohort
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
