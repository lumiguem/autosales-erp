-- Checklist de preparacion vehicular
USE erp_autos;

SET @db := DATABASE();

SET @sql := IF(
    EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = @db AND table_name = 'cars' AND column_name = 'prep_cleaned'
    ),
    'SELECT 1',
    'ALTER TABLE cars ADD COLUMN prep_cleaned BOOLEAN NOT NULL DEFAULT FALSE'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql := IF(
    EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = @db AND table_name = 'cars' AND column_name = 'prep_photos_ready'
    ),
    'SELECT 1',
    'ALTER TABLE cars ADD COLUMN prep_photos_ready BOOLEAN NOT NULL DEFAULT FALSE'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql := IF(
    EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = @db AND table_name = 'cars' AND column_name = 'prep_inspected'
    ),
    'SELECT 1',
    'ALTER TABLE cars ADD COLUMN prep_inspected BOOLEAN NOT NULL DEFAULT FALSE'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql := IF(
    EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = @db AND table_name = 'cars' AND column_name = 'prep_accessories_checked'
    ),
    'SELECT 1',
    'ALTER TABLE cars ADD COLUMN prep_accessories_checked BOOLEAN NOT NULL DEFAULT FALSE'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql := IF(
    EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = @db AND table_name = 'cars' AND column_name = 'prep_ready_for_sale'
    ),
    'SELECT 1',
    'ALTER TABLE cars ADD COLUMN prep_ready_for_sale BOOLEAN NOT NULL DEFAULT FALSE'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
