package com.uade.tpo.demo.service;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.uade.tpo.demo.controllers.auth.AuthenticationRequest;
import com.uade.tpo.demo.controllers.auth.AuthenticationResponse;
import com.uade.tpo.demo.controllers.auth.RegisterRequest;
import com.uade.tpo.demo.controllers.config.JwtService;
import com.uade.tpo.demo.entity.Carrito;
import com.uade.tpo.demo.entity.Role;
import com.uade.tpo.demo.entity.Usuario;
import com.uade.tpo.demo.exceptions.DatosInvalidosException;
import com.uade.tpo.demo.exceptions.UsuarioDuplicateException;
import com.uade.tpo.demo.repository.CarritoRepository;
import com.uade.tpo.demo.repository.UsuarioRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

        private final UsuarioRepository repository;
        private final CarritoRepository carritoRepository;
        private final PasswordEncoder passwordEncoder;
        private final JwtService jwtService;
        private final AuthenticationManager authenticationManager;

        //Registra un usuario y crea su carrito.
        @Transactional(rollbackFor = Throwable.class)
        public AuthenticationResponse register(RegisterRequest request) throws UsuarioDuplicateException {

                validarDatosObligatorios(request);
                validarQueNoEsteRepetido(request);

                Usuario usuario = Usuario.builder()
                                .nombreUsuario(request.getNombreUsuario().trim())
                                .dni(request.getDni())
                                .nombre(request.getNombre())
                                .apellido(request.getApellido())
                                .email(request.getEmail().trim())
                                .direccion(request.getDireccion())
                                //La contraseña se guarda encriptada.
                                .contraseña(passwordEncoder.encode(request.getContraseña()))
                                //El registro es publico: nunca puede crear un ADMIN.
                                .role(Role.USER)
                                .build();

                Usuario usuarioGuardado = repository.save(usuario);

                //El usuario recien creado empieza con un carrito vacio.
                carritoRepository.save(new Carrito(usuarioGuardado));

                return AuthenticationResponse.builder()
                                .accessToken(jwtService.generateToken(usuarioGuardado))
                                .build();
        }

        public AuthenticationResponse authenticate(AuthenticationRequest request) {

                authenticationManager.authenticate(
                                new UsernamePasswordAuthenticationToken(
                                                request.getEmail(),
                                                request.getContraseña()));

                Usuario usuario = repository.findByEmail(request.getEmail())
                                .orElseThrow();

                return AuthenticationResponse.builder()
                                .accessToken(jwtService.generateToken(usuario))
                                .build();
        }

        //Valida los datos obligatorios del registro.
        private void validarDatosObligatorios(RegisterRequest request) {
                if (request.getNombreUsuario() == null || request.getNombreUsuario().isBlank()) {
                        throw new DatosInvalidosException("El nombre de usuario es obligatorio");
                }
                if (request.getEmail() == null || request.getEmail().isBlank()) {
                        throw new DatosInvalidosException("El email es obligatorio");
                }
                if (request.getContraseña() == null || request.getContraseña().isBlank()) {
                        throw new DatosInvalidosException("La contraseña es obligatoria");
                }
                if (request.getDni() == null) {
                        throw new DatosInvalidosException("El dni es obligatorio");
                }
                if (request.getDireccion() == null || request.getDireccion().isBlank()) {
                        throw new DatosInvalidosException("La direccion es obligatoria");
                }
        }

        //Verifica que el usuario no este repetido.
        private void validarQueNoEsteRepetido(RegisterRequest request) throws UsuarioDuplicateException {
                if (repository.findByNombreUsuario(request.getNombreUsuario().trim()).isPresent()) {
                        throw new UsuarioDuplicateException();
                }
                if (repository.findByEmail(request.getEmail().trim()).isPresent()) {
                        throw new UsuarioDuplicateException();
                }
                if (repository.findByDni(request.getDni()).isPresent()) {
                        throw new UsuarioDuplicateException();
                }
        }
}
