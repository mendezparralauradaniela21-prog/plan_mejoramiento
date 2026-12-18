package com.isladeltesoro.servicio;

import com.isladeltesoro.dto.LibroRequest;
import com.isladeltesoro.excepcion.*;
import com.isladeltesoro.modelo.*;
import com.isladeltesoro.repositorio.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LibroService {
    private final LibroRepository libroRepository;
    private final PrestamoRepository prestamoRepository;

    public LibroService(LibroRepository libroRepository, PrestamoRepository prestamoRepository) {
        this.libroRepository = libroRepository;
        this.prestamoRepository = prestamoRepository;
    }

    public List<Libro> listar(String q) {
        if (q != null && !q.isBlank()) return libroRepository.buscar(q.trim());
        return libroRepository.findAll();
    }

    public Libro obtener(Long id) {
        return libroRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Libro no encontrado con ID " + id));
    }

    public Libro crear(LibroRequest req) {
        Libro libro = new Libro();
        libro.setTitulo(req.titulo().trim());
        libro.setAutor(req.autor().trim());
        libro.setCategoria(req.categoria().trim());
        libro.setAnioPublicacion(req.anioPublicacion());
        libro.setEstado(EstadoMaterial.DISPONIBLE);
        return libroRepository.save(libro);
    }

    public Libro actualizar(Long id, LibroRequest req) {
        Libro libro = obtener(id);
        libro.setTitulo(req.titulo().trim());
        libro.setAutor(req.autor().trim());
        libro.setCategoria(req.categoria().trim());
        libro.setAnioPublicacion(req.anioPublicacion());
        return libroRepository.save(libro);
    }

    public void eliminar(Long id) {
        Libro libro = obtener(id);
        if (prestamoRepository.existsByMaterialIdAndEstado(id, EstadoPrestamo.ACTIVO)) {
            throw new ReglaNegocioException("No se puede eliminar un libro con prestamo activo.");
        }
        libroRepository.delete(libro);
    }
}
