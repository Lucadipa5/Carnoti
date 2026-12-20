package com.uade.tpo.demo.entity.dto;

import lombok.Data;


@Data
public class DetalleCarritoRequest {
    private Long idProducto;
    private Long cantidad;
}
