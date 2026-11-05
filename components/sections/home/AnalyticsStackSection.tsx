'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FileSpreadsheet,
  Database,
  BarChart3,
  Code2,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';

interface ToolCard {
  name: string;
  category: string;
  tag: string;
  tagColor: string;
  icon: typeof FileSpreadsheet;
  accentColor: string;
  borderColor: string;
  description: string;
  skills: string[];
  capstone: string;
  ctaText: string;
  link: string;
}

const tools: ToolCard[] = [
  {
    name: 'Microsoft Excel & Power Query',
    category: 'Foundation & Financial Modeling',
    tag: 'Beginner Friendly',
    tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: FileSpreadsheet,
    accentColor: 'text-emerald-600 bg-emerald-50',
    borderColor: 'hover:border-emerald-500/50',
    description: 'Master advanced spreadsheets from ground zero. Clean messy data with Power Query, automate workflows, and build dynamic models.',
    skills: ['XLOOKUP & Index-Match', 'Pivot Tables & Slicers', 'Power Query ETL', 'Dynamic Array Formulas', 'Scenario & What-If Analysis'],
    capstone: 'Automated 12-Month Cash Flow & Revenue Forecast Model',
    ctaText: 'Explore Excel Track',
    link: '/programs/introduction-to-data-literacy',
  },
  {
    name: 'PostgreSQL & Database Systems',
    category: 'Data Querying & Schema Design',
    tag: 'High Demand',
    tagColor: 'bg-sky-50 text-sky-700 border-sky-200',
    icon: Database,
    accentColor: 'text-brand-cerulean bg-sky-50',
    borderColor: 'hover:border-brand-cerulean/50',
    description: 'Speak the language of enterprise databases. Write high-performance queries, extract actionable insights, and model relational data.',
    skills: ['Multi-table INNER/LEFT JOINs', 'Window Functions (RANK, OVER)', 'Common Table Expressions (CTEs)', 'Aggregation & Filtering', 'Data Quality & Validation'],
    capstone: 'Multi-Million Row E-Commerce Retention & Cohort Pipeline',
    ctaText: 'Explore SQL Track',
    link: '/programs/introduction-to-data-analytics',
  },
  {
    name: 'Microsoft Power BI & Tableau',
    category: 'Executive Business Intelligence',
    tag: 'Industry Standard',
    tagColor: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: BarChart3,
    accentColor: 'text-amber-600 bg-amber-50',
    borderColor: 'hover:border-amber-500/50',
    description: 'Transform complex numbers into compelling visual stories that leaders actually use to make high-stakes executive decisions.',
    skills: ['Advanced DAX Measures', 'Star Schema & Data Modeling', 'Cross-Filtering & Bookmarks', 'KPI Metrics Architecture', 'Executive Storyboarding'],
    capstone: 'Executive Hospital Utilization & Patient Flow Command Center',
    ctaText: 'Explore BI Track',
    link: '/programs/healthcare-analytics',
  },
  {
    name: 'Python for Data Analytics',
    category: 'Advanced Analytics & Automation',
    tag: 'Career Multiplier',
    tagColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    icon: Code2,
    accentColor: 'text-indigo-600 bg-indigo-50',
    borderColor: 'hover:border-indigo-500/50',
    description: 'Level up into programmatic analytics. Clean massive datasets, automate repetitive reports, and generate statistical insights.',
    skills: ['Pandas DataFrames & Series', 'NumPy Numerical Computing', 'Data Cleaning & Wrangling', 'Matplotlib & Seaborn Visuals', 'Introductory Predictive ML'],
    capstone: 'Automated Diagnostic Trends & Clinical Survival Analysis',
    ctaText: 'Explore Python Track',
    link: '/programs/introduction-to-data-science',
  },
];

export function AnalyticsStackSection() {
  return (
    <section className="bg-white py-20 lg:py-28 border-b border-slate-200/80">
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-cerulean/30 bg-brand-cerulean/10 px-3.5 py-1 text-xs font-bold text-brand-navy mb-4">
            <Zap className="h-3.5 w-3.5 text-brand-cerulean" />
            <span>THE MODERN DATA ANALYTICS STACK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-slate-950 tracking-tight">
            Learn Tools Companies <span className="text-brand-cerulean">Actually Pay For.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans leading-relaxed">
            No outdated theory or filler content. We teach the industry-standard software stack top startups, healthcare institutions, and global corporations use daily.
          </p>
        </div>

        {/* 4 Tool Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tools.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`relative flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${tool.borderColor}`}
              >
                <div>
                  {/* Top Row: Icon + Badge */}
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tool.accentColor} shadow-xs`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${tool.tagColor}`}>
                      {tool.tag}
                    </span>
                  </div>

                  {/* Category & Title */}
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
                    {tool.category}
                  </p>
                  <h3 className="mt-1 text-xl sm:text-2xl font-black text-slate-950 font-heading">
                    {tool.name}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 font-sans leading-relaxed">
                    {tool.description}
                  </p>

                  {/* Skills List */}
                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-brand-yellow" />
                      <span>Skills You Master:</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {tool.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 border border-slate-200/70"
                        >
                          <CheckCircle2 className="h-3 w-3 text-emerald-500 shrink-0" />
                          <span>{skill}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Real Capstone Preview */}
                  <div className="mt-5 rounded-2xl bg-slate-50 p-4 border border-slate-200/60">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Portfolio Capstone Project:
                    </p>
                    <p className="mt-1 text-xs font-bold text-slate-900">
                      {tool.capstone}
                    </p>
                  </div>
                </div>

                {/* Card CTA Link */}
                <div className="mt-7 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={tool.link}
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-navy hover:text-brand-cerulean transition-colors group"
                  >
                    <span>{tool.ctaText}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <span className="text-xs font-semibold text-slate-400">8-Week Sprint</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
