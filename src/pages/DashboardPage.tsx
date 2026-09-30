import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useQuiz } from '../context/QuizContext';
import { INITIAL_COMPETENCIES } from '../services/mockDataService';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  Legend, 
  Tooltip 
} from 'recharts';
import { 
  ShieldCheck, 
  AlertTriangle, 
  TrendingUp, 
  BookOpen, 
  Sparkles, 
  Award, 
  ArrowRight, 
  MapPin, 
  CheckCircle2
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { lastResult } = useQuiz();

  const isDemoPriya = user.email === 'priya.patel@mospi.gov.in';
  const hasAttempt = Boolean(lastResult || isDemoPriya);

  // Radar Data preparation
  const radarData = INITIAL_COMPETENCIES.map((c) => ({
    domain: c.domain,
    Assessed: c.current,
    Benchmark: c.benchmark,
    fullMark: 5.0,
  }));

  const criticalGaps = INITIAL_COMPETENCIES.filter((c) => c.deficit < 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Officer Header Profile Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-900 to-indigo-950 text-white font-bold text-xl flex items-center justify-center border border-blue-800 shadow-xs shrink-0">
            {user.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-extrabold text-slate-900 font-display">{user.name}</h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Field Ready ({user.readinessScore}%)
              </span>
            </div>
            <p className="text-xs text-slate-600 font-medium">{user.designation} • {user.department}</p>
            <div className="flex items-center gap-4 text-xs text-slate-500 pt-0.5">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {user.zone}</span>
              <span>ID: <code className="text-slate-700 font-mono">{user.employeeId}</code></span>
              <span>Exp: {user.experienceYears} Years</span>
            </div>
          </div>
        </div>

        {/* Quick Diagnostic Launch Action */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <Link
            to="/studio"
            className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors"
          >
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span>Upload Manual</span>
          </Link>
          <Link
            to="/quiz/active"
            className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 shadow-xs transition-colors"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Take Practice Assessment</span>
          </Link>
        </div>
      </div>

      {/* Grid: 4-Domain Radar + Gap Action Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Radar Chart (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 font-display">
                <TrendingUp className="w-4 h-4 text-blue-700" />
                4-Domain FRAC Competency Radar
              </h2>
              <p className="text-xs text-slate-500">
                MoSPI Target Benchmark (Level 1 to 5) vs. Your Verified Field Proficiency
              </p>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded bg-blue-50 text-blue-800 border border-blue-200">
              Level Scale: 1.0 – 5.0
            </span>
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="75%">
                <PolarGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <PolarAngleAxis 
                  dataKey="domain" 
                  tick={{ fill: '#334155', fontSize: 11, fontWeight: 600 }} 
                />
                <PolarRadiusAxis 
                  angle={30} 
                  domain={[0, 5]} 
                  stroke="#94a3b8" 
                  tick={{ fill: '#64748b', fontSize: 10 }} 
                />
                {/* Benchmark Polygon */}
                <Radar
                  name="MoSPI Cadre Benchmark"
                  dataKey="Benchmark"
                  stroke="#059669"
                  fill="#10b981"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
                {/* Assessed Proficiency Polygon */}
                <Radar
                  name="Current Assessed Level"
                  dataKey="Assessed"
                  stroke="#2563eb"
                  fill="#3b82f6"
                  fillOpacity={0.35}
                  strokeWidth={2.5}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
                <Legend 
                  wrapperStyle={{ paddingTop: '10px', fontSize: '11px', fontWeight: 600 }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Quick Domain Summary Stats */}
          <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-100 text-center">
            {INITIAL_COMPETENCIES.map((c) => (
              <div key={c.domain} className="p-2 rounded bg-slate-50 border border-slate-100">
                <p className="text-[10px] text-slate-500 font-semibold truncate">{c.domain}</p>
                <p className="text-sm font-bold text-slate-900 font-display">
                  {c.current} <span className="text-[10px] text-slate-400 font-normal">/ {c.benchmark}</span>
                </p>
                <span className={`text-[9px] font-bold ${c.deficit < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {c.deficit > 0 ? `+${c.deficit}` : `${c.deficit}`}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Prioritized Skill Gaps & Targeted Launchers (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 font-display">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  Prioritized Skill Gaps
                </h2>
                <p className="text-xs text-slate-500">Immediate focus areas for certification</p>
              </div>
              <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                {criticalGaps.length} Deficits
              </span>
            </div>

            <div className="space-y-3">
              {criticalGaps.map((gap, index) => (
                <div
                  key={index}
                  className={`p-3.5 rounded-lg border text-xs space-y-2.5 transition-all ${
                    gap.criticality === 'CRITICAL'
                      ? 'bg-rose-50/50 border-rose-200'
                      : 'bg-amber-50/40 border-amber-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                          gap.criticality === 'CRITICAL'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {gap.criticality} GAP
                      </span>
                      <h3 className="font-bold text-slate-900 mt-1">{gap.topic}</h3>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-extrabold text-rose-700 font-mono">{gap.deficit} Levels</span>
                      <p className="text-[10px] text-slate-500">Deficit</p>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-600 leading-snug">
                    Benchmark: <strong>{gap.benchmark}</strong> | Current: <strong>{gap.current}</strong> in {gap.domain}
                  </p>

                  <div className="pt-1 flex items-center justify-between">
                    <Link
                      to={`/studio?topic=${encodeURIComponent(gap.domain)}`}
                      className="inline-flex items-center gap-1 font-bold text-blue-700 hover:text-blue-900 hover:underline"
                    >
                      <span>Start Targeted Practice</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* iGOT Quick Access Banner */}
          <div className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-xl p-5 text-white border border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-amber-400 font-bold flex items-center gap-1">
                <Award className="w-4 h-4" /> iGOT Karmayogi Sync Active
              </span>
              <span className="text-[10px] text-slate-400 font-mono">NSSTA TPAC</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Complete practice assessments to unlock verifiable digital badges on the Karmayogi Bharat portal.
            </p>
            <div className="pt-1 flex flex-col gap-2">
              <Link
                to="/courses"
                className="inline-flex items-center justify-between p-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors"
              >
                <span>Browse 16+ Accredited iGOT Courses</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              {hasAttempt ? (
                <Link
                  to="/results/latest"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white pt-1"
                >
                  <span>View Latest Verified Certificate</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <Link
                  to="/studio"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 pt-1"
                >
                  <span>Take Assessment to Earn Certificate</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Recent Completed Assessments Activity */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 font-display">Recent Assessment Records</h2>
          {!hasAttempt && (
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
              Assessment Required
            </span>
          )}
        </div>

        {hasAttempt ? (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] bg-slate-50/50">
                  <th className="py-2.5 px-3">Manual / Circular</th>
                  <th className="py-2.5 px-3">Questions</th>
                  <th className="py-2.5 px-3">Score</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Skill Delta</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr className="hover:bg-slate-50/80">
                  <td className="py-3 px-3 font-semibold text-slate-900">
                    {lastResult ? 'Custom Diagnostic Assessment' : 'NSS 78th Round Household Guidelines'}
                  </td>
                  <td className="py-3 px-3">{lastResult ? `${lastResult.totalQuestions} MCQs` : '10 MCQs'}</td>
                  <td className="py-3 px-3 font-bold text-emerald-700">
                    {lastResult ? `${lastResult.scorePercentage}% (${lastResult.correctAnswersCount}/${lastResult.totalQuestions})` : '80% (8/10)'}
                  </td>
                  <td className="py-3 px-3">
                    {(lastResult ? lastResult.scorePercentage >= 70 : true) ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" /> Passed
                      </span>
                    ) : (lastResult && lastResult.scorePercentage >= 35) ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                        Qualified (≥35%)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                        Retake Needed
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 font-bold text-blue-700">
                    {lastResult ? `+${lastResult.skillDeltaPct}% FRAC` : '+18% Sampling'}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <Link to="/results/latest" className="text-blue-600 hover:text-blue-800 font-semibold">
                      View Pathway & Certificate →
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-10 px-4 space-y-3 bg-slate-50/60 rounded-xl border border-dashed border-slate-300">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 mx-auto flex items-center justify-center border border-amber-200">
              <Award className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <p className="font-bold text-slate-800 text-sm">No Assessment Completed Yet</p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Official certificates and competency benchmark records are issued once you complete a diagnostic test on survey manuals with a score of at least 35%.
              </p>
            </div>
            <div className="pt-2">
              <Link
                to="/studio"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold shadow-xs transition-colors"
              >
                <span>Launch First Grounded Assessment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
