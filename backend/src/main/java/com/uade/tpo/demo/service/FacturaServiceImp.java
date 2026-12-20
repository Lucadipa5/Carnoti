package com.uade.tpo.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import com.uade.tpo.demo.entity.Factura;
import com.uade.tpo.demo.entity.Pedido;
import com.uade.tpo.demo.entity.Role;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.exceptions.ResourceNotFoundException;
import com.uade.tpo.demo.repository.FacturaRepository;

@Service
public class FacturaServiceImp implements FacturaService {

    @Autowired
    private FacturaRepository facturaRepository;

    //Trae todas las facturas.
    @Override
    public Page<Factura> getFacturas(Pageable pageable) {
        return facturaRepository.findAll(pageable);
    }

    //Trae las facturas del usuario logueado.
    @Override
    public Page<Factura> getMisFacturas(Usuario usuario, Pageable pageable) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        return facturaRepository.findByPedido_Usuario_Id(usuario.getId(), pageable);
    }

    @Override
    public Factura getFacturaById(Long id, Usuario usuario) {
        Factura factura = facturaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("una factura", id));

        verificarQueSeaSuFacturaOAdmin(factura, usuario);
        return factura;
    }

    //Verifica que la factura pertenezca al usuario o que sea ADMIN.
    private void verificarQueSeaSuFacturaOAdmin(Factura factura, Usuario usuario) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        if (usuario.getRole() == Role.ADMIN) {
            return;
        }
        Pedido pedido = factura.getPedido();
        boolean esSuFactura = pedido != null
                && pedido.getUsuario() != null
                && usuario.getId().equals(pedido.getUsuario().getId());

        if (!esSuFactura) {
            throw new AccessDeniedException("Esa factura no es tuya");
        }
    }
}
