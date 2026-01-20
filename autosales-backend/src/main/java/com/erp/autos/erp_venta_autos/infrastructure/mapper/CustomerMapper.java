package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.Customer;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.CustomerEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface CustomerMapper {
    @Mapping(source = "lastname", target = "lastname")
    @Mapping(source = "dni", target = "dni")
    @Mapping(source = "company", target = "company")
    Customer toModel(CustomerEntity entity);

    @Mapping(source = "lastname", target = "lastname")
    @Mapping(source = "dni", target = "dni")
    @Mapping(source = "company", target = "company")
    CustomerEntity toEntity(Customer model);
}

