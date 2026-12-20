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

import com.uade.tpo.demo.entity.Carrito;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.service.CarritoService;

@RestController
@RequestMapping("carritos")
public class CarritoController {

    @Autowired
    private CarritoService carritoService;

    //Trae todos los carrito del programa. Solo para ADMIN
    @GetMapping
    public ResponseEntity<Page<Carrito>> getCarritos(@PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(carritoService.getCarritos(pageable));
    }

    //El carrito del usuario logueado. No hace falta saber ningun id.
    //Trae el usuario por el token usando AuthenticationPrincipal. Si no hay token, o es invalido, Spring Security devuelve 403.
    @GetMapping("/mi-carrito")
    public ResponseEntity<Carrito> getMiCarrito(@AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(carritoService.getMiCarrito(usuario));
    }

    // Detalle de un carrito: el propio, o cualquiera si sos ADMIN.
    @GetMapping("/{carritoId}")
    public ResponseEntity<Carrito> getCarritoById(@PathVariable Long carritoId,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(carritoService.getCarritoById(carritoId, usuario));
    }
}
