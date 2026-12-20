package com.uade.tpo.demo.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.uade.tpo.demo.entity.DetalleCarrito;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.entity.dto.DetalleCarritoCantidadRequest;
import com.uade.tpo.demo.entity.dto.DetalleCarritoRequest;
import com.uade.tpo.demo.service.DetalleCarritoService;

@RestController
@RequestMapping("detallesCarrito")
public class DetalleCarritoController {

    @Autowired
    private DetalleCarritoService detalleCarritoService;

    // Todos los items de todos los carritos. Solo ADMIN. */
    @GetMapping
    public ResponseEntity<Page<DetalleCarrito>> getDetallesCarrito(@PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(detalleCarritoService.getDetallesCarrito(pageable));
    }

    // Los items del carrito del usuario logueado. */
    @GetMapping("/mis-items")
    public ResponseEntity<Page<DetalleCarrito>> getMisItems(@AuthenticationPrincipal Usuario usuario,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(detalleCarritoService.getMisItems(usuario, pageable));
    }

    // Detalle de un item: el propio, o cualquiera si sos ADMIN. */
    @GetMapping("/{detalleCarritoId}")
    public ResponseEntity<DetalleCarrito> getDetalleCarritoById(@PathVariable Long detalleCarritoId,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(detalleCarritoService.getDetalleCarritoById(detalleCarritoId, usuario));
    }

    //Agrega un producto al carrito del usuario logueado. Si el producto ya
    //estaba, le suma la cantidad en vez de duplicar la linea.
    @PostMapping("/generarDetalleCarrito")
    public ResponseEntity<DetalleCarrito> agregarAlCarrito(
            @RequestBody DetalleCarritoRequest detalleCarritoRequest,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(detalleCarritoService.agregarAlCarrito(detalleCarritoRequest, usuario));
    }

    @PutMapping("/cambiarCantidad/{id}")
    public ResponseEntity<DetalleCarrito> updateCantidad(@PathVariable Long id,
            @RequestBody DetalleCarritoCantidadRequest detalleCarritoCantidadRequest,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(
                detalleCarritoService.updateCantidad(id, detalleCarritoCantidadRequest.getCantidad(), usuario));
    }

    // Saca el producto del carrito. Solo sobre el carrito propio.
    @DeleteMapping("/eliminarDetalleCarrito/{id}")
    public ResponseEntity<Void> eliminarDelCarrito(@PathVariable Long id,
            @AuthenticationPrincipal Usuario usuario) {
        detalleCarritoService.eliminarDelCarrito(id, usuario);
        return ResponseEntity.noContent().build();
    }
}
