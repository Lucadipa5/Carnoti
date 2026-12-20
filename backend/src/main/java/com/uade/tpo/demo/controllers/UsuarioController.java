package com.uade.tpo.demo.controllers;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.uade.tpo.demo.entity.Role;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.entity.dto.UsuarioRequest;
import com.uade.tpo.demo.exceptions.DatosInvalidosException;
import com.uade.tpo.demo.service.UsuarioService;

@RestController
@RequestMapping("usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    //Trae todos los usuarios del programa. Solo para ADMIN.
    @GetMapping
    public ResponseEntity<Page<Usuario>> getUsuarios(@PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(usuarioService.getUsuarios(pageable));
    }

    //Devuelve los datos del usuario logueado. Sale del token, no hace falta id.
    @GetMapping("/yo")
    public ResponseEntity<Usuario> getMiUsuario(@AuthenticationPrincipal Usuario usuario) {
        return ResponseEntity.ok(usuario);
    }

    //Trae un usuario por su id.
    @GetMapping("/{userId}")
    public ResponseEntity<Usuario> getUsuarioById(@PathVariable Long userId) {
        return ResponseEntity.ok(usuarioService.getUsuarioById(userId));
    }

    //Actualiza los datos del usuario propio o de cualquier usuario si sos ADMIN.
    @PutMapping("/actualizarUsuario/{userId}")
    public ResponseEntity<Usuario> updateUsuario(@PathVariable Long userId,
            @RequestBody UsuarioRequest usuarioUpdateRequest,
            @AuthenticationPrincipal Usuario usuarioAutenticado) {

        // SecurityConfig solo pide rol USER para este endpoint. Sin este chequeo
        // cualquier usuario logueado podria cambiarle la contraseña a otro.
        verificarQueSeaSuPropioUsuarioOAdmin(userId, usuarioAutenticado);

        return ResponseEntity.ok(usuarioService.updateUsuario(userId, usuarioUpdateRequest));
    }

    //Da de baja o reactiva un usuario. Solo para ADMIN.
    @PatchMapping("/eliminarUsuario/{userId}")
    public ResponseEntity<Usuario> softDeleteUsuario(@PathVariable Long userId,
            @RequestBody Map<String, Boolean> payload) {
        Boolean autorizado = payload.get("autorizado");
        if (autorizado == null) {
            autorizado = false;
        }
        //Un ADMIN no puede dar de baja a otro ADMIN (ni a si mismo): asi nunca se quedan sin administradores.
        Usuario elegido = usuarioService.getUsuarioById(userId);
        if (!autorizado && elegido.getRole() == Role.ADMIN) {
            throw new DatosInvalidosException("No se puede dar de baja a un administrador");
        }
        return ResponseEntity.ok(usuarioService.softDeleteUsuario(userId, autorizado));
    }

    //Deja pasar solo si el usuario logueado es el dueño de ese id, o si es ADMIN.
    //En cualquier otro caso Spring Security responde 403.
    private void verificarQueSeaSuPropioUsuarioOAdmin(Long userId, Usuario usuarioAutenticado) {
        if (usuarioAutenticado == null) {
            throw new AccessDeniedException("No hay un usuario autenticado");
        }

        boolean esAdmin = usuarioAutenticado.getRole() == Role.ADMIN;
        boolean esSuPropioUsuario = userId.equals(usuarioAutenticado.getId());

        if (!esAdmin && !esSuPropioUsuario) {
            throw new AccessDeniedException("Solo podes modificar tu propio usuario");
        }
    }
}
