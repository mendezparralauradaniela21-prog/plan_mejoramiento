package com.isladeltesoro.servicio;

import com.isladeltesoro.dto.RevistaRequest;
import com.isladeltesoro.excepcion.*;
import com.isladeltesoro.modelo.*;
import com.isladeltesoro.repositorio.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RevistaService {
    private final RevistaRepository revistaRepository;
    private final PrestamoRepository prestamoRepository;

    public RevistaService(RevistaRepository revistaRepository, PrestamoRepository prestamoRepository) {
        this.revistaRepository = revistaRepository;
        this.prestamoRepository = prestamoRepository;
    }

    public List<Revista> listar(String q) {
        if (q != null && !q.isBlank()) return revistaRepository.buscar(q.trim());
        return revistaRepository.findAll();
    }

    public Revista obtener(Long id) {
        return revistaRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Revista no encontrada con ID " + id));
    }

    public Revista crear(RevistaRequest req) {
        Revista revista = new Revista();
        revista.setTitulo(req.titulo().trim());
        revista.setEditorial(req.editorial().trim());
        revista.setEdicion(req.edicion().trim());
        revista.setFechaPublicacion(req.fechaPublicacion());
        revista.setEstado(EstadoMaterial.DISPONIBLE);
        return revistaRepository.save(revista);
    }

    public Revista actualizar(Long id, RevistaRequest req) {
        Revista revista = obtener(id);
        revista.setTitulo(req.titulo().trim());
        revista.setEditorial(req.editorial().trim());
        revista.setEdicion(req.edicion().trim());
        revista.setFechaPublicacion(req.fechaPublicacion());
        return revistaRepository.save(revista);
    }

    public void eliminar(Long id) {
        Revista revista = obtener(id);
        if (prestamoRepository.existsByMaterialIdAndEstado(id, EstadoPrestamo.ACTIVO)) {
            throw new ReglaNegocioException("No se puede eliminar una revista con prestamo activo.");
        }
        revistaRepository.delete(revista);
    }
}
