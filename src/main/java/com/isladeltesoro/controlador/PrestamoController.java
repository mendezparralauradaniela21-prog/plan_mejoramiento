package com.isladeltesoro.controlador;

import com.isladeltesoro.dto.PrestamoRequest;
import com.isladeltesoro.modelo.Prestamo;
import com.isladeltesoro.servicio.PrestamoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/prestamos")
public class PrestamoController {
    private final PrestamoService prestamoService;

    public PrestamoController(PrestamoService prestamoService) { this.prestamoService = prestamoService; }

    @GetMapping("/activos")
    public List<Prestamo> activos() { return prestamoService.listarActivos(); }

    @GetMapping("/historial")
    public List<Prestamo> historial() { return prestamoService.listarHistorial(); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Prestamo registrar(@Valid @RequestBody PrestamoRequest req) {
        return prestamoService.registrarPrestamo(req);
    }

    @PatchMapping("/{id}/devolver")
    public Prestamo devolver(@PathVariable Long id, @RequestBody(required = false) Map<String, String> body) {
        LocalDate fecha = null;
        if (body != null && body.get("fechaRealDevolucion") != null && !body.get("fechaRealDevolucion").isBlank()) {
            fecha = LocalDate.parse(body.get("fechaRealDevolucion"));
        }
        return prestamoService.registrarDevolucion(id, fecha);
    }
}
