package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.LeadStatusEvent;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadStatusEventEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface LeadStatusEventMapper {
    @Mapping(target = "leadId", source = "lead.id")
    LeadStatusEvent toModel(LeadStatusEventEntity entity);

    @Mapping(target = "lead", ignore = true)
    LeadStatusEventEntity toEntity(LeadStatusEvent model);
}
