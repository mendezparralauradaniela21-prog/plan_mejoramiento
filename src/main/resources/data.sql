-- =========================================================
-- Datos de ejemplo de La Isla del Tesoro
-- Se cargan al iniciar la aplicación (ver application.properties).
-- INSERT IGNORE evita duplicados: si el registro ya existe, no se vuelve a insertar.
-- Todos los materiales inician DISPONIBLES porque no se cargan préstamos.
-- =========================================================

-- ---------- Usuarios (lectores) ----------
INSERT IGNORE INTO usuarios (id, numero_identificacion, nombre_completo, correo, telefono, estado) VALUES
(1, '1012345678', 'Camila Rojas', 'camila.rojas@correo.co', '3004518821', 'ACTIVO'),
(2, '1029876543', 'Mateo Quintero', 'mateo.quintero@correo.co', '3119823410', 'ACTIVO'),
(3, '1034567890', 'Valentina Pardo', 'valentina.pardo@correo.co', '3206641290', 'INACTIVO'),
(4, '1045678123', 'Samuel Ortiz', 'samuel.ortiz@correo.co', '3157734411', 'ACTIVO'),
(5, '1056781234', 'Luciana Gómez', 'luciana.gomez@correo.co', '3012237788', 'ACTIVO'),
(6, '1067812345', 'Juan Esteban Restrepo', 'juanesteban.restrepo@correo.co', '3187650923', 'ACTIVO'),
(7, '1078123456', 'Isabella Martínez', 'isabella.martinez@correo.co', '3022458871', 'ACTIVO'),
(8, '1089234567', 'Santiago Herrera', 'santiago.herrera@correo.co', '3165542290', 'ACTIVO'),
(9, '1090345678', 'Mariana Castillo', 'mariana.castillo@correo.co', '3203317745', 'ACTIVO'),
(10, '1001456789', 'Daniel Vargas', 'daniel.vargas@correo.co', '3114429036', 'INACTIVO'),
(11, '1013567890', 'Sofía Ramírez', 'sofia.ramirez@correo.co', '3046612873', 'ACTIVO'),
(12, '1024678901', 'Tomás Morales', 'tomas.morales@correo.co', '3128863140', 'ACTIVO'),
(13, '1035789012', 'Gabriela Torres', 'gabriela.torres@correo.co', '3175590218', 'ACTIVO'),
(14, '1046890123', 'Nicolás Jiménez', 'nicolas.jimenez@correo.co', '3009917364', 'ACTIVO'),
(15, '52345678', 'Andrea Salazar', 'andrea.salazar@correo.co', '3104456712', 'ACTIVO');

