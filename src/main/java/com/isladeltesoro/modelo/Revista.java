package com.isladeltesoro.modelo;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDate;

@Entity
@DiscriminatorValue("REVISTA")
public class Revista extends Material {

    @NotBlank(message = "La editorial es obligatoria")
    @Column(length = 120)
    private String editorial;

    @NotBlank(message = "La edicion es obligatoria")
    @Column(length = 60)
    private String edicion;

    @NotNull(message = "La fecha de publicacion es obligatoria")
    @Column(name = "fecha_publicacion")
    private LocalDate fechaPublicacion;

    @Override
    public String getTipoMaterial() {
        return "REVISTA";
    }

    public String getEditorial() { return editorial; }
    public void setEditorial(String editorial) { this.editorial = editorial; }
    public String getEdicion() { return edicion; }
    public void setEdicion(String edicion) { this.edicion = edicion; }
    public LocalDate getFechaPublicacion() { return fechaPublicacion; }
    public void setFechaPublicacion(LocalDate fechaPublicacion) { this.fechaPublicacion = fechaPublicacion; }
}
