package com.uade.tpo.demo.entity;

import java.util.Date;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name = "Pedido")
public class Pedido {
    public Pedido() {
    }

    public Pedido(Usuario usuario) {
        this.usuario = usuario;
        this.fecha = new Date();
}
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column
    private Date fecha;

    @ManyToOne
    @JoinColumn(name = "usuarioId", nullable = false)
    @JsonIgnoreProperties({ "dni", "direccion", "autorizado", "role", "nombre", "apellido" })
    private Usuario usuario;

    @OneToMany(mappedBy = "pedido")
    private List<DetallePedido> productosDelPedido;

    @OneToOne(mappedBy = "pedido")
    private Factura factura;

    @OneToOne(mappedBy = "pedido")
    private Envio envio;

    @OneToMany(mappedBy = "pedido")    
    private List<Pago> pagos;
}
