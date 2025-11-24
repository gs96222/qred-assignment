/*
  Warnings:

  - You are about to alter the column `limitAmount` on the `card_limits` table. The data in that column could be lost. The data in that column will be cast from `Decimal(19,4)` to `Decimal(12,2)`.
  - You are about to alter the column `currentPeriodSpend` on the `card_limits` table. The data in that column could be lost. The data in that column will be cast from `Decimal(19,4)` to `Decimal(12,2)`.
  - You are about to alter the column `amount` on the `invoices` table. The data in that column could be lost. The data in that column will be cast from `Decimal(19,4)` to `Decimal(12,2)`.
  - You are about to alter the column `amount` on the `transactions` table. The data in that column could be lost. The data in that column will be cast from `Decimal(19,4)` to `Decimal(12,2)`.

*/
-- AlterTable
ALTER TABLE "card_limits" ALTER COLUMN "limitAmount" SET DATA TYPE DECIMAL(12,2),
ALTER COLUMN "currentPeriodSpend" SET DATA TYPE DECIMAL(12,2);

-- AlterTable
ALTER TABLE "invoices" ALTER COLUMN "amount" SET DATA TYPE DECIMAL(12,2);

-- AlterTable
ALTER TABLE "transactions" ALTER COLUMN "amount" SET DATA TYPE DECIMAL(12,2);
