package com.isladeltesoro.servicio;

import com.isladeltesoro.dto.DashboardResumenDTO;
import com.isladeltesoro.modelo.EstadoPrestamo;
import com.isladeltesoro.modelo.EstadoUsuario;
import com.isladeltesoro.repositorio.*;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {
    private final LibroRepository libroRepository;
    private final RevistaRepository revistaRepository;
    private final UsuarioRepository usuarioRepository;
    private final PrestamoRepository prestamoRepository;

    public DashboardService(LibroRepository libroRepository, RevistaRepository revistaRepository,
                            UsuarioRepository usuarioRepository, PrestamoRepository prestamoRepository) {
        this.libroRepository = libroRepository;
        this.revistaRepository = revistaRepository;
        this.usuarioRepository = usuarioRepository;
        this.prestamoRepository = prestamoRepository;
    }

    public DashboardResumenDTO obtenerResumen() {
        return new DashboardResumenDTO(
                libroRepository.count(),
                revistaRepository.count(),
                usuarioRepository.countByEstado(EstadoUsuario.ACTIVO),
                prestamoRepository.countByEstado(EstadoPrestamo.ACTIVO)
        );
    }
}
