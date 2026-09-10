/*
  Warnings:

  - You are about to alter the column `capacity` on the `driver` table. The data in that column could be lost. The data in that column will be cast from `Decimal(5,2)` to `Int`.

*/
-- AlterTable
ALTER TABLE `driver` MODIFY `capacity` INTEGER NOT NULL;
