'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Database,
  FileSpreadsheet,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Users,
  Code2,
  Layers,
  Terminal,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { fadeUpVariants } from '@/lib/motion';

type InteractiveTab = 'powerbi' | 'excel' | 'sql' | 'python';

interface LabPreset {
  id: InteractiveTab;
  label: string;
  tool: string;
  badgeColor: string;
  headline: string;
  kpis: { label: string; value: string; change: string; isPositive: boolean }[];
  bars: number[];
  formula: string;
}

const labPresets: Record<InteractiveTab, LabPreset> = {
  powerbi: {
    id: 'powerbi',
    label: 'Power BI Dashboard',
    tool: 'Power BI & DAX',
    badgeColor: 'bg-amber-400/20 text-amber-300 border-amber-400/30',
    headline: 'Executive Commercial & Revenue Intelligence',
    kpis: [
      { label: 'Total Revenue', value: '₦48.6M', change: '+24.8% YoY', isPositive: true },
      { label: 'Active Pipeline', value: '1,420 Deals', change: '+18.2%', isPositive: true },
      { label: 'Gross Margin', value: '62.4%', change: '+4.1%', isPositive: true },
    ],
    bars: [42, 68, 55, 84, 92, 78, 96],
    formula: 'Total_Sales_YTD = CALCULATE(SUM(Sales[Amount]), DATESYTD(DimDate[Date]))',
  },
  excel: {
    id: 'excel',
    label: 'Excel Financial Model',
    tool: 'Excel & Power Query',
    badgeColor: 'bg-emerald-400/20 text-emerald-300 border-emerald-400/30',
    headline: 'Multi-Scenario Forecast & Cash Flow Matrix',
    kpis: [
      { label: 'Cash Runway', value: '18 Months', change: 'Optimized', isPositive: true },
      { label: 'Cleaned Rows', value: '45,200', change: '100% Clean', isPositive: true },
      { label: 'Variance Rate', value: '1.2%', change: '-3.8% MoM', isPositive: true },
    ],
    bars: [35, 48, 62, 70, 75, 88, 94],
    formula: '=XLOOKUP(A2, Dim_Customer[ID], Dim_Customer[LTV], 0, 0, 1)',
  },
  sql: {
    id: 'sql',
    label: 'SQL Query Engine',
    tool: 'PostgreSQL & CTEs',
    badgeColor: 'bg-sky-400/20 text-sky-300 border-sky-400/30',
    headline: 'Cohort Retention & Customer LTV Analytics',
    kpis: [
      { label: 'Query Latency', value: '14 ms', change: 'Indexed', isPositive: true },
      { label: 'Cohort Retention', value: '74.2%', change: '+12.5%', isPositive: true },
      { label: 'Transactions', value: '250,000+', change: '0 Discrepancy', isPositive: true },
    ],
    bars: [60, 52, 74, 82, 65, 90, 85],
    formula: 'SELECT cohort_month, COUNT(DISTINCT user_id) AS active_users FROM app_events GROUP BY 1;',
  },
  python: {
    id: 'python',
    label: 'Python Data Science',
    tool: 'Python & Pandas',
    badgeColor: 'bg-indigo-400/20 text-indigo-300 border-indigo-400/30',
    headline: 'Automated Clinical & Research ML Pipeline',
    kpis: [
      { label: 'Model Accuracy', value: '94.8%', change: 'F1: 0.93', isPositive: true },
      { label: 'Execution Speed', value: '2.4s', change: 'Vectorized', isPositive: true },
      { label: 'Cleaned Features', value: '38 Metrics', change: 'Normalized', isPositive: true },
    ],
    bars: [45, 58, 68, 77, 85, 91, 98],
    formula: 'df.groupby("region")["admissions"].agg(["mean", "std"]).sort_values("mean", ascending=False)',
  },
};

