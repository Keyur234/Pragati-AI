import React from 'react';
import { ShieldCheck, ExternalLink, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-white font-bold text-sm">
              <img
                src="/pragati_logo.png"
                alt="PRAGATI AI Emblem"
                className="w-7 h-7 object-contain rounded-full bg-white p-0.5 shadow-2xs"
              />
              PRAGATI AI PORTAL
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              An AI-Enabled Skill Intelligence & Grounded Competency Platform designed for the Ministry of Statistics and Programme Implementation (MoSPI) and aligned with Mission Karmayogi.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-amber-400/90 font-medium">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              Smart India Hackathon (SIH26101)
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-xs tracking-wider uppercase">Official Frameworks</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://igotkarmayogi.gov.in" target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1">
                  iGOT Karmayogi Bharat <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </a>
              </li>
              <li>
                <a href="https://www.mospi.gov.in" target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1">
                  MoSPI Official Portal <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </a>
              </li>
              <li>
                <a href="https://dopt.gov.in" target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1">
                  DoPT Mission Karmayogi <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </a>
              </li>
              <li>
                <span className="text-slate-500">NSSTA Training Academy (TPAC)</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-xs tracking-wider uppercase">Platform Modules</h4>
            <ul className="space-y-2 text-xs">
              <li><span className="text-slate-400">4-Domain FRAC Competency Radar</span></li>
              <li><span className="text-slate-400">PyMuPDF Layout Document Ingestor</span></li>
              <li><span className="text-slate-400">Groq Cloud Grounded Practice Arena</span></li>
              <li><span className="text-slate-400">Anti-Hallucination Page Citations</span></li>
              <li><span className="text-slate-400">Supervisor Division Heatmap & Roster</span></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-white font-semibold mb-3 text-xs tracking-wider uppercase">Audit & Governance</h4>
            <div className="bg-slate-800/80 p-3 rounded-md border border-slate-700/60 text-[11px] leading-relaxed">
              <p className="flex items-center gap-1.5 text-emerald-400 font-semibold mb-1">
                <ShieldCheck className="w-3.5 h-3.5" /> 100% Grounded Architecture
              </p>
              All practice questions and explanations carry verifiable cryptographic clause citations to official gazettes and survey manuals.
            </div>
            <p className="text-[11px] text-slate-500 pt-1">
              Version: <code className="text-slate-400">v1.0.0-SIH2026-RELEASE</code>
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 text-center text-slate-500 text-[11px] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 2026 Ministry of Statistics & Programme Implementation (MoSPI), Government of India.</p>
          <p className="text-slate-400">
            Engineered for <span className="text-amber-400 font-medium">Smart India Hackathon</span> — Problem Statement ID: SIH26101
          </p>
        </div>
      </div>
    </footer>
  );
};
