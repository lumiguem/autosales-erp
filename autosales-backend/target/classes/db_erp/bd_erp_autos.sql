-- ================================
-- Script BD - ERP Venta de Autos (MVP)
-- ================================

CREATE DATABASE erp_autos;
USE erp_autos;

-- ================================
-- Tabla: brands
-- ================================
CREATE TABLE brands (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

-- ================================
-- Tabla: cars
-- ================================
CREATE TABLE cars (
    id INT AUTO_INCREMENT PRIMARY KEY,
    model VARCHAR(100) NOT NULL,
    year INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    color VARCHAR(50),
    brand_id INT NOT NULL,
    FOREIGN KEY (brand_id) REFERENCES brands(id)
);

-- ================================
-- Tabla: customers
-- ================================
CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    phone VARCHAR(20),
    email VARCHAR(100),
    address VARCHAR(255)
);

-- ================================
-- Tabla: users (empleados del sistema)
-- ================================

CREATE TABLE usuario (
                         id BIGINT AUTO_INCREMENT PRIMARY KEY,
                         username VARCHAR(50) NOT NULL UNIQUE,
                         email VARCHAR(100) NOT NULL UNIQUE,
                         password_hash VARCHAR(255) NOT NULL,
                         nombre VARCHAR(100),
                         apellido VARCHAR(100),
                         activo BOOLEAN NOT NULL DEFAULT TRUE
);

-- ===============================
-- TABLA ROLES
-- ===============================
CREATE TABLE roles (
                       id BIGINT AUTO_INCREMENT PRIMARY KEY,
                       nombre VARCHAR(50) NOT NULL UNIQUE,
                       descripcion VARCHAR(255),
                       activo BOOLEAN NOT NULL DEFAULT TRUE
);

-- Tabla intermedia explícita con su propio id

CREATE TABLE usuario_rol (
                             id BIGINT AUTO_INCREMENT PRIMARY KEY,
                             usuario_id BIGINT NOT NULL,
                             rol_id BIGINT NOT NULL,
                             activo BOOLEAN NOT NULL DEFAULT TRUE,
                             FOREIGN KEY (usuario_id) REFERENCES usuario(id) ON DELETE CASCADE,
                             FOREIGN KEY (rol_id) REFERENCES roles(id) ON DELETE CASCADE
);





-- ================================
-- Tabla: sales
-- ================================
CREATE TABLE sales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sale_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    total_price DECIMAL(10,2) NOT NULL,
    quote_id BIGINT NULL,
    car_id INT NOT NULL,
    customer_id INT NOT NULL,
    user_id INT NOT NULL,
    FOREIGN KEY (car_id) REFERENCES cars(id),
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (usuario_id) REFERENCES usuario(id)
);
