package com.uade.tpo.demo.exceptions;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.dao.ConcurrencyFailureException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.AccountStatusException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.multipart.MaxUploadSizeExceededException;

//Todos los errores conocidos se devuelven como { "mensaje": "..." } para que el front
//le muestre al usuario por que fallo, en vez de un mensaje generico.
@RestControllerAdvice
public class ManejadorDeErrores {

    private ResponseEntity<Map<String, String>> responder(HttpStatus estado, String mensaje) {
        return ResponseEntity.status(estado).body(Map.of("mensaje", mensaje));
    }

    @ExceptionHandler(DatosInvalidosException.class)
    public ResponseEntity<Map<String, String>> datosInvalidos(DatosInvalidosException e) {
        return responder(HttpStatus.BAD_REQUEST, e.getMessage());
    }

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<Map<String, String>> noEncontrado(ResourceNotFoundException e) {
        return responder(HttpStatus.NOT_FOUND, e.getMessage());
    }

    @ExceptionHandler(StockInsuficienteException.class)
    public ResponseEntity<Map<String, String>> stockInsuficiente(StockInsuficienteException e) {
        return responder(HttpStatus.CONFLICT, e.getMessage());
    }

    //Dos compras tocaron el mismo producto a la vez: la segunda se rechaza para no vender de mas.
    //Cubre el control por @Version y los bloqueos que detecta MySQL (deadlock).
    @ExceptionHandler(ConcurrencyFailureException.class)
    public ResponseEntity<Map<String, String>> compraSimultanea(ConcurrencyFailureException e) {
        return responder(HttpStatus.CONFLICT, "El stock cambio mientras confirmabas. Revisa tu carrito e intenta de nuevo");
    }

    //Limite configurado en application.properties (spring.servlet.multipart.max-file-size).
    @ExceptionHandler(MaxUploadSizeExceededException.class)
    public ResponseEntity<Map<String, String>> archivoMuyGrande(MaxUploadSizeExceededException e) {
        return responder(HttpStatus.BAD_REQUEST, "La foto supera el tamaño maximo de 10 MB");
    }

    @ExceptionHandler(UsuarioDuplicateException.class)
    public ResponseEntity<Map<String, String>> usuarioDuplicado(UsuarioDuplicateException e) {
        return responder(HttpStatus.BAD_REQUEST, "Ya existe una cuenta con ese nombre de usuario, email o DNI");
    }

    @ExceptionHandler(CategoryDuplicateException.class)
    public ResponseEntity<Map<String, String>> categoriaDuplicada(CategoryDuplicateException e) {
        return responder(HttpStatus.BAD_REQUEST, "Esa categoria ya existe");
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<Map<String, String>> accesoDenegado(AccessDeniedException e) {
        return responder(HttpStatus.FORBIDDEN, e.getMessage());
    }

    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<Map<String, String>> credencialesInvalidas(BadCredentialsException e) {
        return responder(HttpStatus.UNAUTHORIZED, "Email o contraseña incorrectos");
    }

    //Cuenta deshabilitada por un ADMIN (autorizado = false).
    @ExceptionHandler(AccountStatusException.class)
    public ResponseEntity<Map<String, String>> cuentaDeshabilitada(AccountStatusException e) {
        return responder(HttpStatus.FORBIDDEN, "Tu cuenta esta deshabilitada");
    }
}
