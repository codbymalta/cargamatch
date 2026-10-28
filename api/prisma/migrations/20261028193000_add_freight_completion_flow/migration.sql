-- Preserve existing accepted freights while replacing the ambiguous FECHADO status.
ALTER TABLE `Freight`
    MODIFY `status` ENUM('ABERTO', 'SELECIONADO', 'FECHADO', 'EM_ANDAMENTO', 'FINALIZADO') NOT NULL DEFAULT 'ABERTO';

UPDATE `Freight`
SET `status` = 'EM_ANDAMENTO'
WHERE `status` = 'FECHADO';

ALTER TABLE `Freight`
    MODIFY `status` ENUM('ABERTO', 'SELECIONADO', 'EM_ANDAMENTO', 'FINALIZADO') NOT NULL DEFAULT 'ABERTO';

ALTER TABLE `Interest`
    MODIFY `status` ENUM('PENDENTE', 'ACEITO', 'RECUSADO', 'CANCELADO') NOT NULL DEFAULT 'PENDENTE';

ALTER TABLE `Driver`
    ADD COLUMN `pendingSelection` BOOLEAN NOT NULL DEFAULT false;

UPDATE `Driver`
INNER JOIN `Freight` ON `Freight`.`driverId` = `Driver`.`id`
SET `Driver`.`pendingSelection` = true
WHERE `Freight`.`status` IN ('SELECIONADO', 'EM_ANDAMENTO');
