package com.isladeltesoro.repositorio;

import com.isladeltesoro.modelo.Revista;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface RevistaRepository extends JpaRepository<Revista, Long> {
    @Query("SELECT r FROM Revista r WHERE LOWER(r.titulo) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "OR LOWER(r.editorial) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "OR LOWER(r.edicion) LIKE LOWER(CONCAT('%', :q, '%'))")
    List<Revista> buscar(@Param("q") String q);
}
