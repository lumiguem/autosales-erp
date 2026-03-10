package com.erp.autos.erp_venta_autos.presentation.seguridad.controller;


import com.erp.autos.erp_venta_autos.domain.security.model.SeguridadModel;
import com.erp.autos.erp_venta_autos.domain.security.service.SeguridadService;
import com.erp.autos.erp_venta_autos.infrastructure.configuration.security.JwtProperties;
import com.erp.autos.erp_venta_autos.presentation.seguridad.dto.LoginRequestDto;
import com.erp.autos.erp_venta_autos.presentation.seguridad.dto.LoginResponseDto;
import com.erp.autos.erp_venta_autos.presentation.seguridad.dto.RefreshTokenRequestDto;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Duration;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping({"/api/auth", "/public/api/auth"})
public class AuthController {

    private final JwtProperties jwtProperties;
    private final SeguridadService seguridadService;

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDto> login(@Valid @RequestBody LoginRequestDto request) {
        SeguridadModel seguridad = seguridadService.autenticacion(request.getUsername(), request.getPassword());
        return ResponseEntity.ok(
                buildLoginResponse(
                        seguridad.getToken(),
                        seguridad.getRefresh(),
                        seguridad.getUserId()
                )
        );
    }

    @PostMapping("/refresh")
    public ResponseEntity<LoginResponseDto> refresh(@Valid @RequestBody RefreshTokenRequestDto request) {
        SeguridadModel seguridad = seguridadService.refrescar(request.getRefreshToken());
        return ResponseEntity.ok(
                buildLoginResponse(
                        seguridad.getToken(),
                        seguridad.getRefresh(),
                        seguridad.getUserId()
                )
        );
    }

    private LoginResponseDto buildLoginResponse(String accessToken, String refreshToken, Long userId) {
        long accessTtlSeconds = Duration.ofMillis(jwtProperties.getAccessTokenExpiration()).toSeconds();
        return new LoginResponseDto(accessToken, refreshToken, accessTtlSeconds, userId);
    }
}

