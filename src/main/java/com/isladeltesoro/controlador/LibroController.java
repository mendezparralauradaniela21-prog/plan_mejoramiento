package com.isladeltesoro.controlador;

import com.isladeltesoro.dto.LibroRequest;
import com.isladeltesoro.modelo.Libro;
import com.isladeltesoro.servicio.LibroService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/libros")
public class LibroController {
    private final LibroService libroService;

    public LibroController(LibroService libroService) { this.libroService = libroService; }

    @GetMapping
    public List<Libro> listar(@RequestParam(required = false) String q) { return libroService.listar(q); }

    @GetMapping("/{id}")
    public Libro obtener(@PathVariable Long id) { return libroService.obtener(id); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Libro crear(@Valid @RequestBody LibroRequest req) { return libroService.crear(req); }

    @PutMapping("/{id}")
    public Libro actualizar(@PathVariable Long id, @Valid @RequestBody LibroRequest req) { return libroService.actualizar(id, req); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) { libroService.eliminar(id); }
}
