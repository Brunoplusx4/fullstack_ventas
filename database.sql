-- database.sql
CREATE DATABASE IF NOT EXISTS ventas_db;
USE ventas_db;

CREATE TABLE IF NOT EXISTS distritos (
    id_dis INT AUTO_INCREMENT PRIMARY KEY,
    nom_dis VARCHAR(100) NOT NULL,
    cod_postal VARCHAR(20) NOT NULL,
    supervisor VARCHAR(255) DEFAULT NULL
);

-- Insertar 25 registros para pruebas de paginación
INSERT INTO distritos (nom_dis, cod_postal) VALUES 
('Miraflores', '15074'),
('San Isidro', '15073'),
('Surco', '15038'),
('San Borja', '15036'),
('La Molina', '15024'),
('Barranco', '15063'),
('Magdalena del Mar', '15076'),
('Lince', '15046'),
('Jesús María', '15072'),
('Pueblo Libre', '15084'),
('San Miguel', '15088'),
('Los Olivos', '15301'),
('San Martín de Porres', '15102'),
('Comas', '15311'),
('Independencia', '15332'),
('Callao', '07001'),
('Bellavista', '07011'),
('La Perla', '07016'),
('Carmen de La Legua', '07031'),
('La Punta', '07021'),
('Chorrillos', '15064'),
('San Juan de Miraflores', '15801'),
('Villa El Salvador', '15831'),
('Villa María del Triunfo', '15816'),
('Lurín', '15823'),
('Pachacámac', '15828');
