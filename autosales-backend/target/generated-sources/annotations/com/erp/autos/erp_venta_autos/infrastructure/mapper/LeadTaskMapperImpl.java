package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.LeadTask;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadTaskEntity;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-02-21T15:26:03-0500",
    comments = "version: 1.6.3, compiler: javac, environment: Java 23.0.1 (Oracle Corporation)"
)
@Component
public class LeadTaskMapperImpl implements LeadTaskMapper {

    @Override
    public LeadTask toModel(LeadTaskEntity entity) {
        if ( entity == null ) {
            return null;
        }

        LeadTask.LeadTaskBuilder leadTask = LeadTask.builder();

        leadTask.leadId( entityLeadId( entity ) );
        leadTask.id( entity.getId() );
        leadTask.title( entity.getTitle() );
        leadTask.dueDate( entity.getDueDate() );
        leadTask.priority( entity.getPriority() );
        leadTask.done( entity.isDone() );
        leadTask.createdAt( entity.getCreatedAt() );

        return leadTask.build();
    }

    @Override
    public LeadTaskEntity toEntity(LeadTask model) {
        if ( model == null ) {
            return null;
        }

        LeadTaskEntity.LeadTaskEntityBuilder leadTaskEntity = LeadTaskEntity.builder();

        leadTaskEntity.id( model.getId() );
        leadTaskEntity.title( model.getTitle() );
        leadTaskEntity.dueDate( model.getDueDate() );
        leadTaskEntity.priority( model.getPriority() );
        leadTaskEntity.done( model.isDone() );
        leadTaskEntity.createdAt( model.getCreatedAt() );

        return leadTaskEntity.build();
    }

    private Long entityLeadId(LeadTaskEntity leadTaskEntity) {
        LeadEntity lead = leadTaskEntity.getLead();
        if ( lead == null ) {
            return null;
        }
        return lead.getId();
    }
}
