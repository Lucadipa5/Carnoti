package com.uade.tpo.demo.entity.dto;

import lombok.Data;


@Data
public class ProductoRequest {
    private String nombre;
    private String descripcion;
    private int peso;
    private int precio;
    private int stock;
    private Integer descuento;
    private Long categoriaId;
}
