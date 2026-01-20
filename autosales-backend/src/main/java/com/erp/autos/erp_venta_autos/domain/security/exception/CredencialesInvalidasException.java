package com.erp.autos.erp_venta_autos.domain.security.exception;

/**
 * Excepción de dominio para credenciales inválidas.
 */
public class CredencialesInvalidasException extends DominioException {
    public CredencialesInvalidasException(String mensaje) {
        super(mensaje);
    }
}
