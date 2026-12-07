import type { CloudModule } from '../types/assessment';
import { MODULES_PART_1 } from './modulesPart1';
import { MODULES_PART_2 } from './modulesPart2';

export const CLOUD_MODULES: CloudModule[] = [...MODULES_PART_1, ...MODULES_PART_2];

export function getModuleById(id: number): CloudModule | undefined {
  return CLOUD_MODULES.find((m) => m.id === id);
}
