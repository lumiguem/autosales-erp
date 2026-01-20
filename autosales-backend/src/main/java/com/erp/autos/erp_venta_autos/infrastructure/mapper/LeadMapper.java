package com.erp.autos.erp_venta_autos.infrastructure.mapper;


import com.erp.autos.erp_venta_autos.domain.model.Lead;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadEntity;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface LeadMapper {

    Lead toModel(LeadEntity entity);
    LeadEntity toEntity(Lead model);
}
