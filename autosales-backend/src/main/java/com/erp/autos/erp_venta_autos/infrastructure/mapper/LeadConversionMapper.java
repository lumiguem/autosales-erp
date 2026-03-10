package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.LeadConversion;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadConversionEntity;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface LeadConversionMapper {
    LeadConversion toModel(LeadConversionEntity entity);
    LeadConversionEntity toEntity(LeadConversion model);
}
