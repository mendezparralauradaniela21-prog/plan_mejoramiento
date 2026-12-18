package com.isladeltesoro.dto;

import jakarta.validation.constraints.*;

public record LibroRequest(
        @NotBlank(message = "El titulo es obligatorio") String titulo,
        @NotBlank(message = "El autor es obligatorio") String autor,
        @NotBlank(message = "La categoria es obligatoria") String categoria,
        @NotNull(message = "El anio es obligatorio") @Min(1000) @Max(2100) Integer anioPublicacion
) {}
