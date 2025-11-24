import { Request, Response, NextFunction } from 'express';
import dashboardService from '../services/dashboard.service';
import { StatusCodes } from 'http-status-codes';
import { CompanyIdParam } from '../models/dashboard.model';

export const getMobileDashboard = async (
  req: Request<CompanyIdParam>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {

    const dashboardData = await dashboardService.getDashboardData(req.params.companyId);

    res.status(StatusCodes.OK).json({
      success: true,
      data: dashboardData,
    });
  } catch (error) {
    next(error);
  }
};
