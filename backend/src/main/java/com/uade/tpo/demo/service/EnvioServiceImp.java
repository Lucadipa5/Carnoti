package com.uade.tpo.demo.service;

import java.util.Date;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.uade.tpo.demo.entity.Envio;
import com.uade.tpo.demo.entity.Pedido;
import com.uade.tpo.demo.entity.Role;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.exceptions.ResourceNotFoundException;
import com.uade.tpo.demo.repository.EnvioRepository;

@Service
public class EnvioServiceImp implements EnvioService {

    @Autowired
    private EnvioRepository envioRepository;

    //Trae todos los envios.
    @Override
    public Page<Envio> getEnvios(Pageable pageable) {
        return envioRepository.findAll(pageable);
    }

    //Trae los envios del usuario logueado.
    @Override
    public Page<Envio> getMisEnvios(Usuario usuario, Pageable pageable) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        return envioRepository.findByPedido_Usuario_Id(usuario.getId(), pageable);
    }

    @Override
    public Envio getEnvioById(Long id, Usuario usuario) {
        Envio envio = envioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("un envio", id));

        verificarQueSeaSuEnvioOAdmin(envio, usuario);
        return envio;
    }

    @Transactional(rollbackFor = Throwable.class)
    @Override
    public Envio actualizarEnvio(Long id, Date fechaLlegada) {
        Envio envio = envioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("un envio", id));

        envio.setFechaLleagada(fechaLlegada);
        return envioRepository.save(envio);
    }

    //Verifica que el envio pertenezca al usuario o que sea ADMIN.
    private void verificarQueSeaSuEnvioOAdmin(Envio envio, Usuario usuario) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        if (usuario.getRole() == Role.ADMIN) {
            return;
        }
        Pedido pedido = envio.getPedido();
        boolean esSuEnvio = pedido != null
                && pedido.getUsuario() != null
                && usuario.getId().equals(pedido.getUsuario().getId());

        if (!esSuEnvio) {
            throw new AccessDeniedException("Ese envio no es tuyo");
        }
    }
}
