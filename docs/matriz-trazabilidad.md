# Matriz de Trazabilidad

| ID | Requisito | Clase / Servicio | Caso de Prueba |
|---|---|---|---|
| RF-01 | Registrar y gestionar libros | `LibroController`, `LibroService` | Postman: Crear/Listar/Editar/Eliminar Libro |
| RF-02 | Registrar y gestionar revistas | `RevistaController`, `RevistaService` | Postman: Crear/Listar/Editar/Eliminar Revista |
| RF-03 | Gestionar usuarios y validar duplicados | `UsuarioController`, `UsuarioService` | Registro valido e identificacion duplicada |
| RF-04 | Impedir prestamo a usuario inactivo | `PrestamoService` | `noDebePermitirPrestamoAUsuarioInactivo` |
| RF-05 | Impedir prestamo de material ocupado | `PrestamoService` | `noDebePermitirPrestarMaterialOcupado` |
| RF-06 | Validar fecha prevista >= fecha prestamo | `PrestamoService` | `noDebePermitirFechaDevolucionAnterior` |
| RF-07 | Registrar devolucion y conservar historial | `PrestamoService`, `PrestamoController` | Devolucion y consulta `/api/prestamos/historial` |
