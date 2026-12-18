package com.isladeltesoro.repositorio;

import com.isladeltesoro.modelo.EstadoUsuario;
import com.isladeltesoro.modelo.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    boolean existsByNumeroIdentificacion(String numeroIdentificacion);
    boolean existsByNumeroIdentificacionAndIdNot(String numeroIdentificacion, Long id);
    long countByEstado(EstadoUsuario estado);
    List<Usuario> findByNombreCompletoContainingIgnoreCaseOrNumeroIdentificacionContainingIgnoreCase(String nombre, String doc);
}
