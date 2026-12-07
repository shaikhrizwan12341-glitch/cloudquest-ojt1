import { useEffect, useState } from 'react';
import type { CloudModule, ModuleAttempt } from '../types/assessment';
import { getRankForPercentage } from '../types/assessment';
import { QuoteCallout } from './QuoteCallout';
import { VisualToolIcon } from './VisualToolIcon';

interface ModuleResultViewProps {
  module: CloudModule;
  attempt: ModuleAttempt | undefined;
  onRetake: () => void;
  onNextModule: () => void;
  onBackHome: () => void;
  onRetrySync: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function ModuleResultView({
  module,
  attempt,
  onRetake,
  onNextModule,
  onBackHome,
  onRetrySync,
}: ModuleResultViewProps) {
  const [animatedPercent, setAnimatedPercent] = useState(0);

  useEffect(() => {
    if (!attempt) return;
    setAnimatedPercent(0);
    const frame = requestAnimationFrame(() => {
      const timer = window.setTimeout(() => {
        setAnimatedPercent(attempt.percentage);
      }, 90);
      return () => window.clearTimeout(timer);
    });
    return () => cancelAnimationFrame(frame);
  }, [attempt?.completedAt, attempt?.percentage, module.id]);

  if (!attempt) {
    return (
      <main className="max-w-xl mx-auto px-4 sm:px-6 py-12">
        <section className="rounded-xl bg-surface-container border border-outline-variant p-6 sm:p-8 flex flex-col items-center text-center gap-4">
          <span className="material-symbols-outlined text-4xl text-on-surface-variant" aria-hidden="true">
            assignment_late
          </span>
          <h1 className="font-headline text-2xl font-bold text-on-surface">
            No Result Recorded Yet
          </h1>
          <p className="text-sm text-on-surface-variant">
            You haven&apos;t completed {module.code}: {module.title} yet. Launch the module to generate your score and answer review.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onBackHome}
              className="px-4 py-2.5 rounded-lg bg-surface-container-high text-on-surface text-sm font-medium hover:bg-deep-purple transition-colors cursor-pointer"
            >
              Back to Hub
            </button>
            <button
              type="button"
              onClick={onRetake}
              className="px-5 py-2.5 rounded-lg bg-glowing-cyan text-on-glowing-cyan text-sm font-bold hover:brightness-110 transition-all cursor-pointer"
            >
              Launch Module
            </button>
          </div>
        </section>
      </main>
    );
  }