export function HeroSection() {
  const [activeTab, setActiveTab] = React.useState<InteractiveTab>('powerbi');
  const preset = labPresets[activeTab];

  return (
    <section className="relative overflow-hidden bg-marketing-dark-bg text-white py-16 sm:py-20 lg:py-24 border-b border-white/10">
      {/* Dynamic Ambient Background Lights */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[550px] w-[850px] -translate-x-1/2 rounded-full bg-brand-cerulean/20 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 -right-40 h-[450px] w-[500px] rounded-full bg-brand-yellow/10 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-20 h-[400px] w-[450px] rounded-full bg-brand-navy/40 blur-[120px]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Youthful, Energetic Headline & CTAs */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.08, delayChildren: 0.05 },
              },
            }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Playful Live Pill Badge */}
            <motion.div variants={fadeUpVariants} className="inline-flex items-center">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 px-3.5 py-1.5 text-xs font-bold text-brand-yellow shadow-xs backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-yellow opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-yellow" />
                </span>
                <span className="tracking-wide uppercase">Cohort 2026 Registration Open · Data Analytics Accelerator</span>
              </div>
            </motion.div>

            {/* High Impact Headline */}
            <motion.h1
              variants={fadeUpVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white leading-[1.08]"
            >
              Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cerulean via-sky-300 to-brand-yellow">Data Analytics.</span>
              <br />
              Build Real Projects.{' '}
              <span className="relative inline-block text-white">
                Get Hired.
                <span className="absolute -bottom-1 left-0 w-full h-1.5 bg-gradient-to-r from-brand-coral to-brand-yellow rounded-full" />
              </span>
            </motion.h1>

            {/* Youthful, Relatable Copy */}
            <motion.p
              variants={fadeUpVariants}
              className="text-base sm:text-lg text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              Skip the dry theory. Learn the exact modern stack top companies demand: <strong className="text-white font-semibold">Microsoft Excel</strong>, <strong className="text-white font-semibold">PostgreSQL</strong>, <strong className="text-white font-semibold">Power BI</strong>, and <strong className="text-white font-semibold">Python</strong>. Build real-world portfolio dashboards, get constructive mentor reviews, and launch a high-income tech career.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2"
            >
              <Link href="/programs">
                <Button
                  variant="cerulean"
                  size="lg"
                  className="w-full sm:w-auto shadow-xl shadow-brand-cerulean/25 hover:shadow-cerulean-glow font-extrabold text-sm rounded-xl py-3.5 px-6 group"
                  rightIcon={<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
                >
                  Explore Analytics Tracks
                </Button>
              </Link>
              <Link href="/student/register">
                <Button
                  variant="outline"
                  theme="dark"
                  size="lg"
                  className="w-full sm:w-auto border-white/25 text-white hover:bg-white/10 font-bold text-sm rounded-xl py-3.5 px-6"
                >
                  Join Next Cohort (Free Intro)
                </Button>
              </Link>
            </motion.div>

            {/* Playful Stickers / Trust Chips */}
            <motion.div
              variants={fadeUpVariants}
              className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left"
            >
              {[
                { icon: Sparkles, text: '100% Practical', sub: 'Task & sprint based', color: 'text-brand-yellow' },
                { icon: Database, text: 'Real Datasets', sub: 'No toy examples', color: 'text-emerald-400' },
                { icon: BarChart3, text: '4+ Dashboards', sub: 'Portfolio ready', color: 'text-brand-cerulean' },
                { icon: Users, text: '1-on-1 Mentorship', sub: 'Weekly code review', color: 'text-brand-coral' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.03] p-2.5 backdrop-blur-xs"
                >
                  <item.icon className={`w-4 h-4 mt-0.5 shrink-0 ${item.color}`} />
                  <div>
                    <p className="text-xs font-bold text-white leading-tight">{item.text}</p>
                    <p className="text-[10px] text-slate-400">{item.sub}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Dynamic Interactive Analytics Lab Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Playful Floating Avatar Badge */}
            <div className="absolute -top-5 -left-4 z-20 flex items-center gap-2.5 rounded-full border border-white/15 bg-slate-900/90 px-3.5 py-1.5 shadow-xl backdrop-blur-md">
              <div className="flex -space-x-1.5">
                {['#3B9AE4', '#FFDE59', '#10B981', '#FF5757'].map((bg, i) => (
                  <span
                    key={i}
                    style={{ backgroundColor: bg }}
                    className="flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-black text-slate-950 border border-slate-900"
                  >
                    {['S', 'Y', 'M', 'A'][i]}
                  </span>
                ))}
              </div>
              <span className="text-xs font-bold text-white">500+ Students Upskilled</span>
            </div>

            {/* Main Interactive Card */}
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-gradient-to-b from-slate-900/90 via-slate-950/95 to-slate-900/90 p-5 shadow-2xl shadow-black/40 sm:p-6 backdrop-blur-xl">
              <div
                className="absolute inset-0 bg-gradient-to-br from-brand-cerulean/10 via-transparent to-brand-yellow/5 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-4">
                {/* Header with Lab Title */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-300">Live Analytics Simulator</p>
                    </div>
                    <p className="text-[11px] text-slate-400">Click a tool below to preview the stack</p>
                  </div>
                  <span className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[10px] font-extrabold uppercase ${preset.badgeColor}`}>
                    {preset.tool}
                  </span>
                </div>

                {/* Interactive Tool Switcher Tabs */}
                <div className="grid grid-cols-4 gap-1 rounded-xl bg-white/5 p-1 border border-white/10">
                  {(['powerbi', 'excel', 'sql', 'python'] as InteractiveTab[]).map((tabKey) => {
                    const isActive = activeTab === tabKey;
                    const labels: Record<InteractiveTab, string> = {
                      powerbi: 'Power BI',
                      excel: 'Excel',
                      sql: 'SQL',
                      python: 'Python',
                    };
                    return (
                      <button
                        key={tabKey}
                        onClick={() => setActiveTab(tabKey)}
                        className={`rounded-lg py-1.5 text-xs font-bold transition-all ${
                          isActive
                            ? 'bg-brand-cerulean text-white shadow-md shadow-brand-cerulean/30 scale-[1.02]'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {labels[tabKey]}
                      </button>
                    );
                  })}
                </div>

                {/* Dynamic Content View */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={preset.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4 pt-1"
                  >
                    <div>
                      <p className="text-sm font-bold text-white">{preset.headline}</p>
                      <p className="text-[11px] text-slate-400">Practical production dataset with verified schemas</p>
                    </div>

                    {/* KPI Metric Cards */}
                    <div className="grid grid-cols-3 gap-2">
                      {preset.kpis.map((kpi, i) => (
                        <div
                          key={i}
                          className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center transition-transform hover:scale-[1.02]"
                        >
                          <p className="text-[10px] font-semibold text-slate-400 truncate">{kpi.label}</p>
                          <p className="mt-1 text-base font-extrabold text-white">{kpi.value}</p>
                          <span className="mt-1 inline-block text-[10px] font-bold text-emerald-400">
                            {kpi.change}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Animated Analytics Chart Visualizer */}
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                        <span className="flex items-center gap-1.5">
                          <TrendingUp className="h-3.5 w-3.5 text-brand-cerulean" />
                          <span>Performance Trend Analysis</span>
                        </span>
                        <span className="text-[11px] text-emerald-400 font-bold">● Live Telemetry</span>
                      </div>
                      <div className="flex items-end justify-between gap-2 h-20 pt-2">
                        {preset.bars.map((height, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-1">
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${height}%` }}
                              transition={{ duration: 0.4, delay: i * 0.04 }}
                              className="w-full rounded-t-md bg-gradient-to-t from-brand-cerulean/40 to-brand-cerulean hover:to-brand-yellow transition-colors cursor-pointer"
                            />
                            <span className="text-[9px] text-slate-500 font-mono">
                              W{i + 1}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Live Query / Formula Snippet */}
                    <div className="rounded-xl border border-white/10 bg-slate-950/80 p-3 font-mono text-xs">
                      <div className="flex items-center gap-1.5 text-slate-400 mb-1.5 text-[10px]">
                        <Terminal className="h-3 w-3 text-brand-yellow" />
                        <span>Interactive Formula / Query</span>
                      </div>
                      <p className="text-emerald-300 text-[11px] truncate">{preset.formula}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Playful Floating Bottom Badge */}
            <div className="absolute -bottom-4 -right-3 z-20 flex items-center gap-2 rounded-full border border-emerald-500/30 bg-slate-900/90 px-3.5 py-1.5 shadow-xl backdrop-blur-md">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span className="text-xs font-bold text-white">Hire-Ready Portfolio Certified</span>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
