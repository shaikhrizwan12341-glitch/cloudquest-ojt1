import { useCallback, useEffect, useState } from 'react';
import type { ModuleAttempt, SyncStatus } from '../types/assessment';

const STUDENT_NAME_KEY = 'cloudquest_student_name';
const ATTEMPTS_KEY = 'cloudquest_module_attempts_v1';

function loadStudentName(): string {
  try {
    return localStorage.getItem(STUDENT_NAME_KEY) ?? '';
  } catch {
    return '';
  }
}

function loadAttempts(): Record<number, ModuleAttempt> {
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<number, ModuleAttempt>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function useAssessmentStore() {
  const [studentName, setStudentNameState] = useState<string>(loadStudentName);
  const [attempts, setAttempts] = useState<Record<number, ModuleAttempt>>(loadAttempts);

  useEffect(() => {
    try {
      localStorage.setItem(STUDENT_NAME_KEY, studentName);
    } catch {
      // Ignore storage quota errors
    }
  }, [studentName]);

  useEffect(() => {
    try {
      localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));
    } catch {
      // Ignore storage quota errors
    }
  }, [attempts]);

  const setStudentName = useCallback((name: string) => {
    setStudentNameState(name);
  }, []);

  const saveAttempt = useCallback((attempt: ModuleAttempt) => {
    setAttempts((prev) => ({
      ...prev,
      [attempt.moduleId]: attempt,
    }));
  }, []);

  const updateSyncStatus = useCallback((moduleId: number, syncStatus: SyncStatus) => {
    setAttempts((prev) => {
      const existing = prev[moduleId];
      if (!existing) return prev;
      return {
        ...prev,
        [moduleId]: {
          ...existing,
          syncStatus,
        },
      };
    });
  }, []);

  const clearAttempts = useCallback(() => {
    setAttempts({});
  }, []);

  return {
    studentName,
    setStudentName,
    attempts,
    saveAttempt,
    updateSyncStatus,
    clearAttempts,
  };
}
