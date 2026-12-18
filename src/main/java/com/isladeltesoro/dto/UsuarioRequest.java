package com.isladeltesoro.dto;

import jakarta.validation.constraints.*;

public record UsuarioRequest(
        @NotBlank(message = "La identificacion es obligatoria") String numeroIdentificacion,
        @NotBlank(message = "El nombre completo es obligatorio") String nombreCompleto,
        @NotBlank(message = "El correo es obligatorio") @Email(message = "Correo invalido") String correo,
        @NotBlank(message = "El telefono es obligatorio") String telefono
) {}
