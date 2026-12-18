package com.isladeltesoro.servicio;

import com.isladeltesoro.dto.UsuarioRequest;
import com.isladeltesoro.excepcion.*;
import com.isladeltesoro.modelo.*;
import com.isladeltesoro.repositorio.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UsuarioService {
    private final UsuarioRepository usuarioRepository;
    private final PrestamoRepository prestamoRepository;

    public UsuarioService(UsuarioRepository usuarioRepository, PrestamoRepository prestamoRepository) {
        this.usuarioRepository = usuarioRepository;
        this.prestamoRepository = prestamoRepository;
    }

    public List<Usuario> listar(String q) {
        if (q != null && !q.isBlank()) {
            String term = q.trim();
            return usuarioRepository.findByNombreCompletoContainingIgnoreCaseOrNumeroIdentificacionContainingIgnoreCase(term, term);
        }
        return usuarioRepository.findAll();
    }

    public Usuario obtener(Long id) {
        return usuarioRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Usuario no encontrado con ID " + id));
    }

    public Usuario crear(UsuarioRequest req) {
        if (usuarioRepository.existsByNumeroIdentificacion(req.numeroIdentificacion().trim())) {
            throw new ReglaNegocioException("Ya existe un usuario con ese numero de identificacion.");
        }
        Usuario u = new Usuario();
        u.setNumeroIdentificacion(req.numeroIdentificacion().trim());
        u.setNombreCompleto(req.nombreCompleto().trim());
        u.setCorreo(req.correo().trim());
        u.setTelefono(req.telefono().trim());
        u.setEstado(EstadoUsuario.ACTIVO);
        return usuarioRepository.save(u);
    }

    public Usuario actualizar(Long id, UsuarioRequest req) {
        Usuario u = obtener(id);
        if (usuarioRepository.existsByNumeroIdentificacionAndIdNot(req.numeroIdentificacion().trim(), id)) {
            throw new ReglaNegocioException("El numero de identificacion ya pertenece a otro usuario.");
        }
        u.setNumeroIdentificacion(req.numeroIdentificacion().trim());
        u.setNombreCompleto(req.nombreCompleto().trim());
        u.setCorreo(req.correo().trim());
        u.setTelefono(req.telefono().trim());
        return usuarioRepository.save(u);
    }

    public Usuario cambiarEstado(Long id, EstadoUsuario estado) {
        Usuario u = obtener(id);
        u.setEstado(estado);
        return usuarioRepository.save(u);
    }

    public void eliminar(Long id) {
        Usuario u = obtener(id);
        if (prestamoRepository.existsByUsuarioIdAndEstado(id, EstadoPrestamo.ACTIVO)) {
            throw new ReglaNegocioException("No se puede eliminar un usuario con prestamos activos.");
        }
        usuarioRepository.delete(u);
    }
}
