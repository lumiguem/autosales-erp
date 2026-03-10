package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.Brand;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.BrandEntity;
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
public class BrandMapperImpl implements BrandMapper {

    @Override
    public Brand toDomain(BrandEntity entity) {
        if ( entity == null ) {
            return null;
        }

        Brand.BrandBuilder brand = Brand.builder();

        brand.id( entity.getId() );
        brand.name( entity.getName() );

        return brand.build();
    }

    @Override
    public BrandEntity toEntity(Brand brand) {
        if ( brand == null ) {
            return null;
        }

        BrandEntity.BrandEntityBuilder brandEntity = BrandEntity.builder();

        brandEntity.id( brand.getId() );
        brandEntity.name( brand.getName() );

        return brandEntity.build();
    }

    @Override
    public List<Brand> toDomainList(List<BrandEntity> entities) {
        if ( entities == null ) {
            return null;
        }

        List<Brand> list = new ArrayList<Brand>( entities.size() );
        for ( BrandEntity brandEntity : entities ) {
            list.add( toDomain( brandEntity ) );
        }

        return list;
    }

    @Override
    public List<BrandEntity> toEntityList(List<Brand> brands) {
        if ( brands == null ) {
            return null;
        }

        List<BrandEntity> list = new ArrayList<BrandEntity>( brands.size() );
        for ( Brand brand : brands ) {
            list.add( toEntity( brand ) );
        }

        return list;
    }
}
