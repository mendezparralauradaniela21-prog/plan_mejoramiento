package com.isladeltesoro.servicio;

import com.isladeltesoro.dto.PrestamoRequest;
import com.isladeltesoro.excepcion.ReglaNegocioException;
import com.isladeltesoro.modelo.*;
import com.isladeltesoro.repositorio.*;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PrestamoServiceTest {
    @Mock private PrestamoRepository prestamoRepository;
    @Mock private UsuarioRepository usuarioRepository;
    @Mock private MaterialRepository materialRepository;
    @InjectMocks private PrestamoService service;

    @Test
    void noDebePermitirFechaDevolucionAnterior() {
        PrestamoRequest req = new PrestamoRequest(1L, 1L, LocalDate.now(), LocalDate.now().minusDays(1));
        assertThrows(ReglaNegocioException.class, () -> service.registrarPrestamo(req));
    }

    @Test
    void noDebePermitirPrestamoAUsuarioInactivo() {
        Usuario u = new Usuario();
        u.setEstado(EstadoUsuario.INACTIVO);
        when(usuarioRepository.findById(1L)).thenReturn(Optional.of(u));
        PrestamoRequest req = new PrestamoRequest(1L, 1L, LocalDate.now(), LocalDate.now().plusDays(5));
        assertThrows(ReglaNegocioException.class, () -> service.registrarPrestamo(req));
    }

    @Test
    void noDebePermitirPrestarMaterialOcupado() {
        Usuario u = new Usuario();
        u.setEstado(EstadoUsuario.ACTIVO);
        Libro l = new Libro();
        l.setId(10L);
        l.setEstado(EstadoMaterial.PRESTADO);
        when(usuarioRepository.findById(1L)).thenReturn(Optional.of(u));
        when(materialRepository.findById(10L)).thenReturn(Optional.of(l));
        PrestamoRequest req = new PrestamoRequest(1L, 10L, LocalDate.now(), LocalDate.now().plusDays(5));
        assertThrows(ReglaNegocioException.class, () -> service.registrarPrestamo(req));
    }
}
