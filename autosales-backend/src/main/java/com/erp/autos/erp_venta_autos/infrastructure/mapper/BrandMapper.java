package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.Brand;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.BrandEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface BrandMapper {

    @Mapping(source = "id", target = "id")
    @Mapping(source = "name", target = "name")
    Brand toDomain(BrandEntity entity);

    @Mapping(source = "id", target = "id")
    @Mapping(source = "name", target = "name")
    BrandEntity toEntity(Brand brand);

    List<Brand> toDomainList(List<BrandEntity> entities);
    List<BrandEntity> toEntityList(List<Brand> brands);
}

