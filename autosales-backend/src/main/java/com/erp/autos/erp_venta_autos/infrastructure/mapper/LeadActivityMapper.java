package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.LeadActivity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadActivityEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface LeadActivityMapper {

    @Mapping(target = "leadId", source = "lead.id")
    LeadActivity toModel(LeadActivityEntity entity);

    @Mapping(target = "lead", ignore = true)
    LeadActivityEntity toEntity(LeadActivity model);
}
