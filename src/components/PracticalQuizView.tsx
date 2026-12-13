import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Eye, EyeOff, RotateCcw, XCircle } from 'lucide-react';
import { QuizTopicFilter } from '../data/anatomyIndex';
import { AnatomyCategory, QuizQuestion } from '../types/anatomy';

const STRUCTURE_TYPE_LABELS: Record<AnatomyCategory, string> = {
  bone: 'SKULL BONE',
  foramen: 'FORAMEN / CANAL',
  process: 'PROCESS / BONY LANDMARK',
  suture: 'SUTURE / CRANIOMETRIC POINT',
  fossa: 'CRANIAL FOSSA',
  muscle: 'MUSCLE',
  triangle: 'NECK TRIANGLE / FASCIA',
  meninges: 'MENINGEAL LAYER / DURAL FOLD',
  sinus: 'DURAL VENOUS SINUS',
};

interface PracticalQuizViewProps {
  deck: QuizQuestion[];
  currentIndex: number;
  topic: QuizTopicFilter;
  onChangeTopic: (topic: QuizTopicFilter) => void;
  onAnswerSubmitted: (question: QuizQuestion, isCorrect: boolean) => void;
  onNextQuestion: () => void;
  onRestartQuiz: (topic?: QuizTopicFilter) => void;
  onExitQuiz: () => void;
  sessionScore: { correct: number; total: number; streak: number };
}

