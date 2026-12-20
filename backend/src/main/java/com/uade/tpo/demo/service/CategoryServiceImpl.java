package com.uade.tpo.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.uade.tpo.demo.entity.Categoria;
import com.uade.tpo.demo.exceptions.CategoryDuplicateException;
import com.uade.tpo.demo.exceptions.DatosInvalidosException;
import com.uade.tpo.demo.exceptions.ResourceNotFoundException;
import com.uade.tpo.demo.repository.CategoryRepository;

@Service
public class CategoryServiceImpl implements CategoryService {

    @Autowired
    private CategoryRepository categoryRepository;

    //Trae todas las categorias.
    @Override
    public Page<Categoria> getCategories(Pageable pageable) {
        return categoryRepository.findAll(pageable);
    }

    //Trae una categoria por id.
    @Override
    public Categoria getCategoryById(Long categoryId) {
        return categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("una categoria", categoryId));
    }

    //Crea una categoria si no existe otra con el mismo nombre.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public Categoria createCategory(String nombre) throws CategoryDuplicateException {
        if (nombre == null || nombre.isBlank()) {
            throw new DatosInvalidosException("El nombre de la categoria es obligatorio");
        }
        //"Cerdo", " cerdo " y "CERDO" son la misma categoria.
        String nombreLimpio = nombre.trim();
        List<Categoria> categories = categoryRepository.findByNombreIgnoreCase(nombreLimpio);
        if (categories.isEmpty())
            return categoryRepository.save(new Categoria(nombreLimpio));
        throw new CategoryDuplicateException();
    }
}
