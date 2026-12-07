import { useEffect, useState } from 'react';
import type { CloudModule } from '../types/assessment';
import { QuoteCallout } from './QuoteCallout';
import { VisualToolIcon } from './VisualToolIcon';

interface ModuleQuizViewProps {
  module: CloudModule;
  studentName: string;
  onStudentNameChange: (name: string) => void;
  onSubmitModule: (answers: Record<string, number>) => void;
  onBackHome: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function ModuleQuizView({
  module,
  studentName,
  onStudentNameChange,
  onSubmitModule,
  onBackHome,
}: ModuleQuizViewProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [gateInput, setGateInput] = useState(studentName);
  const [gateError, setGateError] = useState<string | null>(null);

  useEffect(() => {
    setAnswers({});
    setValidationError(null);
  }, [module.id]);

  if (!studentName.trim()) {
    const handleUnlock = (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = gateInput.trim();
      if (!trimmed) {
        setGateError('Please enter your full name to begin this module.');
        return;
      }
      setGateError(null);
      onStudentNameChange(trimmed);
    };

    return (
      <main className="max-w-xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <section className="rounded-xl bg-surface-container border border-outline-variant p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <p className="font-mono text-xs text-glowing-cyan">
              {module.code} · {module.nosCode}
            </p>
            <h1 className="font-headline text-2xl font-bold text-on-surface text-balance">
              {module.title}
            </h1>
            <p className="text-sm text-on-surface-variant">
              Enter your name before starting this assessment. Your name is saved locally and attached to your module score.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="flex flex-col gap-4">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-on-surface">Candidate Name</span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-3.5 text-glowing-cyan text-lg pointer-events-none"
                  aria-hidden="true"
                >
                  badge
                </span>
                <input
                  type="text"
                  autoFocus
                  value={gateInput}
                  onChange={(e) => {
                    setGateInput(e.target.value);
                    if (gateError) setGateError(null);
                  }}
                  placeholder="Enter Your Full Name"
                  className="w-full pl-11 pr-3 py-3 rounded-lg bg-surface border border-outline-variant text-on-surface placeholder-on-surface-variant/65 text-base focus:outline-none focus:border-glowing-cyan focus:ring-2 focus:ring-glowing-cyan/30"
                />
              </div>
            </label>

            {gateError && (
              <p role="alert" className="text-xs sm:text-sm text-error flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  error
                </span>
                <span>{gateError}</span>
              </p>
            )}

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={onBackHome}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                Back to Hub
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-glowing-cyan text-on-glowing-cyan text-sm font-medium hover:brightness-110 transition-all cursor-pointer"
              >
                Begin Module
              </button>
            </div>
          </form>
        </section>
      </main>
    );
  }

  const totalQuestions = module.questions.length;
  const answeredCount = Object.keys(answers).length;
  const remainingCount = totalQuestions - answeredCount;
  const progressRatio = answeredCount / totalQuestions;

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
    if (validationError) setValidationError(null);
  };

