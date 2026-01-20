package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.dto.UsuarioDTO;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.security.entity.UsuarioEntity;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface UsuarioMapper {
    UsuarioDTO toDto(UsuarioEntity entity);
    UsuarioEntity toEntity(UsuarioDTO dto);
    List<UsuarioDTO> toDtoList(List<UsuarioEntity> entities);
}
