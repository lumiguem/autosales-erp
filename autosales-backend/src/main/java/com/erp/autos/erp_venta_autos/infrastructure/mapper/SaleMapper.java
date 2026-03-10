package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.Sale;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.SaleEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface SaleMapper {

    @Mapping(source = "car.id", target = "carId")
    @Mapping(source = "customer.id", target = "customerId")
    @Mapping(source = "usuario.id", target = "usuarioId")
    @Mapping(source = "quote.id", target = "quoteId")
    Sale toModel(SaleEntity entity);

    @Mapping(source = "carId", target = "car.id")
    @Mapping(source = "customerId", target = "customer.id")
    @Mapping(source = "usuarioId", target = "usuario.id")
    @Mapping(source = "quoteId", target = "quote.id")
    SaleEntity toEntity(Sale model);

    List<Sale> toModelList(List<SaleEntity> entities);
    List<SaleEntity> toEntityList(List<Sale> models);
}


