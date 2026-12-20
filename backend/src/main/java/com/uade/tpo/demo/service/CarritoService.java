package com.uade.tpo.demo.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.uade.tpo.demo.entity.Carrito;
import com.uade.tpo.demo.entity.Usuario;

public interface CarritoService {

    //Trae todos los carritos. Solo para ADMIN.
    public Page<Carrito> getCarritos(Pageable pageable);

    //Trae el carrito del usuario logueado.
    public Carrito getMiCarrito(Usuario usuario);

    //Trae un carrito por id. El USER solo puede ver el propio.
    public Carrito getCarritoById(Long carritoId, Usuario usuario);
}
