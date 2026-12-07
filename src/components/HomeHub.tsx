import { useMemo, useRef, useState } from 'react';
import { CLOUD_MODULES } from '../data/modules';
import type { CloudModule, ModuleAttempt, ModuleStatus } from '../types/assessment';
import { getRankForPercentage } from '../types/assessment';

interface HomeHubProps {
  studentName: string;
  onStudentNameChange: (name: string) => void;
  attempts: Record<number, ModuleAttempt>;
  onLaunchModule: (moduleId: number) => void;
  onViewResult: (moduleId: number) => void;
  onExportStandalone: () => void;
  onClearProgress: () => void;
  nameGateAlert: string | null;
  onClearNameGateAlert: () => void;
}

type FilterMode = 'all' | 'pending' | 'completed';

export function HomeHub({
  studentName,
  onStudentNameChange,
  attempts,
  onLaunchModule,
  onViewResult,
  onExportStandalone,
  onClearProgress,
  nameGateAlert,
  onClearNameGateAlert,
}: HomeHubProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const completedList = useMemo(() => Object.values(attempts), [attempts]);
  const completedCount = completedList.length;

  const averagePercentage = useMemo(() => {
    if (completedList.length === 0) return null;
    const sum = completedList.reduce((acc, item) => acc + item.percentage, 0);
    return Math.round(sum / completedList.length);
  }, [completedList]);

  const nextUpModuleId = useMemo(() => {
    const firstPending = CLOUD_MODULES.find((mod) => !attempts[mod.id]);
    return firstPending ? firstPending.id : null;
  }, [attempts]);

  const getModuleStatus = (mod: CloudModule): ModuleStatus => {
    if (attempts[mod.id]) return 'completed';
    if (mod.id === nextUpModuleId) return 'next-up';
    return 'pending';
  };

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CLOUD_MODULES.filter((mod) => {
      const isDone = Boolean(attempts[mod.id]);
      if (filter === 'completed' && !isDone) return false;
      if (filter === 'pending' && isDone) return false;
      if (!q) return true;
      return (
        mod.title.toLowerCase().includes(q) ||
        mod.code.toLowerCase().includes(q) ||
        mod.nosCode.toLowerCase().includes(q) ||
        mod.domain.toLowerCase().includes(q) ||
        String(mod.id) === q
      );
    });
  }, [attempts, filter, searchQuery]);

  const handleLaunchClick = (moduleId: number) => {
    if (!studentName.trim()) {
      nameInputRef.current?.focus();
      nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    onLaunchModule(moduleId);
  };

  const handleCopyShareLink = async (moduleId: number) => {
    const url = `${window.location.origin}${window.location.pathname}#/module/${moduleId}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(moduleId);
      window.setTimeout(() => setCopiedId((prev) => (prev === moduleId ? null : prev)), 1800);
    } catch {
      setCopiedId(moduleId);
      window.setTimeout(() => setCopiedId((prev) => (prev === moduleId ? null : prev)), 1800);
    }
  };

  const progressPercent = Math.round((completedCount / CLOUD_MODULES.length) * 100);
  const trimmedName = studentName.trim();

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col gap-6 sm:gap-8">
      <section
        aria-labelledby="hub-hero-title"
        className="rounded-xl bg-surface-container/85 backdrop-blur-md border border-outline-variant p-5 sm:p-8 flex flex-col gap-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-2.5">
            <p className="font-mono text-xs sm:text-sm text-glowing-cyan tracking-wide">
              NSQF Level 6 · SSC/Q8302 · 17 Modules · 170 Questions
            </p>
            <h1
              id="hub-hero-title"
              className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface text-balance"
            >
              CloudQuest OJT Assessment
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
              Complete all 17 Cloud Engineering OJT modules. Each module opens on its own shareable route, scores automatically, and records your verified completion directly to the training sheet.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-2.5">
            <label htmlFor="candidate-name-input" className="flex flex-col gap-2">
              <span className="flex items-center justify-between text-sm font-medium text-on-surface">
                <span>Candidate Name</span>
                <span className="font-mono text-xs text-on-surface-variant">
                  {trimmedName ? 'Saved locally' : 'Required to begin'}
                </span>
              </span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-3.5 text-glowing-cyan text-lg pointer-events-none"
                  aria-hidden="true"
                >
                  badge
                </span>
                <input
                  ref={nameInputRef}
                  id="candidate-name-input"
                  type="text"
                  autoComplete="name"
                  value={studentName}
                  onChange={(e) => {
                    onStudentNameChange(e.target.value);
                    if (nameGateAlert) onClearNameGateAlert();
                  }}
                  placeholder="Enter Your Full Name"
                  aria-invalid={Boolean(nameGateAlert)}
                  aria-describedby="candidate-name-help"
                  className={`w-full pl-11 pr-10 py-3 rounded-lg bg-surface/95 border text-on-surface placeholder-on-surface-variant/65 text-base focus:outline-none focus:ring-2 transition-colors ${
                    nameGateAlert
                      ? 'border-error focus:border-error focus:ring-error/40'
                      : 'border-outline-variant focus:border-glowing-cyan focus:ring-glowing-cyan/30'
                  }`}
                />
                {trimmedName && (
                  <span
                    className="material-symbols-outlined absolute right-3 text-success text-lg pointer-events-none"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                )}
              </div>
            </label>

            {nameGateAlert ? (
              <p
                id="candidate-name-help"
                role="alert"
                className="flex items-center gap-1.5 text-xs sm:text-sm text-error"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  error
                </span>
                <span>{nameGateAlert}</span>
              </p>
            ) : (
              <p id="candidate-name-help" className="text-xs text-on-surface-variant">
                {trimmedName
                  ? `Signed in as ${trimmedName}. Launch any module below or share a direct module link.`
                  : 'Enter your name above to unlock all 17 assessment modules.'}
              </p>
            )}
          </div>
        </div>

        <div className="pt-5 border-t border-outline-variant/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
            <div className="flex items-baseline gap-2">
              <span className="text-on-surface-variant">Completed</span>
              <span className="font-mono font-bold tabular-nums text-on-surface">
                {completedCount} / {CLOUD_MODULES.length}
              </span>
            </div>
            <span className="text-outline-variant" aria-hidden="true">
              ·
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-on-surface-variant">Overall Progress</span>
              <span className="font-mono font-bold tabular-nums text-glowing-cyan">
                {progressPercent}%
              </span>
            </div>
            <span className="text-outline-variant" aria-hidden="true">
              ·
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-on-surface-variant">Average Score</span>
              <span className="font-mono font-bold tabular-nums text-success">
                {averagePercentage !== null ? `${averagePercentage}%` : '—'}
              </span>
            </div>
          </div>

          <div className="w-full sm:w-56 h-2 rounded-full bg-surface overflow-hidden">
            <div
              className="h-full bg-glowing-cyan transition-transform duration-500 origin-left"
              style={{ transform: `scaleX(${progressPercent / 100})` }}
            />
          </div>
        </div>
      </section>

      <section
        aria-label="Filter modules"
        className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
      >
        <div className="inline-flex items-center p-1 rounded-lg bg-surface-container border border-outline-variant self-start">
          {(
            [
              { key: 'all', label: `All (${CLOUD_MODULES.length})` },
              { key: 'pending', label: `Pending (${CLOUD_MODULES.length - completedCount})` },
              { key: 'completed', label: `Completed (${completedCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                filter === tab.key
                  ? 'bg-deep-purple text-on-deep-purple'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative flex items-center sm:w-72">
          <span
            className="material-symbols-outlined absolute left-3 text-on-surface-variant text-base pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search module or NOS code..."
            aria-label="Search modules"
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-surface-container border border-outline-variant text-sm text-on-surface placeholder-on-surface-variant/65 focus:outline-none focus:border-glowing-cyan"
          />
        </div>
      </section>

      <section aria-label="Assessment Modules" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredModules.map((mod) => {
          const status = getModuleStatus(mod);
          const attempt = attempts[mod.id];
          const rank = attempt ? getRankForPercentage(attempt.percentage) : null;
          const isNextUp = status === 'next-up';

          return (
            <article
              key={mod.id}
              className={`rounded-lg bg-surface-container/85 border p-5 flex flex-col justify-between gap-4 transition-colors ${
                isNextUp
                  ? 'border-glowing-cyan/60'
                  : status === 'completed'
                  ? 'border-success/35'
                  : 'border-outline-variant hover:border-outline'
              }`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-on-deep-purple tracking-wide">
                    {mod.code}
                  </span>

                  {status === 'completed' && attempt && (
                    <span className="inline-flex items-center gap-1 font-medium text-success">
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        check_circle
                      </span>
                      <span className="font-mono tabular-nums">{attempt.percentage}%</span>
                      <span>· Completed</span>
                    </span>
                  )}

                  {status === 'next-up' && (
                    <span className="inline-flex items-center gap-1 font-medium text-glowing-cyan">
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        play_circle
                      </span>
                      <span>Next Up</span>
                    </span>
                  )}

                  {status === 'pending' && (
                    <span className="inline-flex items-center gap-1 text-on-surface-variant">
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        schedule
                      </span>
                      <span>Pending</span>
                    </span>
                  )}
                </div>

                <h2 className="font-headline text-base sm:text-lg font-semibold text-on-surface leading-snug">
                  {mod.title}
                </h2>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-on-surface-variant">
                  <span>{mod.nosCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{mod.questions.length} MCQs</span>
                  {rank && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          rank.tone === 'success'
                            ? 'text-success'
                            : rank.tone === 'cyan'
                            ? 'text-glowing-cyan'
                            : 'text-warning'
                        }
                      >
                        {rank.label}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-outline-variant/60 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopyShareLink(mod.id)}
                    title={`Copy direct link to ${mod.code}`}
                    aria-label={`Copy direct link to Module ${mod.id}`}
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md text-xs text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      {copiedId === mod.id ? 'check' : 'link'}
                    </span>
                    <span>{copiedId === mod.id ? 'Copied' : 'Share'}</span>
                  </button>

                  {attempt && (
                    <button
                      type="button"
                      onClick={() => onViewResult(mod.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md text-xs text-on-cyan-tint hover:bg-cyan-tint/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Review</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleLaunchClick(mod.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-glowing-cyan text-on-glowing-cyan text-xs sm:text-sm font-medium hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isNextUp ? 'shadow-[0_0_16px_rgba(0,229,255,0.28)]' : ''
                  }`}
                >
                  <span>{attempt ? 'Retake' : 'Launch Module'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {filteredModules.length === 0 && (
        <div className="rounded-lg bg-surface-container border border-outline-variant p-8 text-center flex flex-col items-center gap-2">
          <p className="font-headline text-base text-on-surface">No matching modules found</p>
          <p className="text-sm text-on-surface-variant">
            Try clearing your search query or switching to the All filter.
          </p>
        </div>
      )}

      <footer className="pt-6 border-t border-outline-variant/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-on-surface-variant">
        <p>CloudQuest OJT Arena · NSQF Level 6 (SSC/Q8302) · 17 Modules</p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onExportStandalone}
            className="inline-flex items-center gap-1.5 text-on-cyan-tint hover:text-glowing-cyan transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm" aria-hidden="true">
              download
            </span>
            <span>Download Standalone index.html</span>
          </button>

          {completedCount > 0 && (
            <>
              <span aria-hidden="true">·</span>
              {confirmReset ? (
                <span className="inline-flex items-center gap-2">
                  <span className="text-warning">Reset local scores?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onClearProgress();
                      setConfirmReset(false);
                    }}
                    className="text-error hover:underline font-medium cursor-pointer"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="text-on-surface-variant hover:text-on-surface cursor-pointer"
                  >
                    Cancel
                  </button>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="hover:text-error transition-colors cursor-pointer"
                >
                  Reset Local Progress
                </button>
              )}
            </>
          )}
        </div>
      </footer>
    </main>
  );
}
