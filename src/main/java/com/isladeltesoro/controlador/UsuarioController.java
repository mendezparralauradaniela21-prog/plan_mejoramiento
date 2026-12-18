package com.isladeltesoro.controlador;

import com.isladeltesoro.dto.UsuarioRequest;
import com.isladeltesoro.modelo.EstadoUsuario;
import com.isladeltesoro.modelo.Usuario;
import com.isladeltesoro.servicio.UsuarioService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {
    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) { this.usuarioService = usuarioService; }

    @GetMapping
    public List<Usuario> listar(@RequestParam(required = false) String q) { return usuarioService.listar(q); }

    @GetMapping("/{id}")
    public Usuario obtener(@PathVariable Long id) { return usuarioService.obtener(id); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Usuario crear(@Valid @RequestBody UsuarioRequest req) { return usuarioService.crear(req); }

    @PutMapping("/{id}")
    public Usuario actualizar(@PathVariable Long id, @Valid @RequestBody UsuarioRequest req) { return usuarioService.actualizar(id, req); }

    @PatchMapping("/{id}/estado")
    public Usuario cambiarEstado(@PathVariable Long id, @RequestBody Map<String, String> body) {
        EstadoUsuario estado = EstadoUsuario.valueOf(body.getOrDefault("estado", "ACTIVO").toUpperCase());
        return usuarioService.cambiarEstado(id, estado);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) { usuarioService.eliminar(id); }
}