-- ---------- Libros ----------
-- Libros y revistas comparten la tabla "materiales", por eso sus id no se repiten.
INSERT IGNORE INTO materiales (dtype, id, titulo, estado, autor, categoria, anio_publicacion, editorial, edicion, fecha_publicacion) VALUES
('LIBRO', 1, 'Cien años de soledad', 'DISPONIBLE', 'Gabriel García Márquez', 'Realismo mágico', 1967, NULL, NULL, NULL),
('LIBRO', 2, 'Clean Code', 'DISPONIBLE', 'Robert C. Martin', 'Ingeniería de software', 2008, NULL, NULL, NULL),
('LIBRO', 5, 'El principito', 'DISPONIBLE', 'Antoine de Saint-Exupéry', 'Literatura infantil', 1943, NULL, NULL, NULL),
('LIBRO', 6, 'La vorágine', 'DISPONIBLE', 'José Eustasio Rivera', 'Literatura colombiana', 1924, NULL, NULL, NULL),
('LIBRO', 7, 'María', 'DISPONIBLE', 'Jorge Isaacs', 'Literatura colombiana', 1867, NULL, NULL, NULL),
('LIBRO', 8, 'Crónica de una muerte anunciada', 'DISPONIBLE', 'Gabriel García Márquez', 'Literatura colombiana', 1981, NULL, NULL, NULL),
('LIBRO', 9, 'El coronel no tiene quien le escriba', 'DISPONIBLE', 'Gabriel García Márquez', 'Literatura colombiana', 1961, NULL, NULL, NULL),
('LIBRO', 10, 'Matilda', 'DISPONIBLE', 'Roald Dahl', 'Literatura infantil', 1988, NULL, NULL, NULL),
('LIBRO', 11, 'Harry Potter y la piedra filosofal', 'DISPONIBLE', 'J. K. Rowling', 'Fantasía', 1997, NULL, NULL, NULL),
('LIBRO', 12, 'Don Quijote de la Mancha', 'DISPONIBLE', 'Miguel de Cervantes', 'Clásicos', 1605, NULL, NULL, NULL),
('LIBRO', 13, 'Pedro Páramo', 'DISPONIBLE', 'Juan Rulfo', 'Novela', 1955, NULL, NULL, NULL),
('LIBRO', 14, 'Rayuela', 'DISPONIBLE', 'Julio Cortázar', 'Novela', 1963, NULL, NULL, NULL),
('LIBRO', 15, 'La metamorfosis', 'DISPONIBLE', 'Franz Kafka', 'Clásicos', 1915, NULL, NULL, NULL),
('LIBRO', 16, 'Ensayo sobre la ceguera', 'DISPONIBLE', 'José Saramago', 'Novela', 1995, NULL, NULL, NULL),
('LIBRO', 17, 'El diario de Ana Frank', 'DISPONIBLE', 'Ana Frank', 'Biografía', 1947, NULL, NULL, NULL),
('LIBRO', 18, 'El olvido que seremos', 'DISPONIBLE', 'Héctor Abad Faciolince', 'Biografía', 2006, NULL, NULL, NULL),
('LIBRO', 19, 'El mundo de Sofía', 'DISPONIBLE', 'Jostein Gaarder', 'Filosofía', 1991, NULL, NULL, NULL),
('LIBRO', 20, 'Breve historia del tiempo', 'DISPONIBLE', 'Stephen Hawking', 'Ciencia', 1988, NULL, NULL, NULL),
('LIBRO', 21, 'Sapiens: de animales a dioses', 'DISPONIBLE', 'Yuval Noah Harari', 'Historia', 2011, NULL, NULL, NULL),
('LIBRO', 22, 'El programador pragmático', 'DISPONIBLE', 'Andrew Hunt y David Thomas', 'Ingeniería de software', 1999, NULL, NULL, NULL),
('LIBRO', 23, 'Patrones de diseño', 'DISPONIBLE', 'Erich Gamma, Richard Helm, Ralph Johnson y John Vlissides', 'Ingeniería de software', 1994, NULL, NULL, NULL);

-- ---------- Revistas ----------
INSERT IGNORE INTO materiales (dtype, id, titulo, estado, autor, categoria, anio_publicacion, editorial, edicion, fecha_publicacion) VALUES
('REVISTA', 3, 'National Geographic en Español', 'DISPONIBLE', NULL, NULL, NULL, 'National Geographic Partners', 'Ed. 412', '2026-01-15'),
('REVISTA', 4, 'MIT Technology Review', 'DISPONIBLE', NULL, NULL, NULL, 'MIT Technology Review', 'Vol. 129', '2026-02-01'),
('REVISTA', 24, 'Semana', 'DISPONIBLE', NULL, NULL, NULL, 'Publicaciones Semana', 'Ed. 2210', '2026-11-30'),
('REVISTA', 25, 'Scientific American', 'DISPONIBLE', NULL, NULL, NULL, 'Springer Nature', 'Vol. 333', '2026-10-01'),
('REVISTA', 26, 'National Geographic Kids', 'DISPONIBLE', NULL, NULL, NULL, 'National Geographic Partners', 'Ed. 145', '2026-09-01'),
('REVISTA', 27, 'Selecciones', 'DISPONIBLE', NULL, NULL, NULL, 'Reader''s Digest', 'Ed. 1012', '2026-08-01'),
('REVISTA', 28, 'Wired', 'DISPONIBLE', NULL, NULL, NULL, 'Condé Nast', 'Vol. 34', '2026-07-01'),
('REVISTA', 29, 'Nature', 'DISPONIBLE', NULL, NULL, NULL, 'Springer Nature', 'Vol. 640', '2026-06-12'),
('REVISTA', 30, 'TIME', 'DISPONIBLE', NULL, NULL, NULL, 'Time USA', 'Vol. 207', '2026-05-18'),
('REVISTA', 31, 'The Economist', 'DISPONIBLE', NULL, NULL, NULL, 'The Economist Group', 'Vol. 455', '2026-04-04');