export const PracticalQuizView: React.FC<PracticalQuizViewProps> = ({
  deck,
  currentIndex,
  topic,
  onChangeTopic,
  onAnswerSubmitted,
  onNextQuestion,
  onRestartQuiz,
  onExitQuiz,
  sessionScore,
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [recallInput, setRecallInput] = useState('');
  const [activeRecallMode, setActiveRecallMode] = useState(false);
  const [showCategoryHint, setShowCategoryHint] = useState(true);
  const [revealedAnswer, setRevealedAnswer] = useState(false);
  const [mobileMinimized, setMobileMinimized] = useState(false);

  const isFinished = currentIndex >= deck.length;
  const currentQ = !isFinished ? deck[currentIndex] : null;

  const topicOptions: { id: QuizTopicFilter; label: string }[] = [
    { id: 'all', label: 'Comprehensive' },
    { id: 'bones', label: 'Bones (22)' },
    { id: 'foramina', label: 'Foramina & CNs' },
    { id: 'processes_sutures', label: 'Processes & Sutures' },
    { id: 'muscles', label: 'Scalp, Jaw & Neck' },
    { id: 'triangles', label: 'Neck Triangles' },
    { id: 'meninges_sinuses', label: 'Meninges & Sinuses' },
  ];

  const handleChooseOption = (opt: string) => {
    if (!currentQ || selectedOption !== null) return;
    setSelectedOption(opt);
    onAnswerSubmitted(currentQ, opt === currentQ.correctAnswer);
  };

  const handleRecallCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQ || revealedAnswer || !recallInput.trim()) return;
    const normalizedInput = recallInput.trim().toLowerCase();
    const normalizedTarget = currentQ.correctAnswer.toLowerCase();
    // Accept core keyword match (e.g. "foramen ovale" or "ovale" or "pterion")
    const coreWords = normalizedTarget
      .replace(/\(.*?\)/g, '')
      .split(/[\s,/]+/)
      .filter((w) => w.length > 3 && !['bone', 'bones', 'foramen', 'muscle', 'muscles', 'process', 'suture', 'nerve', 'paired'].includes(w));
    const isHit =
      normalizedTarget.includes(normalizedInput) ||
      (coreWords.length > 0 && coreWords.some((w) => normalizedInput.includes(w)));
    setRevealedAnswer(true);
    setSelectedOption(isHit ? currentQ.correctAnswer : recallInput.trim());
    onAnswerSubmitted(currentQ, isHit);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setRecallInput('');
    setRevealedAnswer(false);
    onNextQuestion();
  };

  if (mobileMinimized) {
    return (
      <div className="lg:hidden shrink-0 w-full flex items-center justify-between gap-3 px-4 py-2.5 bg-[#0E131F] border-t border-slate-800/80 z-20">
        <div className="min-w-0">
          <div className="text-xs font-semibold text-amber-400 font-mono-tabular">
            {isFinished ? 'Spotter Complete' : `Station ${currentIndex + 1} of ${deck.length}`}
          </div>
          <div className="text-[11px] text-slate-400 truncate">
            Inspect 3D specimen, then reopen question
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileMinimized(false)}
          className="flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold shrink-0"
        >
          <ChevronUp className="w-4 h-4" />
          Show Question
        </button>
      </div>
    );
  }

  return (
    <aside className="w-full lg:w-[430px] shrink-0 h-[48dvh] lg:h-full flex flex-col bg-[#0E131F] border-t lg:border-t-0 lg:border-l border-slate-800/80 z-20 overflow-hidden">
      {/* Exam Header */}
      <div className="px-4 py-2.5 lg:px-5 lg:py-3.5 border-b border-slate-800/80 flex items-center justify-between gap-3 shrink-0">
        <div>
          <div className="text-xs font-semibold text-amber-400">
            Practical Lab Spotter
          </div>
          <div className="text-xs text-slate-400 mt-0.5 font-mono-tabular">
            Score: {sessionScore.correct}/{sessionScore.total} · Streak: {sessionScore.streak}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMinimized(true)}
            className="lg:hidden flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-slate-800/80 text-xs font-medium text-amber-300 hover:text-amber-200 transition-colors"
            title="Minimize panel to inspect 3D specimen"
          >
            <ChevronDown className="w-3.5 h-3.5" />
            Peek 3D
          </button>

          <button
            type="button"
            onClick={onExitQuiz}
            className="px-2.5 py-1.5 lg:py-1 rounded-md bg-slate-800 text-xs font-medium text-slate-300 hover:text-white transition-colors"
          >
            Exit Exam
          </button>
        </div>
      </div>

      {/* Topic Selector */}
      <div className="px-4 py-2.5 lg:px-5 lg:py-3 border-b border-slate-800/80 space-y-2 shrink-0 bg-[#101624]">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar lg:flex-wrap pb-0.5">
          {topicOptions.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setSelectedOption(null);
                setRecallInput('');
                setRevealedAnswer(false);
                onChangeTopic(t.id);
              }}
              className={`px-2.5 py-1.5 lg:py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                topic === t.id
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'bg-slate-800/70 text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-0.5">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">
              Format:{' '}
              <strong className="text-slate-200">
                {activeRecallMode ? 'Recall' : 'Choices'}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setActiveRecallMode((v) => !v)}
              className="text-sky-400 hover:text-sky-300 font-medium"
            >
              Switch to {activeRecallMode ? 'Multiple Choice' : 'Type-In Recall'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowCategoryHint((v) => !v)}
            className={`flex items-center gap-1 px-2 py-1 lg:py-0.5 rounded border text-[11px] font-medium transition-colors ${
              showCategoryHint
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                : 'bg-slate-800/70 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Show or hide what type of structure (Bone, Foramen, Muscle, Triangle, Sinus) is being asked"
          >
            {showCategoryHint ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            Type Hint: {showCategoryHint ? 'On' : 'Blind'}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-5">
        {isFinished || !currentQ ? (
          <div className="py-8 text-center space-y-5">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-emerald-400">Spotter Complete</div>
              <h2 className="font-display text-2xl font-bold text-slate-100">
                {sessionScore.total > 0
                  ? Math.round((sessionScore.correct / sessionScore.total) * 100)
                  : 0}
                % Accuracy
              </h2>
              <p className="text-xs text-slate-400 font-mono-tabular">
                {sessionScore.correct} correct out of {sessionScore.total} pinned stations
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedOption(null);
                  setRecallInput('');
                  setRevealedAnswer(false);
                  onRestartQuiz();
                }}
                className="w-full py-2.5 px-4 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400 transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                New Spotter Deck
              </button>
              <button
                type="button"
                onClick={onExitQuiz}
                className="w-full py-2.5 px-4 rounded-lg bg-slate-800 text-slate-200 text-xs font-medium hover:bg-slate-700 transition-colors"
              >
                Return to 3D Explorer
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Station Indicator */}
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono-tabular text-amber-300 font-semibold">
                Station {currentIndex + 1} of {deck.length}
              </span>
              {showCategoryHint && <span>{currentQ.targetItem.subgroup}</span>}
            </div>

            {/* Structure Type Hint Banner */}
            {showCategoryHint && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/15 border border-amber-500/40 text-[11px] font-semibold text-amber-300 tracking-wide">
                Target Type: {STRUCTURE_TYPE_LABELS[currentQ.targetItem.category]}
              </div>
            )}

            {/* Question */}
            <div className="space-y-2">
              <h3 className="font-display text-base font-semibold text-slate-100 leading-snug">
                {currentQ.questionText}
              </h3>
              <p className="text-xs text-slate-400">
                Tip: Drag to rotate the 3D specimen or zoom in on the amber crosshair pin.
              </p>
            </div>

            {/* Answer Controls */}
            {activeRecallMode && currentQ.promptType === 'identify_pin' ? (
              <form onSubmit={handleRecallCheck} className="space-y-3">
                <input
                  type="text"
                  value={recallInput}
                  onChange={(e) => setRecallInput(e.target.value)}
                  disabled={revealedAnswer}
                  placeholder="Type structure name (e.g. Foramen Ovale, Falx Cerebri)..."
                  className="w-full bg-[#131A2B] border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                />
                {!revealedAnswer && (
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400 transition-colors"
                  >
                    Submit Answer
                  </button>
                )}
              </form>
            ) : (
              <div className="space-y-2">
                {currentQ.options.map((opt) => {
                  const isAnswered = selectedOption !== null;
                  const isCorrectOpt = opt === currentQ.correctAnswer;
                  const isPicked = opt === selectedOption;

                  let btnStyle =
                    'bg-[#131A2B] border-slate-700/80 text-slate-200 hover:border-amber-400/70 hover:bg-slate-800/70';
                  if (isAnswered) {
                    if (isCorrectOpt) {
                      btnStyle =
                        'bg-emerald-500/15 border-emerald-500 text-emerald-200';
                    } else if (isPicked && !isCorrectOpt) {
                      btnStyle = 'bg-rose-500/15 border-rose-500 text-rose-200';
                    } else {
                      btnStyle = 'bg-[#111624] border-slate-800 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleChooseOption(opt)}
                      className={`w-full text-left px-3.5 py-3 lg:py-2.5 rounded-lg border text-xs font-medium transition-colors flex items-center justify-between gap-2 ${btnStyle}`}
                    >
                      <span className="leading-snug">{opt}</span>
                      {isAnswered && isCorrectOpt && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {isAnswered && isPicked && !isCorrectOpt && (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Feedback & Explanation */}
            {selectedOption !== null && (
              <div className="space-y-4 pt-2">
                <div
                  className={`p-3.5 rounded-lg border text-xs leading-relaxed space-y-1.5 ${
                    selectedOption === currentQ.correctAnswer
                      ? 'bg-emerald-950/30 border-emerald-700/60 text-emerald-100'
                      : 'bg-rose-950/30 border-rose-700/60 text-rose-100'
                  }`}
                >
                  <div className="font-semibold">
                    {selectedOption === currentQ.correctAnswer
                      ? 'Correct Identification'
                      : `Answer: ${currentQ.correctAnswer}`}
                  </div>
                  <div className="text-slate-200">{currentQ.explanation}</div>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full py-2.5 px-4 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold hover:bg-amber-400 transition-colors flex items-center justify-center gap-1.5"
                >
                  {currentIndex + 1 >= deck.length ? 'Finish Spotter' : 'Next Station'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
