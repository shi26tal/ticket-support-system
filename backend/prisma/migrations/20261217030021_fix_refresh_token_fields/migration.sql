/*
  Warnings:

  - Made the column `createdAt` on table `RefreshToken` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "RefreshToken" ALTER COLUMN "revokedAt" DROP NOT NULL,
ALTER COLUMN "createdAt" SET NOT NULL;
