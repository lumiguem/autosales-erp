-- Brands
INSERT INTO brands (name) VALUES ('Toyota');
INSERT INTO brands (name) VALUES ('Honda');
INSERT INTO brands (name) VALUES ('Ford');
INSERT INTO brands (name) VALUES ('Chevrolet');
INSERT INTO brands (name) VALUES ('Nissan');

-- Cars
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Corolla', 2016, 10750.32, 'Negro', 1);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Camry', 2018, 16696.32, NULL, 1);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Hilux', 2016, 30300.98, 'Gris', 1);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Civic', 2016, 27714.78, 'Rojo', 2);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Accord', 2015, 12810.86, 'Azul', 2);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('CR-V', 2023, 28060.56, 'Gris', 2);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Focus', 2018, 31480.59, NULL, 3);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Mustang', 2023, 22585.59, 'Blanco', 3);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Explorer', 2019, 34282.91, 'Rojo', 3);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Spark', 2017, 30944.18, 'Negro', 4);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Cruze', 2019, 14664.38, 'Negro', 4);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Trailblazer', 2016, 12782.38, 'Rojo', 4);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Sentra', 2020, 35424.83, 'Gris', 5);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Altima', 2019, 34213.85, NULL, 5);
INSERT INTO cars (model, year, price, color, brand_id) VALUES ('Frontier', 2022, 26086.84, 'Blanco', 5);

