package com.uade.tpo.demo.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

// Se lanza cuando se intenta agregar al carrito o comprar mas unidades de las
// que hay en stock.
@ResponseStatus(code = HttpStatus.CONFLICT)
public class StockInsuficienteException extends RuntimeException {

    public StockInsuficienteException(String producto, int stockDisponible, long cantidadPedida) {
        super("Stock insuficiente de \"" + producto + "\": hay " + stockDisponible
                + " y se pidieron " + cantidadPedida);
    }
}
