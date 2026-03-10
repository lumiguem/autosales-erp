-- Persistencia de tareas y eventos de estado por lead
-- Ejecutar sobre la base erp_autos

USE erp_autos;

CREATE TABLE IF NOT EXISTS lead_tasks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    lead_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    due_date DATE NULL,
    priority VARCHAR(20) NOT NULL,
    done BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_lead_tasks_lead
        FOREIGN KEY (lead_id) REFERENCES leads(id)
        ON DELETE CASCADE,
    INDEX idx_lead_tasks_lead_created (lead_id, created_at)
);

CREATE TABLE IF NOT EXISTS lead_status_events (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    lead_id INT NOT NULL,
    from_status VARCHAR(50) NOT NULL,
    to_status VARCHAR(50) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_lead_status_events_lead
        FOREIGN KEY (lead_id) REFERENCES leads(id)
        ON DELETE CASCADE,
    INDEX idx_lead_status_events_lead_created (lead_id, created_at)
);
