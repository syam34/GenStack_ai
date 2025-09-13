// src/routes/apiRoutes.ts
import { Router } from 'express';
import { register, login } from '../controllers/authController';
import { generateCode } from '../controllers/codeController';
import { authenticate } from '../middlewares/auth';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/generate-code', authenticate, generateCode);

// Add more routes for database models, deployment, etc.

export default router;