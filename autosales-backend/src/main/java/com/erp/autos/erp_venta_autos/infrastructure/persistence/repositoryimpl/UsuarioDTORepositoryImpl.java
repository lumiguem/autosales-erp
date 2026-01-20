package com.erp.autos.erp_venta_autos.infrastructure.persistence.repositoryimpl;

import com.erp.autos.erp_venta_autos.domain.dto.UsuarioDTO;
import com.erp.autos.erp_venta_autos.domain.repository.UsuarioDTORepository;
import com.erp.autos.erp_venta_autos.infrastructure.mapper.UsuarioMapper;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.JpaUsuarioRepository;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.security.entity.UsuarioEntity;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class UsuarioDTORepositoryImpl implements UsuarioDTORepository {

    private final JpaUsuarioRepository jpaUsuarioRepository;
    private final UsuarioMapper usuarioMapper;

    @Override
    public Optional<UsuarioDTO> findById(Long id) {
        return jpaUsuarioRepository.findById(id).map(usuarioMapper::toDto);
    }

    @Override
    public Optional<UsuarioDTO> findByUsername(String username) {
        return jpaUsuarioRepository.findByUsername(username).map(usuarioMapper::toDto);
    }

    @Override
    public List<UsuarioDTO> findAll() {
        return usuarioMapper.toDtoList(jpaUsuarioRepository.findAll());

    }

    @Override
    public UsuarioDTO save(UsuarioDTO usuarioDTO) {
        UsuarioEntity entity = usuarioMapper.toEntity(usuarioDTO);
        UsuarioEntity saved = jpaUsuarioRepository.save(entity);
        return usuarioMapper.toDto(saved);
    }

    @Override
    public void deleteById(Long id) {
        jpaUsuarioRepository.deleteById(id);

    }
}