  const scrollToQuestion = (questionId: string) => {
    const el = document.getElementById(`question-${questionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSubmit = () => {
    const firstMissing = module.questions.find((q) => answers[q.id] === undefined);
    if (firstMissing) {
      const qLabel = `Q${String(firstMissing.number).padStart(2, '0')}`;
      setValidationError(
        `Please answer all questions before submitting. Next unanswered: ${qLabel} (${remainingCount} remaining).`
      );
      scrollToQuestion(firstMissing.id);
      return;
    }
    onSubmitModule(answers);
  };

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#/module/${module.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
      <section className="rounded-xl bg-surface-container/90 border border-outline-variant p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-on-surface-variant hover:text-glowing-cyan transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Home Hub</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-container-high hover:bg-deep-purple text-xs text-on-surface transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm" aria-hidden="true">
              {copiedLink ? 'check' : 'share'}
            </span>
            <span>{copiedLink ? 'Link Copied' : 'Share Module Link'}</span>
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          <p className="font-mono text-xs sm:text-sm text-glowing-cyan">
            {module.code} · {module.nosCode} · {totalQuestions} Multiple-Choice Questions
          </p>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-on-surface text-balance">
            {module.title}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            Candidate: <span className="text-on-surface font-medium">{studentName.trim()}</span>
          </p>
        </div>

        <div className="pt-4 border-t border-outline-variant/70 flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-on-surface-variant">Completion Progress</span>
            <span className="font-mono font-bold tabular-nums text-on-cyan-tint">
              {answeredCount} / {totalQuestions} Answered
            </span>
          </div>

          <div className="h-1.5 rounded-full bg-surface overflow-hidden">
            <div
              className="h-full bg-glowing-cyan transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1" role="navigation" aria-label="Jump to question">
            {module.questions.map((q) => {
              const isAnswered = answers[q.id] !== undefined;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => scrollToQuestion(q.id)}
                  aria-label={`Jump to Question ${q.number}${isAnswered ? ' (answered)' : ' (unanswered)'}`}
                  className={`min-w-[36px] h-9 px-2 rounded-md font-mono text-xs font-bold tabular-nums border transition-colors cursor-pointer ${
                    isAnswered
                      ? 'bg-cyan-tint text-on-cyan-tint border-glowing-cyan/50'
                      : 'bg-surface text-on-surface-variant border-outline-variant hover:border-outline hover:text-on-surface'
                  }`}
                >
                  {String(q.number).padStart(2, '0')}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-label="Module questions" className="flex flex-col gap-5">
        {module.questions.map((q) => {
          const selectedIndex = answers[q.id];
          const qCode = `Q${String(q.number).padStart(2, '0')}`;
          const isMissing = validationError !== null && selectedIndex === undefined;

          return (
            <article
              key={q.id}
              id={`question-${q.id}`}
              className={`rounded-xl bg-surface-container/85 border p-5 sm:p-6 flex flex-col gap-4 transition-colors ${
                isMissing
                  ? 'border-warning/80'
                  : selectedIndex !== undefined
                  ? 'border-glowing-cyan/40'
                  : 'border-outline-variant'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 font-mono">
                  <span className="font-bold text-glowing-cyan tabular-nums">{qCode}</span>
                  <span className="text-outline" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-on-surface-variant">
                    {q.visualId
                      ? 'Visual Identification'
                      : q.quote
                      ? 'Industry Quote'
                      : 'Multiple Choice'}
                  </span>
                </div>

                {selectedIndex !== undefined ? (
                  <span className="inline-flex items-center gap-1 text-success font-medium">
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Selected {OPTION_LETTERS[selectedIndex]}</span>
                  </span>
                ) : (
                  <span className="text-on-surface-variant">Unanswered</span>
                )}
              </div>

              {q.quote && <QuoteCallout quote={q.quote} />}
              {q.visualId && <VisualToolIcon visualId={q.visualId} />}

              <h2 className="font-headline text-base sm:text-lg font-semibold text-on-surface leading-snug">
                {q.prompt}
              </h2>

              <div className="grid grid-cols-1 gap-2.5 pt-1" role="radiogroup" aria-label={`Options for ${qCode}`}>
                {q.options.map((optionText, idx) => {
                  const isSelected = selectedIndex === idx;
                  const letter = OPTION_LETTERS[idx];

                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectOption(q.id, idx)}
                      className={`w-full min-h-[48px] text-left rounded-lg border px-4 py-3 flex items-start gap-3 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-glowing-cyan ${
                        isSelected
                          ? 'bg-cyan-tint/70 border-glowing-cyan text-on-surface'
                          : 'bg-surface/85 border-outline-variant text-on-surface-variant hover:border-outline hover:text-on-surface hover:bg-surface-container-high/70'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-glowing-cyan text-on-glowing-cyan'
                            : 'bg-surface-container-high text-on-surface-variant'
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="text-sm sm:text-base leading-relaxed text-on-surface">
                        {optionText}
                      </span>
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </section>

      <section className="rounded-xl bg-surface-container border border-outline-variant p-5 sm:p-6 flex flex-col gap-3">
        {validationError && (
          <p role="alert" className="flex items-center gap-2 text-xs sm:text-sm text-warning">
            <span className="material-symbols-outlined text-base shrink-0" aria-hidden="true">
              warning
            </span>
            <span>{validationError}</span>
          </p>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <p className="font-headline text-base font-semibold text-on-surface">
              Ready to score {module.code}?
            </p>
            <p className="text-xs sm:text-sm text-on-surface-variant font-mono tabular-nums">
              {remainingCount === 0
                ? 'All 10 questions answered · Ready to submit'
                : `${answeredCount} of ${totalQuestions} answered · ${remainingCount} remaining`}
            </p>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-glowing-cyan text-on-glowing-cyan text-sm sm:text-base font-bold hover:brightness-110 shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Submit Module</span>
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              send
            </span>
          </button>
        </div>
      </section>
    </main>
  );
}
