package com.isladeltesoro.controlador;

import com.isladeltesoro.dto.DashboardResumenDTO;
import com.isladeltesoro.servicio.DashboardService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public DashboardResumenDTO resumen() {
        return dashboardService.obtenerResumen();
    }
}
