import { Router } from 'express';
import {
  getLawyers,
  getLawyerById,
  createLawyerProfile,
  updateLawyerProfile,
} from '../controllers/lawyers.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.get('/', getLawyers);
router.get('/:id', getLawyerById);
router.post('/', authenticate, authorize('lawyer'), createLawyerProfile);
router.put('/:id', authenticate, authorize('lawyer'), updateLawyerProfile);

export default router;

