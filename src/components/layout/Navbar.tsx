import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  ShieldCheck, 
  BookOpen, 
  LayoutDashboard, 
  Building2, 
  Sparkles,
  LogOut,
  MapPin,
  GraduationCap,
  FileUp,
  Award,
  Menu,
  X,
  User,
  Cpu,
  Database
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, role, switchRole, logout, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const isActive = (path: string) => location.pathname === path;

  // Determine active workspace section based on route
  const getActiveWorkspace = (): 'OFFICER' | 'SUPERVISOR' | 'AI_LAB' => {
    if (location.pathname === '/admin') return 'SUPERVISOR';
    if (location.pathname === '/studio' || location.pathname === '/pdf-generator') return 'AI_LAB';
    return 'OFFICER';
  };

  const activeWorkspace = getActiveWorkspace();

  const handleSelectWorkspace = (ws: 'OFFICER' | 'SUPERVISOR' | 'AI_LAB') => {
    if (ws === 'OFFICER') {
      switchRole('FIELD_INVESTIGATOR');
      if (location.pathname === '/admin') {
        navigate('/dashboard');
      } else if (!isActive('/dashboard') && !isActive('/quiz/active') && !isActive('/courses') && !isActive('/results/latest')) {
        navigate('/dashboard');
      }
    } else if (ws === 'SUPERVISOR') {
      switchRole('SUPERVISOR');
      navigate('/admin');
    } else if (ws === 'AI_LAB') {
      if (!isActive('/pdf-generator') && !isActive('/studio')) {
        navigate('/pdf-generator');
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Official Government of India Tricolor Header Bar */}
      <div className="gov-tricolor-bar" />

      {/* =================================================================== */}
      {/* TIER 1: BRAND IDENTITY, ROLE WORKSPACES, & USER PROFILE           */}
      {/* =================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Brand & MoSPI Identity */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <img
              src="/pragati_logo.png"
              alt="PRAGATI AI Official Logo"
              className="w-11 h-11 sm:w-12 sm:h-12 object-contain shrink-0 drop-shadow-xs group-hover:scale-105 transition-transform duration-200"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 font-display">
                  PRAGATI AI
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 uppercase tracking-wide">
                  MoSPI Official
                </span>
              </div>
              <p className="text-[10.5px] text-slate-500 font-medium hidden sm:block">
                AI for a Progressive Bharat • National Skill Intelligence
              </p>
            </div>
          </Link>

          {/* Central Role Workspace Switcher (Organized by Persona) */}
          {isAuthenticated && (
            <div className="hidden lg:flex items-center bg-slate-100/90 p-1 rounded-xl border border-slate-200/90 shadow-2xs">
              <button
                type="button"
                onClick={() => handleSelectWorkspace('OFFICER')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeWorkspace === 'OFFICER'
                    ? 'bg-white text-blue-700 shadow-xs border border-slate-200/80 font-extrabold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                <User className={`w-3.5 h-3.5 ${activeWorkspace === 'OFFICER' ? 'text-blue-600' : 'text-slate-400'}`} />
                <span>Officer Portal</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-blue-100/70 text-blue-800 font-semibold">
                  Learner
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectWorkspace('SUPERVISOR')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeWorkspace === 'SUPERVISOR'
                    ? 'bg-slate-900 text-white shadow-xs font-extrabold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                <Building2 className={`w-3.5 h-3.5 ${activeWorkspace === 'SUPERVISOR' ? 'text-amber-400' : 'text-slate-400'}`} />
                <span>Supervisor Command</span>
                <span className={`text-[9px] px-1.5 py-0.2 rounded font-semibold ${
                  activeWorkspace === 'SUPERVISOR' ? 'bg-slate-800 text-amber-300' : 'bg-slate-200 text-slate-700'
                }`}>
                  Admin
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectWorkspace('AI_LAB')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeWorkspace === 'AI_LAB'
                    ? 'bg-white text-indigo-700 shadow-xs border border-slate-200/80 font-extrabold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                <Sparkles className={`w-3.5 h-3.5 ${activeWorkspace === 'AI_LAB' ? 'text-indigo-600' : 'text-slate-400'}`} />
                <span>AI Knowledge Lab</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-100 text-amber-900 font-extrabold">
                  Groq AI
                </span>
              </button>
            </div>
          )}

          {/* Right Action Bar */}
          <div className="flex items-center gap-3">
            {/* Live Database Explorer Badge */}
            <a 
              href="http://127.0.0.1:8000/db" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-semibold text-blue-800 shadow-2xs hover:bg-blue-100 hover:border-blue-300 transition-all cursor-pointer" 
              title="Click to view real-time PostgreSQL Live Database Explorer"
            >
              <Database className="w-3 h-3 text-blue-600" />
              <span>Live DB: PostgreSQL</span>
            </a>

            {/* Live LLM Engine Connected Badge */}
            <div 
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-800 shadow-2xs" 
              title="Groq High-Speed LPU Cloud Inference: Connected & Grounded"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Groq LLM: Online</span>
            </div>

            {isAuthenticated ? (
              <div className="flex items-center gap-2.5">
                {/* Profile Avatar & Details */}
                <div className="flex items-center gap-2.5 pl-2 sm:border-l sm:border-slate-200">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-xs border border-blue-200 shrink-0">
                    {user.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-bold text-slate-800 leading-tight flex items-center gap-1">
                      {user.name}
                      {user.certifiedStatus && (
                        <span title="Field Ready Certified">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 inline" />
                        </span>
                      )}
                    </p>
                    <p className="text-[10px] text-slate-500 flex items-center gap-0.5">
                      <MapPin className="w-2.5 h-2.5 text-slate-400" /> {user.zone.split('-')[0]} • {role === 'SUPERVISOR' ? 'Supervisor' : 'Officer'}
                    </p>
                  </div>
                </div>

                {/* Logout Button */}
                <button
                  type="button"
                  onClick={logout}
                  title="Sign Out"
                  className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>

                {/* Mobile Menu Toggle Button */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                  title="Toggle Navigation Menu"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/pdf-generator"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors border border-indigo-200"
                >
                  <FileUp className="w-3.5 h-3.5 text-indigo-600" />
                  <span>PDF MCQ Lab</span>
                  <span className="text-[9px] px-1 bg-amber-200 text-amber-900 rounded font-extrabold">AI</span>
                </Link>
                <Link
                  to="/auth"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-blue-950 rounded-lg transition-colors shadow-xs"
                >
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  Sign In / Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* TIER 2: CONTEXTUAL SUB-NAVIGATION BAR (ROLE-SPECIFIC TOOLS)          */}
      {/* =================================================================== */}
      {isAuthenticated && (
        <div className="hidden lg:block bg-slate-50/95 border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-11">
            {/* Context Sub-Menu Links */}
            <div className="flex items-center gap-1">
              {activeWorkspace === 'OFFICER' && (
                <>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider pr-2 flex items-center gap-1">
                    <User className="w-3 h-3 text-blue-600" /> Officer Tools:
                  </span>

                  <Link
                    to="/dashboard"
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                      isActive('/dashboard')
                        ? 'bg-blue-600 text-white shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                    }`}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>Learner Hub</span>
                  </Link>

                  <Link
                    to="/quiz/active"
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                      isActive('/quiz/active')
                        ? 'bg-blue-600 text-white shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Practice Arena</span>
                  </Link>

                  <Link
                    to="/courses"
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                      isActive('/courses')
                        ? 'bg-blue-600 text-white shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>iGOT Courses</span>
                  </Link>

                  <Link
                    to="/results/latest"
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                      isActive('/results/latest')
                        ? 'bg-blue-600 text-white shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                    }`}
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>My Certificates</span>
                  </Link>
                </>
              )}

              {activeWorkspace === 'SUPERVISOR' && (
                <>
                  <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider pr-2 flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-amber-600" /> Supervisory Command:
                  </span>

                  <Link
                    to="/admin"
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                      isActive('/admin')
                        ? 'bg-slate-900 text-white shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5 text-amber-400" />
                    <span>Division Heatmap & Roster</span>
                  </Link>
                </>
              )}

              {activeWorkspace === 'AI_LAB' && (
                <>
                  <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider pr-2 flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-indigo-600" /> Grounding Lab:
                  </span>

                  <Link
                    to="/pdf-generator"
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                      isActive('/pdf-generator')
                        ? 'bg-indigo-600 text-white shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                    }`}
                  >
                    <FileUp className="w-3.5 h-3.5" />
                    <span>Custom PDF MCQ Lab</span>
                    <span className="text-[9px] px-1 bg-amber-200 text-amber-900 font-extrabold rounded">AI</span>
                  </Link>

                  <Link
                    to="/studio"
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                      isActive('/studio')
                        ? 'bg-indigo-600 text-white shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Circular Ingestion Studio</span>
                  </Link>
                </>
              )}
            </div>

            {/* Sub-bar Quick Hint */}
            <div className="text-[11px] text-slate-500 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
              <span>
                {activeWorkspace === 'OFFICER' && 'Personnel Competency Profiling • DoPT Guidelines'}
                {activeWorkspace === 'SUPERVISOR' && 'Zone Oversight • Field Investigator Tracking'}
                {activeWorkspace === 'AI_LAB' && 'PyMuPDF Document Extraction • Groq Qwen-27B Synthesis'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MOBILE / TABLET DRAWER (ORGANIZED BY ROLE SECTIONS)                 */}
      {/* =================================================================== */}
      {mobileMenuOpen && isAuthenticated && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-4 shadow-lg animate-in slide-in-from-top-2">
          {/* Section 1: Officer Workspace */}
          <div className="space-y-1">
            <div className="text-[11px] font-bold text-blue-700 uppercase tracking-wider px-2 flex items-center gap-1.5">
              <User className="w-3 h-3 text-blue-600" /> Officer Portal
            </div>
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
                isActive('/dashboard') ? 'bg-blue-50 text-blue-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-blue-600" />
              <span>Learner Hub & Competency Radar</span>
            </Link>
            <Link
              to="/quiz/active"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
                isActive('/quiz/active') ? 'bg-blue-50 text-blue-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Practice Arena</span>
            </Link>
            <Link
              to="/courses"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
                isActive('/courses') ? 'bg-blue-50 text-blue-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <GraduationCap className="w-4 h-4 text-emerald-600" />
              <span>iGOT Karmayogi Courses</span>
            </Link>
          </div>

          {/* Section 2: AI Knowledge Lab */}
          <div className="space-y-1 pt-2 border-t border-slate-100">
            <div className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider px-2 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-indigo-600" /> AI Knowledge & Grounding Lab
            </div>
            <Link
              to="/pdf-generator"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
                isActive('/pdf-generator') ? 'bg-indigo-50 text-indigo-900 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <FileUp className="w-4 h-4 text-indigo-600" />
              <span>Custom PDF MCQ Generator</span>
              <span className="text-[9px] px-1.5 py-0.2 bg-amber-100 text-amber-900 font-bold rounded">AI</span>
            </Link>
            <Link
              to="/studio"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
                isActive('/studio') ? 'bg-indigo-50 text-indigo-900 font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>Circular Ingestion Studio</span>
            </Link>
          </div>

          {/* Section 3: Supervisory Oversight */}
          <div className="space-y-1 pt-2 border-t border-slate-100">
            <div className="text-[11px] font-bold text-amber-800 uppercase tracking-wider px-2 flex items-center gap-1.5">
              <Building2 className="w-3 h-3 text-amber-600" /> Supervisory Oversight
            </div>
            <Link
              to="/admin"
              onClick={() => {
                switchRole('SUPERVISOR');
                setMobileMenuOpen(false);
              }}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
                isActive('/admin') ? 'bg-slate-900 text-white font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Building2 className="w-4 h-4 text-amber-400" />
              <span>Supervisor Division Console & Heatmap</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
