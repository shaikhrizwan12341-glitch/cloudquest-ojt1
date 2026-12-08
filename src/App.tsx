import { useCallback, useState } from 'react';
import { HomeHub } from './components/HomeHub';
import { ModuleQuizView } from './components/ModuleQuizView';
import { ModuleResultView } from './components/ModuleResultView';
import { TopBar } from './components/TopBar';
import { CLOUD_MODULES, getModuleById } from './data/modules';
import { useAssessmentStore } from './hooks/useAssessmentStore';
import { useHashRoute } from './hooks/useHashRoute';
import { recordResultToGoogleSheets } from './services/sheetsSync';
import type { ModuleAttempt } from './types/assessment';

export default function App() {
  const { route, navigate } = useHashRoute();
  const {
    studentName,
    setStudentName,
    attempts,
    saveAttempt,
    updateSyncStatus,
    clearAttempts,
  } = useAssessmentStore();

  const [nameGateAlert, setNameGateAlert] = useState<string | null>(null);

  const completedCount = Object.keys(attempts).length;

  const handleExportStandalone = useCallback(() => {
    void import('./utils/exportStandaloneHtml').then(({ downloadStandaloneHtml }) => {
      downloadStandaloneHtml();
    });
  }, []);

  const handleLaunchModule = useCallback(
    (moduleId: number) => {
      if (!studentName.trim()) {
        setNameGateAlert('Please enter your full name before launching a module.');
        return;
      }
      setNameGateAlert(null);
      navigate(`#/module/${moduleId}`);
    },
    [navigate, studentName]
  );

  const handleLaunchNext = useCallback(() => {
    const nextPending = CLOUD_MODULES.find((m) => !attempts[m.id]);
    const targetId = nextPending ? nextPending.id : 1;

    if (!studentName.trim()) {
      if (route.page !== 'home') {
        navigate('#/home');
      }
      setNameGateAlert('Please enter your full name before launching a module.');
      return;
    }

    setNameGateAlert(null);
    navigate(`#/module/${targetId}`);
  }, [attempts, navigate, route.page, studentName]);

  const dispatchSheetSync = useCallback(
    async (attempt: ModuleAttempt, moduleTitle: string) => {
      updateSyncStatus(attempt.moduleId, 'submitting');
      const result = await recordResultToGoogleSheets({
        studentName: attempt.studentName,
        moduleNumber: attempt.moduleId,
        moduleTitle,
        correct: attempt.correct,
        total: attempt.total,
        percentage: attempt.percentage,
      });
      updateSyncStatus(attempt.moduleId, result.ok ? 'recorded' : 'error');
    },
    [updateSyncStatus]
  );

  const handleSubmitModule = useCallback(
    (moduleId: number, answers: Record<string, number>) => {
      const mod = getModuleById(moduleId);
      if (!mod) return;

      let correct = 0;
      for (const question of mod.questions) {
        if (answers[question.id] === question.correctIndex) {
          correct += 1;
        }
      }

      const total = mod.questions.length;
      const percentage = Math.round((correct / total) * 100);
      const trimmedName = studentName.trim();

      const attempt: ModuleAttempt = {
        moduleId: mod.id,
        studentName: trimmedName,
        correct,
        total,
        percentage,
        answers,
        completedAt: new Date().toISOString(),
        syncStatus: 'submitting',
      };

      saveAttempt(attempt);
      navigate(`#/result/${mod.id}`);
      void dispatchSheetSync(attempt, mod.title);
    },
    [dispatchSheetSync, navigate, saveAttempt, studentName]
  );

  const activeModule =
    route.page === 'module' || route.page === 'result'
      ? getModuleById(route.moduleId)
      : undefined;

  return (
    <div className="min-h-screen bg-midnight-navy text-on-surface flex flex-col">
      <TopBar
        route={route}
        completedCount={completedCount}
        totalModules={CLOUD_MODULES.length}
        studentName={studentName}
        onNavigate={navigate}
        onLaunchNext={handleLaunchNext}
        onExportStandalone={handleExportStandalone}
      />

      {route.page === 'home' && (
        <HomeHub
          studentName={studentName}
          onStudentNameChange={setStudentName}
          attempts={attempts}
          onLaunchModule={handleLaunchModule}
          onViewResult={(id) => navigate(`#/result/${id}`)}
          onExportStandalone={handleExportStandalone}
          onClearProgress={clearAttempts}
          nameGateAlert={nameGateAlert}
          onClearNameGateAlert={() => setNameGateAlert(null)}
        />
      )}

      {route.page === 'module' && activeModule && (
        <ModuleQuizView
          module={activeModule}
          studentName={studentName}
          onStudentNameChange={setStudentName}
          onSubmitModule={(answers) => handleSubmitModule(activeModule.id, answers)}
          onBackHome={() => navigate('#/home')}
        />
      )}

      {route.page === 'result' && activeModule && (
        <ModuleResultView
          module={activeModule}
          attempt={attempts[activeModule.id]}
          onRetake={() => navigate(`#/module/${activeModule.id}`)}
          onNextModule={() => navigate(`#/module/${Math.min(17, activeModule.id + 1)}`)}
          onBackHome={() => navigate('#/home')}
          onRetrySync={() => {
            const currentAttempt = attempts[activeModule.id];
            if (currentAttempt) {
              void dispatchSheetSync(currentAttempt, activeModule.title);
            }
          }}
        />
      )}
    </div>
  );
}
