package com.uade.tpo.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.uade.tpo.demo.entity.Categoria;

@Repository
public interface CategoryRepository extends JpaRepository<Categoria, Long> {

    //Para que no se dupliquen categorias que solo difieren en mayusculas.
    List<Categoria> findByNombreIgnoreCase(String nombre);
}
