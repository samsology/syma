'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function CtaSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-marketing-dark-bg px-8 py-16 sm:px-16 sm:py-20 text-center text-white shadow-2xl border border-white/10">
          {/* Ambient Lighting Gradients */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[350px] w-[600px] rounded-full bg-brand-cerulean/20 blur-[120px]"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 text-brand-yellow text-xs font-bold uppercase tracking-wider">
              🚀 Join the Tech & Analytics Movement
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight leading-tight">
              Ready to Turn Data Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cerulean via-sky-300 to-brand-yellow">High-Income Impact?</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto">
              Join hundreds of learners building real dashboards and launching tech careers, or partner with us to transform your organization’s reporting systems.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/programs">
                <Button
                  variant="cerulean"
                  size="lg"
                  className="w-full sm:w-auto shadow-xl shadow-brand-cerulean/30 hover:shadow-cerulean-glow font-extrabold rounded-xl py-3.5 px-6"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Enroll in Analytics Academy
                </Button>
              </Link>
              <Link href="/consultation">
                <Button
                  variant="outline"
                  theme="dark"
                  size="lg"
                  className="w-full sm:w-auto border-white/25 text-white hover:bg-white/10 font-bold rounded-xl py-3.5 px-6"
                >
                  Discuss Enterprise Project
                </Button>
              </Link>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}
