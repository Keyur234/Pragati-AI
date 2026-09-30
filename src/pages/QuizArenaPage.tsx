import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import { 
  Volume2, 
  Languages, 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';

export const QuizArenaPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    activeQuestions, 
    userAnswers, 
    setAnswer, 
    activeDocTitle, 
    submitQuiz,
    isLlmGenerated,
    llmModelName
  } = useQuiz();

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [bilingual, setBilingual] = useState<boolean>(false);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(600); // 10 mins
  const [showRawSnippet, setShowRawSnippet] = useState<boolean>(false);
  const [copilotOpen, setCopilotOpen] = useState<boolean>(false);
  const [isReading, setIsReading] = useState<boolean>(false);

  const currentQ = activeQuestions[currentIndex] || activeQuestions[0];
  const selectedOptionId = currentQ ? userAnswers[currentQ.id] : undefined;
  const isAnswered = Boolean(selectedOptionId);
  const isCorrect = currentQ && selectedOptionId === currentQ.correctAnswerId;

  // Reset index if question count changed
  useEffect(() => {
    if (currentIndex >= activeQuestions.length) {
      setCurrentIndex(0);
    }
  }, [activeQuestions.length, currentIndex]);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Web Speech API text-to-speech
  const handleReadAloud = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported in this browser.');
      return;
    }
    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      return;
    }

    const textToRead = bilingual && currentQ.questionHindi 
      ? currentQ.questionHindi 
      : currentQ.questionText;

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = 0.95;
    utterance.onend = () => setIsReading(false);
    setIsReading(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleFinish = () => {
    const timeSpent = 600 - secondsRemaining;
    submitQuiz(timeSpent);
    navigate('/results/latest');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Arena Header Bar */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs flex-wrap">
            <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-bold border border-blue-200 uppercase tracking-wide">
              Live Grounded Assessment
            </span>
            {isLlmGenerated && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                LLM: {llmModelName || 'qwen/qwen3.8-27b (Groq Cloud)'}
              </span>
            )}
            <span className="text-slate-400">•</span>
            <span className="text-slate-500 font-medium truncate max-w-xs">{activeDocTitle}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold text-slate-900 font-display">
              Question {currentIndex + 1} of {activeQuestions.length}
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
              Domain: {currentQ.domain}
            </span>
          </div>
        </div>

        {/* Action Controls: Timer & Audio & Bilingual */}
        <div className="flex items-center gap-2.5 self-end sm:self-auto">
          {/* Bilingual Toggle */}
          <button
            type="button"
            onClick={() => setBilingual(!bilingual)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 transition-all ${
              bilingual 
                ? 'bg-slate-900 text-white border-slate-900 shadow-xs' 
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{bilingual ? 'हिंदी सक्रिय' : 'English / Hindi'}</span>
          </button>

          {/* Text-to-Speech Read Aloud */}
          <button
            type="button"
            onClick={handleReadAloud}
            className={`p-2 rounded-lg border text-xs font-bold transition-all flex items-center gap-1 ${
              isReading 
                ? 'bg-amber-500 text-white border-amber-500 animate-pulse' 
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
            title="Read question aloud (Web Speech API)"
          >
            <Volume2 className="w-4 h-4" />
            <span className="hidden sm:inline">{isReading ? 'Stop' : 'Read Aloud'}</span>
          </button>

          {/* Countdown Clock */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-amber-400 font-mono text-xs font-bold shadow-xs">
            <Clock className="w-3.5 h-3.5" />
            <span>{formatTime(secondsRemaining)}</span>
          </div>
        </div>
      </div>

      {/* Visual Progress Bar */}
      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
        <div 
          className="bg-blue-600 h-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / activeQuestions.length) * 100}%` }}
        />
      </div>

      {/* Main Question Card Container */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
        {/* Question Text */}
        <div className="space-y-3">
          <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
            {currentQ.questionText}
          </p>

          {bilingual && currentQ.questionHindi && (
            <p className="text-sm font-medium text-slate-700 bg-amber-50/50 p-3 rounded-lg border border-amber-200/60 leading-relaxed font-serif">
              {currentQ.questionHindi}
            </p>
          )}
        </div>

        {/* 4 Options Grid */}
        <div className="space-y-3">
          {currentQ.options.map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isSelected = selectedOptionId === opt.id;
            const isCorrectOption = opt.id === currentQ.correctAnswerId;

            let optionStyle = 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-800';

            if (isAnswered) {
              if (isSelected && isCorrect) {
                optionStyle = 'border-emerald-500 bg-emerald-50/80 text-emerald-950 font-semibold ring-1 ring-emerald-500';
              } else if (isSelected && !isCorrect) {
                optionStyle = 'border-rose-500 bg-rose-50/80 text-rose-950 font-semibold ring-1 ring-rose-500';
              } else if (isCorrectOption) {
                optionStyle = 'border-emerald-500 bg-emerald-50/50 text-emerald-900 font-semibold border-dashed';
              } else {
                optionStyle = 'border-slate-200 opacity-60 text-slate-500';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isAnswered}
                onClick={() => setAnswer(currentQ.id, opt.id)}
                className={`w-full p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${optionStyle}`}
              >
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                  isAnswered && isSelected && isCorrect
                    ? 'bg-emerald-600 text-white'
                    : isAnswered && isSelected && !isCorrect
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}>
                  {letter}
                </span>

                <div className="flex-1 text-xs sm:text-sm pt-0.5">
                  <div>{opt.text}</div>
                  {bilingual && opt.textHindi && (
                    <div className="text-xs text-slate-600 pt-1 font-serif">{opt.textHindi}</div>
                  )}
                </div>

                {isAnswered && isSelected && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                )}
                {isAnswered && isSelected && !isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Grounding & Verified Citation Drawer (Appears upon answering) */}
        {isAnswered && (
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4 animate-fadeIn">
            {/* Status Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {isCorrect ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-100/70 px-2.5 py-1 rounded-md">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Correct Assessment Choice
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-800 bg-rose-100/70 px-2.5 py-1 rounded-md">
                    <XCircle className="w-4 h-4 text-rose-600" /> Incorrect Choice (Audit Alert)
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setCopilotOpen(!copilotOpen)}
                className="text-xs font-semibold text-blue-700 hover:text-blue-900 flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                {copilotOpen ? 'Hide Pragati Copilot' : 'Ask Pragati Copilot'}
              </button>
            </div>

            {/* Official Rationale */}
            <div className="space-y-1 text-xs text-slate-700 leading-relaxed">
              <span className="font-bold text-slate-900">Official Rationale:</span>
              <p>{currentQ.explanation}</p>
            </div>

            {/* Anti-Hallucination Citation Badge */}
            <div className="p-3 rounded-lg bg-blue-950 text-white text-xs space-y-2 border border-blue-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold text-[11px]">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Verified MoSPI Source Citation</span>
                </div>
                <div className="text-[11px] text-blue-200 font-mono">
                  {currentQ.citation.documentTitle} • Page {currentQ.citation.page}
                </div>
              </div>

              <div className="text-[11px] text-slate-300 font-semibold">
                {currentQ.citation.clause}
              </div>

              {/* View Raw Extract Button */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowRawSnippet(!showRawSnippet)}
                  className="text-[11px] text-blue-300 hover:text-white underline font-medium"
                >
                  {showRawSnippet ? '▲ Hide Original Manual Paragraph' : '▼ View Original Manual Paragraph (Verbatim)'}
                </button>

                {showRawSnippet && (
                  <div className="mt-2 p-2.5 rounded bg-slate-900/90 text-slate-200 font-mono text-[10px] leading-relaxed border border-slate-700">
                    "{currentQ.citation.rawSnippet}"
                  </div>
                )}
              </div>
            </div>

            {/* Pragati Copilot Doubt Assistant Mini Drawer */}
            {copilotOpen && (
              <div className="p-3.5 rounded-lg bg-indigo-50 border border-indigo-200 text-xs text-indigo-950 space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-indigo-900">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span>Pragati Copilot Explanation for Field Officers</span>
                </div>
                <p className="text-[11px] text-slate-700 leading-relaxed">
                  <strong>Why does this matter in the field?</strong> Under MoSPI audit regulations, informal village substitution leads to biased sampling variance. Always consult your supervisor's official pre-randomized reserve list to ensure National Statistical Commission standards.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Navigation Bar */}
      <div className="flex items-center justify-between bg-white rounded-xl border border-slate-200 shadow-xs p-4">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((prev) => prev - 1)}
          className={`px-4 py-2 rounded-lg text-xs font-bold border flex items-center gap-1 transition-all ${
            currentIndex === 0
              ? 'opacity-40 cursor-not-allowed bg-slate-50 text-slate-400 border-slate-200'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <div className="flex items-center gap-2">
          {currentIndex < activeQuestions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIndex((prev) => prev + 1)}
              className="px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1"
            >
              <span>Next Question</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="px-6 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Finish & Submit Assessment</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
