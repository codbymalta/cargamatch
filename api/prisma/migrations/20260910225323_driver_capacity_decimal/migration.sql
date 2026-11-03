/*
  Warnings:

  - You are about to alter the column `capacity` on the `Driver` table. The data in that column could be lost. The data in that column will be cast from `Int` to `Decimal(5,2)`.
  - A unique constraint covering the columns `[email]` on the table `Dispatcher` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `Driver` MODIFY `capacity` DECIMAL(5, 2) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Dispatcher_email_key` ON `Dispatcher`(`email`);
