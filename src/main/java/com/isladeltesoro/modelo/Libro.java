package com.isladeltesoro.modelo;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@DiscriminatorValue("LIBRO")
public class Libro extends Material {

    @NotBlank(message = "El autor es obligatorio")
    @Column(length = 120)
    private String autor;

    @NotBlank(message = "La categoria es obligatoria")
    @Column(length = 80)
    private String categoria;

    @NotNull(message = "El anio de publicacion es obligatorio")
    @Min(value = 1000, message = "Anio invalido")
    @Max(value = 2100, message = "Anio invalido")
    @Column(name = "anio_publicacion")
    private Integer anioPublicacion;

    @Override
    public String getTipoMaterial() {
        return "LIBRO";
    }

    public String getAutor() { return autor; }
    public void setAutor(String autor) { this.autor = autor; }
    public String getCategoria() { return categoria; }
    public void setCategoria(String categoria) { this.categoria = categoria; }
    public Integer getAnioPublicacion() { return anioPublicacion; }
    public void setAnioPublicacion(Integer anioPublicacion) { this.anioPublicacion = anioPublicacion; }
}
