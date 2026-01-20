package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.Lead;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadEntity;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-12-27T20:24:38-0500",
    comments = "version: 1.6.3, compiler: javac, environment: Java 23.0.1 (Oracle Corporation)"
)
@Component
public class LeadMapperImpl implements LeadMapper {

    @Override
    public Lead toModel(LeadEntity entity) {
        if ( entity == null ) {
            return null;
        }

        Lead.LeadBuilder lead = Lead.builder();

        lead.id( entity.getId() );
        lead.name( entity.getName() );
        lead.lastname( entity.getLastname() );
        lead.dni( entity.getDni() );
        lead.phone( entity.getPhone() );
        lead.email( entity.getEmail() );
        lead.address( entity.getAddress() );
        lead.company( entity.getCompany() );
        lead.source( entity.getSource() );
        lead.status( entity.getStatus() );
        lead.createdAt( entity.getCreatedAt() );

        return lead.build();
    }

    @Override
    public LeadEntity toEntity(Lead model) {
        if ( model == null ) {
            return null;
        }

        LeadEntity.LeadEntityBuilder leadEntity = LeadEntity.builder();

        leadEntity.id( model.getId() );
        leadEntity.name( model.getName() );
        leadEntity.lastname( model.getLastname() );
        leadEntity.dni( model.getDni() );
        leadEntity.phone( model.getPhone() );
        leadEntity.email( model.getEmail() );
        leadEntity.address( model.getAddress() );
        leadEntity.company( model.getCompany() );
        leadEntity.source( model.getSource() );
        leadEntity.status( model.getStatus() );
        leadEntity.createdAt( model.getCreatedAt() );

        return leadEntity.build();
    }
}
