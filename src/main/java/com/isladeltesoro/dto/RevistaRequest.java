package com.isladeltesoro.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record RevistaRequest(
        @NotBlank(message = "El titulo es obligatorio") String titulo,
        @NotBlank(message = "La editorial es obligatoria") String editorial,
        @NotBlank(message = "La edicion es obligatoria") String edicion,
        @NotNull(message = "La fecha de publicacion es obligatoria") LocalDate fechaPublicacion
) {}
