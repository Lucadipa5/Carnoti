package com.uade.tpo.demo.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.uade.tpo.demo.entity.Factura;
import com.uade.tpo.demo.entity.Usuario;

//La factura se genera al crear el pedido y despues no se modifica.
public interface FacturaService {

    //Trae todas las facturas. Solo para ADMIN.
    public Page<Factura> getFacturas(Pageable pageable);

    //Trae las facturas del usuario logueado.
    public Page<Factura> getMisFacturas(Usuario usuario, Pageable pageable);

    //Trae una factura por id. El USER solo puede ver la propia.
    public Factura getFacturaById(Long id, Usuario usuario);
}
