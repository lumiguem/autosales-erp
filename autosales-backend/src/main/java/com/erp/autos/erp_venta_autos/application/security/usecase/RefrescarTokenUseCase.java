package com.erp.autos.erp_venta_autos.application.security.usecase;


import com.erp.autos.erp_venta_autos.domain.security.exception.CredencialesInvalidasException;
import com.erp.autos.erp_venta_autos.domain.security.model.SeguridadModel;
import com.erp.autos.erp_venta_autos.domain.security.model.UsuarioModel;
import com.erp.autos.erp_venta_autos.domain.security.service.TokenService;
import com.erp.autos.erp_venta_autos.infrastructure.configuration.security.CustomUserDetails;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.security.service.CustomUserDetailsService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class RefrescarTokenUseCase {

    private final TokenService tokenService;
    private final CustomUserDetailsService userDetailsService;

    public SeguridadModel ejecutar(String refreshToken) {
        if (!tokenService.esTokenValido(refreshToken)) {
            log.warn("Intento de uso de refresh token inválido: {}", refreshToken);
            throw new CredencialesInvalidasException("Refresh token inválido o expirado");
        }
        String username = tokenService.extraerUsuario(refreshToken);
        return generarTokensDesdeUsername(username);
    }

    private SeguridadModel generarTokensDesdeUsername(String username) {
        CustomUserDetails userDetails = (CustomUserDetails) userDetailsService.loadUserByUsername(username);
        UsuarioModel usuario = userDetails.getUsuario();

        String accessToken = tokenService.generarTokenAcceso(usuario);
        String nuevoRefreshToken = tokenService.generarTokenRefresco(usuario);

        return SeguridadModel.builder()
                .token(accessToken)
                .refresh(nuevoRefreshToken)
                .userId(usuario.getId())
                .build();
    }
}
