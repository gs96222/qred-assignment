/*
  Warnings:

  - The values [BLACK] on the enum `CardVariant` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `logoUrl` on the `companies` table. All the data in the column will be lost.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "CardVariant_new" AS ENUM ('GREEN', 'BLUE');
ALTER TABLE "cards" ALTER COLUMN "variant" DROP DEFAULT;
ALTER TABLE "cards" ALTER COLUMN "variant" TYPE "CardVariant_new" USING ("variant"::text::"CardVariant_new");
ALTER TYPE "CardVariant" RENAME TO "CardVariant_old";
ALTER TYPE "CardVariant_new" RENAME TO "CardVariant";
DROP TYPE "CardVariant_old";
ALTER TABLE "cards" ALTER COLUMN "variant" SET DEFAULT 'BLUE';
COMMIT;

-- AlterTable
ALTER TABLE "cards" ALTER COLUMN "variant" SET DEFAULT 'BLUE';

-- AlterTable
ALTER TABLE "companies" DROP COLUMN "logoUrl";
