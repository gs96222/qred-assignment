/*
  Warnings:

  - You are about to drop the column `companyId` on the `invoices` table. All the data in the column will be lost.
  - Added the required column `cardId` to the `invoices` table without a default value. This is not possible if the table is not empty.
  - Added the required column `periodEnd` to the `invoices` table without a default value. This is not possible if the table is not empty.
  - Added the required column `periodStart` to the `invoices` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "invoices" DROP CONSTRAINT "invoices_companyId_fkey";

-- DropIndex
DROP INDEX "invoices_companyId_status_idx";

-- AlterTable
ALTER TABLE "invoices" DROP COLUMN "companyId",
ADD COLUMN     "cardId" TEXT NOT NULL,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "periodEnd" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "periodStart" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "transactions" ADD COLUMN     "invoiceId" TEXT;

-- CreateIndex
CREATE INDEX "invoices_cardId_status_idx" ON "invoices"("cardId", "status");

-- CreateIndex
CREATE INDEX "transactions_invoiceId_idx" ON "transactions"("invoiceId");

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES "invoices"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "cards"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
