import { Router } from 'express';
import { getMobileDashboard } from '../controllers/dashboard.mobile.controller';
import { validateParams } from '../middlewares/validation.middleware';
import { CompanyIdSchema } from '../models/dashboard.model';

const router = Router();

router.get(
  '/:companyId',
  validateParams(CompanyIdSchema),
  getMobileDashboard,
);

export default router;
