import type { AppRoute } from '../hooks/useHashRoute';

interface TopBarProps {
  route: AppRoute;
  completedCount: number;
  totalModules: number;
  studentName: string;
  onNavigate: (path: string) => void;
  onLaunchNext: () => void;
  onExportStandalone: () => void;
}

export function TopBar({
  route,
  completedCount,
  totalModules,
  studentName,
  onNavigate,
  onLaunchNext,
  onExportStandalone,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-lg border-b border-outline-variant no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#/home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#/home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-glowing-cyan rounded-md"
        >
          <span className="w-8 h-8 rounded-md bg-deep-purple border border-glowing-cyan/40 flex items-center justify-center text-glowing-cyan">
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              cloud_done
            </span>
          </span>
          <span className="font-headline text-base sm:text-lg font-bold tracking-tight text-on-surface">
            CloudQuest
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-on-surface-variant"
        >
          <button
            type="button"
            onClick={() => onNavigate('#/home')}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              route.page === 'home' ? 'text-glowing-cyan' : 'hover:text-on-surface'
            }`}
          >
            Home Hub
          </button>
          <button
            type="button"
            onClick={onLaunchNext}
            className="whitespace-nowrap shrink-0 hover:text-on-surface transition-colors cursor-pointer"
          >
            Next Module
          </button>
          <button
            type="button"
            onClick={onExportStandalone}
            className="whitespace-nowrap shrink-0 hover:text-on-surface transition-colors cursor-pointer"
          >
            Export HTML
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {studentName.trim() && (
            <span className="hidden sm:inline text-xs text-on-surface-variant truncate max-w-[140px]">
              {studentName.trim()}
            </span>
          )}
          <span
            aria-label={`${completedCount} of ${totalModules} modules completed`}
            className="font-mono text-xs sm:text-sm tabular-nums text-on-cyan-tint whitespace-nowrap shrink-0"
          >
            {completedCount}/{totalModules}
          </span>
          {route.page !== 'home' ? (
            <button
              type="button"
              onClick={() => onNavigate('#/home')}
              className="px-3.5 py-2 rounded-md bg-surface-container-high hover:bg-deep-purple text-on-surface text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              All Modules
            </button>
          ) : (
            <button
              type="button"
              onClick={onLaunchNext}
              className="px-3.5 py-2 rounded-md bg-glowing-cyan text-on-glowing-cyan hover:brightness-110 text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Next
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
