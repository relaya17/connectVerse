import { Router } from 'express';
import { register, login, refreshToken, getProfile } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { RegisterDtoSchema, LoginDtoSchema } from '@connectverse/shared';

const router = Router();

router.post('/register', validate(RegisterDtoSchema), register);
router.post('/login', validate(LoginDtoSchema), login);
router.post('/refresh', refreshToken);
router.get('/profile', authenticate, getProfile);

export default router;

