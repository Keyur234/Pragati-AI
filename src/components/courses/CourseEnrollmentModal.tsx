import React, { useState, useEffect } from 'react';
import type { IGOTCourse } from '../../services/mockDataService';
import { 
  Award, 
  Clock, 
  CheckCircle2, 
  ExternalLink, 
  X, 
  PlayCircle, 
  ShieldCheck, 
  Sparkles, 
  Volume2, 
  VolumeX,
  ArrowRight,
  ArrowLeft,
  Check,
  FileText
} from 'lucide-react';

interface CourseEnrollmentModalProps {
  course: IGOTCourse | null;
  isOpen: boolean;
  onClose: () => void;
  onEnrollSuccess?: (courseId: string) => void;
}

export const CourseEnrollmentModal: React.FC<CourseEnrollmentModalProps> = ({
  course,
  isOpen,
  onClose,
  onEnrollSuccess
}) => {
  const [isEnrolled, setIsEnrolled] = useState<boolean>(false);
  const [activeModuleIndex, setActiveModuleIndex] = useState<number>(0);
  const [completedModules, setCompletedModules] = useState<number[]>([]);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  useEffect(() => {
    if (!course) return;
    const enrolledSaved = localStorage.getItem(`enrolled_${course.id}`);
    setIsEnrolled(!!enrolledSaved);
    const completedSaved = localStorage.getItem(`completed_${course.id}`);
    if (completedSaved) {
      setIsCompleted(true);
      setCompletedModules([0, 1, 2, 3]);
    } else {
      setIsCompleted(false);
      setCompletedModules([]);
    }
    setActiveModuleIndex(0);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [course]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !course) return null;

  const handleEnroll = () => {
    setIsEnrolled(true);
    localStorage.setItem(`enrolled_${course.id}`, 'true');
    if (onEnrollSuccess) onEnrollSuccess(course.id);
  };

  const handleToggleModule = (idx: number) => {
    if (!completedModules.includes(idx)) {
      const next = [...completedModules, idx];
      setCompletedModules(next);
      if (next.length === (course.modules?.length || 4)) {
        setIsCompleted(true);
        localStorage.setItem(`completed_${course.id}`, 'true');
      }
    }
  };

  const handleQuickCompleteAll = () => {
    setIsEnrolled(true);
    localStorage.setItem(`enrolled_${course.id}`, 'true');
    setIsCompleted(true);
    localStorage.setItem(`completed_${course.id}`, 'true');
    setCompletedModules([0, 1, 2, 3]);
  };

  const activeModuleTitle = course.modules?.[activeModuleIndex] || `Module ${activeModuleIndex + 1}: Field Operational Procedures`;

  const handleSpeech = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm overflow-y-auto flex justify-center items-start p-3 sm:p-6 md:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          if ('speechSynthesis' in window) window.speechSynthesis.cancel();
          onClose();
        }
      }}
    >
      <div className="bg-white rounded-2xl max-w-4xl w-full border border-slate-200 shadow-2xl overflow-hidden my-4 sm:my-8 animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Top Control Bar with Back Button & Quick Actions */}
        <div className="bg-slate-950 text-white px-5 sm:px-6 py-3 border-b border-slate-800 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              if ('speechSynthesis' in window) window.speechSynthesis.cancel();
              onClose();
            }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 hover:text-amber-300 font-bold text-xs border border-slate-700 transition-colors cursor-pointer shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Course Catalog</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-[11px] text-slate-400 hidden sm:inline">Press Esc to close</span>
            <button
              type="button"
              onClick={() => {
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                onClose();
              }}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer text-xs"
              title="Close modal (Esc)"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>
        </div>

        {/* Modal Top Header with Karmayogi Bharat Branding */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-5 sm:p-6 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <span className="px-2.5 py-0.5 rounded-full font-bold bg-amber-400 text-slate-950 uppercase tracking-wide flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> iGOT Karmayogi Bharat
              </span>
              <span className="px-2 py-0.5 rounded bg-blue-900/70 text-blue-200 border border-blue-700/60 font-mono text-[11px]">
                {course.provider}
              </span>
              <span className="text-slate-300 text-xs flex items-center gap-1">
                <Clock className="w-3 h-3 text-amber-400" /> {course.duration}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold font-display text-white tracking-tight leading-snug">
              {course.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {course.description}
            </p>
          </div>
        </div>

        {/* Enrollment Status Strip */}
        <div className="bg-slate-50 px-5 sm:px-6 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-600">Enrollment Status:</span>
            {isCompleted ? (
              <span className="inline-flex items-center gap-1 font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-0.5 rounded-full border border-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Completed & Certified
              </span>
            ) : isEnrolled ? (
              <span className="inline-flex items-center gap-1 font-bold text-blue-700 bg-blue-100/80 px-2.5 py-0.5 rounded-full border border-blue-300">
                <PlayCircle className="w-3.5 h-3.5 text-blue-600" /> Enrolled (In Progress: {completedModules.length}/4 Modules)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 font-semibold text-amber-800 bg-amber-100/80 px-2.5 py-0.5 rounded-full border border-amber-300">
                Not Enrolled
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {!isEnrolled ? (
              <button
                type="button"
                onClick={handleEnroll}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Confirm Enrollment</span>
              </button>
            ) : !isCompleted ? (
              <button
                type="button"
                onClick={handleQuickCompleteAll}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-bold shadow-xs transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Simulate Complete Course</span>
              </button>
            ) : (
              <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> +2.0 CPD Credits Synced
              </span>
            )}
          </div>
        </div>

        {/* Content Body: Two Columns (Modules List + Active Module Player) */}
        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[460px] overflow-y-auto">
          {/* Left Column: 4 Modules Navigation (4 cols) */}
          <div className="md:col-span-5 bg-slate-50/70 p-4 border-r border-slate-200 space-y-2">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
              Course Syllabus ({course.modules?.length || 4} Modules)
            </p>

            <div className="space-y-1.5">
              {(course.modules || [
                'Module 1: Principles & Framework Guidelines',
                'Module 2: Field Protocols & In-Survey Validation',
                'Module 3: Non-sampling Errors & Scrutiny',
                'Module 4: Practical Case Studies & Compliance'
              ]).map((mod, idx) => {
                const isCurrent = activeModuleIndex === idx;
                const isModCompleted = completedModules.includes(idx);

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveModuleIndex(idx)}
                    className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all flex items-start justify-between gap-2 ${
                      isCurrent
                        ? 'bg-blue-50/90 border-blue-300 text-blue-950 font-bold shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/80'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="text-[10px] text-slate-400 font-mono">Module {idx + 1}</div>
                      <div className="line-clamp-2 leading-snug">{mod}</div>
                    </div>
                    <div className="shrink-0 mt-1">
                      {isModCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border border-slate-300" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Competency Gap Bridged Card */}
            <div className="p-3 rounded-lg bg-amber-50/70 border border-amber-200 text-[11px] space-y-1 mt-4">
              <span className="font-bold text-amber-950 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Competency Target:
              </span>
              <p className="text-slate-700 font-medium">{course.competencyAddressed}</p>
              <p className="font-bold text-emerald-800 text-[10px]">{course.gapBridgedLevels}</p>
            </div>
          </div>

          {/* Right Column: Active Module Reading & Learning Player (7 cols) */}
          <div className="md:col-span-7 p-5 sm:p-6 space-y-4 text-xs text-slate-700">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wide">
                  Now Playing: Module {activeModuleIndex + 1}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 font-display mt-0.5">
                  {activeModuleTitle}
                </h3>
              </div>

              {/* Read Aloud Button */}
              <button
                type="button"
                onClick={() => handleSpeech(`${activeModuleTitle}. In accordance with official MoSPI guidelines, all field personnel must adhere strictly to verified statistical manuals, ensuring zero non-sampling errors and preserving respondent confidentiality under the Collection of Statistics Act.`)}
                className={`p-2 rounded-lg border transition-colors ${
                  isSpeaking
                    ? 'bg-amber-100 text-amber-900 border-amber-300 animate-pulse'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
                title={isSpeaking ? 'Stop read aloud' : 'Read module summary aloud'}
              >
                {isSpeaking ? <VolumeX className="w-4 h-4 text-amber-700" /> : <Volume2 className="w-4 h-4 text-blue-700" />}
              </button>
            </div>

            {/* Core Training Content */}
            <div className="space-y-3 leading-relaxed text-slate-600">
              <div className="p-3 rounded-lg bg-blue-50/60 border border-blue-200 text-slate-800 space-y-1">
                <p className="font-bold text-blue-950 flex items-center gap-1 text-[11px]">
                  <FileText className="w-3.5 h-3.5 text-blue-700" /> Official MoSPI Training Directive:
                </p>
                <p className="text-[11px]">
                  "Field enumerators and supervisory officers must review the statutory clauses before executing survey schedules. Standard deviation exceeding 15 meters during GPS geo-fencing triggers mandatory scrutiny return."
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 text-xs">Core Learning Objectives:</h4>
                <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-700">
                  <li>Understand standard operating procedures approved by the National Statistical Systems Training Academy (NSSTA).</li>
                  <li>Perform door-to-door verification, quotation scrutiny, and cross-schedule validation without leading questions.</li>
                  <li>Enforce absolute confidentiality of respondent records under the Collection of Statistics Act, 2008.</li>
                  <li>Log telemetry records and submit verified reports to the Field Operations Division (FOD).</li>
                </ul>
              </div>
            </div>

            {/* Module Completion Toggle */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleToggleModule(activeModuleIndex)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  completedModules.includes(activeModuleIndex)
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                    : 'bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-800 border border-slate-200'
                }`}
              >
                <CheckCircle2 className={`w-3.5 h-3.5 ${completedModules.includes(activeModuleIndex) ? 'text-emerald-600' : 'text-slate-400'}`} />
                <span>{completedModules.includes(activeModuleIndex) ? 'Module Completed' : 'Mark Module as Read'}</span>
              </button>

              {activeModuleIndex < 3 && (
                <button
                  type="button"
                  onClick={() => {
                    handleToggleModule(activeModuleIndex);
                    setActiveModuleIndex(activeModuleIndex + 1);
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs flex items-center gap-1 shadow-2xs"
                >
                  <span>Next Module</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer with Back Button & Direct Link */}
        <div className="bg-slate-100 px-5 sm:px-6 py-3.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <button
            type="button"
            onClick={() => {
              if ('speechSynthesis' in window) window.speechSynthesis.cancel();
              onClose();
            }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold transition-colors cursor-pointer shadow-2xs"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-slate-500" />
            <span>Back to Course Catalog</span>
          </button>

          <div className="flex items-center gap-2">
            <a
              href="https://igotkarmayogi.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold transition-colors shadow-2xs"
            >
              <span>Visit igotkarmayogi.gov.in</span>
              <ExternalLink className="w-3.5 h-3.5 text-blue-700" />
            </a>

            <button
              type="button"
              onClick={() => {
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                onClose();
              }}
              className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold transition-colors cursor-pointer shadow-2xs"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
