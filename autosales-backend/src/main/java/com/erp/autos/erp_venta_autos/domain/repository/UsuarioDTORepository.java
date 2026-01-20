package com.erp.autos.erp_venta_autos.domain.repository;

import com.erp.autos.erp_venta_autos.domain.dto.UsuarioDTO;

import java.util.List;
import java.util.Optional;

public interface UsuarioDTORepository {
    Optional<UsuarioDTO> findById(Long id);
    Optional<UsuarioDTO> findByUsername(String username);
    List<UsuarioDTO> findAll();
    UsuarioDTO save(UsuarioDTO usuarioDTO);
    void deleteById(Long id);
}
