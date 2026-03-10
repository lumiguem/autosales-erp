package com.erp.autos.erp_venta_autos.infrastructure.mapper;

import com.erp.autos.erp_venta_autos.domain.model.LeadConversion;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.LeadConversionEntity;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-02-21T15:26:03-0500",
    comments = "version: 1.6.3, compiler: javac, environment: Java 23.0.1 (Oracle Corporation)"
)
@Component
public class LeadConversionMapperImpl implements LeadConversionMapper {

    @Override
    public LeadConversion toModel(LeadConversionEntity entity) {
        if ( entity == null ) {
            return null;
        }

        LeadConversion.LeadConversionBuilder leadConversion = LeadConversion.builder();

        leadConversion.id( entity.getId() );
        leadConversion.leadId( entity.getLeadId() );
        leadConversion.customerId( entity.getCustomerId() );
        leadConversion.convertedAt( entity.getConvertedAt() );

        return leadConversion.build();
    }

    @Override
    public LeadConversionEntity toEntity(LeadConversion model) {
        if ( model == null ) {
            return null;
        }

        LeadConversionEntity.LeadConversionEntityBuilder leadConversionEntity = LeadConversionEntity.builder();

        leadConversionEntity.id( model.getId() );
        leadConversionEntity.leadId( model.getLeadId() );
        leadConversionEntity.customerId( model.getCustomerId() );
        leadConversionEntity.convertedAt( model.getConvertedAt() );

        return leadConversionEntity.build();
    }
}
