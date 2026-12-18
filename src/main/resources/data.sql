INSERT IGNORE INTO usuarios (id, numero_identificacion, nombre_completo, correo, telefono, estado) VALUES
(1, '1012345678', 'Camila Rojas', 'camila.rojas@correo.co', '3004518821', 'ACTIVO'),
(2, '1029876543', 'Mateo Quintero', 'mateo.quintero@correo.co', '3119823410', 'ACTIVO'),
(3, '1034567890', 'Valentina Pardo', 'valentina.pardo@correo.co', '3206641290', 'INACTIVO');

INSERT IGNORE INTO materiales (dtype, id, titulo, estado, autor, categoria, anio_publicacion, editorial, edicion, fecha_publicacion) VALUES
('LIBRO', 1, 'Cien anos de soledad', 'DISPONIBLE', 'Gabriel Garcia Marquez', 'Realismo magico', 1967, NULL, NULL, NULL),
('LIBRO', 2, 'Clean Code', 'DISPONIBLE', 'Robert C. Martin', 'Ingenieria de software', 2008, NULL, NULL, NULL),
('REVISTA', 3, 'National Geographic Espanol', 'DISPONIBLE', NULL, NULL, NULL, 'RBA Revistas', 'Ed. 412', '2026-01-15'),
('REVISTA', 4, 'MIT Technology Review', 'DISPONIBLE', NULL, NULL, NULL, 'MIT Press', 'Vol. 129', '2026-02-01');
