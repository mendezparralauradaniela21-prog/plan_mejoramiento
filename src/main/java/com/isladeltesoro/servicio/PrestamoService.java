package com.isladeltesoro.servicio;

import com.isladeltesoro.dto.PrestamoRequest;
import com.isladeltesoro.excepcion.*;
import com.isladeltesoro.modelo.*;
import com.isladeltesoro.repositorio.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;

@Service
public class PrestamoService {
    private final PrestamoRepository prestamoRepository;
    private final UsuarioRepository usuarioRepository;
    private final MaterialRepository materialRepository;

    public PrestamoService(PrestamoRepository prestamoRepository,
                           UsuarioRepository usuarioRepository,
                           MaterialRepository materialRepository) {
        this.prestamoRepository = prestamoRepository;
        this.usuarioRepository = usuarioRepository;
        this.materialRepository = materialRepository;
    }

    @Transactional
    public Prestamo registrarPrestamo(PrestamoRequest req) {
        if (req.fechaPrevistaDevolucion().isBefore(req.fechaPrestamo())) {
            throw new ReglaNegocioException("La fecha prevista de devolucion no puede ser anterior a la fecha del prestamo.");
        }
        Usuario usuario = usuarioRepository.findById(req.usuarioId())
                .orElseThrow(() -> new RecursoNoEncontradoException("Usuario no encontrado."));
        if (!usuario.estaActivo()) {
            throw new ReglaNegocioException("No se puede prestar a un usuario inactivo.");
        }
        Material material = materialRepository.findById(req.materialId())
                .orElseThrow(() -> new RecursoNoEncontradoException("Material no encontrado."));
        if (!material.estaDisponible() || prestamoRepository.existsByMaterialIdAndEstado(material.getId(), EstadoPrestamo.ACTIVO)) {
            throw new ReglaNegocioException("El material ya se encuentra prestado.");
        }
        material.marcarComoPrestado();
        materialRepository.save(material);

        Prestamo p = new Prestamo();
        p.setUsuario(usuario);
        p.setMaterial(material);
        p.setFechaPrestamo(req.fechaPrestamo());
        p.setFechaPrevistaDevolucion(req.fechaPrevistaDevolucion());
        p.setEstado(EstadoPrestamo.ACTIVO);
        return prestamoRepository.save(p);
    }

    @Transactional
    public Prestamo registrarDevolucion(Long prestamoId, LocalDate fechaReal) {
        Prestamo p = prestamoRepository.findById(prestamoId)
                .orElseThrow(() -> new RecursoNoEncontradoException("Prestamo no encontrado."));
        if (p.getEstado() == EstadoPrestamo.DEVUELTO) {
            throw new ReglaNegocioException("El prestamo ya fue devuelto.");
        }
        LocalDate efectiva = fechaReal != null ? fechaReal : LocalDate.now();
        if (efectiva.isBefore(p.getFechaPrestamo())) {
            throw new ReglaNegocioException("La fecha real de devolucion no puede ser anterior a la fecha del prestamo.");
        }
        p.registrarDevolucion(efectiva);
        materialRepository.save(p.getMaterial());
        return prestamoRepository.save(p);
    }

    public List<Prestamo> listarActivos() {
        return prestamoRepository.findByEstadoOrderByIdDesc(EstadoPrestamo.ACTIVO);
    }

    public List<Prestamo> listarHistorial() {
        return prestamoRepository.findAllByOrderByIdDesc();
    }
}
