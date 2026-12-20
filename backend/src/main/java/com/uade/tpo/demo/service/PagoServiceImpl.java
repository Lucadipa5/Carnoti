package com.uade.tpo.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import com.uade.tpo.demo.entity.Pago;
import com.uade.tpo.demo.entity.Pedido;
import com.uade.tpo.demo.entity.Role;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.exceptions.ResourceNotFoundException;
import com.uade.tpo.demo.repository.PagoRepository;

@Service
public class PagoServiceImpl implements PagoService {

	@Autowired
	private PagoRepository pagoRepository;

	//Trae todos los pagos.
	@Override
	public Page<Pago> getPagos(Pageable pageable) {
		return pagoRepository.findAll(pageable);
	}

	//Trae los pagos del usuario logueado.
	@Override
	public Page<Pago> getMisPagos(Usuario usuario, Pageable pageable) {
		if (usuario == null) {
			throw new AccessDeniedException("No hay un usuario autenticado");
		}
		return pagoRepository.findByPedido_Usuario_Id(usuario.getId(), pageable);
	}

	@Override
	public Pago getPagoById(Long id, Usuario usuario) {
		Pago pago = pagoRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("un pago", id));

		verificarQueSeaSuPagoOAdmin(pago, usuario);
		return pago;
	}

	//Verifica que el pago pertenezca al usuario o que sea ADMIN.
	private void verificarQueSeaSuPagoOAdmin(Pago pago, Usuario usuario) {
		if (usuario == null) {
			throw new AccessDeniedException("No hay un usuario autenticado");
		}
		if (usuario.getRole() == Role.ADMIN) {
			return;
		}
		Pedido pedido = pago.getPedido();
		boolean esSuPago = pedido != null
				&& pedido.getUsuario() != null
				&& usuario.getId().equals(pedido.getUsuario().getId());

		if (!esSuPago) {
			throw new AccessDeniedException("Ese pago no es tuyo");
		}
	}
}
