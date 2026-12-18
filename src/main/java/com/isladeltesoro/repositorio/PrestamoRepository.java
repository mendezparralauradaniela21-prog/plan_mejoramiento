package com.isladeltesoro.repositorio;

import com.isladeltesoro.modelo.EstadoPrestamo;
import com.isladeltesoro.modelo.Prestamo;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PrestamoRepository extends JpaRepository<Prestamo, Long> {
    List<Prestamo> findByEstadoOrderByIdDesc(EstadoPrestamo estado);
    List<Prestamo> findAllByOrderByIdDesc();
    long countByEstado(EstadoPrestamo estado);
    boolean existsByMaterialIdAndEstado(Long materialId, EstadoPrestamo estado);
    boolean existsByUsuarioIdAndEstado(Long usuarioId, EstadoPrestamo estado);
}
