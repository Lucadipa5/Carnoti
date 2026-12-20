package com.uade.tpo.demo.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.uade.tpo.demo.entity.Categoria;
import com.uade.tpo.demo.exceptions.CategoryDuplicateException;

public interface CategoryService {
    //Trae todas las categorias.
    public Page<Categoria> getCategories(Pageable pageable);

    //Trae una categoria por id.
    public Categoria getCategoryById(Long categoryId);

    //Crea una categoria nueva.
    public Categoria createCategory(String nombre) throws CategoryDuplicateException;
}
