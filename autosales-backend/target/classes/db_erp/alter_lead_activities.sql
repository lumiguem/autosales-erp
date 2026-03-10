-- Persistencia de actividades por lead
-- Ejecutar sobre la base erp_autos

USE erp_autos;

CREATE TABLE IF NOT EXISTS lead_activities (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    lead_id BIGINT NOT NULL,
    activity_type VARCHAR(20) NOT NULL,
    comment VARCHAR(2000) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_lead_activities_lead
        FOREIGN KEY (lead_id) REFERENCES leads(id)
        ON DELETE CASCADE,
    INDEX idx_lead_activities_lead_created (lead_id, created_at)
);
