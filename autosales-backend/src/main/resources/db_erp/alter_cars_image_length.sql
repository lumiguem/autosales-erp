-- Ajuste de longitud de URL de imagen para soportar Cloudinary
USE erp_autos;

ALTER TABLE cars
    MODIFY COLUMN image VARCHAR(500) NOT NULL;
