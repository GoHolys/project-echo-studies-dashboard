import type { Request, Response, NextFunction } from 'express';
import { getAllStudies } from '../services/study.service.js';
import { logger } from '../utils/logger.js';

export const getStudies = (
    _req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const studies = getAllStudies();
        logger.info(`Returning ${studies.length} studies`);
        res.json({ success: true, data: studies, count: studies.length });
    } catch (error) {
        next(error);
    }
};
