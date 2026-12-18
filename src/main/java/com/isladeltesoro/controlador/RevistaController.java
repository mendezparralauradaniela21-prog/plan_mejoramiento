package com.isladeltesoro.controlador;

import com.isladeltesoro.dto.RevistaRequest;
import com.isladeltesoro.modelo.Revista;
import com.isladeltesoro.servicio.RevistaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/revistas")
public class RevistaController {
    private final RevistaService revistaService;

    public RevistaController(RevistaService revistaService) { this.revistaService = revistaService; }

    @GetMapping
    public List<Revista> listar(@RequestParam(required = false) String q) { return revistaService.listar(q); }

    @GetMapping("/{id}")
    public Revista obtener(@PathVariable Long id) { return revistaService.obtener(id); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Revista crear(@Valid @RequestBody RevistaRequest req) { return revistaService.crear(req); }

    @PutMapping("/{id}")
    public Revista actualizar(@PathVariable Long id, @Valid @RequestBody RevistaRequest req) { return revistaService.actualizar(id, req); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) { revistaService.eliminar(id); }
}
