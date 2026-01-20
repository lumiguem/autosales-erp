package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.Location;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LocationEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface LocationMapper {

    @Mapping(source = "id", target = "id")
    @Mapping(source = "sede", target = "sede")
    Location toDomain(LocationEntity entity);

    @Mapping(source = "id", target = "id")
    @Mapping(source = "sede", target = "sede")
    LocationEntity toEntity(Location location);

    List<Location> toDomainList(List<LocationEntity> entities);
    List<LocationEntity> toEntityList(List<Location> locations);
}
