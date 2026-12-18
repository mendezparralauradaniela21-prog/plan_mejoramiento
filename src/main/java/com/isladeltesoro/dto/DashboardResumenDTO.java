package com.isladeltesoro.dto;

public record DashboardResumenDTO(
        long totalLibros,
        long totalRevistas,
        long usuariosActivos,
        long prestamosActivos
) {}
