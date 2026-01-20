package com.erp.autos.erp_venta_autos.domain.security.service;

import com.erp.autos.erp_venta_autos.domain.security.model.UsuarioModel;

public interface TokenService {
    String generarTokenAcceso(UsuarioModel usuario);

    String generarTokenRefresco(UsuarioModel usuario);

    String extraerUsuario(String token);

    boolean esTokenValido(String token);
}
