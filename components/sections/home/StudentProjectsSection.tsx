'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FolderKanban,
  ExternalLink,
  CheckCircle,
  TrendingUp,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';

interface ProjectItem {
  title: string;
  badge: string;
  badgeColor: string;
  tools: string[];
  challenge: string;
  solution: string;
  kpiHighlight: string;
  impactQuote: string;
}

const projects: ProjectItem[] = [
  {
    title: 'Omnichannel Retail Revenue & Margin Intelligence',
    badge: 'Commercial BI',
    badgeColor: 'bg-amber-400/20 text-amber-300 border-amber-400/30',
    tools: ['Power BI', 'SQL Server', 'DAX Measures'],
    challenge: 'A multi-branch retail network had 500,000+ transactions across 4 states, struggling to identify negative-margin product categories.',
    solution: 'Built an interactive Power BI report with star-schema modeling, dynamic discount sensitivity sliders, and automated Pareto 80/20 profit analysis.',
    kpiHighlight: '₦12.4M Lost Margin Uncovered',
    impactQuote: 'Student hired as BI Associate at a national FMCG brand within 6 weeks of graduation.',
  },
  {
    title: 'Hospital Ward Flow & Emergency Capacity Telemetry',
    badge: 'Healthcare Analytics',
    badgeColor: 'bg-emerald-400/20 text-emerald-300 border-emerald-400/30',
    tools: ['Advanced Excel', 'Power Query', 'Healthcare KPIs'],
    challenge: 'A 150-bed healthcare center faced severe triage delays due to manual bed allocation logs and unstandardized admission records.',
    solution: 'Engineered an automated Power Query ETL workflow that consolidates multi-ward admissions into a live dashboard with capacity alerts.',
    kpiHighlight: '42% Reduction in Bed Turnover Lag',
    impactQuote: 'Currently deployed live across 4 clinical specialty wards.',
  },
  {
    title: 'FinTech Subscription Churn & Cohort Retention Model',
    badge: 'Cohort Data Science',
    badgeColor: 'bg-sky-400/20 text-sky-300 border-sky-400/30',
    tools: ['PostgreSQL', 'CTEs', 'Python Pandas'],
    challenge: 'A digital banking app experienced sharp user drop-off in Month 3 but could not isolate behavioral or geographic triggers.',
    solution: 'Constructed recursive SQL CTEs and monthly cohort retention heatmaps that isolated friction in KYC completion flows.',
    kpiHighlight: '78.4% Retention Benchmark Modeled',
    impactQuote: 'Portfolio project recognized in LinkedIn Top 10 Analyst Highlights.',
  },
  {
    title: 'Clinical Trial Biomarker & Survival Analysis',
    badge: 'Research Analytics',
    badgeColor: 'bg-indigo-400/20 text-indigo-300 border-indigo-400/30',
    tools: ['Python', 'Seaborn', 'Biostatistics'],
    challenge: 'A university research group needed to validate experimental drug efficacy across 2,400 clinical trial patient records.',
    solution: 'Cleaned uncurated lab assay data, conducted parametric hypothesis testing, and generated publication-standard survival curves.',
    kpiHighlight: 'p < 0.001 Statistical Significance',
    impactQuote: 'Published in an international peer-reviewed health informatics journal.',
  },
];

export function StudentProjectsSection() {
  return (
    <section className="bg-marketing-dark-bg text-white py-20 lg:py-28 relative overflow-hidden border-b border-white/10">
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/4 h-[400px] w-[600px] -translate-y-1/2 rounded-full bg-brand-cerulean/15 blur-[150px]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 px-3.5 py-1 text-xs font-bold text-brand-yellow mb-3">
              <FolderKanban className="h-3.5 w-3.5" />
              <span>LEARN BY BUILDING · REAL PORTFOLIO WORK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight">
              Projects You Will <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cerulean via-sky-300 to-brand-yellow">Actually Build.</span>
            </h2>
            <p className="mt-4 text-base text-slate-300 font-sans leading-relaxed">
              Employers do not hire certificates—they hire people who can solve real business and health problems. Every student builds and publishes high-impact capstone projects.
            </p>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-cerulean hover:text-brand-yellow transition-colors shrink-0 group"
          >
            <span>View All Academy Curricula</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Projects 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/80 p-7 shadow-xl backdrop-blur-md transition-all duration-300 hover:border-brand-cerulean/50 hover:bg-slate-900"
            >
              <div>
                {/* Header Row: Badge + KPI */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[11px] font-extrabold uppercase ${proj.badgeColor}`}>
                    {proj.badge}
                  </span>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span>{proj.kpiHighlight}</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white font-heading">
                  {proj.title}
                </h3>

                {/* Tools Chips */}
                <div className="flex flex-wrap gap-1.5 mt-3 mb-5">
                  {proj.tools.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded-md bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-300 font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Challenge & Solution */}
                <div className="space-y-3 text-xs leading-relaxed font-sans border-t border-white/10 pt-4">
                  <div>
                    <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block mb-1">
                      Business Challenge:
                    </span>
                    <p className="text-slate-300">{proj.challenge}</p>
                  </div>
                  <div>
                    <span className="font-bold text-brand-cerulean uppercase tracking-wider text-[10px] block mb-1">
                      Solution Built:
                    </span>
                    <p className="text-slate-300">{proj.solution}</p>
                  </div>
                </div>
              </div>

              {/* Student Impact Footer */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2.5 text-xs text-brand-yellow font-semibold bg-brand-yellow/5 p-3 rounded-2xl border border-brand-yellow/15">
                <Sparkles className="h-4 w-4 shrink-0 text-brand-yellow" />
                <span className="leading-snug">{proj.impactQuote}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
