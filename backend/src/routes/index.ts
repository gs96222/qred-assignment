import { Router } from 'express';
import dashboardMobileRoutes from './dashboard.mobile.routes';

export const routerV1 = Router();

routerV1.use('/dashboard', dashboardMobileRoutes);
