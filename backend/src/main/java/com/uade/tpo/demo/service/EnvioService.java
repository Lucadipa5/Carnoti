package com.uade.tpo.demo.service;

import java.util.Date;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.uade.tpo.demo.entity.Envio;
import com.uade.tpo.demo.entity.Usuario;

//El envio se crea junto con el pedido y ADMIN puede actualizar su fecha.
public interface EnvioService {

    //Trae todos los envios. Solo para ADMIN.
    public Page<Envio> getEnvios(Pageable pageable);

    //Trae los envios del usuario logueado.
    public Page<Envio> getMisEnvios(Usuario usuario, Pageable pageable);

    //Trae un envio por id. El USER solo puede ver el propio.
    public Envio getEnvioById(Long id, Usuario usuario);

    //Actualiza la fecha de llegada de un envio.
    public Envio actualizarEnvio(Long id, Date fechaLlegada);
}
