package com.uade.tpo.demo.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

import com.uade.tpo.demo.entity.ImagenProducto;
import com.uade.tpo.demo.entity.Producto;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.entity.dto.ProductoRequest;

public interface ProductoService {

    //Busca productos usando filtros opcionales.
    public Page<Producto> buscarProductos(String nombre, Long categoriaId, Integer precioMin,
            Integer precioMax, Boolean disponibles, Pageable pageable);

    //Todas las publicaciones, incluidas las pausadas y sin stock. Solo ADMIN.
    public Page<Producto> getTodosLosProductos(Pageable pageable);

    //Trae los productos del usuario logueado.
    public Page<Producto> getMisProductos(Usuario usuario, Pageable pageable);

    //Trae un producto por id. Si esta pausado o sin stock, solo lo ve el publicador o un ADMIN.
    public Producto getProductById(Long id, Usuario usuario);

    //Crea un producto a nombre del usuario logueado.
    public Producto crearProducto(ProductoRequest productoRequest, Usuario usuario);

    //Agrega una foto al producto. Solo el publicador o ADMIN.
    public ImagenProducto agregarImagen(Long productoId, MultipartFile archivo, String nombre, Usuario usuario);

    //Cambia el stock del producto. Solo el publicador o ADMIN.
    public Producto cambiarStock(Long id, int stock, Usuario usuario);

    //Cambia el descuento del producto. Solo el publicador o ADMIN.
    public Producto cambiarDescuento(Long id, Integer descuento, Usuario usuario);

    //Cambia el precio del producto. Solo el publicador o ADMIN.
    public Producto cambiarPrecio(Long id, int precio, Usuario usuario);

    //Cambia la descripcion del producto. Solo el publicador o ADMIN.
    public Producto cambiarDescripcion(Long id, String descripcion, Usuario usuario);

    //Pausa o reactiva la publicacion sin tocar el stock. Solo el publicador o ADMIN.
    public Producto pausarProducto(Long id, boolean pausado, Usuario usuario);

    //Da de baja o reactiva el producto. Solo el publicador o ADMIN.
    public Producto softDeleteProducto(Long id, boolean enStock, Usuario usuario);
}
