package com.uade.tpo.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import com.uade.tpo.demo.entity.DetallePedido;
import com.uade.tpo.demo.entity.Pedido;
import com.uade.tpo.demo.entity.Role;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.exceptions.ResourceNotFoundException;
import com.uade.tpo.demo.repository.DetallePedidoRepository;

@Service
public class DetallePedidoServiceImpl implements DetallePedidoService {

    @Autowired
    private DetallePedidoRepository detallePedidoRepository;

    //Trae todas las lineas de pedidos.
    @Override
    public Page<DetallePedido> getDetallesPedido(Pageable pageable) {
        return detallePedidoRepository.findAll(pageable);
    }

    //Trae las lineas de los pedidos del usuario logueado.
    @Override
    public Page<DetallePedido> getMisDetalles(Usuario usuario, Pageable pageable) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        return detallePedidoRepository.findByPedido_Usuario_Id(usuario.getId(), pageable);
    }

    @Override
    public DetallePedido getDetallePedidoById(Long detallePedidoId, Usuario usuario) {
        DetallePedido detallePedido = detallePedidoRepository.findById(detallePedidoId)
                .orElseThrow(() -> new ResourceNotFoundException("un detalle de pedido", detallePedidoId));

        verificarQueSeaSuLineaOAdmin(detallePedido, usuario);
        return detallePedido;
    }

    //Verifica que la linea pertenezca al usuario o que sea ADMIN.
    private void verificarQueSeaSuLineaOAdmin(DetallePedido detallePedido, Usuario usuario) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        if (usuario.getRole() == Role.ADMIN) {
            return;
        }
        Pedido pedido = detallePedido.getPedido();
        boolean esSuLinea = pedido != null
                && pedido.getUsuario() != null
                && usuario.getId().equals(pedido.getUsuario().getId());

        if (!esSuLinea) {
            throw new AccessDeniedException("Esa linea de pedido no es tuya");
        }
    }
}
