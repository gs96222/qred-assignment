export interface DashboardData {
  success: boolean;
  data: {
    company: {
      name: string;
    };
    card: {
      maskedPan: string;
      expiryDate: string;
      status: string;
      variant: 'BLUE' | 'GREEN';
      network: 'MASTERCARD' | 'VISA';
    };
    limit: {
      formattedCurrentSpend: string;
      formattedLimit: string;
      percentage: number;
    };
    transactions: Array<{
      merchantName: string;
      formattedAmount: string;
      formattedDate: string;
      status: string;
    }>;
    remainingCount: number;
    invoiceDue: boolean;
  };
}

export type DashboardResponse = DashboardData['data'];
