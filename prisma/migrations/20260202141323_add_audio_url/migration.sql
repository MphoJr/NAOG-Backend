/*
  Warnings:

  - You are about to drop the column `audioData` on the `Sermon` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Sermon` table. All the data in the column will be lost.
  - Added the required column `audioUrl` to the `Sermon` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Sermon" DROP COLUMN "audioData",
DROP COLUMN "updatedAt",
ADD COLUMN     "audioUrl" TEXT NOT NULL,
ALTER COLUMN "tags" DROP NOT NULL,
ALTER COLUMN "tags" SET DATA TYPE TEXT;
