package com.uade.tpo.demo.service;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.uade.tpo.demo.entity.Categoria;
import com.uade.tpo.demo.entity.ImagenProducto;
import com.uade.tpo.demo.entity.Producto;
import com.uade.tpo.demo.entity.Role;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.entity.dto.ProductoRequest;
import com.uade.tpo.demo.exceptions.DatosInvalidosException;
import com.uade.tpo.demo.exceptions.ResourceNotFoundException;
import com.uade.tpo.demo.repository.CategoryRepository;
import com.uade.tpo.demo.repository.ImagenProductoRepository;
import com.uade.tpo.demo.repository.ProductoRepository;

@Service
public class ProductoServiceImpl implements ProductoService {

    //Mismo largo que la columna descripcion de Producto.
    private static final int MAX_DESCRIPCION = 1000;

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private ImagenProductoRepository imagenProductoRepository;

    @Autowired
    private CategoryRepository categoriaRepository;

    //Busca productos usando filtros opcionales.
    @Override
    public Page<Producto> buscarProductos(String nombre, Long categoriaId, Integer precioMin,
            Integer precioMax, Boolean disponibles, Pageable pageable) {

        if (precioMin != null && precioMax != null && precioMin > precioMax) {
            throw new DatosInvalidosException("El precioMin no puede ser mayor que el precioMax");
        }
        //Un nombre vacio se ignora en la consulta.
        String texto = null;
        if (nombre != null && !nombre.isBlank()) {
            texto = nombre.trim();
        }

        return productoRepository.buscar(texto, categoriaId, precioMin, precioMax, disponibles, pageable);
    }

    //Trae los productos del usuario logueado.
    //Trae un producto por id.
    @Override
    public Page<Producto> getTodosLosProductos(Pageable pageable) {
        return productoRepository.findAll(pageable);
    }

