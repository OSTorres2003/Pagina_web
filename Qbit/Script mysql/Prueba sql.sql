create database Qbit;

use qbit;

CREATE TABLE usuarios ( 
    id SERIAL PRIMARY KEY, 
    nombre VARCHAR(80) NOT NULL, 
    email VARCHAR(120) UNIQUE, 
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
); 

CREATE TABLE cursos ( 
    id SERIAL PRIMARY KEY, 
    nombre VARCHAR(120) NOT NULL, 
    nivel VARCHAR(20) NOT NULL 
); 

CREATE TABLE inscripciones ( 
    id SERIAL PRIMARY KEY, 
    usuario_id INT REFERENCES usuarios(id), 
    curso_id INT REFERENCES cursos(id), 
    estado VARCHAR(20) NOT NULL, -- Activa/Inactiva 
    fecha DATE NOT NULL 
);

-- prueba usuarios
INSERT INTO usuarios (nombre, email) VALUES
('Juan Pérez', 'juanp@example.com'),
('María López', 'marial@example.com'),
('Carlos Ruiz', 'carlosr@example.com');

-- prueba cursos
INSERT INTO cursos (nombre, nivel) VALUES
('Introducción a SQL', 'Básico'),
('Programación en Java', 'Intermedio'),
('Desarrollo Web con Angular', 'Avanzado');

-- inscripciones
INSERT INTO inscripciones (usuario_id, curso_id, estado, fecha) VALUES
(1, 1, 'Activa', '2025-01-15'),
(1, 2, 'Inactiva', '2025-02-01'),
(2, 2, 'Activa', '2025-03-10'),
(3, 3, 'Activa', '2025-03-20');




SELECT u.nombre AS usuario, c.nombre AS curso, i.estado, i.fecha --  usuarios con sus cursos inscritos
FROM inscripciones i
JOIN usuarios u ON i.usuario_id = u.id
JOIN cursos c ON i.curso_id = c.id;


SELECT DISTINCT u.nombre, u.email--  usuarios que tienen inscripciones activas
FROM usuarios u
JOIN inscripciones i ON u.id = i.usuario_id
WHERE i.estado = 'Activa';


SELECT c.nombre AS curso, COUNT(i.id) AS total_alumnos --  cuántos alumnos hay por curso
FROM cursos c
LEFT JOIN inscripciones i ON c.id = i.curso_id
GROUP BY c.nombre;


SELECT u.nombre AS usuario, c.nombre AS curso, i.estado, i.fecha-- inscripciones ordenadas por fecha
FROM inscripciones i
JOIN usuarios u ON u.id = i.usuario_id
JOIN cursos c ON c.id = i.curso_id
ORDER BY i.fecha DESC;

INSERT INTO usuarios (nombre, email) VALUES
-- Usuarios con y sin inscripciones
('Juan Pérez', 'juanp2@example.com'),       
('María López', 'marial2@example.com'),     
('Carlos Ruiz', 'carlosr2@example.com'),    
('Ana Torres', 'ana2@example.com'),         
('Pedro SinCurso', 'pedro2@example.com');

INSERT INTO inscripciones (usuario_id, curso_id, estado, fecha) VALUES
(1, 1, 'Activa', CURRENT_DATE),              -- hoy
(2, 2, 'Activa', CURRENT_DATE - INTERVAL 5 DAY),   -- hace 5 días
(3, 3, 'Activa', CURRENT_DATE - INTERVAL 20 DAY);  -- hace 20 días




SELECT cursos.nombre, COUNT(inscripciones.id) AS total_activas
FROM cursos
INNER JOIN inscripciones ON cursos.id = inscripciones.curso_id
WHERE inscripciones.estado = 'Activa'
GROUP BY cursos.nombre;

SELECT cursos.nombre, COUNT(inscripciones.id) AS cantidad
FROM cursos
INNER JOIN inscripciones ON cursos.id = inscripciones.curso_id
WHERE inscripciones.fecha >= (CURRENT_DATE - INTERVAL 30 DAY)
GROUP BY cursos.nombre
ORDER BY cantidad DESC
LIMIT 3;

SELECT usuarios.id, usuarios.nombre, usuarios.email
FROM usuarios
LEFT JOIN inscripciones ON usuarios.id = inscripciones.usuario_id
WHERE inscripciones.id IS NULL;





