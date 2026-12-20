package com.uade.tpo.demo.entity;

import java.util.Date;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import lombok.Data;

@Entity
@Data
public class Envio {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column
    private Date fechaEnvio;
    @Column
    private Date fechaLleagada;
    @Column
    private String direccion;
    @OneToOne
    @JoinColumn(name = "pedidoId", referencedColumnName = "id")
    @JsonIgnore
    private Pedido pedido;

}
