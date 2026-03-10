-- Relacion opcional entre sales y quotes (1 venta max por cotizacion)

USE erp_autos;

-- 1) Agregar columna quote_id solo si no existe
SET @col_exists := (
    SELECT COUNT(*)
    FROM information_schema.columns
    WHERE table_schema = DATABASE()
      AND table_name = 'sales'
      AND column_name = 'quote_id'
);
SET @col_sql := IF(@col_exists = 0,
    'ALTER TABLE sales ADD COLUMN quote_id BIGINT NULL',
    'SELECT 1');
PREPARE col_stmt FROM @col_sql;
EXECUTE col_stmt;
DEALLOCATE PREPARE col_stmt;

-- 2) Crear unique (1 venta por cotizacion) solo si no existe
SET @uq_exists := (
    SELECT COUNT(*)
    FROM information_schema.statistics
    WHERE table_schema = DATABASE()
      AND table_name = 'sales'
      AND index_name = 'uq_sales_quote_id'
);
SET @uq_sql := IF(@uq_exists = 0,
    'ALTER TABLE sales ADD CONSTRAINT uq_sales_quote_id UNIQUE (quote_id)',
    'SELECT 1');
PREPARE uq_stmt FROM @uq_sql;
EXECUTE uq_stmt;
DEALLOCATE PREPARE uq_stmt;

-- 3) Crear FK sales.quote_id -> quotes.id solo si no existe
SET @fk_exists := (
    SELECT COUNT(*)
    FROM information_schema.table_constraints
    WHERE table_schema = DATABASE()
      AND table_name = 'sales'
      AND constraint_name = 'fk_sales_quote'
      AND constraint_type = 'FOREIGN KEY'
);
SET @fk_sql := IF(@fk_exists = 0,
    'ALTER TABLE sales ADD CONSTRAINT fk_sales_quote FOREIGN KEY (quote_id) REFERENCES quotes(id) ON DELETE SET NULL',
    'SELECT 1');
PREPARE fk_stmt FROM @fk_sql;
EXECUTE fk_stmt;
DEALLOCATE PREPARE fk_stmt;
