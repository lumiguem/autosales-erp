package com.erp.autos.erp_venta_autos.application.security;


import com.erp.autos.erp_venta_autos.application.security.usecase.AutenticarUsuarioUseCase;
import com.erp.autos.erp_venta_autos.application.security.usecase.RefrescarTokenUseCase;
import com.erp.autos.erp_venta_autos.domain.security.model.SeguridadModel;
import com.erp.autos.erp_venta_autos.domain.security.service.SeguridadService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;


@Service
@RequiredArgsConstructor
public class SeguridadServiceImpl implements SeguridadService {

    private final AutenticarUsuarioUseCase autenticarUsuarioUseCase;
    private final RefrescarTokenUseCase refrescarTokenUseCase;

    @Override
    public SeguridadModel autenticacion(String username, String password) {
        return autenticarUsuarioUseCase.ejecutar(username, password);
    }

    @Override
    public SeguridadModel refrescar(String refreshToken) {
        return refrescarTokenUseCase.ejecutar(refreshToken);
    }
}
