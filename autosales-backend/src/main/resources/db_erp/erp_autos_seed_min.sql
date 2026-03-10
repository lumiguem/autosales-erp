-- =========================================================
-- ERP AUTOS - Seed minimo (ejecutar despues del schema)
-- Archivo requerido previo:
--   db_erp/erp_autos_schema_full.sql
-- =========================================================

USE erp_autos;

-- =========================
-- ROLES BASE
-- =========================
INSERT INTO roles (nombre, descripcion, activo)
VALUES
  ('ADMIN', 'Acceso total al sistema', TRUE),
  ('VENDEDOR', 'Gestion comercial', TRUE),
  ('GERENTE', 'Supervision y reportes', TRUE)
ON DUPLICATE KEY UPDATE
  descripcion = VALUES(descripcion),
  activo = VALUES(activo);

-- =========================
-- USUARIO ADMIN BASE
-- password: admin123 (hash bcrypt)
-- =========================
INSERT INTO usuario (username, email, password_hash, nombre, apellido, activo)
VALUES
  ('admin', 'admin@empresa.com', '$2a$10$neJ49B5F/bS/3BmoAuEOGe/YEUgRroeWGaxJTC.f5n8RJVZhXY2OG', 'Admin', 'ERP', TRUE)
ON DUPLICATE KEY UPDATE
  email = VALUES(email),
  password_hash = VALUES(password_hash),
  nombre = VALUES(nombre),
  apellido = VALUES(apellido),
  activo = VALUES(activo);

-- Vincular admin -> rol ADMIN
INSERT INTO usuario_rol (usuario_id, rol_id, activo)
SELECT u.id, r.id, TRUE
FROM usuario u
JOIN roles r ON r.nombre = 'ADMIN'
WHERE u.username = 'admin'
  AND NOT EXISTS (
    SELECT 1
    FROM usuario_rol ur
    WHERE ur.usuario_id = u.id
      AND ur.rol_id = r.id
  );

-- =========================
-- CATALOGOS BASICOS
-- =========================
INSERT INTO brands (name)
VALUES ('Toyota'), ('Honda'), ('Nissan')
ON DUPLICATE KEY UPDATE
  name = VALUES(name);

INSERT INTO locations (sede, direccion, distrito)
VALUES
  ('Sede Central', 'Av. Principal 123', 'Lima'),
  ('Sede Norte', 'Jr. Comercio 456', 'Los Olivos')
ON DUPLICATE KEY UPDATE
  direccion = VALUES(direccion),
  distrito = VALUES(distrito);

-- =========================
-- CLIENTE, AUTO Y LEAD DE PRUEBA
-- =========================
INSERT INTO customers (name, lastname, dni, phone, email, address, company)
VALUES
  ('Juan', 'Perez', '12345678', '999888777', 'juan.perez@correo.com', 'Calle Falsa 123', 'Particular')
ON DUPLICATE KEY UPDATE
  phone = VALUES(phone),
  email = VALUES(email),
  address = VALUES(address),
  company = VALUES(company);

INSERT INTO cars (model, year, vin, price, color, mileage, brand_id, image, location_id, status)
SELECT
  'Corolla',
  2021,
  'VIN-DEMO-ERP-0001',
  18500.00,
  'Plata',
  45000,
  b.id,
  'https://via.placeholder.com/640x360.png?text=Corolla',
  l.id,
  'DISPONIBLE'
FROM brands b
JOIN locations l ON l.sede = 'Sede Central'
WHERE b.name = 'Toyota'
  AND NOT EXISTS (
    SELECT 1 FROM cars c WHERE c.vin = 'VIN-DEMO-ERP-0001'
  );

INSERT INTO leads (name, lastname, dni, phone, email, address, company, source, status, created_at)
VALUES
  ('Maria', 'Gomez', '87654321', '988777666', 'maria.gomez@correo.com', 'Av. Sol 789', 'Particular', 'WEB', 'NEW', NOW())
ON DUPLICATE KEY UPDATE
  phone = VALUES(phone),
  email = VALUES(email),
  address = VALUES(address),
  company = VALUES(company),
  source = VALUES(source),
  status = VALUES(status);

-- Actividad inicial para el lead demo (si no existe)
INSERT INTO lead_activities (lead_id, activity_type, comment, created_at)
SELECT l.id, 'CALL', 'Contacto inicial registrado', NOW()
FROM leads l
WHERE l.dni = '87654321'
  AND NOT EXISTS (
    SELECT 1
    FROM lead_activities la
    WHERE la.lead_id = l.id
      AND la.comment = 'Contacto inicial registrado'
  );
