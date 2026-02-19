import { Router } from 'express';
import { getStudies } from '../controllers/study.controller.js';

const router = Router();

router.get('/', getStudies);

export default router;
