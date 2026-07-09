import { Router } from 'express';
import { getAiResponse } from '../controllers/chat.controller.js';

const router = Router();

router.post('/', getAiResponse);

export default router;