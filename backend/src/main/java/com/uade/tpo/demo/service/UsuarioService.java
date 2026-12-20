package com.uade.tpo.demo.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.entity.dto.UsuarioRequest;

public interface UsuarioService {
    //Trae todos los usuarios.
    public Page<Usuario> getUsuarios(Pageable pageable);

    //Trae un usuario por id.
    public Usuario getUsuarioById(Long userId);

    //Actualiza los datos del usuario.
    public Usuario updateUsuario(Long userId, UsuarioRequest usuarioRequest);

    //Da de baja o reactiva un usuario.
    public Usuario softDeleteUsuario(Long userId, boolean autorizado);
}
