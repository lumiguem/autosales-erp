package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.dto.CarDetailDTO;
import com.erp.autos.erp_venta_autos.domain.model.Car;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.BrandEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.CarEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LocationEntity;
import java.math.BigDecimal;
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
public class CarMapperImpl implements CarMapper {

    @Override
    public Car toDomain(CarEntity entity) {
        if ( entity == null ) {
            return null;
        }

        Car.CarBuilder car = Car.builder();

        car.brandId( entityBrandId( entity ) );
        if ( entity.getPrice() != null ) {
            car.price( entity.getPrice().doubleValue() );
        }
        car.color( entity.getColor() );
        car.image( entity.getImage() );
        car.mileage( entity.getMileage() );
        car.locationId( entityLocationId( entity ) );
        car.id( entity.getId() );
        car.model( entity.getModel() );
        car.year( entity.getYear() );
        car.vin( entity.getVin() );
        car.status( entity.getStatus() );

        return car.build();
    }

    @Override
    public CarEntity toEntity(Car car) {
        if ( car == null ) {
            return null;
        }

        CarEntity.CarEntityBuilder carEntity = CarEntity.builder();

        carEntity.brand( carToBrandEntity( car ) );
        carEntity.location( carToLocationEntity( car ) );
        if ( car.getPrice() != null ) {
            carEntity.price( BigDecimal.valueOf( car.getPrice() ) );
        }
        carEntity.color( car.getColor() );
        carEntity.mileage( car.getMileage() );
        carEntity.image( car.getImage() );
        carEntity.id( car.getId() );
        carEntity.model( car.getModel() );
        carEntity.year( car.getYear() );
        carEntity.vin( car.getVin() );
        carEntity.status( car.getStatus() );

        return carEntity.build();
    }

    @Override
    public CarDetailDTO toDetailDTO(Car car) {
        if ( car == null ) {
            return null;
        }

        CarDetailDTO.CarDetailDTOBuilder carDetailDTO = CarDetailDTO.builder();

        carDetailDTO.id( car.getId() );
        carDetailDTO.model( car.getModel() );
        carDetailDTO.year( car.getYear() );
        carDetailDTO.vin( car.getVin() );
        if ( car.getPrice() != null ) {
            carDetailDTO.price( BigDecimal.valueOf( car.getPrice() ) );
        }
        carDetailDTO.color( car.getColor() );
        carDetailDTO.mileage( car.getMileage() );
        carDetailDTO.brandId( car.getBrandId() );
        carDetailDTO.image( car.getImage() );
        carDetailDTO.locationId( car.getLocationId() );
        carDetailDTO.status( car.getStatus() );

        return carDetailDTO.build();
    }

    @Override
    public List<Car> toDomainList(List<CarEntity> entities) {
        if ( entities == null ) {
            return null;
        }

        List<Car> list = new ArrayList<Car>( entities.size() );
        for ( CarEntity carEntity : entities ) {
            list.add( toDomain( carEntity ) );
        }

        return list;
    }

    private Integer entityBrandId(CarEntity carEntity) {
        BrandEntity brand = carEntity.getBrand();
        if ( brand == null ) {
            return null;
        }
        return brand.getId();
    }

    private Integer entityLocationId(CarEntity carEntity) {
        LocationEntity location = carEntity.getLocation();
        if ( location == null ) {
            return null;
        }
        return location.getId();
    }

    protected BrandEntity carToBrandEntity(Car car) {
        if ( car == null ) {
            return null;
        }

        BrandEntity.BrandEntityBuilder brandEntity = BrandEntity.builder();

        brandEntity.id( car.getBrandId() );

        return brandEntity.build();
    }

    protected LocationEntity carToLocationEntity(Car car) {
        if ( car == null ) {
            return null;
        }

        LocationEntity.LocationEntityBuilder locationEntity = LocationEntity.builder();

        locationEntity.id( car.getLocationId() );

        return locationEntity.build();
    }
}
