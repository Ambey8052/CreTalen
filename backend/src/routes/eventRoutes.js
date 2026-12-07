import { Router } from 'express';
import { listActiveEvents, getEvent } from '../controllers/eventController.js';

const router = Router();

router.get('/', listActiveEvents);
router.get('/:slug', getEvent);

export default router;
