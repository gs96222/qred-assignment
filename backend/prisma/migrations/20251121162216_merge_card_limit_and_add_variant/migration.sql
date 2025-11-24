/*
  Warnings:

  - You are about to drop the column `designVariant` on the `cards` table. All the data in the column will be lost.
  - You are about to drop the `card_limits` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `limitAmount` to the `cards` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `cards` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "CardVariant" AS ENUM ('GREEN', 'BLACK');

-- DropForeignKey
ALTER TABLE "card_limits" DROP CONSTRAINT "card_limits_cardId_fkey";

-- AlterTable
ALTER TABLE "cards" DROP COLUMN "designVariant",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "currency" TEXT NOT NULL DEFAULT 'SEK',
ADD COLUMN     "currentPeriodSpend" DECIMAL(12,2) NOT NULL DEFAULT 0,
ADD COLUMN     "limitAmount" DECIMAL(12,2) NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "variant" "CardVariant" NOT NULL DEFAULT 'BLACK';

-- DropTable
DROP TABLE "card_limits";
