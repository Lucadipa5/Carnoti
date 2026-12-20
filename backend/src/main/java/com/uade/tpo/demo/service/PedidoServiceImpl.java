package com.uade.tpo.demo.service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.uade.tpo.demo.entity.Carrito;
import com.uade.tpo.demo.entity.DetalleCarrito;
import com.uade.tpo.demo.entity.DetallePedido;
import com.uade.tpo.demo.entity.Envio;
import com.uade.tpo.demo.entity.Factura;
import com.uade.tpo.demo.entity.Pago;
import com.uade.tpo.demo.entity.Pedido;
import com.uade.tpo.demo.entity.Producto;
import com.uade.tpo.demo.entity.Role;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.entity.dto.PedidoRequest;
import com.uade.tpo.demo.exceptions.DatosInvalidosException;
import com.uade.tpo.demo.exceptions.ResourceNotFoundException;
import com.uade.tpo.demo.exceptions.StockInsuficienteException;
import com.uade.tpo.demo.repository.CarritoRepository;
import com.uade.tpo.demo.repository.DetalleCarritoRepository;
import com.uade.tpo.demo.repository.DetallePedidoRepository;
import com.uade.tpo.demo.repository.EnvioRepository;
import com.uade.tpo.demo.repository.FacturaRepository;
import com.uade.tpo.demo.repository.PagoRepository;
import com.uade.tpo.demo.repository.PedidoRepository;
import com.uade.tpo.demo.repository.ProductoRepository;

@Service
public class PedidoServiceImpl implements PedidoService {

    //Porcentaje de IVA. Ya esta incluido en el precio publicado: no se suma, solo se discrimina en la factura.
    private static final double IVA = 0.21;

    @Autowired
    private PedidoRepository pedidoRepository;

    @Autowired
    private CarritoRepository carritoRepository;

    @Autowired
    private DetalleCarritoRepository detalleCarritoRepository;

    @Autowired
    private DetallePedidoRepository detallePedidoRepository;

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private FacturaRepository facturaRepository;

    @Autowired
    private EnvioRepository envioRepository;

    @Autowired
    private PagoRepository pagoRepository;

    //Trae todos los pedidos.
    @Override
    public Page<Pedido> getPedidos(Pageable pageable) {
        return pedidoRepository.findAll(pageable);
    }

