package com.uade.tpo.demo.controllers;

import java.net.URI;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.uade.tpo.demo.entity.Pedido;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.entity.dto.PedidoRequest;
import com.uade.tpo.demo.service.PedidoService;

@RestController
@RequestMapping("pedidos")
public class PedidosController {

    @Autowired
    private PedidoService pedidoService;

    // Todos los pedidos del sistema. Solo ADMIN.
    @GetMapping
    public ResponseEntity<Page<Pedido>> getPedidos(@PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(pedidoService.getPedidos(pageable));
    }

    
    //Los pedidos del usuario logueado. No recibe ningun id: sale del token,
    //asi nadie puede pedir los pedidos de otro.
    @GetMapping("/mis-pedidos")
    public ResponseEntity<Page<Pedido>> getMisPedidos(@AuthenticationPrincipal Usuario usuario,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(pedidoService.getMisPedidos(usuario, pageable));
    }

    //Detalle de un pedido: el propio, o cualquiera si sos ADMIN.
    @GetMapping("/{pedidoId}")
    public ResponseEntity<Pedido> getPedidoById(@PathVariable Long pedidoId,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(pedidoService.getPedidoById(pedidoId, usuario));
    }


    // El pedido se genera para el usuario del token: el body ya no lleva
    // idUsuario, asi nadie puede comprar a nombre de otro.
    @PostMapping("/generarPedido")
    public ResponseEntity<Object> createPedido(@RequestBody PedidoRequest pedidoRequest,
            @AuthenticationPrincipal Usuario usuario) {
        Pedido result = pedidoService.createPedido(pedidoRequest, usuario);
        return ResponseEntity.created(URI.create("/pedidos/" + result.getId())).body(result);
    }
}
