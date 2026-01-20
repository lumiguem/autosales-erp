package com.erp.autos.erp_venta_autos.application.service;

import com.erp.autos.erp_venta_autos.domain.dto.UsuarioDTO;
import com.erp.autos.erp_venta_autos.domain.repository.UsuarioDTORepository;
import com.erp.autos.erp_venta_autos.domain.service.UsuarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UsuarioServiceImpl implements UsuarioService {


    private final UsuarioDTORepository usuarioDTORepository;

    @Override
    public Optional<UsuarioDTO> obtenerPorId(Long id) {
        return usuarioDTORepository.findById(id);
    }

    @Override
    public Optional<UsuarioDTO> obtenerPorUsername(String username) {
        return usuarioDTORepository.findByUsername(username);
    }

    @Override
    public List<UsuarioDTO> listarUsuarios() {
        return usuarioDTORepository.findAll();
    }

    @Override
    public UsuarioDTO crearOActualizar(UsuarioDTO usuarioDTO) {
        return usuarioDTORepository.save(usuarioDTO);
    }

    @Override
    public void eliminar(Long id) {
        usuarioDTORepository.deleteById(id);
    }
}
