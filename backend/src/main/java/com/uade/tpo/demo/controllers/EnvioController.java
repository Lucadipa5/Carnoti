package com.uade.tpo.demo.controllers;

import java.util.Date;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.uade.tpo.demo.entity.Envio;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.service.EnvioService;

/**
 * El envio se genera con el pedido. Aca solo se consulta, y el ADMIN puede
 * corregir la fecha de llegada.
 */
@RestController
@RequestMapping("envio")
public class EnvioController {

    @Autowired
    private EnvioService envioService;

    //Todos los envios del sistema, con sus direcciones. Solo ADMIN. 
    @GetMapping
    public ResponseEntity<Page<Envio>> getEnvios(@PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(envioService.getEnvios(pageable));
    }

    // Los envios del usuario logueado. El id sale del token, no de la URL.
    @GetMapping("/mis-envios")
    public ResponseEntity<Page<Envio>> getMisEnvios(@AuthenticationPrincipal Usuario usuario,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(envioService.getMisEnvios(usuario, pageable));
    }

    // Detalle de un envio: el propio, o cualquiera si sos ADMIN.
    @GetMapping("/{envioID}")
    public ResponseEntity<Envio> getEnvio(@PathVariable Long envioID,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(envioService.getEnvioById(envioID, usuario));
    }

    //Actualiza la fecha de llegada de un envio. Solo para ADMIN.
    @PutMapping("/actualizarEnvio/{id}")
    public ResponseEntity<Envio> actualizarEnvio(
            @PathVariable Long id,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Date fechaLlegada) {
        return ResponseEntity.ok(envioService.actualizarEnvio(id, fechaLlegada));
    }
}
