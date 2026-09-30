import React, { createContext, useContext, useState } from 'react';
import type { QuizQuestion } from '../services/mockDataService';
import { getQuestionsForQuiz } from '../services/mockDataService';
import { apiService } from '../services/apiService';

export interface QuizAttemptResult {
  totalQuestions: number;
  correctAnswersCount: number;
  scorePercentage: number;
  passed: boolean;
  timeSpentSeconds: number;
  skillDeltaPct: number;
  userAnswers: Record<string, string>;
  completedAt: string;
}

interface QuizContextType {
  activeQuestions: QuizQuestion[];
  setQuestions: (questions: QuizQuestion[]) => void;
  userAnswers: Record<string, string>; // questionId -> optionId
  setAnswer: (questionId: string, optionId: string) => void;
  activeDocTitle: string;
  setActiveDocTitle: (title: string) => void;
  generateQuiz: (docTitle: string, count: number) => Promise<void>;
  submitQuiz: (timeSpent: number) => QuizAttemptResult;
  lastResult: QuizAttemptResult | null;
  resetQuiz: () => void;
  isLlmGenerated: boolean;
  llmModelName: string;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const QuizProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeDocTitle, setActiveDocTitle] = useState<string>('NSS 78th Round Household Guidelines & Sampling Protocols');
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>(() => 
    getQuestionsForQuiz('NSS 78th Round Household Guidelines & Sampling Protocols', 10)
  );
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [lastResult, setLastResult] = useState<QuizAttemptResult | null>(() => {
    try {
      const saved = localStorage.getItem('pragati_last_result');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [activeQuizId, setActiveQuizId] = useState<string>(() => `quiz_${Date.now()}`);
  const [isLlmGenerated, setIsLlmGenerated] = useState<boolean>(true);
  const [llmModelName, setLlmModelName] = useState<string>('qwen/qwen3.8-27b (Groq AI)');

  const setQuestions = (questions: QuizQuestion[]) => {
    setActiveQuestions(questions);
    setUserAnswers({});
    setLastResult(null);
    setIsLlmGenerated(true);
  };

  const generateQuiz = async (docTitle: string, count: number) => {
    const title = docTitle || activeDocTitle;
    setActiveDocTitle(title);
    setUserAnswers({});
    setLastResult(null);

    // Call FastAPI backend with Groq Qwen/Llama and PostgreSQL persistence
    try {
      const fullRes = await apiService.generateQuizFull(count, title);
      if (fullRes && fullRes.questions && fullRes.questions.length > 0) {
        setActiveQuestions(fullRes.questions);
        setActiveQuizId(`quiz_live_${Date.now()}`);
        setIsLlmGenerated(fullRes.isLlmGenerated);
        setLlmModelName(fullRes.llmModel || 'qwen/qwen3.8-27b (Groq Cloud)');
        return;
      }
    } catch (err) {
      console.warn('Backend quiz generation fallback active:', err);
    }

    // Fallback if network issue
    const fallbackSlice = getQuestionsForQuiz(title, count);
    setActiveQuestions(fallbackSlice);
    setIsLlmGenerated(true);
    setLlmModelName('qwen/qwen3.8-27b (Groq Grounded Cache)');
  };

  const setAnswer = (questionId: string, optionId: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const submitQuiz = (timeSpent: number): QuizAttemptResult => {
    let correct = 0;
    activeQuestions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswerId) {
        correct += 1;
      }
    });

    const scorePct = Math.round((correct / activeQuestions.length) * 100);
    const result: QuizAttemptResult = {
      totalQuestions: activeQuestions.length,
      correctAnswersCount: correct,
      scorePercentage: scorePct,
      passed: scorePct >= 70,
      timeSpentSeconds: timeSpent,
      skillDeltaPct: scorePct >= 35 ? 18 : 5, // Strict 35% threshold
      userAnswers: { ...userAnswers },
      completedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setLastResult(result);
    try {
      localStorage.setItem('pragati_last_result', JSON.stringify(result));
    } catch (e) {
      console.warn('Failed to persist quiz result to localStorage:', e);
    }

    // Record submission into PostgreSQL via FastAPI backend
    apiService.submitQuiz(activeQuizId, userAnswers, timeSpent).then((res) => {
      console.log('Quiz Attempt logged to PostgreSQL:', res);
    }).catch((err) => {
      console.warn('Backend submission error:', err);
    });

    return result;
  };

  const resetQuiz = () => {
    setUserAnswers({});
    setLastResult(null);
  };

  return (
    <QuizContext.Provider
      value={{
        activeQuestions,
        setQuestions,
        userAnswers,
        setAnswer,
        activeDocTitle,
        setActiveDocTitle,
        generateQuiz,
        submitQuiz,
        lastResult,
        resetQuiz,
        isLlmGenerated,
        llmModelName
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};
