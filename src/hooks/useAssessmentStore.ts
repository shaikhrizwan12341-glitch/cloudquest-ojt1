import { useCallback, useEffect, useState } from 'react';
import type { ModuleAttempt, SyncStatus } from '../types/assessment';

const STUDENT_NAME_KEY = 'cloudquest_student_name';
const ATTEMPTS_KEY = 'cloudquest_module_attempts_v1';

function loadStudentName(): string {
  try {
    const raw = localStorage.getItem(STUDENT_NAME_KEY);
    return typeof raw === 'string' ? raw : '';
  } catch {
    return '';
  }
}

function isValidAttempt(value: unknown): value is ModuleAttempt {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const candidate = value as Partial<ModuleAttempt>;
  return (
    typeof candidate.moduleId === 'number' &&
    typeof candidate.studentName === 'string' &&
    typeof candidate.correct === 'number' &&
    typeof candidate.total === 'number' &&
    typeof candidate.percentage === 'number' &&
    typeof candidate.answers === 'object' &&
    candidate.answers !== null &&
    !Array.isArray(candidate.answers)
  );
}

function loadAttempts(): Record<number, ModuleAttempt> {
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};

    const clean: Record<number, ModuleAttempt> = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      const id = Number(key);
      if (Number.isInteger(id) && id >= 1 && id <= 17 && isValidAttempt(value)) {
        clean[id] = value;
      }
    }
    return clean;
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
