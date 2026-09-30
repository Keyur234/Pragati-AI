import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { IGOTCourse } from '../services/mockDataService';
import { SUPERVISOR_DIVISION_ROSTER, MOSPI_MANUALS, IGOT_COURSES } from '../services/mockDataService';
import { CourseEnrollmentModal } from '../components/courses/CourseEnrollmentModal';
import { 
  Users, 
  CheckCircle2, 
  AlertTriangle, 
  Send, 
  Download, 
  Search, 
  Sparkles, 
  TrendingUp, 
  Layers, 
  MapPin,
  Check,
  Award,
  Clock,
  ArrowRight
} from 'lucide-react';

export const SupervisorConsolePage: React.FC = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [dispatchModalOpen, setDispatchModalOpen] = useState<boolean>(false);
  const [dispatchedSuccess, setDispatchedSuccess] = useState<boolean>(false);
  const [selectedCircular, setSelectedCircular] = useState(MOSPI_MANUALS[1].title);
  const [selectedTargetRole, setSelectedTargetRole] = useState('All Field Investigators (Grade I & II)');
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<IGOTCourse | null>(null);

  // Dedicated Supervisor accredited course list
  const supervisorCourses = IGOT_COURSES.filter((c) => c.targetRole === 'SUPERVISOR');

  // Filter roster
  const filteredRoster = SUPERVISOR_DIVISION_ROSTER.filter((officer) => {
    const matchesSearch = officer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      officer.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
      officer.employeeId.toLowerCase().includes(searchTerm.toLowerCase());

    if (filterStatus === 'ALL') return matchesSearch;
    return matchesSearch && officer.status === filterStatus;
  });

  const handleDispatch = () => {
    setDispatchedSuccess(true);
    setTimeout(() => {
      setDispatchedSuccess(false);
      setDispatchModalOpen(false);
      alert(`Mandatory Assessment for "${selectedCircular}" dispatched to 64 officers across ${user.zone}.`);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Supervisor Header */}
      <div className="bg-slate-900 text-white rounded-xl p-6 sm:p-8 border border-slate-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-amber-400 text-slate-950 uppercase tracking-wide">
              Supervisor Control Tower
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" /> {user.zone}
            </span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight font-display text-white">
            Division Workforce Readiness & Competency Console
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Regional Director: <strong>{user.name}</strong> • {user.department}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 shrink-0 flex-wrap">
          <button
            type="button"
            onClick={() => setDispatchModalOpen(true)}
            className="px-4 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-xs transition-colors flex items-center gap-2"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Dispatch Mandatory Quiz</span>
          </button>

          <button
            type="button"
            onClick={() => alert('MoSPI Capacity Building Compliance Report exported to Excel/PDF.')}
            className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-slate-300" />
            <span>Export Compliance Report</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Active Officers</p>
          <div className="text-2xl font-extrabold text-slate-900 font-display flex items-center justify-between">
            <span>64</span>
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-[11px] text-slate-500">Across 12 Regional District Units</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Field-Ready Certified</p>
          <div className="text-2xl font-extrabold text-emerald-700 font-display flex items-center justify-between">
            <span>52 (81.2%)</span>
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-[11px] text-emerald-600 font-medium">Above MoSPI Level 3.0 Threshold</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Training Required / At-Risk</p>
          <div className="text-2xl font-extrabold text-rose-700 font-display flex items-center justify-between">
            <span>12 (18.8%)</span>
            <AlertTriangle className="w-5 h-5 text-rose-600" />
          </div>
          <p className="text-[11px] text-rose-600 font-medium">Flagged for iGOT Retesting</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Monthly Tests Taken</p>
          <div className="text-2xl font-extrabold text-indigo-700 font-display flex items-center justify-between">
            <span>342</span>
            <TrendingUp className="w-5 h-5 text-indigo-600" />
          </div>
          <p className="text-[11px] text-slate-500">Average Score: 78.4%</p>
        </div>
      </div>

      {/* 4-Domain Competency Heatmap & Bottleneck Spotter */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 font-display">
              <Layers className="w-4 h-4 text-blue-700" />
              Division-Wide Competency Heatmap (Department Bottleneck Spotter)
            </h2>
            <p className="text-xs text-slate-500">
              Aggregated proficiency across all 64 officers in the Western Zone
            </p>
          </div>
          <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200">
            ⚠️ 1 Critical Curriculum Deficit Detected
          </span>
        </div>

        {/* Heatmap Progress Items */}
        <div className="space-y-4 text-xs">
          {/* Item 1: CAPI Entry */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-semibold">
              <span className="text-slate-800">CAPI Tablet Geo-fencing & Offline Scrutiny (Technical)</span>
              <span className="text-emerald-700 font-bold font-mono">94% (Exceptional)</span>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div className="bg-emerald-600 h-full rounded-full" style={{ width: '94%' }} />
            </div>
          </div>

          {/* Item 2: Survey Sampling */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-semibold">
              <span className="text-slate-800">Survey Sampling Design & FSU Substitution (Statistical)</span>
              <span className="text-blue-700 font-bold font-mono">78% (Good)</span>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full rounded-full" style={{ width: '78%' }} />
            </div>
          </div>

          {/* Item 3: CPI Index Formulas (BOTTLENECK) */}
          <div className="space-y-1.5 p-3 rounded-lg bg-rose-50/70 border border-rose-200">
            <div className="flex items-center justify-between font-semibold">
              <span className="text-rose-950 font-bold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                Consumer Price Index (CPI) Formulas & Substitution Rules (Statistical)
              </span>
              <span className="text-rose-700 font-extrabold font-mono">51% (CRITICAL DIVISION BOTTLENECK)</span>
            </div>
            <div className="w-full bg-rose-200 h-2.5 rounded-full overflow-hidden">
              <div className="bg-rose-600 h-full rounded-full" style={{ width: '51%' }} />
            </div>
            <p className="text-[11px] text-rose-800 pt-1">
              <strong>Supervisor Action Recommended:</strong> Over 48% of field investigators are missing questions regarding modal commodity substitution and base-price linking. Recommend dispatching the NSSTA CPI Refresher Course.
            </p>
          </div>

          {/* Item 4: Data Privacy */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-semibold">
              <span className="text-slate-800">Official Statistics Act 2008 & Respondent Privacy (Digital Governance)</span>
              <span className="text-emerald-700 font-bold font-mono">88% (Good)</span>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div className="bg-emerald-600 h-full rounded-full" style={{ width: '88%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Supervisory Leadership & Inspection Courses (iGOT Karmayogi Accredited) */}
      <div className="bg-white rounded-xl border border-indigo-200/90 shadow-xs p-6 space-y-5 bg-gradient-to-b from-white via-indigo-50/15 to-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-100 pb-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-900 border border-indigo-200 mb-1">
              <Award className="w-3.5 h-3.5 text-indigo-700" />
              <span>Supervisor Post & Cadre Leadership</span>
            </div>
            <h2 className="text-base font-bold text-slate-900 font-display">
              Accredited Supervisory Inspection & Leadership Modules
            </h2>
            <p className="text-xs text-slate-500">
              TPAC-approved training modules for Regional Directors, District Supervisors, and FOD Inspection Officers
            </p>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900 shrink-0"
          >
            <span>View All 16+ Courses</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4 Supervisor Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {supervisorCourses.map((course) => (
            <div
              key={course.id}
              className="p-4 rounded-xl border border-indigo-100 bg-white/90 hover:border-indigo-300 hover:shadow-xs transition-all space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[10px]">
                  <span className="font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-900 border border-indigo-200">
                    {course.provider}
                  </span>
                  <span className="text-slate-500 font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {course.duration}
                  </span>
                </div>
                <h3 className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                  {course.title}
                </h3>
                <p className="text-[11px] text-slate-600 line-clamp-2">
                  {course.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="text-indigo-800 font-semibold text-[10px]">
                  ★ {course.rating} • {course.enrolledCount.toLocaleString()} Enrolled
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCourseForModal(course)}
                  className="inline-flex items-center gap-1 font-bold text-indigo-700 hover:text-indigo-900 text-xs"
                >
                  <span>Open & Enroll</span>
                  <Sparkles className="w-3 h-3 text-amber-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Officer Roster Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 font-display">
              Field Officer Readiness Roster
            </h2>
            <p className="text-xs text-slate-500">Monitor individual certification status and assign targeted retests</p>
          </div>

          <div className="flex items-center gap-2">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name or district..."
                className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50/50"
              />
            </div>

            {/* Filter Dropdown */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white text-slate-800"
            >
              <option value="ALL">All Statuses</option>
              <option value="FIELD_READY">Field Ready</option>
              <option value="TRAINING_REQUIRED">Training Required</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] bg-slate-50/50">
                <th className="py-2.5 px-3">Officer Name</th>
                <th className="py-2.5 px-3">Designation</th>
                <th className="py-2.5 px-3">Assigned District</th>
                <th className="py-2.5 px-3">Readiness Score</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Active Deficit Area</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredRoster.map((officer) => (
                <tr key={officer.id} className="hover:bg-slate-50/80">
                  <td className="py-3 px-3 font-semibold text-slate-900">
                    <div>{officer.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{officer.employeeId}</div>
                  </td>
                  <td className="py-3 px-3">{officer.designation}</td>
                  <td className="py-3 px-3">{officer.district}</td>
                  <td className="py-3 px-3 font-bold font-mono">
                    <span className={officer.readinessScore >= 70 ? 'text-emerald-700' : 'text-rose-700'}>
                      {officer.readinessScore}%
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border ${
                      officer.status === 'FIELD_READY'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-rose-50 text-rose-800 border-rose-200'
                    }`}>
                      {officer.status === 'FIELD_READY' ? '✓ Certified Ready' : '⚠ Training Required'}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-600 font-medium">{officer.criticalGapTopic}</td>
                  <td className="py-3 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => alert(`Mandatory Retest on ${officer.criticalGapTopic} assigned to ${officer.name}. Link dispatched to their dashboard.`)}
                      className="px-2.5 py-1 rounded bg-slate-100 hover:bg-blue-50 text-blue-700 font-bold border border-slate-200 hover:border-blue-200 transition-colors"
                    >
                      Assign Retest
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dispatch Mandatory Assessment Modal */}
      {dispatchModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-base font-display">
                <Send className="w-4 h-4 text-blue-700" />
                Dispatch Mandatory Circular Assessment
              </div>
              <button
                onClick={() => setDispatchModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="block font-bold text-slate-700">Target Ministry Manual / Circular:</label>
                <select
                  value={selectedCircular}
                  onChange={(e) => setSelectedCircular(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white text-slate-800"
                >
                  {MOSPI_MANUALS.map((m) => (
                    <option key={m.id} value={m.title}>{m.title}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-slate-700">Target Officer Cadres:</label>
                <select
                  value={selectedTargetRole}
                  onChange={(e) => setSelectedTargetRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white text-slate-800"
                >
                  <option value="All Field Investigators (Grade I & II)">All Field Investigators (Grade I & II) — 48 Officers</option>
                  <option value="Junior Statistical Officers (JSO)">Junior Statistical Officers (JSO) — 12 Officers</option>
                  <option value="At-Risk Officers Only (Score < 70%)">At-Risk Officers Only (Score &lt; 70%) — 12 Officers</option>
                  <option value="Entire Western Division">Entire Western Division — 64 Officers</option>
                </select>
              </div>

              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-slate-700 space-y-1">
                <span className="font-bold text-blue-900 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Grounded Assessment Payload:
                </span>
                <p className="text-[11px]">
                  Generates 10 questions with verified citations from {selectedCircular}. A mandatory completion deadline of 48 hours will be enforced in the officers' portal.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setDispatchModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDispatch}
                disabled={dispatchedSuccess}
                className="px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
              >
                {dispatchedSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span>Dispatched!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Confirm & Dispatch Assessment</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive In-Platform Course Enrollment & Learning Player Modal */}
      <CourseEnrollmentModal
        course={selectedCourseForModal}
        isOpen={!!selectedCourseForModal}
        onClose={() => setSelectedCourseForModal(null)}
      />
    </div>
  );
};
