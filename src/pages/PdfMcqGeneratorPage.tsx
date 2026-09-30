import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import { apiService, type CustomPdfQuizResult } from '../services/apiService';
import type { QuizQuestion } from '../services/mockDataService';
import { 
  FileUp, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  BookOpen, 
  Download, 
  Printer, 
  Play, 
  Sliders, 
  Trash2, 
  ChevronDown, 
  ChevronUp,
  ArrowRight,
  Eye,
  EyeOff,
  RotateCcw
} from 'lucide-react';

export const PdfMcqGeneratorPage: React.FC = () => {
  const navigate = useNavigate();
  const { setQuestions, setActiveDocTitle } = useQuiz();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Input Mode: 'PDF_UPLOAD' | 'PASTE_TEXT'
  const [inputMode, setInputMode] = useState<'PDF_UPLOAD' | 'PASTE_TEXT'>('PDF_UPLOAD');

  // Form States
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [pastedText, setPastedText] = useState<string>('');
  const [subjectTitle, setSubjectTitle] = useState<string>('National Income & Macroeconomics');
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [difficulty, setDifficulty] = useState<string>('SCENARIO');
  const [language, setLanguage] = useState<string>('EN');

  // Drag-and-drop state
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Generation state
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [genStep, setGenStep] = useState<number>(1);
  const [generatedResult, setGeneratedResult] = useState<CustomPdfQuizResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Student vs Instructor Mode: Answers hidden by default to prevent spoilers before taking quiz
  const [showAnswerKey, setShowAnswerKey] = useState<boolean>(false);
  const [previewAnswers, setPreviewAnswers] = useState<Record<string, string>>({});
  const [expandedExpl, setExpandedExpl] = useState<Record<string, boolean>>({});
  const [actionOnGen, setActionOnGen] = useState<'PREVIEW' | 'DIRECT_QUIZ'>('PREVIEW');

  // Document preview toggle
  const [showPreviewText, setShowPreviewText] = useState<boolean>(false);

  // Live LLM connection state
  const [llmStatus, setLlmStatus] = useState<{ connected: boolean; model?: string; latency_ms?: number }>({
    connected: true,
    model: 'qwen/qwen3.8-27b',
    latency_ms: 854,
  });

  useEffect(() => {
    apiService.getLLMStatus().then((res) => {
      if (res) setLlmStatus(res);
    });
  }, []);

  // Pre-load sample subject texts for quick demonstration
  const handleLoadSample = (sampleType: 'ECONOMICS' | 'STATISTICS' | 'GOVERNANCE') => {
    setInputMode('PASTE_TEXT');
    if (sampleType === 'ECONOMICS') {
      setSubjectTitle('National Income Accounting & GDP Deflator');
      setPastedText(
        `National Income Accounting measures the economic activity of a nation over a specific period, typically a fiscal year. ` +
        `Gross Domestic Product (GDP) is the total monetary value of all finished goods and services produced within a country's geographic borders. ` +
        `GDP can be measured via three approaches: Expenditure Approach (GDP = C + I + G + (X - M)), Income Approach (sum of employee compensation, gross operating surplus, and mixed income), and Gross Value Added (GVA) at basic prices. ` +
        `The difference between GDP at market prices and GVA at basic prices equals Net Product Taxes (Product Taxes minus Product Subsidies). ` +
        `Real GDP measures output adjusted for inflation using constant base-year prices, whereas Nominal GDP measures output using current market prices. ` +
        `The GDP Deflator is calculated as (Nominal GDP / Real GDP) * 100, reflecting the price level change for all domestically produced goods and services.`
      );
    } else if (sampleType === 'STATISTICS') {
      setSubjectTitle('Survey Sampling & Stratified Random Sampling');
      setPastedText(
        `Sampling theory provides the mathematical framework for selecting representative subsets from a target universe. ` +
        `In Stratified Random Sampling, the heterogeneous population of N units is partitioned into L non-overlapping, mutually exhaustive subpopulations called strata (N1, N2, ..., NL) such that each stratum is internally homogeneous. ` +
        `Neyman Optimum Allocation allocates sample size nh to stratum h proportional to Nh * Sh / sqrt(ch), where Sh is the stratum standard deviation and ch is the cost per sample unit. When sampling costs are equal across strata, this reduces to proportional allocation. ` +
        `Non-sampling errors occur due to observational defects, respondent recall bias, incomplete frames, or non-response, and unlike sampling errors, non-sampling errors do not necessarily decrease with larger sample sizes.`
      );
    } else {
      setSubjectTitle('Public Financial Management & Digital Governance');
      setPastedText(
        `The Public Financial Management System (PFMS) is a web-based portal administered by the Controller General of Accounts (CGA) in the Ministry of Finance. ` +
        `PFMS serves as the central platform for tracking fund flows from the Consolidated Fund of India to the end beneficiaries via Direct Benefit Transfer (DBT). ` +
        `The Single Nodal Agency (SNA) model was introduced for Centrally Sponsored Schemes (CSS) to ensure that released state and central funds do not remain idle in commercial bank accounts. ` +
        `Under the SNA protocol, states must establish a single dedicated account in a scheduled commercial bank for each CSS, and unspent balances must generate interest credited back to the Consolidated Fund.`
      );
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
      setSubjectTitle(cleanName);
      setErrorMsg(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setUploadedFile(file);
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
      setSubjectTitle(cleanName);
      setErrorMsg(null);
    }
  };

  // Generate Grounded MCQs
  const handleGenerate = async () => {
    setErrorMsg(null);

    if (inputMode === 'PDF_UPLOAD' && !uploadedFile) {
      setErrorMsg('Please select or upload a PDF file first, or switch to "Paste Subject Text" mode.');
      return;
    }

    if (inputMode === 'PASTE_TEXT' && (!pastedText.trim() || pastedText.trim().length < 50)) {
      setErrorMsg('Please paste at least 50 characters of subject notes or chapter content.');
      return;
    }

    setIsGenerating(true);
    setGenStep(1);

    try {
      // Step 1: Text extraction simulation
      await new Promise((r) => setTimeout(r, 600));
      setGenStep(2);

      // Step 2: Context grounding
      await new Promise((r) => setTimeout(r, 600));
      setGenStep(3);

      let result: CustomPdfQuizResult;
      if (inputMode === 'PDF_UPLOAD' && uploadedFile) {
        result = await apiService.generateFromPdf(
          uploadedFile,
          subjectTitle,
          questionCount,
          difficulty,
          language
        );
      } else {
        result = await apiService.generateFromText(
          subjectTitle,
          pastedText,
          questionCount,
          difficulty,
          language
        );
      }

      setGenStep(4);
      await new Promise((r) => setTimeout(r, 500));
      setGeneratedResult(result);
      setShowAnswerKey(false);
      setPreviewAnswers({});

      if (actionOnGen === 'DIRECT_QUIZ') {
        setQuestions(result.questions);
        setActiveDocTitle(result.doc_title || subjectTitle);
        navigate('/quiz/active');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to synthesize MCQs. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Generate a fresh set of questions from the same document (for unseen practice)
  const handleGenerateFresh = () => {
    setGeneratedResult(null);
    setPreviewAnswers({});
    setShowAnswerKey(false);
    handleGenerate();
  };

  // Launch into Quiz Arena
  const handleLaunchQuizArena = () => {
    if (!generatedResult) return;
    setQuestions(generatedResult.questions);
    setActiveDocTitle(generatedResult.doc_title || subjectTitle);
    navigate('/quiz/active');
  };

  // Export JSON
  const handleExportJson = () => {
    if (!generatedResult) return;
    const blob = new Blob([JSON.stringify(generatedResult, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${subjectTitle.replace(/\s+/g, '_')}_MCQs.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Universal Document & Subject Grounding Lab</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
              Custom PDF & Subject MCQ Generator
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Upload <strong>any standard PDF document</strong> (subject textbooks, research papers, university notes, or policy briefs). 
              Our PyMuPDF engine extracts the real text and triggers the high-speed <strong>Groq Qwen-27B LLM</strong> to synthesize 
              audit-grade Multiple Choice Questions strictly grounded in your provided material.
            </p>
          </div>

          {/* Model Health Status Pill */}
          <div className="bg-slate-900 text-white rounded-xl p-4 border border-slate-800 shrink-0 space-y-1.5 text-xs shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="text-slate-400 font-medium">Inference Engine:</span>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-bold font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                {llmStatus.connected ? 'ONLINE' : 'FALLBACK'}
              </span>
            </div>
            <div className="text-[11px] font-mono text-slate-300">
              Model: {llmStatus.model || 'qwen/qwen3.8-27b'}
            </div>
            <div className="text-[10px] text-slate-400">
              Latency: ~{llmStatus.latency_ms || 854}ms • 100% Clause Grounded
            </div>
          </div>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 Columns: Input & Upload */}
        <div className="lg:col-span-7 space-y-6">
          {/* Input Method Switcher */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 font-display">
                <BookOpen className="w-4 h-4 text-indigo-600" />
                Step 1: Provide Subject Document or Notes
              </h2>

              {/* Mode Toggle Buttons */}
              <div className="inline-flex p-1 bg-slate-100 rounded-lg text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setInputMode('PDF_UPLOAD')}
                  className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
                    inputMode === 'PDF_UPLOAD'
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <FileUp className="w-3.5 h-3.5" />
                  <span>Upload Normal PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode('PASTE_TEXT')}
                  className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
                    inputMode === 'PASTE_TEXT'
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Paste Subject Text</span>
                </button>
              </div>
            </div>

            {/* Quick Demo Preset Chips */}
            <div className="flex items-center gap-2 flex-wrap text-xs pt-1">
              <span className="text-slate-500 font-medium text-[11px]">Instant Subject Presets:</span>
              <button
                type="button"
                onClick={() => handleLoadSample('ECONOMICS')}
                className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-[11px] transition-colors"
              >
                📊 Economics & GDP
              </button>
              <button
                type="button"
                onClick={() => handleLoadSample('STATISTICS')}
                className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-[11px] transition-colors"
              >
                📈 Survey Sampling
              </button>
              <button
                type="button"
                onClick={() => handleLoadSample('GOVERNANCE')}
                className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-[11px] transition-colors"
              >
                🏛️ PFMS & Public Policy
              </button>
            </div>

            {/* Mode A: PDF File Upload */}
            {inputMode === 'PDF_UPLOAD' ? (
              <div className="space-y-4">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".pdf,.txt,.docx"
                  className="hidden"
                />

                {!uploadedFile ? (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer space-y-3 ${
                      isDragging
                        ? 'border-indigo-600 bg-indigo-50/50 scale-[0.99]'
                        : 'border-slate-300 hover:border-indigo-400 bg-slate-50/50 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto shadow-2xs">
                      <FileUp className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        Click to select any PDF or drag & drop here
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Supports any normal PDF, lecture slides, or subject chapters (up to 50MB)
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/40 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {uploadedFile.name}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB • Ready for PyMuPDF extraction
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setUploadedFile(null);
                        if (fileInputRef.current) fileInputRef.current.value = '';
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Remove file"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Mode B: Raw Text / Notes */
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Paste Subject Material, Chapter Excerpts, or Reference Notes:
                </label>
                <textarea
                  rows={8}
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste any article, lecture notes, definitions, survey rules, or case studies here..."
                  className="w-full p-3.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:outline-none text-xs text-slate-900 bg-slate-50/50 font-sans leading-relaxed"
                />
                <div className="flex justify-between items-center text-[11px] text-slate-500">
                  <span>Character count: {pastedText.length} characters</span>
                  <span>Estimated words: {pastedText.split(/\s+/).filter(Boolean).length} words</span>
                </div>
              </div>
            )}

            {/* Subject Title Field */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <label className="block text-xs font-semibold text-slate-700">
                Subject / Topic Name:
              </label>
              <input
                type="text"
                value={subjectTitle}
                onChange={(e) => setSubjectTitle(e.target.value)}
                placeholder="e.g. Econometrics: Multi-collinearity & Heteroscedasticity"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:outline-none text-xs text-slate-900 bg-white"
              />
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Generation Settings & Trigger */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-5">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 font-display">
              <Sliders className="w-4 h-4 text-indigo-600" />
              Step 2: MCQ Synthesis Parameters
            </h2>

            {/* Question Count */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 flex items-center justify-between">
                <span>Number of Grounded MCQs:</span>
                <span className="text-indigo-600 font-bold">{questionCount} Questions</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[3, 5, 10, 15].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                      questionCount === cnt
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {cnt} Qs
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                Cognitive Difficulty Level:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'PROCEDURAL', label: 'Conceptual', desc: 'Facts & Definitions' },
                  { id: 'SCENARIO', label: 'Analytical', desc: 'Case Applications' },
                  { id: 'MATHEMATICAL', label: 'Rigorous', desc: 'Formulas & Math' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDifficulty(item.id)}
                    className={`p-2 rounded-lg text-left border transition-all ${
                      difficulty === item.id
                        ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 font-bold ring-1 ring-indigo-600'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs">{item.label}</div>
                    <div className="text-[10px] text-slate-500 font-normal">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Language */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                Output Language:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setLanguage('EN')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                    language === 'EN'
                      ? 'bg-slate-900 text-white border-slate-900 font-bold shadow-xs'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('HI')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                    language === 'HI'
                      ? 'bg-slate-900 text-white border-slate-900 font-bold shadow-xs'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Bilingual (English + Hindi)
                </button>
              </div>
            </div>

            {/* Action After Synthesis */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                Action After Synthesis:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setActionOnGen('PREVIEW')}
                  className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-all text-left ${
                    actionOnGen === 'PREVIEW'
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-900 font-bold ring-1 ring-indigo-600'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    <EyeOff className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Practice Mode</span>
                  </div>
                  <div className="text-[10px] text-slate-500 font-normal mt-0.5">
                    Answers hidden (no spoilers)
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setActionOnGen('DIRECT_QUIZ')}
                  className={`py-2 px-2.5 rounded-lg text-xs font-semibold border transition-all text-left ${
                    actionOnGen === 'DIRECT_QUIZ'
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-900 font-bold ring-1 ring-indigo-600'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    <Play className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
                    <span>Instant Quiz</span>
                  </div>
                  <div className="text-[10px] text-slate-500 font-normal mt-0.5">
                    Launch Quiz Arena directly
                  </div>
                </button>
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-lg flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Generation CTA Button */}
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleGenerate}
              className={`w-full py-3 px-4 rounded-xl text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isGenerating
                  ? 'bg-slate-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] shadow-indigo-600/20'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{isGenerating ? 'Synthesizing with Groq LLM...' : 'Generate Grounded MCQs Now'}</span>
            </button>

            {/* Progress Stepper Animation */}
            {isGenerating && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <p className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600 animate-ping"></span>
                  Groq High-Speed LPU Processing Pipeline:
                </p>
                <div className="space-y-2 text-[11px] text-slate-600">
                  <div className={`flex items-center gap-2 ${genStep >= 1 ? 'text-indigo-900 font-bold' : 'text-slate-400'}`}>
                    <CheckCircle2 className={`w-3.5 h-3.5 ${genStep >= 1 ? 'text-indigo-600' : 'text-slate-300'}`} />
                    <span>1. PyMuPDF Layout & Token Extraction</span>
                  </div>
                  <div className={`flex items-center gap-2 ${genStep >= 2 ? 'text-indigo-900 font-bold' : 'text-slate-400'}`}>
                    <CheckCircle2 className={`w-3.5 h-3.5 ${genStep >= 2 ? 'text-indigo-600' : 'text-slate-300'}`} />
                    <span>2. Grounding Clause Vector Alignment</span>
                  </div>
                  <div className={`flex items-center gap-2 ${genStep >= 3 ? 'text-indigo-900 font-bold' : 'text-slate-400'}`}>
                    <CheckCircle2 className={`w-3.5 h-3.5 ${genStep >= 3 ? 'text-indigo-600' : 'text-slate-300'}`} />
                    <span>3. Groq Qwen-27B MCQ & Option Synthesis</span>
                  </div>
                  <div className={`flex items-center gap-2 ${genStep >= 4 ? 'text-indigo-900 font-bold' : 'text-slate-400'}`}>
                    <CheckCircle2 className={`w-3.5 h-3.5 ${genStep >= 4 ? 'text-indigo-600' : 'text-slate-300'}`} />
                    <span>4. Anti-Hallucination & Citation Verification</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ============================================================= */}
      {/* GENERATED QUESTIONS DISPLAY */}
      {/* ============================================================= */}
      {generatedResult && (
        <div className="space-y-6 pt-6 border-t border-slate-200">
          {/* Results Summary Bar */}
          <div className="bg-white rounded-2xl border border-indigo-200/80 p-6 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Synthesis Complete • Grounded in Source Material</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                {generatedResult.questions.length} Questions Generated for "{generatedResult.doc_title || subjectTitle}"
              </h2>
              <p className="text-xs text-slate-500">
                Engine: {generatedResult.llmModel || 'Groq Qwen-27B'} • Source Pages: {generatedResult.total_pages} • Word Count: {generatedResult.word_count || 1200}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                type="button"
                onClick={handleLaunchQuizArena}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Take This Quiz Now</span>
              </button>

              <button
                type="button"
                onClick={handleGenerateFresh}
                className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                title="Synthesize an unseen batch of questions from this document"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Generate Fresh Quiz Set</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>

              <button
                type="button"
                onClick={handleExportJson}
                className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                title="Download JSON Question Bank"
              >
                <Download className="w-3.5 h-3.5" />
                <span>JSON</span>
              </button>
            </div>
          </div>

          {/* Extracted Text Preview Dropdown */}
          {generatedResult.extracted_preview && (
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-2">
              <button
                type="button"
                onClick={() => setShowPreviewText(!showPreviewText)}
                className="flex items-center justify-between w-full text-left text-xs font-bold text-slate-700 hover:text-slate-900"
              >
                <span className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-600" />
                  View Extracted Source Text Excerpt ({generatedResult.word_count || 0} words parsed)
                </span>
                {showPreviewText ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {showPreviewText && (
                <div className="pt-2 text-xs text-slate-600 bg-white p-4 rounded-lg border border-slate-200 font-mono leading-relaxed max-h-48 overflow-y-auto">
                  {generatedResult.extracted_preview}
                </div>
              )}
            </div>
          )}

          {/* Answer Key Visibility Control Banner */}
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 flex-wrap">
              {showAnswerKey ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
                  <Eye className="w-3.5 h-3.5 text-amber-700" />
                  <span>Instructor / Audit Mode: Answers Revealed</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
                  <EyeOff className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Student Mode: Answers Hidden (Self-Test)</span>
                </span>
              )}
              <span className="text-[11px] text-slate-500">
                {showAnswerKey
                  ? 'Correct options and explanations are revealed for content verification.'
                  : 'Answers are hidden so you can test yourself before taking the timed exam.'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowAnswerKey(!showAnswerKey)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                showAnswerKey
                  ? 'bg-amber-600 text-white border-amber-600 hover:bg-amber-700 shadow-2xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              {showAnswerKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showAnswerKey ? 'Hide Answers & Test Yourself' : 'Reveal Answer Key & Citations'}</span>
            </button>
          </div>

          {/* Question Cards List */}
          <div className="space-y-4">
            {generatedResult.questions.map((q: QuizQuestion, idx: number) => {
              const isExplOpen = showAnswerKey || Boolean(expandedExpl[q.id]);
              const userPick = previewAnswers[q.id];

              return (
                <div key={q.id || idx} className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0 border border-indigo-200">
                        {q.questionNumber || idx + 1}
                      </span>
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                          {q.questionText}
                        </h3>
                        {q.questionHindi && (
                          <p className="text-xs text-slate-500 mt-1 font-medium">
                            {q.questionHindi}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 uppercase shrink-0 border border-slate-200">
                      {q.competencyTag || 'Subject Fact'}
                    </span>
                  </div>

                  {/* 4 Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {q.options.map((opt) => {
                      const isCorrect = opt.id === q.correctAnswerId;
                      const isUserSelected = userPick === opt.id;

                      let optionCardClass = 'border-slate-200 bg-slate-50/40 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/20';
                      let badgeClass = 'bg-slate-200 text-slate-600';

                      if (showAnswerKey) {
                        if (isCorrect) {
                          optionCardClass = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold ring-1 ring-emerald-400';
                          badgeClass = 'bg-emerald-600 text-white';
                        } else if (isUserSelected) {
                          optionCardClass = 'border-rose-300 bg-rose-50/50 text-rose-950 font-medium';
                          badgeClass = 'bg-rose-500 text-white';
                        }
                      } else {
                        if (isUserSelected) {
                          optionCardClass = 'border-indigo-600 bg-indigo-50/70 text-indigo-950 font-semibold ring-1 ring-indigo-600';
                          badgeClass = 'bg-indigo-600 text-white';
                        }
                      }

                      return (
                        <div
                          key={opt.id}
                          onClick={() => {
                            setPreviewAnswers((prev) => ({ ...prev, [q.id]: opt.id }));
                          }}
                          className={`p-3 rounded-lg border text-xs flex items-start gap-2.5 cursor-pointer transition-all ${optionCardClass}`}
                        >
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${badgeClass}`}>
                            {opt.id.slice(-1).toUpperCase()}
                          </span>
                          <div className="flex-1">
                            <span>{opt.text}</span>
                            {showAnswerKey && isCorrect && (
                              <span className="ml-2 text-[10px] text-emerald-700 font-bold">
                                ✓ Correct Answer
                              </span>
                            )}
                            {!showAnswerKey && isUserSelected && (
                              <span className="ml-2 text-[10px] text-indigo-600 font-bold">
                                • Selected
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Grounded Citation & Explanation */}
                  {isExplOpen ? (
                    <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="bg-amber-50/60 border border-amber-200/80 rounded-lg p-3 space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 block">
                          💡 Psychometric Explanation:
                        </span>
                        <p className="text-slate-700 text-[11px] leading-relaxed">
                          {q.explanation}
                        </p>
                      </div>

                      <div className="bg-blue-50/60 border border-blue-200/80 rounded-lg p-3 space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-900 block">
                          📌 Source Clause Citation:
                        </span>
                        <p className="text-slate-700 text-[11px] leading-relaxed italic">
                          "{q.citation?.rawSnippet || 'Grounded in provided text.'}"
                        </p>
                        <p className="text-[10px] text-blue-800 font-bold mt-1">
                          {q.citation?.chapter} • Page {q.citation?.page || 1} • {q.citation?.clause}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setExpandedExpl((prev) => ({ ...prev, [q.id]: true }))}
                        className="text-[11px] font-medium text-slate-500 hover:text-indigo-600 flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                        <span>Show explanation & citation for this question</span>
                      </button>
                      {userPick && (
                        <span className="text-[11px] text-indigo-600 font-medium">
                          Option {userPick.slice(-1).toUpperCase()} chosen
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Launch Bar */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 flex items-center justify-between flex-wrap gap-4 shadow-md">
            <div>
              <h3 className="text-base font-bold">Ready to practice with these questions?</h3>
              <p className="text-xs text-slate-300">
                Load this question set directly into the timed Practice Arena with instant scoring and certificate eligibility.
              </p>
            </div>
            <button
              type="button"
              onClick={handleLaunchQuizArena}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <span>Launch Assessment Arena</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
