package com.uade.tpo.demo.controllers.auth;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

//Se pide al momento de registrar:
//Obligatorios: nombreUsuario, email, contraseña, dni y direccion.
//Opcionales: nombre y apellido. La cuenta siempre se crea como USER: un ADMIN se asigna a mano en la base.
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {

    private String nombreUsuario;
    private Long dni;
    private String nombre;
    private String apellido;
    private String email;
    private String contraseña;
    private String direccion;
}
