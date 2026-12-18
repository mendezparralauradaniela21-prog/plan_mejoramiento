package com.isladeltesoro.dto;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public record PrestamoRequest(
        @NotNull(message = "Debe seleccionar un usuario") Long usuarioId,
        @NotNull(message = "Debe seleccionar un material") Long materialId,
        @NotNull(message = "La fecha de prestamo es obligatoria") LocalDate fechaPrestamo,
        @NotNull(message = "La fecha prevista es obligatoria") LocalDate fechaPrevistaDevolucion
) {}
