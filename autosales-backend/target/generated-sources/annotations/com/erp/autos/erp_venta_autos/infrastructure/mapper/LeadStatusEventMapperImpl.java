package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.LeadStatusEvent;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadStatusEventEntity;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-02-21T15:26:03-0500",
    comments = "version: 1.6.3, compiler: javac, environment: Java 23.0.1 (Oracle Corporation)"
)
@Component
public class LeadStatusEventMapperImpl implements LeadStatusEventMapper {

    @Override
    public LeadStatusEvent toModel(LeadStatusEventEntity entity) {
        if ( entity == null ) {
            return null;
        }

        LeadStatusEvent.LeadStatusEventBuilder leadStatusEvent = LeadStatusEvent.builder();

        leadStatusEvent.leadId( entityLeadId( entity ) );
        leadStatusEvent.id( entity.getId() );
        leadStatusEvent.fromStatus( entity.getFromStatus() );
        leadStatusEvent.toStatus( entity.getToStatus() );
        leadStatusEvent.createdAt( entity.getCreatedAt() );

        return leadStatusEvent.build();
    }

    @Override
    public LeadStatusEventEntity toEntity(LeadStatusEvent model) {
        if ( model == null ) {
            return null;
        }

        LeadStatusEventEntity.LeadStatusEventEntityBuilder leadStatusEventEntity = LeadStatusEventEntity.builder();

        leadStatusEventEntity.id( model.getId() );
        leadStatusEventEntity.fromStatus( model.getFromStatus() );
        leadStatusEventEntity.toStatus( model.getToStatus() );
        leadStatusEventEntity.createdAt( model.getCreatedAt() );

        return leadStatusEventEntity.build();
    }

    private Long entityLeadId(LeadStatusEventEntity leadStatusEventEntity) {
        LeadEntity lead = leadStatusEventEntity.getLead();
        if ( lead == null ) {
            return null;
        }
        return lead.getId();
    }
}
