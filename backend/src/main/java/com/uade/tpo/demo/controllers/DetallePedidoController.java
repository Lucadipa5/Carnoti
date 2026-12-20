package com.uade.tpo.demo.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.uade.tpo.demo.entity.DetallePedido;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.service.DetallePedidoService;

@RestController
@RequestMapping("detallesPedido")
public class DetallePedidoController {

    @Autowired
    private DetallePedidoService detallePedidoService;

    // Las lineas de todos los pedidos del sistema. Solo ADMIN.
    @GetMapping
    public ResponseEntity<Page<DetallePedido>> getDetallesPedido(@PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(detallePedidoService.getDetallesPedido(pageable));
    }

    // Las lineas de los pedidos del usuario logueado.
    @GetMapping("/mis-detalles")
    public ResponseEntity<Page<DetallePedido>> getMisDetalles(@AuthenticationPrincipal Usuario usuario,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(detallePedidoService.getMisDetalles(usuario, pageable));
    }

    // Detalle de una linea: la propia, o cualquiera si sos ADMIN.
    @GetMapping("/{detallePedidoId}")
    public ResponseEntity<DetallePedido> getDetallePedidoById(@PathVariable Long detallePedidoId,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(detallePedidoService.getDetallePedidoById(detallePedidoId, usuario));
    }
}
