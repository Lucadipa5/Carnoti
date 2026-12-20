package com.uade.tpo.demo.controllers.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import static org.springframework.security.config.http.SessionCreationPolicy.STATELESS;

import lombok.RequiredArgsConstructor;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

        private final JwtAuthenticationFilter jwtAuthFilter;
        private final AuthenticationProvider authenticationProvider;

        //Los permisos van en orden de mas especifico a mas generico. Si no, los mas genericos tapan a los mas especificos.
        //Igual, hicimos que un admin sea un usuario también, así que puede hacer todo
        @Bean
        public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
                http
                        .csrf(AbstractHttpConfigurer::disable)
                        // Usa CorsConfig: responde el preflight OPTIONS sin pedir token
                        .cors(Customizer.withDefaults())
                        .authorizeHttpRequests(req -> req

                                // PUBLICO
                                .requestMatchers("/api/v1/auth/**").permitAll()
                                .requestMatchers("/error/**").permitAll()

                                // El catalogo propio del vendedor y el completo del ADMIN. Van ANTES de la vidriera
                                .requestMatchers(HttpMethod.GET, "/productos/mis-productos").hasRole("USER")
                                .requestMatchers(HttpMethod.GET, "/productos/todos").hasRole("ADMIN")

                                // La vidriera: cualquiera puede mirar el catalogo
                                .requestMatchers(HttpMethod.GET, "/productos", "/productos/*").permitAll()
                                .requestMatchers(HttpMethod.GET, "/categorias", "/categorias/*").permitAll()

                                // Las cosas pripias del usuario logueado, que no son publicas, las puede revisar el USER
                                // Los datos del propio usuario logueado (salen del token, no de un id)
                                .requestMatchers(HttpMethod.GET, "/usuarios/yo").hasRole("USER")
                                .requestMatchers(HttpMethod.GET, "/pedidos/mis-pedidos").hasRole("USER")
                                .requestMatchers(HttpMethod.GET, "/factura/mis-facturas").hasRole("USER")
                                .requestMatchers(HttpMethod.GET, "/pago/mis-pagos").hasRole("USER")
                                .requestMatchers(HttpMethod.GET, "/envio/mis-envios").hasRole("USER")
                                .requestMatchers(HttpMethod.GET, "/carritos/mi-carrito").hasRole("USER")
                                .requestMatchers(HttpMethod.GET, "/detallesCarrito/mis-items").hasRole("USER")
                                .requestMatchers(HttpMethod.GET, "/detallesPedido/mis-detalles").hasRole("USER")

                                // Listados globales los puede revisar el ADMIN
                                .requestMatchers(HttpMethod.GET, "/pedidos").hasRole("ADMIN")
                                .requestMatchers(HttpMethod.GET, "/factura").hasRole("ADMIN")
                                .requestMatchers(HttpMethod.GET, "/pago").hasRole("ADMIN")
                                .requestMatchers(HttpMethod.GET, "/envio").hasRole("ADMIN")
                                .requestMatchers(HttpMethod.GET, "/carritos").hasRole("ADMIN")
                                .requestMatchers(HttpMethod.GET, "/detallesCarrito").hasRole("ADMIN")
                                .requestMatchers(HttpMethod.GET, "/detallesPedido").hasRole("ADMIN")

                                // Gestion de usuarios, propio del Administrador.
                                // Va DESPUES de /usuarios/yo para que ese quede accesible al USER.
                                .requestMatchers(HttpMethod.GET, "/usuarios", "/usuarios/*").hasRole("ADMIN")
                                .requestMatchers(HttpMethod.PATCH, "/usuarios/eliminarUsuario/**").hasRole("ADMIN")

                                .requestMatchers(HttpMethod.POST, "/categorias/generarCategoria").hasRole("ADMIN")

                                // Registrar como enviado un producto, propio del Administrador
                                .requestMatchers(HttpMethod.PUT, "/envio/actualizarEnvio/**").hasRole("ADMIN")

                                //  ---------------------------------------------------------------------
                                //                                USER
                                //  ---------------------------------------------------------------------

                                // Publicar y mantener sus productos
                                .requestMatchers(HttpMethod.POST, "/productos/generarProducto").hasRole("USER")
                                .requestMatchers(HttpMethod.POST, "/productos/*/imagenes").hasRole("USER")
                                .requestMatchers(HttpMethod.PUT, "/productos/cambiarStock/**").hasRole("USER")
                                .requestMatchers(HttpMethod.PUT, "/productos/cambiarDescuento/**").hasRole("USER")
                                .requestMatchers(HttpMethod.PUT, "/productos/cambiarPrecio/**").hasRole("USER")
                                .requestMatchers(HttpMethod.PUT, "/productos/cambiarDescripcion/**").hasRole("USER")
                                .requestMatchers(HttpMethod.PATCH, "/productos/pausarProducto/**").hasRole("USER")
                                .requestMatchers(HttpMethod.PATCH, "/productos/eliminarProducto/**").hasRole("USER")

                                // Editar su perfil
                                .requestMatchers(HttpMethod.PUT, "/usuarios/actualizarUsuario/**").hasRole("USER")

                                // Circuito de compra
                                .requestMatchers("/carritos/**").hasRole("USER")
                                .requestMatchers("/detallesCarrito/**").hasRole("USER")
                                .requestMatchers("/pedidos/**").hasRole("USER")
                                .requestMatchers("/detallesPedido/**").hasRole("USER")
                                .requestMatchers("/factura/**").hasRole("USER")
                                .requestMatchers("/pago/**").hasRole("USER")
                                .requestMatchers("/envio/**").hasRole("USER")

                                .anyRequest().authenticated())

                        .sessionManagement(session -> session.sessionCreationPolicy(STATELESS))
                        .authenticationProvider(authenticationProvider)
                        .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

                return http.build();
        }
}