    //Trae los pedidos del usuario logueado.
    @Override
    public Page<Pedido> getMisPedidos(Usuario usuario, Pageable pageable) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        return pedidoRepository.findByUsuario_Id(usuario.getId(), pageable);
    }

    @Override
    public Pedido getPedidoById(Long pedidoId, Usuario usuario) {
        Pedido pedido = pedidoRepository.findById(pedidoId)
                .orElseThrow(() -> new ResourceNotFoundException("un pedido", pedidoId));

        verificarQueSeaSuPedidoOAdmin(pedido, usuario);
        return pedido;
    }

    //Verifica que el pedido pertenezca al usuario o que sea ADMIN.
    private void verificarQueSeaSuPedidoOAdmin(Pedido pedido, Usuario usuario) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        if (usuario.getRole() == Role.ADMIN) {
            return;
        }
        boolean esSuPedido = pedido.getUsuario() != null
                && usuario.getId().equals(pedido.getUsuario().getId());

        if (!esSuPedido) {
            throw new AccessDeniedException("Ese pedido no es tuyo");
        }
    }

    //Crea el pedido, factura, envio y pago a partir del carrito.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public Pedido createPedido(PedidoRequest pedidoRequest, Usuario usuario) {

        validarDatosDelEnvio(pedidoRequest);

        Carrito carrito = carritoRepository.findByUsuario_Id(usuario.getId())
                .orElseThrow(() -> new DatosInvalidosException("El usuario no tiene un carrito"));

        List<DetalleCarrito> itemsDelCarrito = carrito.getDetallesCarrito();
        if (itemsDelCarrito == null || itemsDelCarrito.isEmpty()) {
            throw new DatosInvalidosException("El carrito esta vacio: no hay nada que comprar");
        }

        //Se valida todo el stock antes de crear el pedido.
        //Tampoco se puede comprar un producto propio (por si quedo en el carrito de antes).
        for (DetalleCarrito item : itemsDelCarrito) {
            verificarStock(item.getProducto(), item.getCantidad());
            verificarQueNoSeaSuProducto(item.getProducto(), usuario);
        }

        Pedido pedido = pedidoRepository.save(new Pedido(usuario));

        //Lo que se cobra es exactamente el precio publicado (con su descuento) por la cantidad.
        long total = 0L;
        List<DetallePedido> lineasDelPedido = new ArrayList<>();

        for (DetalleCarrito item : itemsDelCarrito) {
            Producto producto = item.getProducto();
            long cantidad = item.getCantidad();

            //El precio se toma del producto y queda guardado en el pedido.
            long precioUnitario = producto.getPrecioConDescuento();

            DetallePedido linea = new DetallePedido();
            linea.setPedido(pedido);
            linea.setProducto(producto);
            linea.setCantidad(cantidad);
            linea.setPrecioUnitario(precioUnitario);
            lineasDelPedido.add(detallePedidoRepository.save(linea));

            total += precioUnitario * cantidad;

            //Descuenta el stock comprado.
            int stockRestante = producto.getStock() - (int) cantidad;
            producto.setStock(stockRestante);
            producto.setEnStock(stockRestante > 0);
            productoRepository.save(producto);
        }

        //El IVA ya viene dentro del total: la factura lo separa del neto.
        long impuesto = Math.round(total * IVA / (1 + IVA));
        long subtotal = total - impuesto;

        Factura factura = new Factura();
        factura.setPedido(pedido);
        factura.setFecha(new Date());
        factura.setSubtotal(subtotal);
        factura.setImpuesto(impuesto);
        facturaRepository.save(factura);

        Envio envio = new Envio();
        envio.setPedido(pedido);
        //La fecha de llegada la completa ADMIN despues.
        envio.setFechaEnvio(new Date());
        envio.setDireccion(pedidoRequest.getDireccion());
        envioRepository.save(envio);

        Pago pago = new Pago();
        pago.setPedido(pedido);
        pago.setMetodoPago(pedidoRequest.getMetodoPago());
        pago.setMonto(total);
        pago.setEstado("PAGADO");
        pago.setFecha(new Date());
        pagoRepository.save(pago);

        //Vacia el carrito porque sus items ya estan en el pedido.
        detalleCarritoRepository.deleteAll(itemsDelCarrito);
        itemsDelCarrito.clear();

        //Completa la respuesta con los datos generados.
        pedido.setProductosDelPedido(lineasDelPedido);
        pedido.setFactura(factura);
        pedido.setEnvio(envio);
        pedido.setPagos(List.of(pago));

        return pedido;
    }

    private void validarDatosDelEnvio(PedidoRequest pedidoRequest) {
        if (pedidoRequest == null) {
            throw new DatosInvalidosException("Falta el body del pedido");
        }
        if (pedidoRequest.getMetodoPago() == null || pedidoRequest.getMetodoPago().isBlank()) {
            throw new DatosInvalidosException("Se requiere el metodoPago del pedido");
        }
        if (pedidoRequest.getDireccion() == null || pedidoRequest.getDireccion().isBlank()) {
            throw new DatosInvalidosException("Se requiere la direccion de envio");
        }
    }

    private void verificarQueNoSeaSuProducto(Producto producto, Usuario usuario) {
        Usuario publicador = producto.getUsuarioPublicador();
        if (publicador != null && usuario.getId().equals(publicador.getId())) {
            throw new DatosInvalidosException("No podes comprar " + producto.getNombre() + ": lo publicaste vos");
        }
    }

    private void verificarStock(Producto producto, Long cantidad) {
        if (producto == null || cantidad == null) {
            throw new DatosInvalidosException("Hay un item del carrito sin producto o sin cantidad");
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
