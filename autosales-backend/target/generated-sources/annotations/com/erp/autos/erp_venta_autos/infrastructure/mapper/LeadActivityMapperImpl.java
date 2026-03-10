package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.LeadActivity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadActivityEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadEntity;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-02-21T15:26:03-0500",
    comments = "version: 1.6.3, compiler: javac, environment: Java 23.0.1 (Oracle Corporation)"
)
@Component
public class LeadActivityMapperImpl implements LeadActivityMapper {

    @Override
    public LeadActivity toModel(LeadActivityEntity entity) {
        if ( entity == null ) {
            return null;
        }

        LeadActivity.LeadActivityBuilder leadActivity = LeadActivity.builder();

        leadActivity.leadId( entityLeadId( entity ) );
        leadActivity.id( entity.getId() );
        leadActivity.type( entity.getType() );
        leadActivity.comment( entity.getComment() );
        leadActivity.createdAt( entity.getCreatedAt() );

        return leadActivity.build();
    }

    @Override
    public LeadActivityEntity toEntity(LeadActivity model) {
        if ( model == null ) {
            return null;
        }

        LeadActivityEntity.LeadActivityEntityBuilder leadActivityEntity = LeadActivityEntity.builder();

        leadActivityEntity.id( model.getId() );
        leadActivityEntity.type( model.getType() );
        leadActivityEntity.comment( model.getComment() );
        leadActivityEntity.createdAt( model.getCreatedAt() );

        return leadActivityEntity.build();
    }

    private Long entityLeadId(LeadActivityEntity leadActivityEntity) {
        LeadEntity lead = leadActivityEntity.getLead();
        if ( lead == null ) {
            return null;
        }
        return lead.getId();
    }
}
