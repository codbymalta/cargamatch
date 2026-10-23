-- Preserve monetary values with exactly two decimal places.
ALTER TABLE `Freight` MODIFY `value` DECIMAL(12, 2) NOT NULL;

-- A CNH identifies one driver profile in the MVP.
CREATE UNIQUE INDEX `Driver_cnh_key` ON `Driver`(`cnh`);
