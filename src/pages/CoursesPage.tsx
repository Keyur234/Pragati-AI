import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import type { IGOTCourse } from '../services/mockDataService';
import { IGOT_COURSES } from '../services/mockDataService';
import { CourseEnrollmentModal } from '../components/courses/CourseEnrollmentModal';
import { 
  Award, 
  Search, 
  Clock, 
  ChevronDown, 
  ChevronUp, 
  Briefcase, 
  BookOpen, 
  CheckCircle2,
  Sparkles,
  ArrowLeft
} from 'lucide-react';

export const CoursesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState<'ALL' | 'FIELD_INVESTIGATOR' | 'SUPERVISOR' | 'JSO_SSO'>('ALL');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>('igot_sup_01');
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<IGOTCourse | null>(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const courseParam = params.get('course');
    if (courseParam) {
      const found = IGOT_COURSES.find((c) => c.id === courseParam);
      if (found) setSelectedCourseForModal(found);
    }
  }, []);

  const filteredCourses = IGOT_COURSES.filter((course) => {
    const matchesSearch = 
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.competencyAddressed.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesRole = 
      selectedRole === 'ALL' || 
      course.targetRole === 'ALL' || 
      course.targetRole === selectedRole;

    return matchesSearch && matchesRole;
  });

  const toggleExpand = (id: string) => {
    setExpandedCourseId(expandedCourseId === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Breadcrumb & Back Navigation */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:text-blue-700 hover:bg-slate-50 transition-colors shadow-2xs"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-slate-500" />
          <span>Back to Officer Dashboard</span>
        </Link>
        <span className="text-xs text-slate-500 hidden sm:inline">
          MoSPI Competency Framework • TPAC & NSSTA Approved
        </span>
      </div>

      {/* Clean Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200">
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>Mission Karmayogi & NSSTA Official Training Catalog</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
            Accredited Competency Bridging Courses
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Targeted training pathways approved by the Training Policy & Accreditation Committee (TPAC) 
            and National Statistical Systems Training Academy (NSSTA), specifically curated for 
            <strong> Field Investigators</strong>, <strong>Supervisors</strong>, and <strong>Statistical Officers</strong>.
          </p>
        </div>
      </div>

      {/* Clean Filter and Search Toolbar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by topic, keyword, or manual..."
              className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50/50"
            />
          </div>

          {/* Quick Counter */}
          <div className="text-xs text-slate-500 font-medium">
            Showing <strong className="text-slate-900">{filteredCourses.length}</strong> accredited modules
          </div>
        </div>

        {/* Role Filters Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
            <Briefcase className="w-3.5 h-3.5 text-slate-400" /> Role Track:
          </span>
          <button
            onClick={() => setSelectedRole('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              selectedRole === 'ALL'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Cadres ({IGOT_COURSES.length})
          </button>
          <button
            onClick={() => setSelectedRole('SUPERVISOR')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              selectedRole === 'SUPERVISOR'
                ? 'bg-indigo-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Supervisors & Directors (4)
          </button>
          <button
            onClick={() => setSelectedRole('FIELD_INVESTIGATOR')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              selectedRole === 'FIELD_INVESTIGATOR'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Field Investigators (6)
          </button>
          <button
            onClick={() => setSelectedRole('JSO_SSO')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              selectedRole === 'JSO_SSO'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Statistical Cadres / JSO (2)
          </button>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCourses.map((course) => {
          const isExpanded = expandedCourseId === course.id;
          const isSupervisorCourse = course.targetRole === 'SUPERVISOR';

          return (
            <div
              key={course.id}
              className={`bg-white rounded-xl border transition-all duration-200 p-5 sm:p-6 flex flex-col justify-between space-y-4 hover:shadow-md ${
                isSupervisorCourse 
                  ? 'border-indigo-200/80 bg-gradient-to-b from-white via-indigo-50/10 to-white' 
                  : 'border-slate-200'
              }`}
            >
              {/* Header Badges */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                    isSupervisorCourse 
                      ? 'bg-indigo-100 text-indigo-900 border border-indigo-200' 
                      : 'bg-blue-100 text-blue-900 border border-blue-200'
                  }`}>
                    {course.provider}
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {course.duration}
                    </span>
                    <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      ★ {course.rating}
                    </span>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                  {course.title}
                </h3>

                {course.description && (
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {course.description}
                  </p>
                )}
              </div>

              {/* Target Competency & Gap Bridged */}
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-700">Target Competency:</span>
                  <span className="font-medium text-slate-900">{course.competencyAddressed}</span>
                </div>
                <div className="flex items-center justify-between text-emerald-800 font-bold text-[11px]">
                  <span>Outcome Impact:</span>
                  <span>{course.gapBridgedLevels}</span>
                </div>
              </div>

              {/* Expandable Syllabus Modules */}
              {course.modules && course.modules.length > 0 && (
                <div className="border-t border-slate-100 pt-2">
                  <button
                    onClick={() => toggleExpand(course.id)}
                    className="w-full flex items-center justify-between text-xs font-semibold text-slate-700 hover:text-slate-900 py-1"
                  >
                    <span className="flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                      Course Syllabus ({course.modules.length} Modules)
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-2 pl-2 space-y-1.5 border-l-2 border-blue-400 text-xs text-slate-600">
                      {course.modules.map((mod, idx) => (
                        <div key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{mod}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                <div className="flex items-center gap-1 flex-wrap">
                  {course.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCourseForModal(course)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-blue-900 transition-colors shrink-0 shadow-2xs"
                >
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>Enroll on iGOT</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl border border-slate-200 space-y-2">
          <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-sm font-bold text-slate-700">No courses match your filter</h3>
          <p className="text-xs text-slate-500">Try adjusting your search keywords or role selection.</p>
          <button
            onClick={() => { setSearchTerm(''); setSelectedRole('ALL'); }}
            className="mt-2 text-xs font-bold text-blue-700 hover:underline"
          >
            Clear all filters
          </button>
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
