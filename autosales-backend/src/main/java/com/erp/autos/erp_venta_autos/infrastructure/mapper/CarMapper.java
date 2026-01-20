package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.dto.CarDetailDTO;
import com.erp.autos.erp_venta_autos.domain.model.Car;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.CarEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface CarMapper {


    @Mapping(source = "brand.id", target = "brandId")
    @Mapping(source = "price", target = "price") // BigDecimal → Double
    @Mapping(source = "color", target = "color") // forzar color
    @Mapping(source = "image", target = "image")
    @Mapping(source = "mileage", target = "mileage")
    @Mapping(source = "location.id", target = "locationId")
    Car toDomain(CarEntity entity);

    @Mapping(source = "brandId", target = "brand.id")
    @Mapping(source = "price", target = "price") // Double → BigDecimal
    @Mapping(source = "color", target = "color")
    @Mapping(source = "mileage", target = "mileage")
    @Mapping(source = "image", target = "image")
    @Mapping(source = "locationId", target = "location.id")
    CarEntity toEntity(Car car);

    CarDetailDTO toDetailDTO(Car car);

    List<Car> toDomainList(List<CarEntity> entities);
}

