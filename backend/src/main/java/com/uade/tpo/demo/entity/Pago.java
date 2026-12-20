package com.uade.tpo.demo.entity;

import java.util.Date;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Data;

@Entity
@Data
public class Pago {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column
    private String metodoPago;
    @Column
    private Long monto;
    @Column
    private String estado;
    @Column
    private Date fecha;

    @ManyToOne
    @JoinColumn(name = "pedidoId", referencedColumnName = "id")
    @JsonIgnore
    private Pedido pedido;
    
}
