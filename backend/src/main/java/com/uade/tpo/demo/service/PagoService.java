package com.uade.tpo.demo.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.uade.tpo.demo.entity.Pago;
import com.uade.tpo.demo.entity.Usuario;

//El pago se genera al crear el pedido y despues no se modifica.
public interface PagoService {

    //Trae todos los pagos. Solo para ADMIN.
    public Page<Pago> getPagos(Pageable pageable);

    //Trae los pagos del usuario logueado.
    public Page<Pago> getMisPagos(Usuario usuario, Pageable pageable);

    //Trae un pago por id. El USER solo puede ver el propio.
    public Pago getPagoById(Long id, Usuario usuario);
}
