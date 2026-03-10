-- =========================================================
-- ERP AUTOS - Schema MySQL (compatible con backend actual)
-- =========================================================

DROP DATABASE IF EXISTS erp_autos;
CREATE DATABASE erp_autos
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE erp_autos;

-- =========================
-- Tabla: brands
-- =========================
CREATE TABLE brands (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

-- =========================
-- Tabla: locations
-- =========================
CREATE TABLE locations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sede VARCHAR(100) NOT NULL UNIQUE,
  direccion VARCHAR(100) NOT NULL UNIQUE,
  distrito VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

-- =========================
-- Tabla: customers
-- =========================
CREATE TABLE customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  lastname VARCHAR(150) NOT NULL,
  dni VARCHAR(20) NOT NULL,
  phone VARCHAR(20),
  email VARCHAR(100),
  address VARCHAR(255),
  company VARCHAR(150) NOT NULL
) ENGINE=InnoDB;

-- =========================
-- Tabla: usuario
-- =========================
CREATE TABLE usuario (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  nombre VARCHAR(100),
  apellido VARCHAR(100),
  foto_Url VARCHAR(255),
  activo BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

-- =========================
-- Tabla: roles
-- =========================
CREATE TABLE roles (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL UNIQUE,
  descripcion VARCHAR(255),
  activo BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

-- =========================
-- Tabla: usuario_rol
-- =========================
CREATE TABLE usuario_rol (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  usuario_id BIGINT NOT NULL,
  rol_id BIGINT NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT fk_usuario_rol_usuario
    FOREIGN KEY (usuario_id) REFERENCES usuario(id) ON DELETE CASCADE,
  CONSTRAINT fk_usuario_rol_rol
    FOREIGN KEY (rol_id) REFERENCES roles(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =========================
-- Tabla: cars
-- =========================
CREATE TABLE cars (
  id INT AUTO_INCREMENT PRIMARY KEY,
  model VARCHAR(100) NOT NULL,
  year INT NOT NULL,
  vin VARCHAR(100) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  color VARCHAR(50) NOT NULL,
  mileage INT NOT NULL,
  brand_id INT NOT NULL,
  image VARCHAR(500) NOT NULL,
  location_id INT NOT NULL,
  status VARCHAR(50) NOT NULL,
  soat_number VARCHAR(100) NULL,
  soat_expiry_date DATE NULL,
  technical_review_number VARCHAR(100) NULL,
  technical_review_expiry_date DATE NULL,
  prep_cleaned BOOLEAN NOT NULL DEFAULT FALSE,
  prep_photos_ready BOOLEAN NOT NULL DEFAULT FALSE,
  prep_inspected BOOLEAN NOT NULL DEFAULT FALSE,
  prep_accessories_checked BOOLEAN NOT NULL DEFAULT FALSE,
  prep_ready_for_sale BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT fk_cars_brand
    FOREIGN KEY (brand_id) REFERENCES brands(id),
  CONSTRAINT fk_cars_location
    FOREIGN KEY (location_id) REFERENCES locations(id)
) ENGINE=InnoDB;

-- =========================
-- Tabla: leads
-- =========================
CREATE TABLE leads (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  lastname VARCHAR(255),
  dni VARCHAR(255) UNIQUE,
  phone VARCHAR(255),
  email VARCHAR(255),
  address VARCHAR(255),
  company VARCHAR(255),
  source VARCHAR(255),
  status VARCHAR(50) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =========================
-- Tabla: sales
-- =========================
CREATE TABLE sales (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sale_date DATETIME NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  quote_id BIGINT NULL,
  car_id INT NOT NULL,
  customer_id INT NOT NULL,
  usuario_id BIGINT NOT NULL,
  CONSTRAINT fk_sales_car
    FOREIGN KEY (car_id) REFERENCES cars(id),
  CONSTRAINT fk_sales_customer
    FOREIGN KEY (customer_id) REFERENCES customers(id),
  CONSTRAINT fk_sales_usuario
    FOREIGN KEY (usuario_id) REFERENCES usuario(id)
) ENGINE=InnoDB;

-- =========================
-- Tabla: lead_activities
-- =========================
CREATE TABLE lead_activities (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  lead_id BIGINT NOT NULL,
  activity_type VARCHAR(20) NOT NULL,
  comment VARCHAR(2000) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_lead_activities_lead
    FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE,
  INDEX idx_lead_activities_lead_created (lead_id, created_at)
) ENGINE=InnoDB;

-- =========================
-- Tabla: lead_tasks
-- =========================
CREATE TABLE lead_tasks (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  lead_id BIGINT NOT NULL,
  title VARCHAR(255) NOT NULL,
  due_date DATE NULL,
  priority VARCHAR(20) NOT NULL,
  done BOOLEAN NOT NULL DEFAULT FALSE,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_lead_tasks_lead
    FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE,
  INDEX idx_lead_tasks_lead_created (lead_id, created_at)
) ENGINE=InnoDB;

-- =========================
-- Tabla: lead_status_events
-- =========================
CREATE TABLE lead_status_events (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  lead_id BIGINT NOT NULL,
  from_status VARCHAR(50) NOT NULL,
  to_status VARCHAR(50) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_lead_status_events_lead
    FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE,
  INDEX idx_lead_status_events_lead_created (lead_id, created_at)
) ENGINE=InnoDB;

-- =========================
-- Tabla: lead_conversions
-- =========================
CREATE TABLE lead_conversions (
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
) ENGINE=InnoDB;