-- Customers
INSERT INTO customers (name, phone, email, address) VALUES ('Albano Llopis Hierro', NULL, NULL, 'Paseo Chucho Roca 1, Castellón, 89083');
INSERT INTO customers (name, phone, email, address) VALUES ('Hortensia de Sanchez', '+34734026542', 'cristian16@palomar.org', NULL);
INSERT INTO customers (name, phone, email, address) VALUES ('Pánfilo Segovia Casanovas', NULL, 'marcospaula@hotmail.com', 'Calle Gisela Goñi 41, Jaén, 75255');
INSERT INTO customers (name, phone, email, address) VALUES ('Nico Lasa', '+34721 92 83 27', 'angela83@hotmail.com', 'Calle Noa Moles 24, Ourense, 37672');
INSERT INTO customers (name, phone, email, address) VALUES ('Buenaventura Huerta-Jódar', '+34696 96 53 28', 'arevalorosalinda@gmail.com', 'Avenida de Rogelio Pizarro 578, Soria, 84514');
INSERT INTO customers (name, phone, email, address) VALUES ('Camila Santiago Acero', NULL, 'anunciacioncamino@hotmail.com', 'Acceso María Belén Cuéllar 680, Albacete, 54303');
INSERT INTO customers (name, phone, email, address) VALUES ('Ani Boada-Torre', '+34 728 227 824', 'ursulafont@hotmail.com', NULL);
INSERT INTO customers (name, phone, email, address) VALUES ('Heraclio Nico Perea Ríos', '+34871331509', 'adrianbelda@barral.com', 'Callejón Haydée Torralba 38, Ciudad, 63116');
INSERT INTO customers (name, phone, email, address) VALUES ('Ileana Reig Solera', '+34740 10 65 13', NULL, 'Vial de Telmo Español 47, León, 08013');
INSERT INTO customers (name, phone, email, address) VALUES ('Herminio Torralba Teruel', '+34 736026064', NULL, 'Paseo de Gisela Torrecilla 53 Apt. 09 , Valencia, 00978');
INSERT INTO customers (name, phone, email, address) VALUES ('Camila Barberá', '+34912191361', NULL, 'Ronda Gema Yáñez 44, Ciudad, 62475');
INSERT INTO customers (name, phone, email, address) VALUES ('Adalberto Sedano Cabo', '+34 728 384 251', 'lucas27@mate.org', NULL);
INSERT INTO customers (name, phone, email, address) VALUES ('Valentín Cañizares Lamas', '+34 618 244 935', 'anselma74@bru.es', 'Alameda María Manuela Castrillo 82, Navarra, 11280');
INSERT INTO customers (name, phone, email, address) VALUES ('Marisela Colomer Ropero', '+34 904505331', 'pcortes@gmail.com', 'Rambla Maite Márquez 53 Apt. 16 , Lugo, 37543');
INSERT INTO customers (name, phone, email, address) VALUES ('Albano de Pujadas', '+34 734 14 58 68', NULL, NULL);
INSERT INTO customers (name, phone, email, address) VALUES ('Albina Carlos Julián', '+34 719401965', 'hvidal@yahoo.com', 'Ronda Abel Vizcaíno 735 Apt. 59 , Sevilla, 48465');
INSERT INTO customers (name, phone, email, address) VALUES ('Obdulia Marqués Castejón', '+34 726629946', 'luciano36@montserrat.es', 'Avenida Loreto Villalba 451 Puerta 4 , Zaragoza, 20037');
INSERT INTO customers (name, phone, email, address) VALUES ('Susanita Rebeca Beltran Sarabia', '+34709 367 632', NULL, 'Urbanización de Gabriel Villaverde 90, Baleares, 27889');
INSERT INTO customers (name, phone, email, address) VALUES ('Priscila Salas Vargas', '+34718 727 743', 'rharo@yahoo.com', NULL);
INSERT INTO customers (name, phone, email, address) VALUES ('Pepe Macias Guitart', NULL, 'miguel81@gmail.com', 'Vial de Lara Gargallo 7, Guipúzcoa, 60366');
INSERT INTO customers (name, phone, email, address) VALUES ('Obdulia Aller-Pintor', '+34740 546 688', 'rgimenez@torralba-andres.es', 'Pasaje Zaira Castell 780 Puerta 9 , Ávila, 27204');
INSERT INTO customers (name, phone, email, address) VALUES ('Eugenia Galán Sanz', '+34 725 64 64 17', 'olmojacobo@bayona.net', 'Urbanización Edmundo Sáenz 4, Tarragona, 52991');
INSERT INTO customers (name, phone, email, address) VALUES ('Fabricio Campoy Amigó', '+34 719 66 31 93', NULL, 'Camino Micaela Armengol 78 Puerta 5 , Málaga, 06716');
INSERT INTO customers (name, phone, email, address) VALUES ('Mercedes Segura Coronado', '+34712 849 877', 'mohamed31@yahoo.com', 'Camino de Emilia Pinilla 80, Cádiz, 35454');
INSERT INTO customers (name, phone, email, address) VALUES ('Odalys Vanesa Llorente Agustín', '+34831367837', NULL, NULL);
INSERT INTO customers (name, phone, email, address) VALUES ('Jacinta Alemany Buendía', '+34 703 63 49 57', 'wmuro@hotmail.com', 'Callejón de Jerónimo Carrillo 25 Puerta 8 , Cantabria, 74989');
INSERT INTO customers (name, phone, email, address) VALUES ('Aureliano Sigfrido Ferrera Marti', '+34 745240824', 'manzanojose@tudela.com', NULL);
INSERT INTO customers (name, phone, email, address) VALUES ('Elodia Soria-Tejero', '+34725 204 711', 'kbenavent@hotmail.com', 'Camino Marco Blázquez 91, Pontevedra, 86774');
INSERT INTO customers (name, phone, email, address) VALUES ('Inés Mayoral-Barrena', NULL, 'eufemiagalvan@bertran-crespo.net', NULL);
INSERT INTO customers (name, phone, email, address) VALUES ('Leoncio Benavides Crespi', '+34 967 974 034', 'rbelda@gmail.com', 'Via de Candelas Gomila 34, Almería, 49947');

-- Users
INSERT INTO users (username, password, email, role) VALUES ('admin', 'admin123', 'admin@erp.com', 'ADMIN');
INSERT INTO users (username, password, email, role) VALUES ('vendedor1', 'vend123', 'vendedor1@erp.com', 'VENDEDOR');

