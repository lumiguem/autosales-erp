use erp_autos

CREATE TABLE IF NOT EXISTS quotes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    lead_id INT NOT NULL,
    customer_id INT NULL,
    car_id INT NOT NULL,
    status VARCHAR(25) NOT NULL,
    version_current INT NOT NULL DEFAULT 1,
    valid_until DATETIME NULL,
    created_by BIGINT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_quotes_lead FOREIGN KEY (lead_id) REFERENCES leads(id),
    CONSTRAINT fk_quotes_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
    CONSTRAINT fk_quotes_car FOREIGN KEY (car_id) REFERENCES cars(id),
    CONSTRAINT fk_quotes_created_by FOREIGN KEY (created_by) REFERENCES usuario(id)
);

CREATE TABLE IF NOT EXISTS quote_versions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    quote_id BIGINT NOT NULL,
    version INT NOT NULL,
    subtotal DECIMAL(12,2) NOT NULL,
    discount_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    tax_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    fees_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(12,2) NOT NULL,
    notes VARCHAR(2000) NULL,
    created_by BIGINT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_quote_versions_quote_version UNIQUE (quote_id, version),
    CONSTRAINT fk_quote_versions_quote FOREIGN KEY (quote_id) REFERENCES quotes(id),
    CONSTRAINT fk_quote_versions_created_by FOREIGN KEY (created_by) REFERENCES usuario(id)
);

CREATE TABLE IF NOT EXISTS quote_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    quote_version_id BIGINT NOT NULL,
    item_type VARCHAR(30) NOT NULL,
    description VARCHAR(500) NOT NULL,
    quantity DECIMAL(10,2) NOT NULL DEFAULT 1.00,
    unit_price DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    line_total DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    CONSTRAINT fk_quote_items_quote_version FOREIGN KEY (quote_version_id) REFERENCES quote_versions(id)
);
