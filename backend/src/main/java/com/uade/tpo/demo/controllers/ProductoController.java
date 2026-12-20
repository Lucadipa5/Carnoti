package com.uade.tpo.demo.controllers;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.uade.tpo.demo.entity.ImagenProducto;
import com.uade.tpo.demo.entity.Producto;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.entity.dto.ProductoRequest;
import com.uade.tpo.demo.service.ProductoService;

@RestController
@RequestMapping("productos")
public class ProductoController {

    @Autowired
    private ProductoService productoService;

    //Trae todos los productos del programa, con filtros opcionales.
    @GetMapping
    public ResponseEntity<Page<Producto>> getProducts(
            @RequestParam(required = false) String nombre,
            @RequestParam(required = false) Long categoriaId,
            @RequestParam(required = false) Integer precioMin,
            @RequestParam(required = false) Integer precioMax,
            @RequestParam(required = false) Boolean disponibles,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(
                productoService.buscarProductos(nombre, categoriaId, precioMin, precioMax, disponibles, pageable));
    }

    //Atajo de /productos?disponibles=true: deja solo los que tienen stock.
    @GetMapping("/disponibles")
    public ResponseEntity<Page<Producto>> getProductsDisponibles(@PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(
                productoService.buscarProductos(null, null, null, null, true, pageable));
    }

    //El catalogo propio del vendedor, para administrar sus publicaciones.
    @GetMapping("/mis-productos")
    public ResponseEntity<Page<Producto>> getMisProductos(@AuthenticationPrincipal Usuario usuario,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(productoService.getMisProductos(usuario, pageable));
    }

    //Todas las publicaciones, incluidas las pausadas y sin stock, para el panel de ADMIN.
    @GetMapping("/todos")
    public ResponseEntity<Page<Producto>> getTodosLosProductos(@PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(productoService.getTodosLosProductos(pageable));
    }

    //Trae un producto por su id. Es publico, pero si esta pausado o sin stock
    //solo lo ve el publicador (o un ADMIN); para el resto da 404.
    @GetMapping("/{productId}")
    public ResponseEntity<Producto> getProductById(@PathVariable Long productId,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(productoService.getProductById(productId, usuario));
    }

    // El producto queda publicado a nombre del usuario del token.
    @PostMapping("/generarProducto")
    public ResponseEntity<Producto> generarProducto(@RequestBody ProductoRequest productoRequest,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(productoService.crearProducto(productoRequest, usuario));
    }

    // Sube una foto del producto. El request es multipart/form-data y el campo
    // del archivo se llama "image". Para varias fotos, se llama varias veces.
    // Opcionalmente se puede mandar un campo de texto "nombre" para etiquetar
    // la foto ("frente", "etiqueta"). No se usa el nombre del archivo.
    @PostMapping(value = "/{id}/imagenes", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ImagenProducto> agregarImagen(@PathVariable Long id,
            @RequestParam("image") MultipartFile image,
            @RequestParam(value = "nombre", required = false) String nombre,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(productoService.agregarImagen(id, image, nombre, usuario));
    }

    // Solo el publicador (o un ADMIN) puede cambiar el stock.
    @PutMapping("/cambiarStock/{id}")
    public ResponseEntity<Producto> cambiarStock(@PathVariable Long id,
            @RequestBody ProductoRequest productoRequest,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(productoService.cambiarStock(id, productoRequest.getStock(), usuario));
    }

    // Solo el publicador (o un ADMIN) puede poner o sacar el descuento.
    @PutMapping("/cambiarDescuento/{id}")
    public ResponseEntity<Producto> cambiarDescuento(@PathVariable Long id,
            @RequestBody ProductoRequest productoRequest,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(productoService.cambiarDescuento(id, productoRequest.getDescuento(), usuario));
    }

    // Solo el publicador (o un ADMIN) puede cambiar el precio.
    @PutMapping("/cambiarPrecio/{id}")
    public ResponseEntity<Producto> cambiarPrecio(@PathVariable Long id,
            @RequestBody ProductoRequest productoRequest,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(productoService.cambiarPrecio(id, productoRequest.getPrecio(), usuario));
    }

    // Solo el publicador (o un ADMIN) puede cambiar la descripcion.
    @PutMapping("/cambiarDescripcion/{id}")
    public ResponseEntity<Producto> cambiarDescripcion(@PathVariable Long id,
            @RequestBody ProductoRequest productoRequest,
            @AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(productoService.cambiarDescripcion(id, productoRequest.getDescripcion(), usuario));
    }

    //Pausa o reactiva la publicacion. Mientras esta pausada no aparece en el catalogo.
    //Solo el publicador (o un ADMIN) puede pausarla.
    @PatchMapping("/pausarProducto/{id}")
    public ResponseEntity<Producto> pausarProducto(@PathVariable Long id,
            @RequestBody Map<String, Boolean> payload,
            @AuthenticationPrincipal Usuario usuario) {
        Boolean pausado = payload.get("pausado");
        if (pausado == null) {
            pausado = true;
        }
        return ResponseEntity.ok(productoService.pausarProducto(id, pausado, usuario));
    }

    //Da de baja o reactiva un producto publicado por el usuario.
    //Solo el publicador (o un ADMIN) puede dar de baja el producto.
    @PatchMapping("/eliminarProducto/{id}")
    public ResponseEntity<Producto> softDeleteProducto(@PathVariable Long id,
            @RequestBody Map<String, Boolean> payload,
            @AuthenticationPrincipal Usuario usuario) {
        Boolean enStock = payload.get("enStock");
        if (enStock == null) {
            enStock = false;
        }
        return ResponseEntity.ok(productoService.softDeleteProducto(id, enStock, usuario));
    }
}
