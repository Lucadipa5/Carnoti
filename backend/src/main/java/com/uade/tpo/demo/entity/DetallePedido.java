package com.uade.tpo.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name = "DetallePedido")
public class DetallePedido {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column
    private Long  cantidad;
    @Column
    private Long  precioUnitario;

    @ManyToOne
    @JoinColumn(name = "productoID", nullable = false)
    private Producto producto;

    @ManyToOne
    @JoinColumn(name = "pedidoId", nullable = false)
    @JsonIgnore
    private Pedido pedido;


}
