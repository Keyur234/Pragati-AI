import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { QuizProvider } from './context/QuizContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// The 7 Core Pages
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { StudioPage } from './pages/StudioPage';
import { QuizArenaPage } from './pages/QuizArenaPage';
import { ResultsPage } from './pages/ResultsPage';
import { SupervisorConsolePage } from './pages/SupervisorConsolePage';
import { CoursesPage } from './pages/CoursesPage';
import { PdfMcqGeneratorPage } from './pages/PdfMcqGeneratorPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <QuizProvider>
          <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
            <Navbar />
            <main className="flex-1">
              <Routes>
                {/* 1. Public Landing Page */}
                <Route path="/" element={<LandingPage />} />

                {/* 2. Role-Based Authentication & Profiling */}
                <Route path="/auth" element={<AuthPage />} />

                {/* 3. Learner Dashboard & 4-Domain Radar */}
                <Route path="/dashboard" element={<DashboardPage />} />

                {/* 4. Document Ingestion Studio */}
                <Route path="/studio" element={<StudioPage />} />

                {/* 5. Custom PDF & Subject MCQ Generator Lab */}
                <Route path="/pdf-generator" element={<PdfMcqGeneratorPage />} />

                {/* 6. Interactive Practice Arena */}
                <Route path="/quiz/:quizId" element={<QuizArenaPage />} />

                {/* 7. Assessment Results & iGOT Karmayogi Recommender */}
                <Route path="/results/:resultId" element={<ResultsPage />} />

                {/* 8. Dedicated iGOT Karmayogi & NSSTA Course Hub */}
                <Route path="/courses" element={<CoursesPage />} />

                {/* 9. Supervisor Control Tower & Heatmaps */}
                <Route path="/admin" element={<SupervisorConsolePage />} />

                {/* Catch-all Redirect */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </QuizProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
