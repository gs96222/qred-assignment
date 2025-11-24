import { z } from 'zod';
import { Prisma } from '@prisma/client';

export const CompanyIdSchema = z.object({
  companyId: z.uuid({
    message: 'Company ID must be a valid UUID',
  }),
});

export type CompanyIdParam = z.infer<typeof CompanyIdSchema>;

type CompanyWithRelatedData = Prisma.CompanyGetPayload<{
  include: {
    cards: {
      include: {
        transactions: true;
        invoices: true;
        _count: {
          select: { transactions: true };
        };
      };
    };
  };
}>;

export interface DashboardResponse {
  company: {
    name: string;
  };
  card: {
    maskedPan: string;
    expiryDate: string;
    status: string;
    variant: string;
    network: string;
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
}

const currencyFomatter = (amount: number, currency: string = 'SEK'): string => {
  return `${Math.floor(amount).toLocaleString('sv-SE')} ${currency.toLowerCase()}`;
};

const formatDate = (date: Date): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

const calculatePercent= (current: number, limit: number): number => {
  if (limit === 0) return 0;
  return Math.round((current / limit) * 100);
};

export function toDashboardMobileResponse(company: CompanyWithRelatedData): DashboardResponse {
  const card = company.cards[0];

  if (!card) {
    throw new Error('No card found for company');
  }

  const currentSpend = parseFloat(card.currentPeriodSpend.toString());
  const limitAmount = parseFloat(card.limitAmount.toString());
  const percentage = calculatePercent(currentSpend, limitAmount);

  const transactions = card.transactions.map((tx) => ({
    merchantName: tx.merchantName,
    formattedAmount: currencyFomatter(parseFloat(tx.amount.toString()), tx.currency),
    formattedDate: formatDate(tx.date),
    status: tx.status,
  }));

  const totalTransactions = card._count.transactions;
  const remainingCount = Math.max(0, totalTransactions - 3);

  return {
    company: {
      name: company.name,
    },
    card: {
      maskedPan: card.maskedPan,
      expiryDate: card.expiryDate,
      status: card.status,
      variant: card.variant,
      network: card.network,
    },
    limit: {
      formattedCurrentSpend: currencyFomatter(currentSpend, card.currency),
      formattedLimit: currencyFomatter(limitAmount, card.currency),
      percentage,
    },
    transactions,
    remainingCount,
    invoiceDue: card.invoices && card.invoices.length > 0 || false,
  };
}
