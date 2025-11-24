import prisma from '../db/prisma';
import { DashboardResponse, toDashboardMobileResponse } from '../models/dashboard.model';

export class DashboardService {

  async getDashboardData(companyId: string): Promise<DashboardResponse> {
    const company = await prisma.company.findUnique({
      where: { id: companyId },
      include: {
        cards: {
          take: 1,
          include: {
            transactions: {
              take: 3,
              orderBy: { date: 'desc' },
            },
            invoices: {
              where: { status: 'DUE' },
              take: 1,
            },
            _count: {
              select: { transactions: true }
            }
        }
      }
    }
  });

    if (!company) {
      throw new Error('Company not found');
    }

    return toDashboardMobileResponse(company);
  }
}

export default new DashboardService();
