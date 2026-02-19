import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { logger } from '../utils/logger.js';

export const errorHandler = (
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction
): void => {
    logger.error({ err }, 'Unhandled error');

    if (err instanceof ZodError) {
        res.status(400).json({
            success: false,
            error: 'Validation error',
            details: err.errors,
        });
        return;
    }

    res.status(500).json({
        success: false,
        error: 'Internal server error',
    });
};
