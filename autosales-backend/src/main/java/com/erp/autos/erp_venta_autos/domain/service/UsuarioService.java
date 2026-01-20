package com.erp.autos.erp_venta_autos.domain.service;

import com.erp.autos.erp_venta_autos.domain.dto.UsuarioDTO;

import java.util.List;
import java.util.Optional;

public interface UsuarioService {
    Optional<UsuarioDTO> obtenerPorId(Long id);
    Optional<UsuarioDTO> obtenerPorUsername(String username);
    List<UsuarioDTO> listarUsuarios();
    UsuarioDTO crearOActualizar(UsuarioDTO usuarioDTO);
    void eliminar(Long id);
}
