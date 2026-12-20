package com.uade.tpo.demo.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.uade.tpo.demo.entity.Producto;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {

        //Trae los productos publicados por un usuario.
    Page<Producto> findByUsuarioPublicador_Id(Long usuarioId, Pageable pageable);

        //Busca productos aplicando los filtros recibidos. Los parametros son opcionales.
        //Es el catalogo publico: nunca trae los pausados, los que no tienen stock ni los de vendedores dados de baja.
    @Query(value = "select distinct p from Producto p left join p.categorias c left join p.usuarioPublicador u "
            + "where p.pausado = false and p.enStock = true and p.stock > 0 and (u is null or u.autorizado = true) and (:nombre is null or lower(p.nombre) like lower(concat('%', :nombre, '%'))) "
            + "and (:categoriaId is null or c.id = :categoriaId) "
            + "and (:precioMin is null or p.precio >= :precioMin) "
            + "and (:precioMax is null or p.precio <= :precioMax) "
            + "and (:disponibles is null or p.enStock = :disponibles)",
            countQuery = "select count(distinct p) from Producto p left join p.categorias c left join p.usuarioPublicador u "
                    + "where p.pausado = false and p.enStock = true and p.stock > 0 and (u is null or u.autorizado = true) and (:nombre is null or lower(p.nombre) like lower(concat('%', :nombre, '%'))) "
                    + "and (:categoriaId is null or c.id = :categoriaId) "
                    + "and (:precioMin is null or p.precio >= :precioMin) "
                    + "and (:precioMax is null or p.precio <= :precioMax) "
                    + "and (:disponibles is null or p.enStock = :disponibles)")
    Page<Producto> buscar(@Param("nombre") String nombre,
            @Param("categoriaId") Long categoriaId,
            @Param("precioMin") Integer precioMin,
            @Param("precioMax") Integer precioMax,
            @Param("disponibles") Boolean disponibles,
            Pageable pageable);
}
