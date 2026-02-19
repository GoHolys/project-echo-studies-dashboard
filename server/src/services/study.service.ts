import { getAllStudies as fetchAllStudies } from '../repositories/study.repository.js';
import type { Study } from '../types/study.js';

export const getAllStudies = (): Study[] => fetchAllStudies();
