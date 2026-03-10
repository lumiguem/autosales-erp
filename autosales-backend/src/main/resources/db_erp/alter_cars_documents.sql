-- Gestion documental de inventario (SOAT y revision tecnica)
USE erp_autos;

SET @db := DATABASE();

SET @sql := IF(
    EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_schema = @db
          AND table_name = 'cars'
          AND column_name = 'soat_number'
    ),
    'SELECT 1',
    'ALTER TABLE cars ADD COLUMN soat_number VARCHAR(100) NULL'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql := IF(
    EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_schema = @db
          AND table_name = 'cars'
          AND column_name = 'soat_expiry_date'
    ),
    'SELECT 1',
    'ALTER TABLE cars ADD COLUMN soat_expiry_date DATE NULL'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql := IF(
    EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_schema = @db
          AND table_name = 'cars'
          AND column_name = 'technical_review_number'
    ),
    'SELECT 1',
    'ALTER TABLE cars ADD COLUMN technical_review_number VARCHAR(100) NULL'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql := IF(
    EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_schema = @db
          AND table_name = 'cars'
          AND column_name = 'technical_review_expiry_date'
    ),
    'SELECT 1',
    'ALTER TABLE cars ADD COLUMN technical_review_expiry_date DATE NULL'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
