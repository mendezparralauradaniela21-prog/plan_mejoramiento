package com.isladeltesoro.repositorio;

import com.isladeltesoro.modelo.Libro;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface LibroRepository extends JpaRepository<Libro, Long> {
    @Query("SELECT l FROM Libro l WHERE LOWER(l.titulo) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "OR LOWER(l.autor) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "OR LOWER(l.categoria) LIKE LOWER(CONCAT('%', :q, '%'))")
    List<Libro> buscar(@Param("q") String q);
}
