/*
  Warnings:

  - You are about to alter the column `status` on the `Freight` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(0))`.
  - Added the required column `containerQuantity` to the `Freight` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Interest` table without a default value. This is not possible if the table is not empty.

*/
-- Add optional columns first so existing records can be backfilled safely.
ALTER TABLE `Freight` ADD COLUMN `containerQuantity` INTEGER NULL,
    ADD COLUMN `driverId` INTEGER NULL,
    MODIFY `status` ENUM('ABERTO', 'SELECIONADO', 'FECHADO') NOT NULL DEFAULT 'ABERTO';

UPDATE `Freight` SET `containerQuantity` = 1 WHERE `containerQuantity` IS NULL;
ALTER TABLE `Freight` MODIFY `containerQuantity` INTEGER NOT NULL;

ALTER TABLE `Interest` ADD COLUMN `status` ENUM('PENDENTE', 'ACEITO', 'RECUSADO') NOT NULL DEFAULT 'PENDENTE',
    ADD COLUMN `updatedAt` DATETIME(3) NULL;

UPDATE `Interest` SET `updatedAt` = `createdAt` WHERE `updatedAt` IS NULL;
ALTER TABLE `Interest` MODIFY `updatedAt` DATETIME(3) NOT NULL;

-- AddForeignKey
ALTER TABLE `Freight` ADD CONSTRAINT `Freight_driverId_fkey` FOREIGN KEY (`driverId`) REFERENCES `Driver`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
