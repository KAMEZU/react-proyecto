-- =======================================================
-- Script para crear la BD y la tabla usuarios
-- Ejecutar una vez en MySQL:
--   mysql -u root -p < schema.sql
-- =======================================================

CREATE DATABASE IF NOT EXISTS mi_app_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE mi_app_db;

CREATE TABLE IF NOT EXISTS usuarios (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  correo     VARCHAR(120) NOT NULL UNIQUE,
  usuario    VARCHAR(50)  NOT NULL UNIQUE,
  contrasena VARCHAR(255) NOT NULL,
  nombre     VARCHAR(100) NOT NULL,
  creado_en  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Datos de prueba
INSERT INTO usuarios (correo, usuario, contrasena, nombre) VALUES
  ('admin@demo.cl',    'admin',    'admin123', 'Administrador'),
  ('profesor@demo.cl', 'profesor', 'prof2025', 'Profesor Santo Tomas'),
  ('alumno@demo.cl',   'alumno',   'alumno1',  'Alumno IEI-054')
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

-- =======================================================
-- Tabla productos  —  módulo de inventario DecoraDesign
-- Siguiendo las 3 capas del manual (sección 7.2)
-- =======================================================
CREATE TABLE IF NOT EXISTS productos (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  nombre     VARCHAR(100)   NOT NULL,
  categoria  VARCHAR(50)    NOT NULL,
  cantidad   INT            NOT NULL DEFAULT 0,
  precio     DECIMAL(12, 2) NOT NULL DEFAULT 0,
  creado_en  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Datos de prueba
INSERT INTO productos (nombre, categoria, cantidad, precio) VALUES
  ('Producto 1', 'Mesa',  5,  1000000),
  ('Producto 2', 'Sofá',  10, 300000),
  ('Producto 3', 'Silla', 7,  120000)
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);
