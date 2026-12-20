package com.uade.tpo.demo.entity;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Version;
import lombok.Data;

@Data
@Entity
public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column
    private String nombre;

    @Column(length = 1000)
    private String descripcion;

    @Column
    private int peso;

    @Column
    private int precio;

    @Column
    private Integer descuento;

    @Column
    private int stock;

    @Column
    private boolean enStock = true;

    //Una publicacion pausada no aparece en el catalogo ni se puede comprar, pero conserva su stock.
    @Column(nullable = false)
    private boolean pausado = false;

    //Control de concurrencia: si dos compras descuentan stock del mismo producto a la vez,
    //la segunda falla en vez de pisar a la primera y vender unidades que no hay.
    @Version
    @JsonIgnore
    private Long version;

    @OneToMany(mappedBy = "producto", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ImagenProducto> imagenes;

    @ManyToMany
    @JoinTable(name = "productoCategoria", joinColumns = @JoinColumn(name = "productoId"), inverseJoinColumns = @JoinColumn(name = "categoriaId"))
    private List<Categoria> categorias;

    @ManyToOne
    @JoinColumn(name = "usuarioId", nullable = true)
    @JsonIgnoreProperties({ "dni", "email", "direccion", "autorizado", "role" })
    private Usuario usuarioPublicador;

    @OneToMany(mappedBy="producto")
    @JsonIgnore
    private List<DetallePedido  > productoEnPedidos;

    //Si un ADMIN da de baja al vendedor, sus publicaciones dejan de estar a la venta.
    @JsonIgnore
    public boolean isVendedorActivo() {
        return usuarioPublicador == null || usuarioPublicador.isEnabled();
    }

    public int getPrecioConDescuento() {
        if (descuento == null || descuento <= 0) {
            return precio;
        }
        if (descuento >= 100) {
            return 0;
        }
        return (int) Math.round(precio * (100 - descuento) / 100.0);
    }
}
