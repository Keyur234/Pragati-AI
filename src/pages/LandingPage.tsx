import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  BookOpen, 
  TrendingUp, 
  Layers, 
  FileText, 
  Database, 
  Compass, 
  Award,
  GraduationCap
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section with Official Gov-Tech Elevation */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950 text-white pt-12 sm:pt-20 pb-20 sm:pb-28">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/90 border border-slate-700/80 text-xs font-semibold text-amber-400 mb-6 shadow-xs">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Problem Statement SIH26101 • Ministry of Statistics & Programme Implementation (MoSPI)</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight font-display">
                AI-Powered <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-300">Skill Intelligence</span> for India's Official Statistics
              </h1>
              
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl">
                Transforming passive government circulars and complex survey manuals into audit-grade grounded assessments, identifying field competency deficits, and bridging gaps with accredited <strong>iGOT Karmayogi</strong> pathways.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/auth"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-all shadow-md hover:shadow-lg"
                >
                  <span>Access Officer Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg text-sm font-semibold text-white bg-slate-800/90 hover:bg-slate-700 border border-slate-700 transition-colors"
                >
                  <GraduationCap className="w-4 h-4 text-emerald-400" />
                  <span>Browse 16+ iGOT Courses</span>
                </Link>
                <Link
                  to="/studio"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg text-sm font-semibold text-slate-300 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-slate-800 transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-blue-400" />
                  <span>Ingestion Studio</span>
                </Link>
              </div>

              {/* Trust Metric Chips */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800/80 text-xs text-slate-400">
                <div>
                  <p className="font-extrabold text-lg text-white font-display">100%</p>
                  <p className="text-slate-400">Grounded Citations</p>
                </div>
                <div>
                  <p className="font-extrabold text-lg text-white font-display">&lt; 1.5s</p>
                  <p className="text-slate-400">Groq LLM Generation</p>
                </div>
                <div>
                  <p className="font-extrabold text-lg text-white font-display">4-Domain</p>
                  <p className="text-slate-400">FRAC Competencies</p>
                </div>
                <div>
                  <p className="font-extrabold text-lg text-white font-display">iGOT</p>
                  <p className="text-slate-400">Accredited Linking</p>
                </div>
              </div>
            </div>

            {/* Hero Interactive Preview Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-800/90 rounded-xl p-5 border border-slate-700 shadow-2xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-700/80 text-xs">
                  <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Audit-Grade Grounded Sample</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-blue-900/60 text-blue-300 font-mono">
                    NSS 78th Round
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-medium text-slate-100 leading-relaxed">
                  "If a designated sample First Stage Unit (FSU) village is found submerged, what is the mandatory protocol?"
                </p>

                <div className="space-y-2">
                  <div className="p-2.5 rounded bg-slate-900/80 border border-slate-700/60 text-xs text-slate-300">
                    A) Make an informal replacement with the adjacent village.
                  </div>
                  <div className="p-2.5 rounded bg-emerald-950/40 border border-emerald-600/60 text-xs text-emerald-200 font-medium flex items-center justify-between">
                    <span>B) Follow circular supervisor protocol and select pre-allocated reserve FSU.</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                  </div>
                </div>

                {/* Anti-Hallucination Citation Box */}
                <div className="pt-2">
                  <div className="p-3 rounded-lg bg-blue-950/50 border border-blue-800/70 text-[11px] text-blue-200 space-y-1">
                    <div className="flex items-center justify-between font-bold text-amber-300">
                      <span className="flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5" />
                        Verified Source Citation
                      </span>
                      <span>Page 27 • Clause 2.4.1</span>
                    </div>
                    <p className="text-slate-300 text-[10px] leading-snug font-mono">
                      "MoSPI NSS 78th Household Manual: Substitution shall not be made informally by the investigator..."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Domain Competency Framework Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            <Layers className="w-3.5 h-3.5" />
            <span>Mission Karmayogi FRAC Alignment</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            The 4 Competency Domains of Official Statistics
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Every question, circular, and training module is mapped to the four pillars of modern Indian statistical capacity:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Domain 1: Statistical */}
          <div className="card-elevated p-6 rounded-xl space-y-3 border-t-4 border-t-blue-600">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">1. Statistical</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Survey sampling frames, First Stage Unit (FSU) substitution, CPI weighting formulas, PLFS Usual Principal Status (UPS), and outlier detection.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-blue-700 flex items-center gap-1">
              <span>Benchmark: Level 4.0</span>
            </div>
          </div>

          {/* Domain 2: Technical */}
          <div className="card-elevated p-6 rounded-xl space-y-3 border-t-4 border-t-indigo-600">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">2. Technical (CAPI)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Computer-Assisted Personal Interviewing tablet protocols, offline data caching, 15m GPS geo-fencing, and cross-schedule validation.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-indigo-700 flex items-center gap-1">
              <span>Benchmark: Level 4.5</span>
            </div>
          </div>

          {/* Domain 3: Digital Governance */}
          <div className="card-elevated p-6 rounded-xl space-y-3 border-t-4 border-t-emerald-600">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">3. Digital Governance</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Collection of Statistics Act 2008 compliance, respondent privacy protection, data security, and audit trail preservation.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
              <span>Benchmark: Level 3.5</span>
            </div>
          </div>

          {/* Domain 4: Behavioural */}
          <div className="card-elevated p-6 rounded-xl space-y-3 border-t-4 border-t-amber-600">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">4. Behavioural</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Field respondent de-escalation, handling survey reluctance, ethical conduct, and accurate non-leading questioning techniques.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-amber-700 flex items-center gap-1">
              <span>Benchmark: Level 4.0</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works: 3-Step Flow */}
      <section className="bg-slate-100/70 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              The Pragati AI Grounded Intelligence Loop
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              From raw circular PDF upload to targeted iGOT course completion in under 3 minutes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs relative">
              <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-800 font-bold text-sm flex items-center justify-center mb-4">
                1
              </span>
              <h3 className="text-base font-bold text-slate-900 mb-2">Ingest & Chunk Circulars</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                PyMuPDF extracts digital text while Cloud Vision handles scanned circulars. Dense 384-d semantic vectors index every clause in PostgreSQL pgvector.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs relative">
              <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-800 font-bold text-sm flex items-center justify-center mb-4">
                2
              </span>
              <h3 className="text-base font-bold text-slate-900 mb-2">Grounded Practice & Citations</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Groq Cloud Llama-3.3-70B synthesizes scenario-based MCQs. Every option is mathematically bound to source text, eliminating hallucinations.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs relative">
              <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-bold text-sm flex items-center justify-center mb-4">
                3
              </span>
              <h3 className="text-base font-bold text-slate-900 mb-2">FRAC Radar & iGOT Pathway</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Skill deficits are recalculated in real time. Officers receive personalized accredited iGOT Karmayogi and NSSTA course enrollments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Bottom Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 to-blue-950 rounded-2xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-slate-800">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-bold tracking-tight">Ready to verify field competency?</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Log in as a Field Investigator to take a diagnostic assessment, or as a Regional Director to view division workforce readiness heatmaps.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/auth"
              className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-bold rounded-lg transition-colors shadow-sm"
            >
              Sign In to Portal
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
