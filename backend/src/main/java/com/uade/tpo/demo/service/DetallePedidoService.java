package com.uade.tpo.demo.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.uade.tpo.demo.entity.DetallePedido;
import com.uade.tpo.demo.entity.Usuario;

//Las lineas se generan al crear el pedido y despues no se editan.
public interface DetallePedidoService {

    //Trae todas las lineas de pedidos. Solo para ADMIN.
    public Page<DetallePedido> getDetallesPedido(Pageable pageable);

    //Trae las lineas de los pedidos del usuario logueado.
    public Page<DetallePedido> getMisDetalles(Usuario usuario, Pageable pageable);

    //Trae una linea por id. El USER solo puede ver las propias.
    public DetallePedido getDetallePedidoById(Long detallePedidoId, Usuario usuario);
}
