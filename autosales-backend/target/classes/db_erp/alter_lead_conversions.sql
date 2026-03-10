-- Persistencia de conversiones de lead a cliente

USE erp_autos;

CREATE TABLE IF NOT EXISTS lead_conversions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    lead_id BIGINT NOT NULL,
    customer_id INT NOT NULL,
    converted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_lead_conversions_lead UNIQUE (lead_id),
    CONSTRAINT fk_lead_conversions_lead
        FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE,
    CONSTRAINT fk_lead_conversions_customer
        FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE RESTRICT,
    INDEX idx_lead_conversions_customer (customer_id),
    INDEX idx_lead_conversions_converted_at (converted_at)
);
