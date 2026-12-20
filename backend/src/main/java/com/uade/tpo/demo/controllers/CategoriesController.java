package com.uade.tpo.demo.controllers;

import java.net.URI;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.uade.tpo.demo.entity.Categoria;
import com.uade.tpo.demo.entity.dto.CategoriaRequest;
import com.uade.tpo.demo.exceptions.CategoryDuplicateException;
import com.uade.tpo.demo.service.CategoryService;

@RestController
@RequestMapping("categorias")
public class CategoriesController {

    @Autowired
    private CategoryService categoryService;

    //Trae todas las categorias del programa.
    @GetMapping
    public ResponseEntity<Page<Categoria>> getCategories(@PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(categoryService.getCategories(pageable));
    }

    //Trae una categoria por su id.
    @GetMapping("/{categoryId}")
    public ResponseEntity<Categoria> getCategoryById(@PathVariable Long categoryId) {
        return ResponseEntity.ok(categoryService.getCategoryById(categoryId));
    }

    //Genera una categoria nueva. Solo para ADMIN.
    @PostMapping("/generarCategoria")
    public ResponseEntity<Object> createCategory(@RequestBody CategoriaRequest categoryRequest)
            throws CategoryDuplicateException {
        Categoria result = categoryService.createCategory(categoryRequest.getNombre());
        return ResponseEntity.created(URI.create("/categorias/" + result.getId().toString())).body(result);
    }
}
