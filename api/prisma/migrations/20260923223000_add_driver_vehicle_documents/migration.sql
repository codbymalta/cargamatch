-- Add the fields as optional so existing records can be updated safely.
ALTER TABLE `Driver`
  ADD COLUMN `plate` VARCHAR(191) NULL,
  ADD COLUMN `renavam` VARCHAR(191) NULL;

-- Assign unique placeholder values to existing drivers.
UPDATE `Driver`
SET
  `plate` = CONCAT('LEGACY-', `id`),
  `renavam` = CONCAT('LEGACY-', `id`)
WHERE `plate` IS NULL OR `renavam` IS NULL;

-- Require the fields only after existing records have values.
ALTER TABLE `Driver`
  MODIFY `plate` VARCHAR(191) NOT NULL,
  MODIFY `renavam` VARCHAR(191) NOT NULL;

-- Enforce uniqueness for vehicle documents.
CREATE UNIQUE INDEX `Driver_plate_key` ON `Driver`(`plate`);
CREATE UNIQUE INDEX `Driver_renavam_key` ON `Driver`(`renavam`);