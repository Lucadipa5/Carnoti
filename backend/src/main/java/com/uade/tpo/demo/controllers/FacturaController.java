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

import com.uade.tpo.demo.entity.Factura;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.service.FacturaService;

@RestController
@RequestMapping("factura")
public class FacturaController {

    @Autowired
    private FacturaService facturaService;

    //Todas las facturas del sistema. Solo ADMIN.
    @GetMapping
    public ResponseEntity<Page<Factura>> getFacturas(@PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(facturaService.getFacturas(pageable));
    }

    // Las facturas del usuario logueado. El id sale del token, no de la URL.
    @GetMapping("/mis-facturas")
    public ResponseEntity<Page<Factura>> getMisFacturas(@AuthenticationPrincipal Usuario usuario,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(facturaService.getMisFacturas(usuario, pageable));
    }

    // Detalle de una factura: la propia, o cualquiera si sos ADMIN.
    @GetMapping("/{facturaID}")
    public ResponseEntity<Factura> getFacturaById(@PathVariable Long facturaID,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(facturaService.getFacturaById(facturaID, usuario));
    }
}
