-- CreateEnum
CREATE TYPE "CardNetwork" AS ENUM ('MASTERCARD', 'VISA');

-- AlterTable
ALTER TABLE "cards" ADD COLUMN     "network" "CardNetwork" NOT NULL DEFAULT 'MASTERCARD';
