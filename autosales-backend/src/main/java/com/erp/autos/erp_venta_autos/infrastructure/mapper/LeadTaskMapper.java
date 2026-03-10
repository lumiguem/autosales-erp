package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.LeadTask;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadTaskEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface LeadTaskMapper {
    @Mapping(target = "leadId", source = "lead.id")
    LeadTask toModel(LeadTaskEntity entity);

    @Mapping(target = "lead", ignore = true)
    LeadTaskEntity toEntity(LeadTask model);
}
