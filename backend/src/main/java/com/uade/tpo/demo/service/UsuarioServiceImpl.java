package com.uade.tpo.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.entity.dto.UsuarioRequest;
import com.uade.tpo.demo.exceptions.ResourceNotFoundException;
import com.uade.tpo.demo.repository.UsuarioRepository;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    //Trae todos los usuarios.
    @Override
    public Page<Usuario> getUsuarios(Pageable pageable) {
        return usuarioRepository.findAll(pageable);
    }

    //Trae un usuario por id.
    @Override
    public Usuario getUsuarioById(Long userId) {
        return usuarioRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("un usuario", userId));
    }

    //Actualiza los datos del usuario.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public Usuario updateUsuario(Long userId, UsuarioRequest usuarioUpdateRequest) {
        Usuario usuario = usuarioRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("un usuario", userId));

        if (usuarioUpdateRequest.getContraseña() != null && !usuarioUpdateRequest.getContraseña().isBlank()) {
            //La contraseña se guarda encriptada.
            usuario.setContraseña(passwordEncoder.encode(usuarioUpdateRequest.getContraseña()));
        }

        if (usuarioUpdateRequest.getDireccion() != null && !usuarioUpdateRequest.getDireccion().isBlank()) {
            usuario.setDireccion(usuarioUpdateRequest.getDireccion());
        }

        return usuarioRepository.save(usuario);
    }

    //Da de baja o reactiva un usuario.
    @Transactional(rollbackFor = Throwable.class)
    @Override
    public Usuario softDeleteUsuario(Long userId, boolean autorizado) {
        Usuario usuario = usuarioRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("un usuario", userId));
        usuario.setAutorizado(autorizado);
        return usuarioRepository.save(usuario);
    }
}
