package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.Location;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LocationEntity;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-12-27T20:24:37-0500",
    comments = "version: 1.6.3, compiler: javac, environment: Java 23.0.1 (Oracle Corporation)"
)
@Component
public class LocationMapperImpl implements LocationMapper {

    @Override
    public Location toDomain(LocationEntity entity) {
        if ( entity == null ) {
            return null;
        }

        Location.LocationBuilder location = Location.builder();

        location.id( entity.getId() );
        location.sede( entity.getSede() );
        location.direccion( entity.getDireccion() );
        location.distrito( entity.getDistrito() );

        return location.build();
    }

    @Override
    public LocationEntity toEntity(Location location) {
        if ( location == null ) {
            return null;
        }

        LocationEntity.LocationEntityBuilder locationEntity = LocationEntity.builder();

        locationEntity.id( location.getId() );
        locationEntity.sede( location.getSede() );
        locationEntity.direccion( location.getDireccion() );
        locationEntity.distrito( location.getDistrito() );

        return locationEntity.build();
    }

    @Override
    public List<Location> toDomainList(List<LocationEntity> entities) {
        if ( entities == null ) {
            return null;
        }

        List<Location> list = new ArrayList<Location>( entities.size() );
        for ( LocationEntity locationEntity : entities ) {
            list.add( toDomain( locationEntity ) );
        }

        return list;
    }

    @Override
    public List<LocationEntity> toEntityList(List<Location> locations) {
        if ( locations == null ) {
            return null;
        }

        List<LocationEntity> list = new ArrayList<LocationEntity>( locations.size() );
        for ( Location location : locations ) {
            list.add( toEntity( location ) );
        }

        return list;
    }
}
