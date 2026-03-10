package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.dto.UsuarioDTO;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.security.entity.UsuarioEntity;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-02-21T15:26:03-0500",
    comments = "version: 1.6.3, compiler: javac, environment: Java 23.0.1 (Oracle Corporation)"
)
@Component
public class UsuarioMapperImpl implements UsuarioMapper {

    @Override
    public UsuarioDTO toDto(UsuarioEntity entity) {
        if ( entity == null ) {
            return null;
        }

        UsuarioDTO.UsuarioDTOBuilder usuarioDTO = UsuarioDTO.builder();

        usuarioDTO.id( entity.getId() );
        usuarioDTO.username( entity.getUsername() );
        usuarioDTO.email( entity.getEmail() );
        usuarioDTO.nombre( entity.getNombre() );
        usuarioDTO.apellido( entity.getApellido() );
        usuarioDTO.fotoUrl( entity.getFotoUrl() );

        return usuarioDTO.build();
    }

    @Override
    public UsuarioEntity toEntity(UsuarioDTO dto) {
        if ( dto == null ) {
            return null;
        }

        UsuarioEntity.UsuarioEntityBuilder usuarioEntity = UsuarioEntity.builder();

        usuarioEntity.id( dto.getId() );
        usuarioEntity.username( dto.getUsername() );
        usuarioEntity.email( dto.getEmail() );
        usuarioEntity.nombre( dto.getNombre() );
        usuarioEntity.apellido( dto.getApellido() );
        usuarioEntity.fotoUrl( dto.getFotoUrl() );

        return usuarioEntity.build();
    }

    @Override
    public List<UsuarioDTO> toDtoList(List<UsuarioEntity> entities) {
        if ( entities == null ) {
            return null;
        }

        List<UsuarioDTO> list = new ArrayList<UsuarioDTO>( entities.size() );
        for ( UsuarioEntity usuarioEntity : entities ) {
            list.add( toDto( usuarioEntity ) );
        }

        return list;
    }
}
