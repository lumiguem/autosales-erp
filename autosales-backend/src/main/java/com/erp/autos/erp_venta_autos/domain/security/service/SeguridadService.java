package com.erp.autos.erp_venta_autos.domain.security.service;


import com.erp.autos.erp_venta_autos.domain.security.model.SeguridadModel;

public interface SeguridadService {
    SeguridadModel autenticacion(String username, String password);

    SeguridadModel refrescar(String token);
}
