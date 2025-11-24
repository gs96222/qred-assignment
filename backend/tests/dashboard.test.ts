import request from 'supertest';
import { createApp } from '../src/app';
import prisma from '../src/db/prisma';
import { CardStatus, TransactionStatus, InvoiceStatus, CardNetwork, CardVariant } from '@prisma/client';

const app = createApp();

describe('Dashboard E2E', () => {
  const COMPANY_ID = '33c70171-0f3b-4aed-956b-c7cfb32530fa';

  beforeEach(async () => {
    const company = await prisma.company.create({
      data: {
        id: COMPANY_ID,
        name: 'Test Company',
      },
    });

    const card = await prisma.card.create({
      data: {
        companyId: company.id,
        maskedPan: '**** 1234',
        expiryDate: '12/25',
        network: CardNetwork.MASTERCARD,
        status: CardStatus.INACTIVE,
        variant: CardVariant.BLUE,
        limitAmount: 10000,
        currentPeriodSpend: 5400,
        currency: 'SEK',
      },
    });

    const invoice = await prisma.invoice.create({
      data: {
        cardId: card.id,
        amount: 15000,
        periodStart: new Date('2025-10-01'),
        periodEnd: new Date('2025-10-31'),
        dueDate: new Date('2025-11-25'),
        status: InvoiceStatus.DUE,
      },
    });

    await prisma.transaction.createMany({
      data: [
        {
          cardId: card.id,
          merchantName: 'Spotify',
          amount: 149,
          currency: 'SEK',
          status: TransactionStatus.SETTLED,
          date: new Date('2025-11-20'),
          description: 'Purchase at Spotify',
          invoiceId: invoice.id,
        },
        {
          cardId: card.id,
          merchantName: 'ICA Supermarket',
          amount: 342,
          currency: 'SEK',
          status: TransactionStatus.SETTLED,
          date: new Date('2025-11-19'),
          description: 'Purchase at ICA',
          invoiceId: invoice.id,
        },
        {
          cardId: card.id,
          merchantName: 'Shell',
          amount: 650,
          currency: 'SEK',
          status: TransactionStatus.SETTLED,
          date: new Date('2025-11-18'),
          description: 'Purchase at Shell',
          invoiceId: invoice.id,
        },
      ],
    });
  });

  describe('GET /api/v1/dashboard/:companyId', () => {
    it('should return dashboard data for valid company ID', async () => {
      const response = await request(app)
        .get(`/api/v1/dashboard/${COMPANY_ID}`)
        .expect(200);

      expect(response.body).toMatchObject({
        success: true,
        data: {
          company: {
            name: 'Test Company',
          },
          card: {
            maskedPan: '**** 1234',
            expiryDate: '12/25',
            status: 'ACTIVE',
            variant: 'BLUE',
            network: 'MASTERCARD',
          },
          limit: {
            percentage: 54,
          },
          invoiceDue: true,
        },
      });

      expect(response.body.data.limit.formattedCurrentSpend).toBe('5\u00A0400 sek');
      expect(response.body.data.limit.formattedLimit).toBe('10\u00A0000 sek');
      expect(response.body.data.transactions).toHaveLength(3);
      expect(response.body.data.transactions[0].merchantName).toBe('Spotify');
    });

    it('should return 404 for non-existent company', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';

      const response = await request(app)
        .get(`/api/v1/dashboard/${nonExistentId}`)
        .expect(404);

      expect(response.body).toMatchObject({
        success: false,
        message: 'Company not found',
      });
    });

    it('should return 400 for invalid UUID format', async () => {
      const response = await request(app)
        .get('/api/v1/dashboard/invalid-uuid')
        .expect(400);

      expect(response.body).toMatchObject({
        success: false,
      });
    });

    it('should include remaining transaction count', async () => {
      const response = await request(app)
        .get(`/api/v1/dashboard/${COMPANY_ID}`)
        .expect(200);

      expect(response.body.data.remainingCount).toBe(0);
    });

    it('should return invoiceDue as false when no due invoices', async () => {
      await prisma.invoice.updateMany({
        where: { status: InvoiceStatus.DUE },
        data: { status: InvoiceStatus.PAID },
      });

      const response = await request(app)
        .get(`/api/v1/dashboard/${COMPANY_ID}`)
        .expect(200);

      expect(response.body.data.invoiceDue).toBe(false);
    });
  });

  describe('404 Not Found', () => {
    it('should return 404 for unknown routes', async () => {
      const response = await request(app)
        .get('/api/v1/unknown-route')
        .expect(404);

      expect(response.body).toMatchObject({
        success: false,
        message: expect.stringContaining('not found'),
      });
    });
  });
});
