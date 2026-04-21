-- Script de inicialización de la base de datos
-- Ejecutar en PostgreSQL antes de iniciar el backend

-- Crear base de datos (ejecutar como superusuario)
-- CREATE DATABASE product_management;
-- CREATE USER admin WITH PASSWORD 'admin123';
-- GRANT ALL PRIVILEGES ON DATABASE product_management TO admin;

-- Tabla de productos (Sequelize la crea automáticamente con sync,
-- pero este script sirve de referencia o para creación manual)
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  sku VARCHAR(50) UNIQUE NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  categoria VARCHAR(50) NOT NULL,
  precio_compra DECIMAL(10, 2) NOT NULL CHECK (precio_compra >= 0),
  precio_venta DECIMAL(10, 2) NOT NULL CHECK (precio_venta >= 0),
  stock_actual INTEGER NOT NULL DEFAULT 0 CHECK (stock_actual >= 0),
  stock_minimo INTEGER NOT NULL DEFAULT 10 CHECK (stock_minimo >= 0),
  proveedor VARCHAR(100) NOT NULL,
  fecha_creacion TIMESTAMP DEFAULT NOW(),
  fecha_ultima_actualizacion TIMESTAMP DEFAULT NOW()
);

-- Datos de ejemplo para pruebas
INSERT INTO products (sku, nombre, descripcion, categoria, precio_compra, precio_venta, stock_actual, stock_minimo, proveedor) VALUES
('ELEC-001', 'Laptop HP 15', 'Laptop HP 15 pulgadas 8GB RAM', 'Electrónica', 450.00, 650.00, 15, 5, 'HP Perú'),
('ELEC-002', 'Mouse Inalámbrico Logitech', 'Mouse ergonómico inalámbrico', 'Electrónica', 12.00, 25.00, 3, 10, 'Logitech Distribuidores'),
('ROPA-001', 'Camiseta Polo Básica', 'Camiseta polo algodón 100%', 'Ropa', 8.00, 18.00, 50, 20, 'Confecciones Lima'),
('ALIM-001', 'Aceite de Oliva 1L', 'Aceite de oliva extra virgen', 'Alimentos', 6.50, 12.00, 30, 15, 'Importadora Gourmet'),
('ELEC-003', 'Teclado Mecánico', 'Teclado mecánico RGB gaming', 'Electrónica', 35.00, 75.00, 2, 5, 'Tech Imports SAC'),
('HOGAR-001', 'Set de Sartenes', 'Set de 3 sartenes antiadherentes', 'Hogar', 25.00, 55.00, 20, 8, 'Tefal Perú'),
('ROPA-002', 'Zapatillas Running', 'Zapatillas para correr con amortiguación', 'Ropa', 45.00, 90.00, 0, 10, 'Nike Distribuidores'),
('ALIM-002', 'Café Molido Premium 500g', 'Café arábica molido de altura', 'Alimentos', 12.00, 22.00, 25, 10, 'Café Peruano SAC')
ON CONFLICT (sku) DO NOTHING;
