package com.uade.tpo.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.uade.tpo.demo.entity.Carrito;
import com.uade.tpo.demo.entity.DetalleCarrito;
import com.uade.tpo.demo.entity.Producto;
import com.uade.tpo.demo.entity.Role;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.entity.dto.DetalleCarritoRequest;
import com.uade.tpo.demo.exceptions.DatosInvalidosException;
import com.uade.tpo.demo.exceptions.ResourceNotFoundException;
import com.uade.tpo.demo.exceptions.StockInsuficienteException;
import com.uade.tpo.demo.repository.CarritoRepository;
import com.uade.tpo.demo.repository.DetalleCarritoRepository;
import com.uade.tpo.demo.repository.ProductoRepository;

@Service
public class DetalleCarritoServiceImpl implements DetalleCarritoService {

    @Autowired
    private DetalleCarritoRepository detalleCarritoRepository;

    @Autowired
    private CarritoRepository carritoRepository;

    @Autowired
    private ProductoRepository productoRepository;

    //Trae todos los items de todos los carritos.
    @Override
    public Page<DetalleCarrito> getDetallesCarrito(Pageable pageable) {
        return detalleCarritoRepository.findAll(pageable);
    }

    //Trae los items del carrito del usuario logueado.
    @Override
    public Page<DetalleCarrito> getMisItems(Usuario usuario, Pageable pageable) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        return detalleCarritoRepository.findByCarrito_Usuario_Id(usuario.getId(), pageable);
    }

    @Override
    public DetalleCarrito getDetalleCarritoById(Long detalleCarritoId, Usuario usuario) {
        DetalleCarrito detalleCarrito = detalleCarritoRepository.findById(detalleCarritoId)
                .orElseThrow(() -> new ResourceNotFoundException("un detalle de carrito", detalleCarritoId));

        verificarQueSeaSuCarrito(detalleCarrito, usuario);
        return detalleCarrito;
    }

    //Agrega un producto al carrito y valida el stock disponible.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public DetalleCarrito agregarAlCarrito(DetalleCarritoRequest detalleCarritoRequest, Usuario usuario) {

        if (detalleCarritoRequest == null || detalleCarritoRequest.getIdProducto() == null) {
            throw new DatosInvalidosException("Se requiere el idProducto");
        }
        Long cantidad = detalleCarritoRequest.getCantidad();
        if (cantidad == null || cantidad <= 0) {
            throw new DatosInvalidosException("La cantidad tiene que ser mayor a cero");
        }

        Producto producto = productoRepository.findById(detalleCarritoRequest.getIdProducto())
                .orElseThrow(() -> new ResourceNotFoundException("un producto",
                        detalleCarritoRequest.getIdProducto()));

        verificarQueNoSeaSuProducto(producto, usuario);

        Carrito carrito = obtenerOCrearCarrito(usuario);

        DetalleCarrito lineaExistente = buscarLineaDelProducto(carrito, producto.getId());

        //El stock se valida contra la cantidad total del carrito.
        long cantidadQueYaTenia = 0L;
        if (lineaExistente != null) {
            cantidadQueYaTenia = lineaExistente.getCantidad();
        }
        long cantidadFinal = cantidadQueYaTenia + cantidad;

        verificarStock(producto, cantidadFinal);

        if (lineaExistente != null) {
            lineaExistente.setCantidad(cantidadFinal);
            return detalleCarritoRepository.save(lineaExistente);
        }

        DetalleCarrito nuevaLinea = new DetalleCarrito();
        nuevaLinea.setCarrito(carrito);
        nuevaLinea.setProducto(producto);
        nuevaLinea.setCantidad(cantidad);
        return detalleCarritoRepository.save(nuevaLinea);
    }

    //Cambia la cantidad de un item y valida el stock disponible.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public DetalleCarrito updateCantidad(Long detalleCarritoId, Long cantidad, Usuario usuario) {

        if (cantidad == null || cantidad <= 0) {
            throw new DatosInvalidosException("La cantidad tiene que ser mayor a cero");
        }

        DetalleCarrito detalleCarrito = detalleCarritoRepository.findById(detalleCarritoId)
                .orElseThrow(() -> new ResourceNotFoundException("un detalle de carrito", detalleCarritoId));

        verificarQueSeaSuCarrito(detalleCarrito, usuario);
        verificarStock(detalleCarrito.getProducto(), cantidad);

        detalleCarrito.setCantidad(cantidad);
        return detalleCarritoRepository.save(detalleCarrito);
    }

    //Elimina un item del carrito propio.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public void eliminarDelCarrito(Long detalleCarritoId, Usuario usuario) {
        DetalleCarrito detalleCarrito = detalleCarritoRepository.findById(detalleCarritoId)
                .orElseThrow(() -> new ResourceNotFoundException("un detalle de carrito", detalleCarritoId));

        verificarQueSeaSuCarrito(detalleCarrito, usuario);

        detalleCarritoRepository.delete(detalleCarrito);
    }

    private Carrito obtenerOCrearCarrito(Usuario usuario) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        return carritoRepository.findByUsuario_Id(usuario.getId())
                .orElseGet(() -> carritoRepository.save(new Carrito(usuario)));
    }

    private DetalleCarrito buscarLineaDelProducto(Carrito carrito, Long productoId) {
        List<DetalleCarrito> lineas = carrito.getDetallesCarrito();
        if (lineas == null) {
            return null;
        }
        for (DetalleCarrito linea : lineas) {
            if (linea.getProducto() != null && productoId.equals(linea.getProducto().getId())) {
                return linea;
            }
        }
        return null;
    }

    private void verificarQueSeaSuCarrito(DetalleCarrito detalleCarrito, Usuario usuario) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        if (usuario.getRole() == Role.ADMIN) {
            return;
        }
        Carrito carrito = detalleCarrito.getCarrito();
        boolean esSuCarrito = carrito != null
                && carrito.getUsuario() != null
                && usuario.getId().equals(carrito.getUsuario().getId());

        if (!esSuCarrito) {
            throw new AccessDeniedException("Ese item no pertenece a tu carrito");
        }
    }

    //Nadie puede comprar un producto que publico el mismo.
    private void verificarQueNoSeaSuProducto(Producto producto, Usuario usuario) {
        Usuario publicador = producto.getUsuarioPublicador();
        if (usuario != null && publicador != null && usuario.getId().equals(publicador.getId())) {
            throw new DatosInvalidosException("No podes comprar un producto que publicaste vos");
        }
    }

    private void verificarStock(Producto producto, long cantidad) {
        if (producto == null) {
            throw new DatosInvalidosException("El item no tiene producto asociado");
        }
        if (producto.isPausado()) {
            throw new DatosInvalidosException("La publicacion de " + producto.getNombre() + " esta pausada");
        }
        if (!producto.isVendedorActivo()) {
            throw new DatosInvalidosException("El vendedor de " + producto.getNombre() + " no esta disponible");
        }
        if (!producto.isEnStock() || producto.getStock() < cantidad) {
            throw new StockInsuficienteException(producto.getNombre(), producto.getStock(), cantidad);
        }
    }
}
