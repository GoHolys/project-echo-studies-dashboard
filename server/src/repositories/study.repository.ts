import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { StudiesArraySchema, type Study } from '../types/study.js';
import { logger } from '../utils/logger.js';

let cachedStudies: Study[] | null = null;

export const getAllStudies = (): Study[] => {
    if (cachedStudies) {
        return cachedStudies;
    }

    const filePath = resolve(process.cwd(), '..', 'studies.json');
    logger.info(`Loading studies from ${filePath}`);

    const raw = readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    const validated = StudiesArraySchema.parse(parsed);

    cachedStudies = validated;
    logger.info(`Loaded and validated ${validated.length} studies`);

    return validated;
};