    @Override
    public Page<Producto> getMisProductos(Usuario usuario, Pageable pageable) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        return productoRepository.findByUsuarioPublicador_Id(usuario.getId(), pageable);
    }

    //Un producto pausado o sin stock no es publico: para el resto de los usuarios es como si no existiera.
    @Override
    public Producto getProductById(Long id, Usuario usuario) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("un producto", id));

        if (!estaALaVenta(producto) && !esSuProductoOAdmin(producto, usuario)) {
            throw new ResourceNotFoundException("un producto", id);
        }
        return producto;
    }

    private boolean estaALaVenta(Producto producto) {
        return !producto.isPausado() && producto.isEnStock() && producto.getStock() > 0 && producto.isVendedorActivo();
    }

    private boolean esSuProductoOAdmin(Producto producto, Usuario usuario) {
        if (usuario == null) {
            return false;
        }
        if (usuario.getRole() == Role.ADMIN) {
            return true;
        }
        Usuario publicador = producto.getUsuarioPublicador();
        return publicador != null && usuario.getId().equals(publicador.getId());
    }

    //Crea un producto a nombre del usuario logueado.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public Producto crearProducto(ProductoRequest productoRequest, Usuario usuario) {

        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        validarDatosDelProducto(productoRequest);

        Categoria categoria = categoriaRepository.findById(productoRequest.getCategoriaId())
                .orElseThrow(() -> new ResourceNotFoundException("una categoria",
                        productoRequest.getCategoriaId()));

        Producto producto = new Producto();
        producto.setNombre(productoRequest.getNombre());
        producto.setDescripcion(productoRequest.getDescripcion());
        producto.setPeso(productoRequest.getPeso());
        producto.setPrecio(productoRequest.getPrecio());
        producto.setStock(productoRequest.getStock());
        producto.setEnStock(productoRequest.getStock() > 0);

        //Si no mandan descuento, queda en 0.
        Integer descuento = productoRequest.getDescuento();
        if (descuento == null) {
            descuento = 0;
        }
        producto.setDescuento(descuento);

        producto.setCategorias(List.of(categoria));
        producto.setUsuarioPublicador(usuario);

        return productoRepository.save(producto);
    }

    //Agrega una imagen al producto.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public ImagenProducto agregarImagen(Long productoId, MultipartFile archivo, String nombre, Usuario usuario) {

        if (archivo == null || archivo.isEmpty()) {
            throw new DatosInvalidosException("No llego ningun archivo en el campo 'image'");
        }
        //Solo imagenes: otro tipo de archivo se veria como una foto rota en la tienda.
        String tipo = archivo.getContentType();
        if (tipo == null || !tipo.startsWith("image/")) {
            throw new DatosInvalidosException("El archivo tiene que ser una imagen (JPG, PNG o WEBP)");
        }

        Producto producto = productoRepository.findById(productoId)
                .orElseThrow(() -> new ResourceNotFoundException("un producto", productoId));

        verificarQueSeaSuProductoOAdmin(producto, usuario);

        ImagenProducto imagen = new ImagenProducto();
        try {
            imagen.setContenido(archivo.getBytes());
        } catch (IOException e) {
            throw new DatosInvalidosException("No se pudo leer el archivo: " + e.getMessage());
        }
        imagen.setTipoContenido(archivo.getContentType());
        imagen.setProducto(producto);

        //Guarda el nombre indicado por el vendedor.
        if (nombre != null && !nombre.isBlank()) {
            imagen.setNombre(nombre.trim());
        }

        return imagenProductoRepository.save(imagen);
    }

    //Cambia el stock del producto.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public Producto cambiarStock(Long id, int stock, Usuario usuario) {
        if (stock < 0) {
            throw new DatosInvalidosException("El stock no puede ser negativo");
        }

        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("un producto", id));

        verificarQueSeaSuProductoOAdmin(producto, usuario);

        producto.setStock(stock);
        producto.setEnStock(stock > 0);
        return productoRepository.save(producto);
    }

    //Cambia el descuento del producto.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public Producto cambiarDescuento(Long id, Integer descuento, Usuario usuario) {
        if (descuento == null || descuento < 0 || descuento > 100) {
            throw new DatosInvalidosException("El descuento tiene que ser un porcentaje entre 0 y 100");
        }

        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("un producto", id));

        verificarQueSeaSuProductoOAdmin(producto, usuario);

        producto.setDescuento(descuento);
        return productoRepository.save(producto);
    }

    //Cambia el precio del producto.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public Producto cambiarPrecio(Long id, int precio, Usuario usuario) {
        if (precio <= 0) {
            throw new DatosInvalidosException("El precio tiene que ser mayor a cero");
        }

        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("un producto", id));

        verificarQueSeaSuProductoOAdmin(producto, usuario);

        producto.setPrecio(precio);
        return productoRepository.save(producto);
    }

    //Cambia la descripcion del producto.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public Producto cambiarDescripcion(Long id, String descripcion, Usuario usuario) {
        if (descripcion == null || descripcion.isBlank()) {
            throw new DatosInvalidosException("La descripcion del producto es obligatoria");
        }
        verificarLargoDeLaDescripcion(descripcion.trim());

        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("un producto", id));

        verificarQueSeaSuProductoOAdmin(producto, usuario);

        producto.setDescripcion(descripcion.trim());
        return productoRepository.save(producto);
    }

    //Pausa o reactiva la publicacion. El stock queda como estaba.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public Producto pausarProducto(Long id, boolean pausado, Usuario usuario) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("un producto", id));

        verificarQueSeaSuProductoOAdmin(producto, usuario);

        producto.setPausado(pausado);
        return productoRepository.save(producto);
    }

    //Da de baja o reactiva el producto.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public Producto softDeleteProducto(Long id, boolean enStock, Usuario usuario) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("un producto", id));

        verificarQueSeaSuProductoOAdmin(producto, usuario);

        producto.setEnStock(enStock);
        if (!enStock) {
            producto.setStock(0);
        }
        return productoRepository.save(producto);
    }

    private void validarDatosDelProducto(ProductoRequest productoRequest) {
        if (productoRequest == null) {
            throw new DatosInvalidosException("Falta el body del producto");
        }
        if (productoRequest.getNombre() == null || productoRequest.getNombre().isBlank()) {
            throw new DatosInvalidosException("El nombre del producto es obligatorio");
        }
        if (productoRequest.getDescripcion() == null || productoRequest.getDescripcion().isBlank()) {
            throw new DatosInvalidosException("La descripcion del producto es obligatoria");
        }
        verificarLargoDeLaDescripcion(productoRequest.getDescripcion());
        if (productoRequest.getCategoriaId() == null) {
            throw new DatosInvalidosException("Se requiere la categoriaId del producto");
        }
        if (productoRequest.getPrecio() < 0) {
            throw new DatosInvalidosException("El precio no puede ser negativo");
        }
        if (productoRequest.getStock() < 0) {
            throw new DatosInvalidosException("El stock no puede ser negativo");
        }
        Integer descuento = productoRequest.getDescuento();
        if (descuento != null && (descuento < 0 || descuento > 100)) {
            throw new DatosInvalidosException("El descuento tiene que ser un porcentaje entre 0 y 100");
        }
    }

    //La columna de la base guarda hasta 1000 caracteres: si no se valida aca, la base tira un 500.
    private void verificarLargoDeLaDescripcion(String descripcion) {
        if (descripcion.length() > MAX_DESCRIPCION) {
            throw new DatosInvalidosException("La descripcion no puede superar los " + MAX_DESCRIPCION + " caracteres");
        }
    }

    //Verifica que el producto sea propio o que el usuario sea ADMIN.
    private void verificarQueSeaSuProductoOAdmin(Producto producto, Usuario usuario) {
        if (usuario == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }
        if (usuario.getRole() == Role.ADMIN) {
            return;
        }
        Usuario publicador = producto.getUsuarioPublicador();
        boolean esSuProducto = publicador != null && usuario.getId().equals(publicador.getId());

        if (!esSuProducto) {
            throw new AccessDeniedException("Ese producto no es tuyo");
        }
    }
}
