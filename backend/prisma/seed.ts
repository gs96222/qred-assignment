import { PrismaClient, CardStatus, TransactionStatus, InvoiceStatus, CardNetwork, CardVariant } from '@prisma/client';

const prisma = new PrismaClient();

const COMPANY_ID = '33c70171-0f3b-4aed-956b-c7cfb32530fa';

async function main() {
  console.log('🌱 Starting seed...');

  const company = await prisma.company.create({
    data: {
      id: COMPANY_ID,
      name: 'Acme',
    },
  });
  console.log('✅ Created company:', company.name);

  const card = await prisma.card.create({
    data: {
      companyId: company.id,
      maskedPan: '**** 8842',
      expiryDate: '12/25',
      network: CardNetwork.MASTERCARD,
      status: CardStatus.INACTIVE,
      variant: CardVariant.BLUE,
      limitAmount: 10000,
      currentPeriodSpend: 5400,
      currency: 'SEK',
    },
  });
  console.log('✅ Created card:', card.maskedPan);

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
  console.log('✅ Created DUE invoice');

    const merchants = [
    { name: 'Spotify', amounts: [149, 149, 149, 149] },
    { name: 'ICA Supermarket', amounts: [342, 567, 432, 789, 234, 456, 678, 890] },
    { name: 'Shell', amounts: [650, 520, 780, 690, 540] },
    { name: 'SAS', amounts: [3200, 2800, 2950, 3100] },
    { name: 'Uber', amounts: [180, 220, 160, 140, 195, 175] },
    { name: 'Netflix', amounts: [179, 179] },
    { name: 'Max Hamburgare', amounts: [145, 167, 189, 156] },
    { name: 'Hemköp', amounts: [423, 567, 234, 489, 345] },
    { name: 'Pressbyrån', amounts: [56, 78, 45, 67, 89, 52] },
    { name: 'Starbucks', amounts: [85, 95, 75, 82, 92, 88] },
    { name: 'Coop', amounts: [678, 543, 432, 567, 789] },
    { name: 'Circle K', amounts: [450, 380, 520, 410, 490] },
    { name: 'Willys', amounts: [567, 432, 678, 523, 601] },
    { name: 'Amazon', amounts: [899, 1200, 756, 1050] },
    { name: 'Ikea', amounts: [2340, 890, 1560, 2100] },
    { name: 'H&M', amounts: [345, 567, 423, 678] },
    { name: 'Zara', amounts: [789, 654, 890, 723] },
    { name: 'Media Markt', amounts: [1234, 890, 1567] },
    { name: 'Elgiganten', amounts: [2345, 1890] },
    { name: 'Apotek Hjärtat', amounts: [234, 123, 178, 156] },
    { name: 'McDonald\'s', amounts: [89, 102, 78, 95, 110] },
    { name: 'NK', amounts: [1890, 567, 2340] },
    { name: 'Systembolaget', amounts: [340, 520, 450, 380] },
    { name: 'Wolt', amounts: [189, 234, 156, 201, 178] },
    { name: 'Åhléns', amounts: [678, 890, 567] },
    { name: 'Burger King', amounts: [95, 112, 87] },
    { name: 'Espresso House', amounts: [75, 82, 68, 90] },
    { name: 'City Gross', amounts: [789, 654, 890] },
    { name: 'Intersport', amounts: [1234, 890] },
    { name: 'XXL', amounts: [1890, 2340] },
  ];

  const transactions = [];
  let transactionCount = 0;
  const now = new Date();

  for (const merchant of merchants) {
    for (const amount of merchant.amounts) {
      const daysAgo = Math.floor(transactionCount / 3);
      const transactionDate = new Date(now);
      transactionDate.setDate(transactionDate.getDate() - daysAgo);
      transactionDate.setHours(Math.floor(Math.random() * 24));
      transactionDate.setMinutes(Math.floor(Math.random() * 60));

      transactions.push({
        cardId: card.id,
        merchantName: merchant.name,
        merchantLogo: null,
        amount: amount,
        currency: 'SEK',
        status: TransactionStatus.SETTLED,
        date: transactionDate,
        description: `Purchase at ${merchant.name}`,
        invoiceId: transactionCount < 60 ? invoice.id : undefined,
      });

      transactionCount++;
    }
  }

  await prisma.transaction.createMany({
    data: transactions,
  });

  console.log(`✅ Created ${transactions.length} transactions`);
  console.log('\n📊 Seed Summary:');
  console.log(`   Company: ${company.name} (ID: ${company.id})`);
  console.log(`   Card: ${card.maskedPan} (Status: ${card.status})`);
  console.log(`   Limit: ${card.currentPeriodSpend}/${card.limitAmount} ${card.currency}`);
  console.log(`   Transactions: ${transactions.length}`);
  console.log(`   Invoices: 1 (Status: DUE)`);
  console.log('\n🔑 Use this Company ID for API calls:');
  console.log(`   ${company.id}`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
