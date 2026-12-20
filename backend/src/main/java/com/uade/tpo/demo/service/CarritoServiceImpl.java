package com.uade.tpo.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import com.uade.tpo.demo.entity.Carrito;
import com.uade.tpo.demo.entity.Role;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.exceptions.ResourceNotFoundException;
import com.uade.tpo.demo.repository.CarritoRepository;

//El carrito se crea cuando se registra el usuario.
@Service
public class CarritoServiceImpl implements CarritoService {

    @Autowired
    private CarritoRepository carritoRepository;

    //Trae todos los carritos.
    @Override
    public Page<Carrito> getCarritos(Pageable pageable) {
        return carritoRepository.findAll(pageable);
    }

    //Trae el carrito del usuario logueado.
    @Override
    public Carrito getMiCarrito(Usuario usuario) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        return carritoRepository.findByUsuario_Id(usuario.getId())
                .orElseThrow(() -> new ResourceNotFoundException("un carrito para el usuario", usuario.getId()));
    }

    @Override
    public Carrito getCarritoById(Long carritoId, Usuario usuario) {
        Carrito carrito = carritoRepository.findById(carritoId)
                .orElseThrow(() -> new ResourceNotFoundException("un carrito", carritoId));

        verificarQueSeaSuCarritoOAdmin(carrito, usuario);
        return carrito;
    }

    //Verifica que el carrito sea propio o que el usuario sea ADMIN.
    private void verificarQueSeaSuCarritoOAdmin(Carrito carrito, Usuario usuario) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        if (usuario.getRole() == Role.ADMIN) {
            return;
        }
        boolean esSuCarrito = carrito.getUsuario() != null
                && usuario.getId().equals(carrito.getUsuario().getId());

        if (!esSuCarrito) {
            throw new AccessDeniedException("Ese carrito no es tuyo");
        }
    }
}
