package com.uade.tpo.demo.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.uade.tpo.demo.entity.DetalleCarrito;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.entity.dto.DetalleCarritoRequest;

public interface DetalleCarritoService {

    //Trae todos los items de todos los carritos. Solo para ADMIN.
    public Page<DetalleCarrito> getDetallesCarrito(Pageable pageable);

    //Trae los items del carrito del usuario logueado.
    public Page<DetalleCarrito> getMisItems(Usuario usuario, Pageable pageable);

    //Trae un item por id. El USER solo puede ver los propios.
    public DetalleCarrito getDetalleCarritoById(Long detalleCarritoId, Usuario usuario);

    //Agrega un producto al carrito o suma cantidad si ya estaba.
    public DetalleCarrito agregarAlCarrito(DetalleCarritoRequest detalleCarritoRequest, Usuario usuario);

    //Cambia la cantidad de un producto del carrito.
    public DetalleCarrito updateCantidad(Long detalleCarritoId, Long cantidad, Usuario usuario);

    //Elimina un producto del carrito propio.
    public void eliminarDelCarrito(Long detalleCarritoId, Usuario usuario);
}
