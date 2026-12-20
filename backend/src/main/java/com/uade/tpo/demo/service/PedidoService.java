package com.uade.tpo.demo.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.uade.tpo.demo.entity.Pedido;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.entity.dto.PedidoRequest;

public interface PedidoService {

    //Trae todos los pedidos. Solo para ADMIN.
    public Page<Pedido> getPedidos(Pageable pageable);

    //Trae los pedidos del usuario logueado.
    public Page<Pedido> getMisPedidos(Usuario usuario, Pageable pageable);

    //Trae un pedido por id. El USER solo puede ver el propio.
    public Pedido getPedidoById(Long pedidoId, Usuario usuario);

    //Convierte el carrito del usuario en un pedido.
    public Pedido createPedido(PedidoRequest pedidoRequest, Usuario usuario);
}