  const rank = getRankForPercentage(attempt.percentage);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - animatedPercent / 100);

  const ringStrokeColor =
    rank.tone === 'success'
      ? '#4EDEA3'
      : rank.tone === 'cyan'
      ? '#00E5FF'
      : '#FFB95F';

  const rankBadgeClasses =
    rank.tone === 'success'
      ? 'bg-success-container text-on-success-container border-success/40'
      : rank.tone === 'cyan'
      ? 'bg-cyan-tint text-on-cyan-tint border-glowing-cyan/40'
      : 'bg-warning-container text-on-warning-container border-warning/40';

  const rankIcon =
    rank.tone === 'success'
      ? 'workspace_premium'
      : rank.tone === 'cyan'
      ? 'engineering'
      : 'school';

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
      <section className="rounded-xl bg-surface-container/90 border border-outline-variant p-6 sm:p-8 flex flex-col gap-6">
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

          {attempt.syncStatus === 'recorded' && (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success-container text-on-success-container border border-success/40 text-xs font-medium"
            >
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                cloud_done
              </span>
              <span>Result recorded!</span>
            </span>
          )}

          {attempt.syncStatus === 'submitting' && (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-tint text-on-cyan-tint border border-glowing-cyan/30 text-xs font-medium"
            >
              <span className="material-symbols-outlined text-sm animate-spin" aria-hidden="true">
                progress_activity
              </span>
              <span>Recording result...</span>
            </span>
          )}

          {attempt.syncStatus === 'error' && (
            <button
              type="button"
              onClick={onRetrySync}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warning-container text-on-warning-container border border-warning/40 text-xs font-medium hover:brightness-110 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                sync_problem
              </span>
              <span>Retry sheet sync</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="md:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-44 h-44 flex items-center justify-center">
              <svg
                viewBox="0 0 160 160"
                className="w-full h-full -rotate-90"
                role="img"
                aria-label={`Score ${attempt.percentage} percent`}
              >
                <circle cx="80" cy="80" r={radius} fill="none" stroke="#22273B" strokeWidth="12" />
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke={ringStrokeColor}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                  style={{
                    transition: 'stroke-dashoffset 700ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-headline text-4xl font-bold tabular-nums text-on-surface">
                  {attempt.percentage}%
                </span>
                <span className="font-mono text-xs tabular-nums text-on-surface-variant">
                  {attempt.correct} / {attempt.total} Correct
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col gap-3.5 text-center md:text-left items-center md:items-start">
            <p className="font-mono text-xs sm:text-sm text-glowing-cyan">
              {module.code} · {module.nosCode}
            </p>
            <h1 className="font-headline text-2xl sm:text-3xl font-bold text-on-surface text-balance">
              {module.title}
            </h1>

            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-sm font-semibold ${rankBadgeClasses}`}
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                {rankIcon}
              </span>
              <span>{rank.label}</span>
            </div>

            <p className="text-sm text-on-surface-variant leading-relaxed">{rank.description}</p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1 text-xs text-on-surface-variant font-mono pt-1">
              <span>Candidate: {attempt.studentName}</span>
              <span aria-hidden="true">·</span>
              <span>
                Score: {attempt.correct}/{attempt.total} ({attempt.percentage}%)
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              {module.id < 17 && (
                <button
                  type="button"
                  onClick={onNextModule}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-glowing-cyan text-on-glowing-cyan text-sm font-bold hover:brightness-110 transition-all cursor-pointer"
                >
                  <span>Next Module ({String(module.id + 1).padStart(2, '0')})</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={onRetake}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-surface-container-high hover:bg-deep-purple text-on-surface text-sm font-medium transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  replay
                </span>
                <span>Retake Module</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="answer-review-heading" className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="answer-review-heading" className="font-headline text-xl font-bold text-on-surface">
            Question-by-Question Answer Review
          </h2>
          <span className="font-mono text-xs tabular-nums text-on-surface-variant">
            {attempt.correct} Correct · {attempt.total - attempt.correct} Missed
          </span>
        </div>

        <div className="flex flex-col gap-4">
          {module.questions.map((q) => {
            const chosenIdx = attempt.answers[q.id];
            const isCorrect = chosenIdx === q.correctIndex;
            const qCode = `Q${String(q.number).padStart(2, '0')}`;

            return (
              <article
                key={q.id}
                className={`rounded-xl bg-surface-container/85 border p-5 flex flex-col gap-3.5 ${
                  isCorrect ? 'border-success/35' : 'border-error/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-on-surface-variant tabular-nums">
                    {qCode}
                  </span>

                  {isCorrect ? (
                    <span className="inline-flex items-center gap-1 font-medium text-success">
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        check_circle
                      </span>
                      <span>Correct</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-medium text-error">
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        cancel
                      </span>
                      <span>Incorrect</span>
                    </span>
                  )}
                </div>

                {q.quote && <QuoteCallout quote={q.quote} />}
                {q.visualId && <VisualToolIcon visualId={q.visualId} size="sm" />}

                <h3 className="font-headline text-base font-semibold text-on-surface leading-snug">
                  {q.prompt}
                </h3>

                <div className="grid grid-cols-1 gap-2">
                  {q.options.map((optText, idx) => {
                    const isAnswer = idx === q.correctIndex;
                    const isUserPick = idx === chosenIdx;
                    const letter = OPTION_LETTERS[idx];

                    let cardStyle =
                      'bg-surface/70 border-outline-variant/70 text-on-surface-variant';
                    let badgeStyle = 'bg-surface-container-high text-on-surface-variant';
                    let statusTag: string | null = null;

                    if (isAnswer) {
                      cardStyle = 'bg-success-container/60 border-success/60 text-on-surface';
                      badgeStyle = 'bg-success text-on-success';
                      statusTag = isUserPick ? 'Your Answer · Correct' : 'Correct Answer';
                    } else if (isUserPick && !isAnswer) {
                      cardStyle = 'bg-error-container/60 border-error/60 text-on-surface';
                      badgeStyle = 'bg-error text-on-error';
                      statusTag = 'Your Answer';
                    }

                    return (
                      <div
                        key={idx}
                        className={`rounded-lg border px-3.5 py-2.5 flex items-start justify-between gap-3 ${cardStyle}`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 ${badgeStyle}`}
                          >
                            {letter}
                          </span>
                          <span className="text-sm leading-relaxed">{optText}</span>
                        </div>

                        {statusTag && (
                          <span
                            className={`font-mono text-[11px] font-bold whitespace-nowrap shrink-0 mt-0.5 ${
                              isAnswer ? 'text-on-success-container' : 'text-on-error-container'
                            }`}
                          >
                            {statusTag}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 pb-6">
        <button
          type="button"
          onClick={onBackHome}
          className="px-4 py-2.5 rounded-lg bg-surface-container border border-outline-variant text-sm font-medium text-on-surface hover:border-outline transition-colors cursor-pointer"
        >
          Back to Home Hub
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onRetake}
            className="px-4 py-2.5 rounded-lg bg-surface-container-high hover:bg-deep-purple text-sm font-medium text-on-surface transition-colors cursor-pointer"
          >
            Retake Module
          </button>
          {module.id < 17 && (
            <button
              type="button"
              onClick={onNextModule}
              className="px-5 py-2.5 rounded-lg bg-glowing-cyan text-on-glowing-cyan text-sm font-bold hover:brightness-110 transition-all cursor-pointer"
            >
              Continue to Module {String(module.id + 1).padStart(2, '0')} →
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