-- Sales
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2023-12-14 16:56:52', 31765.17, 8, 1, 4);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-09-07 03:59:28', 42660.25, 15, 27, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-02-25 00:42:57', 19901.93, 4, 29, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-05-02 07:29:54', 14826.56, 8, 27, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-03-05 14:48:32', 44273.49, 9, 25, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-07-17 18:07:49', 16236.92, 8, 18, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-04-07 13:51:52', 20746.87, 14, 20, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-10-01 20:18:19', 43823.98, 15, 18, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-11-01 12:48:49', 35527.32, 7, 22, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-09-26 15:50:16', 26457.3, 9, 15, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-08-14 03:14:40', 20180.89, 2, 11, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2023-11-10 14:22:21', 31414.19, 4, 19, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-12-16 15:02:21', 12237.3, 12, 21, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2023-10-10 01:53:11', 19555.08, 15, 2, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-07-30 22:52:19', 14338.29, 4, 9, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-08-09 16:25:32', 19069.81, 3, 24, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-04-01 15:31:57', 20018.91, 8, 26, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-05-16 11:20:15', 18283.53, 2, 22, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-12-21 00:51:56', 23691.82, 7, 15, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-03-21 14:01:25', 34221.03, 11, 4, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2023-09-29 04:59:03', 25286.5, 6, 26, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2023-11-19 01:17:03', 20205.66, 4, 18, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-03-04 22:17:17', 16626.02, 3, 9, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-02-13 20:39:37', 20243.61, 15, 3, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-06-19 10:13:32', 38664.73, 14, 18, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-07-08 12:01:29', 13669.41, 9, 27, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-11-28 21:18:58', 43976.88, 15, 25, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-12-08 03:35:32', 17488.27, 8, 16, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2023-09-25 05:33:03', 40533.46, 15, 2, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-04-25 02:59:40', 24506.11, 7, 9, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-02-12 07:03:53', 21413.22, 12, 24, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-06-08 03:13:46', 17108.3, 5, 7, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-04-05 10:52:38', 31112.95, 9, 2, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-11-29 16:51:00', 13886.45, 10, 16, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2023-10-10 08:48:01', 13877.03, 9, 3, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-04-23 20:12:38', 14261.2, 2, 22, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-04-18 12:42:02', 25324.59, 15, 19, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-01-23 04:37:10', 31104.33, 1, 20, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-09-08 13:35:55', 25834.42, 10, 19, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-10-16 05:00:53', 42845.31, 4, 22, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-01-27 03:50:41', 19876.64, 7, 5, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-08-17 14:34:52', 27088.41, 15, 25, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-08-20 15:39:44', 12307.41, 10, 19, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-04-12 04:02:31', 14417.6, 4, 17, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-01-28 02:01:50', 16371.07, 6, 29, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-12-06 18:09:46', 41015.92, 6, 10, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-08-12 16:18:46', 26460.09, 9, 23, 2);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-01-14 04:04:21', 32185.37, 13, 21, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2025-06-02 13:27:13', 34039.49, 9, 10, 1);
INSERT INTO sales (sale_date, total_price, car_id, customer_id, usuario_id) VALUES ('2024-09-25 01:15:39', 42984.69, 3, 9, 1);

-- ===============================
-- ROLES
-- ===============================
INSERT INTO roles (nombre, descripcion, activo)
VALUES
    ('ADMIN', 'Acceso total al sistema', TRUE),
    ('RRHH', 'Gestión de personal y nómina', TRUE),
    ('VENDEDOR', 'Acceso básico al sistema', TRUE),
    ('GERENTE', 'Acceso a reportes y gestión avanzada', TRUE);
    
    -- ===============================
-- USUARIOS
-- (contraseñas simuladas como hash: "admin123")
-- ===============================
INSERT INTO usuario (username, email, password_hash, nombre, apellido, activo)
VALUES
    ('admin', 'admin@empresa.com', '$2a$10$neJ49B5F/bS/3BmoAuEOGe/YEUgRroeWGaxJTC.f5n8RJVZhXY2OG', 'Miguel', 'Moreno', TRUE),
    ('rrhh', 'rrhh@empresa.com', '$2a$10$neJ49B5F/bS/3BmoAuEOGe/YEUgRroeWGaxJTC.f5n8RJVZhXY2OG', 'Recursos', 'Humanos', TRUE),
    ('ventas', 'ventas@empresa.com', '$2a$10$neJ49B5F/bS/3BmoAuEOGe/YEUgRroeWGaxJTC.f5n8RJVZhXY2OG', 'Luis', 'Moreno', TRUE),
    ('gerente', 'gerente@empresa.com', '$2a$10$neJ49B5F/bS/3BmoAuEOGe/YEUgRroeWGaxJTC.f5n8RJVZhXY2OG', 'Gerente', 'General', TRUE);

-- tabla intermedia UsuarioRol

INSERT INTO usuario_rol (usuario_id, rol_id, activo)
VALUES
    (1, 1, TRUE), -- admin → ADMIN
    (2, 2, TRUE), -- rrhh → RRHH
    (3, 3, TRUE), -- recepcion → EMPLEADO
    (4, 4, TRUE); -- gerente → GERENTE